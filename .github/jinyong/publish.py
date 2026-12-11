import functools
import hashlib
import json
import os
import subprocess
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import URLError
from urllib.request import urlopen

PRODUCT = 'jinyong-jianghu'
CHANNEL = 'jinyong/channels.json'
MANIFEST = 'jinyong/update/manifest.json'


def git(*args):
    return subprocess.check_output(['git', *args])


def sha(data):
    return hashlib.sha256(data).hexdigest()


def version(value):
    return tuple(map(int, value.split('.')))


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def validate(plan):
    commit = plan['commit']
    git('fetch', '--no-tags', '--depth=1', 'origin', 'refs/heads/' + plan['candidate'])
    require(git('rev-parse', 'FETCH_HEAD').decode().strip() == commit, '发布候选提交与排期不符')

    def read(path):
        return git('show', f'{commit}:{path}')

    channel = read(CHANNEL)
    expected_channel = dict(format=1, product=PRODUCT, stable=plan['version'], sha256=plan['manifest_sha256'])
    require(json.loads(channel) == expected_channel, '发布渠道与排期不符')
    manifest = read(MANIFEST)
    release = json.loads(manifest)
    require(sha(manifest) == plan['manifest_sha256']
            and release['format'] == 1 and release['product'] == PRODUCT
            and release['version'] == plan['version'], '发行清单与排期不符')
    scripts = {s['name']: s for s in release['scripts']}
    require(len(scripts) == len(release['scripts']) == (13 if plan['group'] else 12)
            and len({s['id'] for s in scripts.values()}) == len(scripts)
            and len({r['id'] for r in release['regexes']}) == 3
            and len(release['regexes']) == 3, '脚本或正则数量不符')
    require({'金庸路途·同步', '金庸从军·军籍', '金庸皇帝·朝廷', '金庸开局创建角色', '金庸版本更新'} <= scripts.keys()
            and ('金庸群侠·同世' in scripts) == plan['group']
            and ('qunxia' in release) == plan['group'], '批次玩法不符')

    public = {MANIFEST: sha(manifest)}
    for spec in scripts.values():
        path = f"jinyong/update/scripts/{spec['id']}.js"
        require(sha(read(path)) == spec['sha256'], f"脚本校验失败 {spec['name']}")
        public[path] = spec['sha256']
    bootstrap = json.loads(read('jinyong/update/bootstrap.json'))
    require(bootstrap['id'] == scripts['金庸版本更新']['id']
            and sha(bootstrap['content'].encode()) == scripts['金庸版本更新']['sha256'], '更新入口校验失败')

    books = [('worldbook', release['world'], 1983)]
    if plan['group']:
        books.append(('qunxia', release['qunxia'], 1765))
    for folder, book, expected_count in books:
        directory = f'jinyong/{folder}/'
        path = directory + 'manifest.json'
        raw = read(path)
        index = json.loads(raw)
        require(sha(raw) == book['sha256']
                and index['name'] == book['name'] and index['version'] == book['version']
                and index['count'] == book['count'] == expected_count, f'{folder} 目录校验失败')
        public[path] = book['sha256']
        ids = set()
        for part in index['parts']:
            part_path = directory + part['file']
            raw = read(part_path)
            rows = json.loads(raw)
            require(sha(raw) == part['sha256'] and len(rows) == part['count'], f'{part_path} 校验失败')
            ids.update(row['id'] for row in rows)
        require(len(ids) == expected_count and sum(part['count'] for part in index['parts']) == expected_count,
                f'{folder} 条目数量不符')
    return public, release['world']


def verify_public(ref, path, expected):
    root = 'https://raw.githubusercontent.com/' + os.environ['GITHUB_REPOSITORY']
    for delay in (0, 2, 4, 8, 12):
        time.sleep(delay)
        try:
            with urlopen(f'{root}/{ref}/{path}?verify={time.time_ns()}', timeout=12) as response:
                if sha(response.read()) == expected:
                    return
        except (OSError, URLError):
            continue
    raise RuntimeError(f'线上文件尚未通过校验 {ref}/{path}')


def existing_tag(ref):
    result = git('ls-remote', '--refs', 'origin', ref).decode().split()
    return result[0] if result else ''


def publish(plan, public):
    commit = plan['commit']
    tag = 'jinyong-v' + plan['version']
    ref = 'refs/tags/' + tag
    existing = existing_tag(ref)
    require(not existing or existing == commit, f'{tag} 已指向另一份发行包')
    if not existing:
        git('push', 'origin', f'{commit}:{ref}')
    verify = functools.partial(verify_public, tag)
    with ThreadPoolExecutor(max_workers=6) as pool:
        list(pool.map(verify, public, public.values()))

    paths = [CHANNEL, 'jinyong/update', 'jinyong/worldbook']
    if plan['group']:
        paths.append('jinyong/qunxia')
    git('restore', f'--source={commit}', '--staged', '--worktree', '--', *paths)
    git('-c', 'user.name=github-actions[bot]',
        '-c', 'user.email=41898282+github-actions[bot]@users.noreply.github.com',
        'commit', '-m', '金庸江湖正式版 v' + plan['version'])
    git('push', 'origin', 'HEAD:refs/heads/main')
    verify_public('main', CHANNEL, sha(git('show', f'HEAD:{CHANNEL}')))
    try:
        repo = os.environ['GITHUB_REPOSITORY']
        with urlopen(f'https://purge.jsdelivr.net/gh/{repo}@main/{CHANNEL}', timeout=15) as response:
            response.read()
    except (OSError, URLError):
        print('已发布。jsDelivr 将在缓存刷新后显示。', flush=True)
    print(f"正式 v{plan['version']} 已发布", flush=True)


def run(plans, now, live):
    if live and now.year != 2026:
        return
    for plan in plans:
        release_at = datetime.fromisoformat(plan['release_at'])
        if not live or now < release_at:
            if not live:
                _, book = validate(plan)
                verify_public('jinyong-v' + book['version'], 'jinyong/worldbook/manifest.json', book['sha256'])
                print(f"已核验 v{plan['version']}，发布时间 {release_at.isoformat()}", flush=True)
            continue
        current = json.loads(Path(CHANNEL).read_bytes())
        if version(current['stable']) > version(plan['version']):
            continue
        if current['stable'] == plan['version']:
            require(current['sha256'] == plan['manifest_sha256'], '正式渠道同版本的校验值不符')
            verify_public('main', CHANNEL, sha(git('show', f'HEAD:{CHANNEL}')))
            continue
        require(current['stable'] == plan['previous'], f"当前正式版与 v{plan['version']} 的排期不符")
        public, book = validate(plan)
        verify_public('jinyong-v' + book['version'], 'jinyong/worldbook/manifest.json', book['sha256'])
        publish(plan, public)


if __name__ == '__main__':
    plans = json.loads(Path('.github/jinyong/releases.json').read_bytes())
    run(plans, datetime.now(timezone.utc), os.getenv('JINYONG_PUBLISH') == 'true')
