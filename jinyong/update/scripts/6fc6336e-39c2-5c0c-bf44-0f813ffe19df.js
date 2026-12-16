const JY_VERSION_PATTERN=/^(0|[1-9]\d{0,5})\.(0|[1-9]\d{0,5})\.(0|[1-9]\d{0,5})$/;
const JY_DIGEST_PATTERN=/^[a-f0-9]{64}$/;
const JY_UPDATE_PRODUCT='jinyong-jianghu';

function compareJinyongVersions(a,b) {
  const left=a.split('.').map(Number),right=b.split('.').map(Number);
  return left[0]-right[0] || left[1]-right[1] || left[2]-right[2];
}

function jinyongRoots(ref) {
  return ['https://raw.githubusercontent.com/Jzilan/-/'+ref+'/jinyong/',
    'https://testingcf.jsdelivr.net/gh/Jzilan/-@'+ref+'/jinyong/',
    'https://cdn.jsdelivr.net/gh/Jzilan/-@'+ref+'/jinyong/'];
}

// 局域网 HTTP 上 Web Crypto 可能不可用。分片与脚本仍使用同一个 SHA-256。
async function jinyongSHA256(input,subtle) {
  const bytes=typeof input==='string'?new TextEncoder().encode(input):new Uint8Array(input);
  if (subtle) return Array.from(new Uint8Array(await subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
  const k=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const h=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);
  const padded=new Uint8Array(Math.ceil((bytes.length+9)/64)*64);
  padded.set(bytes);padded[bytes.length]=0x80;
  const words=new DataView(padded.buffer),w=new Uint32Array(64);
  words.setUint32(padded.length-8,Math.floor(bytes.length/0x20000000));
  words.setUint32(padded.length-4,bytes.length*8);
  const rotate=(n,s)=>(n>>>s)|(n<<(32-s));
  for(let offset=0;offset<padded.length;offset+=64) {
    for(let i=0;i<16;i++) w[i]=words.getUint32(offset+i*4);
    for(let i=16;i<64;i++) {
      const x=w[i-15],y=w[i-2];
      w[i]=w[i-16]+(rotate(x,7)^rotate(x,18)^(x>>>3))+w[i-7]+(rotate(y,17)^rotate(y,19)^(y>>>10));
    }
    let [a,b,c,d,e,f,g,last]=h;
    for(let i=0;i<64;i++) {
      const t=last+(rotate(e,6)^rotate(e,11)^rotate(e,25))+((e&f)^(~e&g))+k[i]+w[i];
      const u=(rotate(a,2)^rotate(a,13)^rotate(a,22))+((a&b)^(a&c)^(b&c));
      last=g;g=f;f=e;e=(d+t)>>>0;d=c;c=b;b=a;a=(t+u)>>>0;
    }
    const add=[a,b,c,d,e,f,g,last];
    for(let i=0;i<8;i++) h[i]+=add[i];
  }
  return Array.from(h,n=>n.toString(16).padStart(8,'0')).join('');
}

async function readJinyongFile(roots,file,request,subtle,{digest,json=true}={}) {
  for(const root of roots) {
    try {
      const response=await request(root+file,{signal:AbortSignal.timeout(45000)});
      if(!response.ok) continue;
      const bytes=await response.arrayBuffer();
      if(digest && await jinyongSHA256(bytes,subtle)!==digest) continue;
      const text=new TextDecoder().decode(bytes);
      return json?JSON.parse(text):text;
    } catch { /* 下一个镜像提供同一固定版本。 */ }
  }
  throw new Error('未能完整下载 '+file+'，请稍后重试。');
}

async function downloadJinyongWorldbook(release,request,subtle,report) {
  const read=(file,digest)=>readJinyongFile(release.roots,file,request,subtle,{digest});
  report('正在读取世界书目录…');
  const manifest=await read('manifest.json',release.digest);
  if (manifest?.version!==release.version || manifest.name!==release.name || (release.count!=null && manifest.count!==release.count) ||
      !Array.isArray(manifest.parts) || !manifest.parts.length ||
      manifest.parts.some((part,i)=>part?.file!=='part-'+String(i+1).padStart(2,'0')+'.json' ||
        !Number.isInteger(part.count) || part.count<=0 || !/^[a-f0-9]{64}$/.test(part.sha256)) ||
      manifest.parts.reduce((n,part)=>n+part.count,0)!==manifest.count) {
    throw new Error('世界书目录和角色卡版本不符，请重试。');
  }

  let received=0;
  const entries=[];
  for (let offset=0;offset<manifest.parts.length;offset+=4) {
    const batch=await Promise.allSettled(manifest.parts.slice(offset,offset+4).map(async part=>{
      const rows=await read(part.file,part.sha256);
      if (!Array.isArray(rows) || rows.length!==part.count || rows.some(entry=>
        !Number.isInteger(entry?.id) || typeof entry.comment!=='string' ||
        typeof entry.content!=='string' || typeof entry.enabled!=='boolean' || !Array.isArray(entry.keys))) {
        throw new Error('世界书分片 '+part.file+' 内容不完整，请重试。');
      }
      report('正在下载世界书 '+(++received)+' / '+manifest.parts.length);
      return rows;
    }));
    for (const result of batch) {
      if (result.status==='rejected') throw result.reason;
      entries.push(...result.value);
    }
  }
  if (new Set(entries.map(e=>e.id)).size!==manifest.count || new Set(entries.map(e=>e.comment)).size!==manifest.count) {
    throw new Error('下载的世界书条目重复，请重试。');
  }
  return {name:release.name,entries};
}


function helperSettings(data) {
  const value=data?.extensions?.tavern_helper;
  return Array.isArray(value)?Object.fromEntries(value):value || {};
}

function flattenUpdateScripts(rows) {
  return rows.flatMap(row=>row?.type==='folder'?flattenUpdateScripts(row.scripts || []):[row]);
}

function officialScript(local,specs) {
  const exact=specs.find(spec=>spec.id===local.id);
  if(exact) return exact;
  // 助手单项导入时会重新分配 ID。仅认出本卡自己的启动语句。
  return specs.find(spec=>spec.name===local.name && (
    local.content?.includes("runJinyongScript('"+spec.name+"',") ||
    (spec.name==='mvu' && /^import ['"]https:\/\/[^'"]+\/MagicalAstrogy\/MagVarUpdate@/.test(local.content || ''))));
}

function mergeUpdateScripts(rows,specs,contents,retired=[]) {
  const seen=new Set();
  function merge(list) {
    return list.flatMap(row=>{
      if(row.type==='folder') return [{...row,scripts:merge(row.scripts || [])}];
      const spec=officialScript(row,specs);
      if(!spec) return retired.includes(row.id)?[]:[row];
      if(seen.has(spec.id)) return [];
      seen.add(spec.id);
      return [{...row,name:spec.name,id:spec.id,content:contents.get(spec.id),info:spec.info ?? row.info}];
    });
  }
  const next=merge(rows);
  for(const spec of specs) if(!seen.has(spec.id)) next.push({type:'script',name:spec.name,id:spec.id,
    enabled:spec.enabled!==false,content:contents.get(spec.id),info:spec.info || '',button:spec.button,
    data:spec.data || {},export_with:spec.export_with});
  return next;
}

function mergeUpdateRegexes(rows,specs,retired=[]) {
  const pending=new Map(specs.map(spec=>[spec.id,spec]));
  const next=rows.flatMap(row=>{
    const spec=pending.get(row.id);
    if(!spec) return retired.includes(row.id)?[]:[row];
    pending.delete(spec.id);
    return [{...row,...spec,disabled:row.disabled ?? spec.disabled}];
  });
  return next.concat([...pending.values()]);
}

function sameUpdateField(a,b) {
  if(a===b) return true;
  if(a==null || b==null || typeof a!=='object' || typeof b!=='object') return false;
  const keys=Object.keys(a);
  return keys.length===Object.keys(b).length && keys.every(k=>Object.hasOwn(b,k) && sameUpdateField(a[k],b[k]));
}

function mergeBookRows(current,baseline,published,original=false) {
  const id=original?'id':'uid', skip=new Set(original?['id','enabled']:['uid','disable','displayIndex']);
  const old=new Map(baseline.map(e=>[e.comment,e])), incoming=new Map(published.map(e=>[e.comment,e]));
  const known=new Set(current.map(e=>e.comment)), used=new Set(current.map(e=>Number(e[id])));
  let free=Math.max(-1,...used)+1,changed=false,added=0,updated=0,kept=0,removed=0;
  const same=(a,b)=>typeof a==='string' && typeof b==='string'?a===b || a.replace(/\r\n/g,'\n')===b.replace(/\r\n/g,'\n'):sameUpdateField(a,b);
  function fields(target,prior,next,ignore) {
    let out=target,custom=false;
    for(const key of new Set([...Object.keys(prior),...Object.keys(next)])) {
      if(ignore.has(key) || same(prior[key],next[key])) continue;
      if(!same(target[key],prior[key])) {if(!same(target[key],next[key])) custom=true;continue;}
      if(out===target) out={...target};
      if(Object.hasOwn(next,key)) out[key]=next[key];else delete out[key];
    }
    return [out,custom];
  }
  const rows=current.flatMap(row=>{
    const prior=old.get(row.comment),next=incoming.get(row.comment);
    if(!prior) return [row];
    if(!next) {
      if(Object.keys(row).some(key=>!skip.has(key) && !same(row[key],prior[key]))) {kept++;return [row];}
      changed=true;removed++;return [];
    }
    const ignore=original?new Set([...skip,'extensions']):skip;
    let [out,custom]=fields(row,prior,next,ignore);
    if(original && next.extensions) {
      const oldExt=row.extensions || {};
      const [ext,customExt]=fields(oldExt,prior.extensions || {},next.extensions,new Set(['display_index']));
      if(ext!==oldExt) out={...out,extensions:ext};
      custom ||= customExt;
    }
    if(out!==row) {changed=true;updated++;}
    if(custom) kept++;
    return [out];
  });
  for(const next of published) {
    if(known.has(next.comment) || old.has(next.comment)) continue;
    const uid=used.has(Number(next[id]))?free++:Number(next[id]);
    used.add(uid);free=Math.max(free,uid+1);
    rows.push({...next,[id]:uid});added++;changed=true;
  }
  return {rows,changed,added,updated,kept,removed};
}

function mergeJinyongWorld(current,baseline,target,convert) {
  const official=convert(structuredClone(target));
  const old=baseline?convert(structuredClone(baseline)):{entries:{}};
  const diff=mergeBookRows(Object.values(current.entries || {}),Object.values(old.entries),Object.values(official.entries));
  let value=current;
  if(diff.changed) value={...current,entries:Object.fromEntries(diff.rows.map(e=>[e.uid,e]))};
  if(Array.isArray(current.originalData?.entries)) {
    const original=mergeBookRows(current.originalData.entries,baseline?.entries || [],target.entries,true);
    const native=new Map(diff.rows.map(e=>[e.comment,e]));
    // 导出时沿用实际酒馆条目的 UID、启停及当前正文，包含玩家在界面做的修改。
    const originalRows=original.rows.map(e=>{
      const row=native.get(e.comment);
      if(!row) return e;
      if(e.id===row.uid && e.enabled===!row.disable && e.content===row.content) return e;
      return {...e,id:row.uid,enabled:!row.disable,content:row.content};
    });
    if(original.changed || originalRows.some((e,i)=>e!==original.rows[i])) value={...value,originalData:{...current.originalData,entries:originalRows}};
  }
  return {value,added:diff.added,updated:diff.updated,kept:diff.kept,removed:diff.removed};
}



function cardEdition(data) {
  const stamp=data?.extensions?.jinyong_release;
  if(JY_VERSION_PATTERN.test(stamp?.version || '')) return stamp.version;
  const raw=data?.character_version;
  return (Array.isArray(raw)?raw:[raw]).find(v=>typeof v==='string' && JY_VERSION_PATTERN.test(v)) || '';
}

function previousBookEdition(data) {
  const saved=data?.extensions?.jinyong_release?.worldVersion;
  if(JY_VERSION_PATTERN.test(saved || '')) return saved;
  const opening=flattenUpdateScripts(helperSettings(data).scripts || []).find(row=>row.name==='金庸开局创建角色');
  const match=opening?.content?.match(/^const JINYONG_RELEASE = (.+);$/m);
  if(match) {
    try {const v=JSON.parse(match[1]).version;if(JY_VERSION_PATTERN.test(v)) return v;} catch {}
  }
  return '';
}

function installedPreview(data) {
  const preview=data?.extensions?.jinyong_release?.preview;
  return JY_VERSION_PATTERN.test(preview?.version || '') && JY_DIGEST_PATTERN.test(preview?.sha256 || '')?preview:null;
}

async function latestJinyongRelease(request,subtle,rootsFor=jinyongRoots,preview=false) {
  const stamp=Date.now();
  const replies=await Promise.allSettled(rootsFor(preview?'jinyong-preview':'main').map(async root=>{
    const response=await request(root+'channels.json?t='+stamp,{cache:'no-store',signal:AbortSignal.timeout(8000)});
    if(!response.ok) throw new Error();
    const channel=await response.json();
    if(channel.product!==JY_UPDATE_PRODUCT || channel.format!==1 || !JY_VERSION_PATTERN.test(channel.stable) || !JY_DIGEST_PATTERN.test(channel.sha256)) throw new Error();
    return channel;
  }));
  const channels=replies.filter(r=>r.status==='fulfilled').map(r=>r.value);
  if(!channels.length) throw new Error('暂时无法取得最新版，请检查网络后再试。');
  channels.sort((a,b)=>compareJinyongVersions(b.stable,a.stable));
  const chosen=channels[0],roots=rootsFor((preview?'jinyong-preview-v':'jinyong-v')+chosen.stable);
  const release=await readJinyongFile(roots,'update/manifest.json',request,subtle,{digest:chosen.sha256});
  if(release.format!==1 || release.product!==JY_UPDATE_PRODUCT || release.version!==chosen.stable ||
     !release.scripts?.length || !Array.isArray(release.regexes) || !Array.isArray(release.notes) ||
     release.world?.name!=='金庸十五部 MVU' || !JY_VERSION_PATTERN.test(release.world.version) ||
     !Number.isInteger(release.world.count) || release.world.count<1 || !JY_DIGEST_PATTERN.test(release.world.sha256) ||
     release.scripts.some(s=>!s.name || !/^[0-9a-f-]{36}$/.test(s.id) || !JY_DIGEST_PATTERN.test(s.sha256)) ||
     new Set(release.scripts.map(s=>s.id)).size!==release.scripts.length) throw new Error('发布清单与版本不符，请重新检查。');
  return {...release,roots,sha256:chosen.sha256};
}

function createJinyongUpdater({hostWindow,context,listBooks,rootsFor=jinyongRoots,onChange=()=>{},isEditing=()=>false,
    chatSurface,preview=false,queueWrite=work=>work()}) {
  const request=hostWindow.fetch.bind(hostWindow),subtle=hostWindow.crypto?.subtle;
  const current=()=>{const ctx=context();return ctx?.characters?.[ctx.characterId];};
  const card=current(),avatar=card?.avatar;
  const edition=data=>preview?(installedPreview(data)?.version || ''):cardEdition(data);
  let currentVersion=edition(card?.data),latest=null,checking=null,installing=null,stopped=false,needsRefresh=false;
  let state={phase:'idle',current:currentVersion,latest:'',upToDate:false,note:'',notes:[],changes:[]};
  const update=(phase,values={})=>{state={...state,phase,...values};if(!stopped) onChange(state);};
  function guard(write=false) {
    const ctx=context();
    if(stopped || !avatar || current()?.avatar!==avatar || ctx?.groupId) throw new Error('请回到这张《金庸江湖》角色卡再操作。');
    if(write && ((typeof ctx.isGenerating==='function' && ctx.isGenerating()) || isEditing())) throw new Error('请先结束当前回复或楼层编辑，再安装更新。');
    return ctx;
  }
  async function post(path,payload) {
    const response=await request('/api/'+path,{method:'POST',headers:context().getRequestHeaders(),body:JSON.stringify(payload)});
    if(!response.ok) throw new Error('酒馆未完成读写（HTTP '+response.status+'），可以重试。');
    return response;
  }
  const readCard=async()=>(await (await post('characters/get',{avatar_url:avatar})).json()).data;
  const readBook=async name=>await (await post('worldinfo/get',{name})).json();
  function after(prior,work) {
    return Promise.resolve(prior).then(work).catch(error=>{
      update('error',{note:error?.message || '操作未完成，可以重试。'});
      return false;
    });
  }
  async function metadata(data,release,verify=false) {
    const rows=flattenUpdateScripts(helperSettings(data).scripts || []), regexes=data.extensions?.regex_scripts || [];
    const missing=[];
    for(const spec of release.scripts) {
      const row=rows.find(r=>officialScript(r,[spec]));
      if(!row || (verify && (row.id!==spec.id || typeof row.content!=='string' ||
          await jinyongSHA256(row.content.replace(/\r\n/g,'\n'),subtle)!==spec.sha256))) missing.push(spec.name);
    }
    for(const spec of release.regexes) {
      const row=regexes.find(r=>r.id===spec.id);
      if(!row || (verify && Object.keys(spec).some(k=>k!=='disabled' && !sameUpdateField(spec[k],row[k])))) missing.push(spec.scriptName);
    }
    return missing;
  }
  async function pendingChanges(data,release) {
    const current=edition(data),base=cardEdition(data),enrolled=installedPreview(data);
    const order=current?compareJinyongVersions(release.version,current):1;
    const older=order<0 || (preview && base && compareJinyongVersions(release.version,base)<0);
    if(older || (!preview && order===0 && enrolled)) return {older,changes:[],available:false};
    const changes=await metadata(data,release,order===0);
    return {older,changes,available:order>0 || changes.length>0 || (preview && enrolled?.sha256!==release.sha256)};
  }
  async function inspect() {
    guard();
    latest=null;
    update('checking',{note:'正在检查新版本…'});
    latest=await latestJinyongRelease(request,subtle,rootsFor,preview);
    guard();const data=needsRefresh?await readCard():current().data;
    currentVersion=edition(data);
    const {older,changes,available}=await pendingChanges(data,latest);
    update(available?'available':needsRefresh?'installed':'current',{
      current:currentVersion,latest:latest.version,upToDate:!available,notes:latest.notes,changes,
      note:available?'可以更新。':older?'当前已安装较新的版本。':
        needsRefresh?'更新已保存，刷新酒馆后生效。':'已经是最新版。',
    });
    return true;
  }
  function check() {
    // 安装时点检查，会在写盘结束后查一次。连续点击共用同一次请求。
    if(!checking) checking=after(installing,inspect).finally(()=>{checking=null;});
    return checking;
  }

  async function loadContents(data,release) {
    const scripts=flattenUpdateScripts(helperSettings(data).scripts || []),contents=new Map();
    const roots=release.roots;
    let count=0;
    for(let index=0;index<release.scripts.length;index+=3) {
      const batch=await Promise.allSettled(release.scripts.slice(index,index+3).map(async spec=>{
        const row=scripts.find(s=>officialScript(s,[spec])), local=row?.content?.replace(/\r\n/g,'\n');
        const text=typeof local==='string' && await jinyongSHA256(local,subtle)===spec.sha256?local:
          await readJinyongFile(roots,'update/scripts/'+spec.id+'.js',request,subtle,{digest:spec.sha256,json:false});
        contents.set(spec.id,text);
        update('installing',{note:'正在校对角色脚本 '+(++count)+' / '+release.scripts.length+'…'});
      }));
      for(const result of batch) if(result.status==='rejected') throw result.reason;
      guard(true);
    }
    return contents;
  }
  function loadEdition(version,details={}) {
    return downloadJinyongWorldbook({name:'金庸十五部 MVU',version,count:details.count,digest:details.sha256,
      roots:rootsFor('jinyong-v'+version).map(s=>s+'worldbook/')},request,subtle,note=>update('installing',{note}));
  }
  const recognizable=book=>{
    const rows=Object.values(book?.entries || {});
    return ['金庸武学体系','[initvar]变量初始化'].every(name=>rows.some(e=>(e.comment || e.name)===name));
  };
  async function syncWorld(data,release) {
    const ctx=guard(true),wanted=release.world,previous=previousBookEdition(data),names=listBooks();
    const bound=data.extensions?.world;
    let name=wanted.name;
    if(bound && bound!==name && names.includes(bound) && recognizable(await readBook(bound))) name=bound;
    const exists=names.includes(name), embedded=data.character_book;
    const embeddedOurs=embedded?.name===wanted.name && recognizable(embedded);
    // 未变更的世界书不重新下载，也不碰玩家的启用状态。
    if(exists && previous===wanted.version) {
      if(!recognizable(await readBook(name))) throw new Error('已有同名世界书与金庸世界书不符，请先为它改名后重试。');
      return {name,added:0,updated:0,kept:0};
    }
    const target=await loadEdition(wanted.version,wanted);
    const baseline=(exists || embeddedOurs) && previous?(previous===wanted.version?target:await loadEdition(previous)):null;
    guard(true);
    let result,before,undo;
    if(exists || listBooks().includes(name)) {
      before=await readBook(name);
      if(!recognizable(before)) throw new Error('已有同名世界书与金庸世界书不符，请先为它改名后重试。');
      result=mergeJinyongWorld(before,baseline,target,book=>ctx.convertCharacterBook(book));
      if(result.value===before) result.value=null;
    } else {
      result={value:ctx.convertCharacterBook(structuredClone(target)),added:target.entries.length,updated:0,kept:0};
    }
    if(result.value) {
      guard(true);
      update('installing',{note:'正在保存世界书并核对条目…'});
      const written=result.value;
      if(before) undo=async()=>{
        const disk=await readBook(name);
        if(sameUpdateField(disk,written) || sameUpdateField(disk,before)) await ctx.saveWorldInfo(name,before,true);
      };
      try {
        await ctx.saveWorldInfo(name,written,true);
        await ctx.updateWorldInfoList();
        const disk=await readBook(name);
        for(const [uid,row] of Object.entries(written.entries)) {
          const actual=disk.entries?.[uid],prior=before?.entries?.[uid];
          if(!actual || row.content!==actual.content || Object.keys(row).some(k=>!sameUpdateField(prior?.[k],row[k]) && !sameUpdateField(row[k],actual[k])))
            throw new Error('世界书没有完整写入，重试后可继续更新。');
        }
        if(Object.keys(before?.entries || {}).some(id=>!Object.hasOwn(written.entries,id) && Object.hasOwn(disk.entries,id)))
          throw new Error('世界书条目未同步完成，请重试。');
      } catch(error) {await undo?.();throw error;}
    }
    if(embeddedOurs) {
      const embeddedRows=mergeBookRows(embedded.entries,baseline?.entries || [],target.entries,true);
      if(embeddedRows.changed) result.embedded={...embedded,entries:embeddedRows.rows};
    }
    return {...result,value:undefined,name,undo};
  }

  async function write(rollback=false) {
    guard(true);
    const before=await readCard();
    if(!before) throw new Error('未能读取当前角色卡。');
    let release=latest;
    if(rollback){
      if(!preview || !installedPreview(before) || compareJinyongVersions(edition(before),'1.4.0')<0)throw new Error('当前没有可退回的内测批次。');
      const roots=rootsFor('jinyong-preview-v1.3.2'),sha256='27b9157b67e071462597d2555e95a6daf427278c645a29fa04ce0b7b24e088c8';
      release={...await readJinyongFile(roots,'update/manifest.json',request,subtle,{digest:sha256}),roots,sha256};
    }
    const {older,available}=rollback?{older:false,available:true}:await pendingChanges(before,release);
    if(older) throw new Error('当前已安装较新的版本。');
    if(!available) {
      if(!(await pendingChanges(current()?.data,release)).available) return inspect();
      currentVersion=edition(before);needsRefresh=true;
      update('installed',{current:currentVersion,upToDate:true,note:'更新已保存，刷新酒馆后生效。',changes:[]});
      return true;
    }
    update('installing',{note:'正在准备更新文件…'});
    const contents=await loadContents(before,release);
    // 回第一批只撤回其后的脚本，保留已更新的原作世界书和各聊天资料。
    if(rollback && previousBookEdition(before)!==release.world.version && previousBookEdition(before))release={...release,world:{name:release.world.name,version:previousBookEdition(before)}};
    const world=await syncWorld(before,release);
    const primary=rollback?hostWindow.__jinyongFifteenScripts?.primaryBook:null;
    await primary?.suspend();
    const selection=preview?{version:release.version,sha256:release.sha256}:null;
    const publicVersion=preview?(cardEdition(before) || release.version):release.version;
    try {
      await saveCard(release,before,contents,world,publicVersion,selection);
    } catch(error) {
      // 宿主响应丢失时，先用盘上的版本、渠道与组件核对是否实际提交。
      const disk=await readCard();
      if(cardEdition(disk)!==publicVersion || !sameUpdateField(installedPreview(disk),selection) ||
         disk?.extensions?.jinyong_release?.product!==JY_UPDATE_PRODUCT || (await metadata(disk,release,true)).length) {
        if(cardEdition(disk)===cardEdition(before) && sameUpdateField(installedPreview(disk),installedPreview(before))) await world.undo?.();
        await primary?.resume();throw error;
      }
    }
    currentVersion=release.version;needsRefresh=true;
    // 同步宿主缓存。重载由玩家点击，避免打断本轮阅读或输入。
    if(!stopped && current()?.avatar===avatar) {
      try {await context().getOneCharacter?.(avatar);} catch { /* 玩家刷新时将从磁盘加载已核对的内容。 */ }
    }
    update('installed',{current:release.version,upToDate:true,note:'更新已保存，刷新酒馆后生效。',
      changes:['角色脚本 '+release.scripts.length+' 项','楼层正则 '+release.regexes.length+' 条',
        '世界书新增 '+world.added+' 条，更新 '+world.updated+' 条'+(world.kept?'，保留自改 '+world.kept+' 条':'')]});
    return true;
  }
  async function saveCard(release,before,contents,world,publicVersion,selection) {
    // 提交前再读一遍角色，合并下载过程中改动的个人开关和其他扩展。
    guard(true);const fresh=await readCard();guard(true);
    if(cardEdition(fresh)!==cardEdition(before) || !sameUpdateField(installedPreview(fresh),installedPreview(before)))
      throw new Error('角色卡已在其他窗口更新，请重新检查。');
    const ext=fresh.extensions || {},helper=helperSettings(fresh),oldStamp=ext.jinyong_release || {};
    const ids=release.scripts.map(x=>x.id),regexIds=release.regexes.map(x=>x.id);
    const scripts=mergeUpdateScripts(helper.scripts || [],release.scripts,contents,(oldStamp.scripts || []).filter(id=>!ids.includes(id)));
    const regexes=mergeUpdateRegexes(ext.regex_scripts || [],release.regexes,(oldStamp.regexes || []).filter(id=>!regexIds.includes(id)));
    const stamp={product:JY_UPDATE_PRODUCT,version:publicVersion,worldVersion:release.world.version,scripts:ids,regexes:regexIds};
    if(selection || Object.hasOwn(oldStamp,'preview')) stamp.preview=selection;
    const helperPatch=Array.isArray(ext.tavern_helper)?Object.entries({...helper,scripts}):{scripts};
    const patch={extensions:{tavern_helper:helperPatch,regex_scripts:regexes,jinyong_release:stamp}};
    if(!preview || !cardEdition(fresh)) patch.character_version=publicVersion;
    if(!ext.world) patch.extensions.world=world.name;
    if(world.embedded) patch.character_book=world.embedded;
    update('installing',{note:'正在保存脚本和正文正则…'});
    guard(true);await post('characters/merge-attributes',{avatar,data:patch});
    const disk=await readCard();
    const saved=flattenUpdateScripts(helperSettings(disk).scripts || []);
    if(cardEdition(disk)!==publicVersion || !sameUpdateField(disk.extensions?.jinyong_release,stamp) ||
       !release.scripts.every(x=>saved.some(s=>s.id===x.id && s.content===contents.get(x.id))) ||
       !sameUpdateField(disk.extensions?.regex_scripts,regexes)) throw new Error('角色卡写入后未能核对，请重试。');
  }
  function install(rollback=false) {
    if(installing) return installing;
    const pendingCheck=checking;
    installing=after(pendingCheck,async result=>{
      if(pendingCheck && !result) return false;
      if(!rollback && !latest) await inspect();
      if(!rollback && state.upToDate) return true;
      guard(true);
      update('installing',{note:'正在准备更新…'});
      const locks=hostWindow.navigator?.locks;
      return queueWrite(()=>locks?locks.request('jinyong-update:'+avatar,()=>write(rollback)):write(rollback));
    }).finally(()=>{installing=null;});
    return installing;
  }
  function refresh() {
    try {
      guard(true);
      const surface=chatSurface?.() || hostWindow.document?.querySelector('body > #sheld');
      if(surface?.querySelector('#send_textarea')?.value?.trim()) throw new Error('输入框还有草稿，请先保存或发送，再刷新酒馆。');
      hostWindow.location.reload();
    } catch(error) {update('installed',{note:error.message});}
  }
  return {status:()=>state,check,install:()=>install(),rollback:()=>install(true),refresh,stop:()=>{stopped=true;}};
}


function installCardUpdater({hostWindow,chatSurface,events,on,cleanup,shared,expose}, {showPreviewEntry=true}={}) {
  const doc=hostWindow?.document;
  if(!doc?.body) return;
  const context=()=>hostWindow.SillyTavern?.getContext?.();
  const live=context(),card=live?.characters?.[live.characterId];
  if(!card?.avatar || shared.cardUpdater?.avatar===card.avatar || !(card.data?.extensions?.jinyong_release?.product===JY_UPDATE_PRODUCT ||
      flattenUpdateScripts(helperSettings(card.data).scripts || []).some(s=>s.name==='金庸开局创建角色'))) return;
  const entries=new Set(),frames=new Map();
  let checkRequest,installRequest,timer,stopped=false;
  let previewService,previewRequest,giftView;
  let writes=Promise.resolve();
  function queueWrite(work) {
    const next=writes.then(work);
    writes=next.catch(()=>{});
    return next;
  }
  const node=(d,tag,text)=>{const el=d.createElement(tag);if(text!=null) el.textContent=text;return el;};
  const setText=(el,text)=>{if(el.textContent!==text) el.textContent=text;};
  const updaterOptions={hostWindow,context,chatSurface,queueWrite,listBooks:()=>{
    if(typeof getWorldbookNames!=='function') throw new Error('请等待酒馆助手载入世界书列表后重试。');
    return getWorldbookNames();
  },
    isEditing:()=>{const area=chatSurface();const stop=area?.querySelector('#mes_stop');
      return !!area?.querySelector('.mes_edit_textarea,.edit_textarea') || !!(stop && !stop.hidden && hostWindow.getComputedStyle(stop).display!=='none');}};
  const service=createJinyongUpdater({...updaterOptions,onChange:paint});

  function checkNow() {
    if(!checkRequest) {
      checkRequest=service.check().finally(()=>{checkRequest=null;paint();});
      paint();
    }
    return checkRequest;
  }
  function installNow() {
    if(!installRequest) {
      installRequest=service.install().finally(()=>{installRequest=null;paint();});
      paint();
    }
    return installRequest;
  }
  function paint() {
    if(stopped) return;
    const s=service.status(),busy=!s.upToDate && (!!installRequest || s.phase==='installing');
    const version=[s.current?'当前 v'+s.current:'',s.latest?'最新 v'+s.latest:''].filter(Boolean).join(' · ');
    const action=s.upToDate?(s.latest && compareJinyongVersions(s.current,s.latest)>0?'当前版本较新':'已是最新版'):
      busy?'正在更新…':s.phase==='error'?'重试更新':s.phase==='available'?(s.latest===s.current?'更新':'更新至 v'+s.latest):'更新';
    for(const item of entries) {
      if(!item.root.isConnected || item.frame && (!item.frame.isConnected || item.frame.contentDocument!==item.root.ownerDocument)) {entries.delete(item);continue;}
      setText(item.label,action);
      item.apply.disabled=s.upToDate || busy;
      item.apply.dataset.current=String(s.upToDate);
      item.apply.setAttribute('aria-busy',String(busy));
      item.apply.title=[version,s.note].filter(Boolean).join('\n');
      if(item.check) {
        item.check.setAttribute('aria-busy',String(!!checkRequest || s.phase==='checking'));
        setText(item.version,version);
      }
      const message=s.phase==='installing' && checkRequest?s.note+' 安装后将检查新版本。':s.note;
      const show=!!message && (item.check || ['error','installing','installed'].includes(s.phase) || busy);
      setText(item.status,show?message:'');item.status.hidden=!show;
    }
  }

  const css=[
    '[data-jy-release-entry] .jy-release-actions{display:flex;gap:.55em;align-items:center;flex-wrap:wrap}',
    '[data-jy-release-entry="home"] .jy-release-actions>button{width:100%}',
    '[data-jy-release-entry="greeting"]{display:inline-block;vertical-align:middle;margin:.35em}',
    '[data-jy-release-entry="greeting"] button{padding:.34em .7em;color:var(--SmartThemeBodyColor,inherit);font:inherit;border:1px solid #95805a;border-radius:3px;background:transparent;cursor:pointer}',
    '[data-jy-release-entry] button[data-current="true"]:disabled{opacity:.45!important;filter:saturate(.55);cursor:default}',
    '[data-jy-release-entry] button[aria-busy="true"]{cursor:progress}',
    '[data-jy-release-entry] .jy-release-spinner{display:none;width:.85em;height:.85em;box-sizing:border-box;border:.13em solid currentColor;border-right-color:transparent;border-radius:50%;margin-inline-end:.45em;vertical-align:-.08em}',
    '[data-jy-release-entry] [aria-busy="true"]>.jy-release-spinner{display:inline-block;animation:jy-release-spin .75s linear infinite}',
    '[data-jy-release-entry] .jy-release-status{display:block;margin:.4em 0 0;font-size:.85em;line-height:1.45;overflow-wrap:anywhere;white-space:pre-line}',
    '[data-jy-release-entry] [hidden]{display:none!important}@keyframes jy-release-spin{to{transform:rotate(1turn)}}',
    '@media(prefers-reduced-motion:reduce){[data-jy-release-entry] [aria-busy="true"]>.jy-release-spinner{animation:none}}',
    '.handbook-head .seal[data-jy-gift]{cursor:pointer}',
    '.handbook-head .seal[data-jy-gift]:focus-visible{outline:2px solid var(--gold);outline-offset:3px}',
    'dialog[data-jy-gift-dialog]{box-sizing:border-box;width:min(26rem,calc(100% - 22px));max-height:calc(100% - 24px);overflow:auto;margin:auto;padding:1.1rem 1.2rem;color:var(--ink);background:var(--paper,var(--bg-deep));border:1px solid var(--line-strong);border-radius:.4rem;box-shadow:0 12px 46px #0007;font:1rem/1.55 var(--serif)}',
    'dialog[data-jy-gift-dialog]::backdrop{background:#0914139e}',
    '[data-jy-gift-dialog] h2{margin:0;color:var(--jade);font-size:1.26em}',
    '[data-jy-gift-dialog] p{margin:.65em 0;overflow-wrap:anywhere}',
    '[data-jy-gift-dialog] footer{display:flex;justify-content:flex-end;gap:.6em;flex-wrap:wrap;position:static}',
    '[data-jy-gift-dialog] button:disabled{opacity:.55;cursor:progress}'
  ].join('\n');
  function addStyle(d) {
    if (!d.getElementById('jy-release-style')) {
      const style=node(d,'style',css);style.id='jy-release-style';d.head.append(style);
    }
  }
  function paintGift() {
    if (!giftView) return;
    const s=previewService.status(),busy=!!previewRequest;
    giftView.apply.disabled=busy;
    giftView.back.hidden=!s.current || compareJinyongVersions(s.current,'1.4.0')<0 || s.phase==='installed';giftView.back.disabled=busy;
    setText(giftView.apply,busy?'正在更新…':s.phase==='installed'?'刷新生效':'更新');
    setText(giftView.status,busy && s.phase!=='installing'?'正在检查更新…':s.note);
  }
  function updateGift() {
    if (previewRequest) return;
    if (previewService.status().phase==='installed') {previewService.refresh();return;}
    previewRequest=previewService.check()
      .then(ok=>ok && previewService.install())
      .finally(()=>{previewRequest=null;paintGift();});
    paintGift();
  }
  function mountGift(d) {
    const seal=d.querySelector('.handbook-head .brand > .seal:not(.folio-seal)');
    if (!seal || seal.hasAttribute('data-jy-gift')) return;
    addStyle(d);
    seal.removeAttribute('aria-hidden');
    seal.setAttribute('role','button');seal.tabIndex=0;
    seal.setAttribute('aria-label',seal.textContent.trim());seal.setAttribute('aria-haspopup','dialog');
    seal.dataset.jyGift='';
    let view;
    function openGift() {
      previewService ??=createJinyongUpdater({...updaterOptions,preview:true,onChange:paintGift});
      if (!view) {
        const dialog=node(d,'dialog'),title=node(d,'h2','恭喜你发现内测版！');
        const copy=node(d,'p','不要声张！不要告诉其他人，点击下方更新，偷偷摸摸玩内测版，可能有 bug 哦，发现 bug 可以私信楼主。');
        const footer=node(d,'footer'),dismiss=node(d,'button','关闭'),apply=node(d,'button','更新');
        const back=node(d,'button','回到第一批');back.type='button';back.className='bronze-btn';back.dataset.jyGiftRollback='';
        back.addEventListener('click',()=>{if(previewRequest)return;previewRequest=previewService.rollback().finally(()=>{previewRequest=null;paintGift();});paintGift();});
        const status=node(d,'p');status.setAttribute('role','status');
        dialog.dataset.jyGiftDialog='';title.id='jy-gift-title';dialog.setAttribute('aria-labelledby',title.id);
        dismiss.type=apply.type='button';dismiss.className=apply.className='bronze-btn';apply.dataset.jyGiftApply='';
        dismiss.addEventListener('click',()=>dialog.close());apply.addEventListener('click',updateGift);
        dialog.addEventListener('keydown',event=>{if(event.key==='Escape') event.stopPropagation();});
        footer.append(back,dismiss,apply);dialog.append(title,copy,status,footer);d.body.append(dialog);
        view={dialog,apply,back,status};
      }
      giftView=view;paintGift();
      if (!view.dialog.open) view.dialog.showModal();
    }
    function openWithKey(event) {
      if (event.key!=='Enter' && event.key!==' ') return;
      event.preventDefault();
      if (!event.repeat) openGift();
    }
    seal.addEventListener('click',openGift);
    seal.addEventListener('keydown',openWithKey);
    return ()=>{
      if (giftView===view) giftView=null;
      view?.dialog.remove();
      seal.removeEventListener('click',openGift);seal.removeEventListener('keydown',openWithKey);
      for (const key of ['role','tabindex','aria-label','aria-haspopup','data-jy-gift']) seal.removeAttribute(key);
      seal.setAttribute('aria-hidden','true');
    };
  }
  function entry(target,kind,frame=null) {
    if(!target || target.querySelector(':scope > [data-jy-release-entry]')) return;
    const d=target.ownerDocument,settings=kind==='settings';
    const root=node(d,settings?'section':'div'),actions=node(d,'div'),status=node(d,'small');
    root.dataset.jyReleaseEntry=kind;
    addStyle(d);
    actions.className='jy-release-actions';status.className='jy-release-status';
    status.setAttribute('role','status');status.setAttribute('aria-live','polite');
    function button(text,action) {
      const b=node(d,'button'),spin=node(d,'span');
      b.type='button';b.className=settings?'bronze-btn':kind==='home'?'utility':'';
      spin.className='jy-release-spinner';spin.setAttribute('aria-hidden','true');
      b.append(spin,node(d,'span',text));b.addEventListener('click',action);actions.append(b);
      return b;
    }
    let check,version;
    if(settings) {
      root.className='card';
      const head=node(d,'div'),title=node(d,'h2','角色卡版本');
      head.className='section-head';title.className='section-title';version=node(d,'small');
      head.append(title,version);root.append(head);
      check=button('检查新版本',checkNow);check.dataset.jyUpdateCheck='';
    }
    const apply=button('更新',installNow);apply.dataset.jyUpdateInstall='';apply.dataset.jyUpdateOpen='';
    root.append(actions,status);
    target.append(root);entries.add({root,frame,apply,label:apply.lastElementChild,check,version,status});paint();
  }
  function bindFrame(frame) {
    let record=frames.get(frame);
    if(!record) {
      record={ready:()=>bindFrame(frame)};frames.set(frame,record);
      frame.addEventListener('load',record.ready);
    }
    let d;try {d=frame.contentDocument;} catch {return;}
    const status=frame.id==='jinyong-mvu-handbook';
    const main=d?.getElementById(status?'page':'main');
    if(!main || main===record.main) return;
    record.observer?.disconnect();record.unmountGift?.();record.main=main;
    if (status && showPreviewEntry) record.unmountGift=mountGift(d);
    function render() {
      if(status) {
        if(main.dataset.current==='设置') entry(main.querySelector('.page-stack'),'settings',frame);
      } else entry(main.querySelector('.cover-actions,section.record'),'home',frame);
    }
    record.observer=new hostWindow.MutationObserver(render);record.observer.observe(main,{childList:true});render();
  }
  const selectors='iframe[data-jy-opening-home],dialog.jinyong-opening-dialog iframe,iframe#jinyong-mvu-handbook';
  function scan() {
    if(stopped) return;
    for(const [f,r] of frames) if(!f.isConnected) {
      r.observer?.disconnect();r.unmountGift?.();f.removeEventListener('load',r.ready);frames.delete(f);
    }
    doc.querySelectorAll(selectors).forEach(bindFrame);
    const launcher=chatSurface()?.querySelector('[data-jy-opening-launcher]');
    if(launcher && !launcher.hidden && !launcher.parentElement.querySelector('iframe[data-jy-opening-home]')) entry(launcher.parentElement,'greeting');
    else launcher?.parentElement?.querySelector(':scope > [data-jy-release-entry="greeting"]')?.remove();
  }
  function later() {clearTimeout(timer);timer=setTimeout(scan,35);}
  const observer=new hostWindow.MutationObserver(changes=>{
    for(const change of changes) for(const added of [...change.addedNodes,...change.removedNodes]) {
      if(added.nodeType===1 && (added.matches('iframe,dialog,[data-jy-opening-launcher],.mes') || added.querySelector?.('iframe,[data-jy-opening-launcher]'))) {later();return;}
    }
  });
  observer.observe(doc.body,{childList:true,subtree:true});
  for(const key of ['CHAT_CHANGED','CHARACTER_MESSAGE_RENDERED','MORE_MESSAGES_LOADED']) on(events[key],later);
  expose('cardUpdater',{...service,open:installNow,avatar:card.avatar});
  cleanup.push(()=>{
    stopped=true;service.stop();previewService?.stop();observer.disconnect();clearTimeout(timer);
    for(const [f,r] of frames) {r.observer?.disconnect();r.unmountGift?.();f.removeEventListener('load',r.ready);}
    for(const item of entries) {
      item.root.ownerDocument.getElementById('jy-release-style')?.remove();
      item.root.remove();
    }
    doc.getElementById('jy-release-style')?.remove();
    entries.clear();frames.clear();
  });
  scan();void checkNow();
}

// 酒馆助手为每项脚本创建独立 iframe，切换角色时一并释放监听。
function runJinyongScript(name, install, needsMvu=true) {
  $(() => {
    const frame=typeof window==='undefined'?null:window.frameElement;
    const hostWindow=typeof window==='undefined'?null:window.parent;
    const doc=hostWindow?.document;
    // 酒馆的背景设置抽屉可能含有一份同 ID 的聊天预览。
    const chatSurface=()=>doc?.querySelector('body > #sheld') || doc?.querySelector('#sheld:not(#top-settings-holder *)') || doc;
    const sharedRoot=hostWindow || globalThis;
    const shared=sharedRoot.__jinyongFifteenScripts ??= {};
    const events=typeof tavern_events==='undefined'?{}:tavern_events;
    const cleanup=[];
    let stopped=false,observer;
    function clear() {
      if (stopped) return;
      stopped=true;
      observer?.disconnect();
      for (const fn of cleanup.reverse()) fn();
    }
    function on(event,handler) {
      if (!event || stopped) return;
      const registration=eventOn(event,handler);
      cleanup.push(()=>{
        if (typeof eventRemoveListener==='function') eventRemoveListener(event,handler);
        else if (typeof registration==='function') registration();
        else registration?.stop?.();
      });
    }
    function expose(key,value) {
      shared[key]=value;
      cleanup.push(()=>{if(shared[key]===value) delete shared[key];});
    }
    if (frame && hostWindow?.MutationObserver) {
      observer=new hostWindow.MutationObserver(()=>{if (!frame.isConnected) clear();});
      observer.observe(hostWindow.document.body,{childList:true,subtree:true});
    }
    if (typeof window!=='undefined') window.addEventListener('pagehide',e=>{if (!e.persisted) clear();},{once:true});
    async function start() {
      if (needsMvu) await waitGlobalInitialized('Mvu');
      if (stopped || (frame && !frame.isConnected)) return;
      const mvu=needsMvu?Mvu:null;
      const scope=id=>({type:'message',message_id:id});
      function readRawFloor(id) {
        const target=scope(id);
        if (mvu) return mvu.getMvuData(target);
        if (typeof getVariables==='function') return getVariables(target);
        if (typeof Mvu!=='undefined') return Mvu.getMvuData(target);
        throw new Error('酒馆助手的楼层变量尚未就绪，请稍后再保存。');
      }
      function readFloor(id) {
        try {
          const row=readRawFloor(id);
          return row?.stat_data?.主角 && row.stat_data.时空?row:null;
        } catch {return null;}
      }
      function writeFloor(id,value) {
        const target=scope(id);
        if (mvu) return mvu.replaceMvuData(value,target);
        if (typeof replaceVariables==='function') return replaceVariables(value,target);
        if (typeof Mvu!=='undefined') return Mvu.replaceMvuData(value,target);
        throw new Error('酒馆助手的楼层变量尚未就绪，请稍后再保存。');
      }
      const lastMessage=()=>typeof getLastMessageId==='function'?getLastMessageId():-1;
      function latest(last=lastMessage()) {
        for (let id=last;id>=0;id--) {
          const v=readFloor(id);
          if (v) return {id,v};
        }
        return null;
      }
      await install({hostWindow,chatSurface,shared,events,mvu,on,expose,cleanup,readFloor,readRawFloor,writeFloor,lastMessage,latest});
    }
    void start().catch(error=>{clear();console.error(name,error);});
  });
}

function reviseWorldPassages(content, passages) {
  if (typeof content!=='string' || !passages) return content;
  return content.split(/(\r?\n)/).map(line=>passages.get(line) ?? line).join('');
}


runJinyongScript('金庸版本更新',env=>installCardUpdater(env,{showPreviewEntry:false}),false);