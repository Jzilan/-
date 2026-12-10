const JINYONG_CAREER_TEMPLATES = [{"name":"官途·仕宦设定","content":"\u003c官途·仕宦设定>\n以本楼时空、实际效忠的政权和已定身份推演仕途。同处一部作品也可能分属不同朝廷。官位写实际职掌，官阶写受任者在该年、该政权制度下的品秩。行品制时写明正、从及该制度确有的上、下等次，采用其他秩序时沿用当地相应的等级称谓。任命或现行制度可确定品秩时写出完整等级。宋代差遣与寄禄官分别核对，以「知某县事」这样的差遣单独入档时，品秩待考。\n初入官途可为应选之士、候补之人或已有官身者。师友引见、荐书、应试、军功和考课各有适用身份与时机。写清眼前能争取什么、须由谁举荐或核准。任命须在剧情中生效，许诺与传闻只形成机会。\n职权随实授职掌和辖区而定。中央官以政权国号标明全国范围。地方官的辖区从本政权国家以下实际存在的最大一级写至本职所辖，省、路、府、州、县、镇按当时隶属择用。出巡所到、办公官署和负责地区分别记述。\n上下级只记直接统属者。已知姓名者以人物志同一姓名入册，初识时只记已经获知的姓名、身份和任职关系。归档人物沿用原名。只知官名时记官名，待姓名明了再补记。调任时交代交印、赴任和隶属变更，罢免或辞任生效后卸下现职。武学、门派、私人交情与官场任命各按其事实发展。\n\u003c/官途·仕宦设定>","enabled":false,"strategy":{"type":"constant"},"position":{"type":"after_character_definition","order":12},"recursion":{"prevent_incoming":true,"prevent_outgoing":true}},{"name":"[mvu_update]官途·变量更新规则","content":"官途变量更新规则\n本楼 /官途开启 为「是」时，根据开局已明示的任命或本轮已经生效的任免维护 /官途。沿用本卡唯一的 JSONPatch 提交。\n/官途/官位名称 与 /官途/官阶 都是文本。前者填实际受任的职名，后者只填当时所属政权的品秩。能定到几品就写全，如「正七品」「从八品」，制度另分上下时保留完整称谓。采用其他秩序时写其可考的本制等第。职名、爵号、俸额或单独一个寄禄阶名均不足以代替可考的品秩。旧档只有阶名时，在能核实其年代及品秩的那一轮订正。品秩无据暂留空。候任者可先写 /官途/晋升途径。\n/官途/负责地区 是文本。地方官以「／」按最大适用行政层级写到本职辖地，层数随时代与实际职权而定。中央官直接写所属国号，例如「大宋」。\n/官途/直属上级 填人物志所用姓名，/官途/直属上级官名 填职名。/官途/隶属部门 写任职机关，/官途/办公地点 写官署或驻所，/官途/办公地点简介 写其职能与环境。\n/官途/直属下级 是数组，每人一项，格式为 {\"姓名\":\"…\",\"下级官名\":\"…\"}。新增用 add 到 /官途/直属下级/-，调动按行 replace 或 remove。上下级姓名与 /人物 或 /人物归档 的键完全一致。新得知姓名时在同轮为此人 add /人物/\u003c姓名>，只填写已知的姓名、职名和关系，是否在场照实判定。已有人物沿用旧档，重名用本局能区分二人的称谓作为稳定档名。仅有官名的上司或属官将姓名留空。\n升迁、调任时同步核实官阶、辖区、部门、办公地点及上下级。辞任或罢免生效后清空现职及统属，可保留下一步晋升途径。临时赴京只更新行程，谈话中的提名只更新途径。入仕路线由玩家的路线选择决定。","enabled":false,"strategy":{"type":"constant"},"position":{"type":"before_character_definition","order":9997},"recursion":{"prevent_incoming":true,"prevent_outgoing":true}}];
const JINYONG_CAREER_REVISIONS = {"官途·仕宦设定":[["以本楼时空、实际效忠的政权和已定身份推演仕途。同处一部作品也可能分属不同朝廷。称职名、品秩、官署和辖区时，以该政权当时的制度及本局已发生的任命为据。","以本楼时空、实际效忠的政权和已定身份推演仕途。同处一部作品也可能分属不同朝廷。官位写实际职掌，官阶写受任者在该年、该政权制度下的品秩。行品制时写明正、从及该制度确有的上、下等次，采用其他秩序时沿用当地相应的等级称谓。任命或现行制度可确定品秩时写出完整等级。宋代差遣与寄禄官分别核对，以「知某县事」这样的差遣单独入档时，品秩待考。"],["上下级只记直接统属者。知道官名而未见其人可以先记官名。调任时交代交印、赴任和隶属变更，罢免或辞任生效后卸下现职。武学、门派、私人交情与官场任命各按其事实发展。","上下级只记直接统属者。已知姓名者以人物志同一姓名入册，初识时只记已经获知的姓名、身份和任职关系。归档人物沿用原名。只知官名时记官名，待姓名明了再补记。调任时交代交印、赴任和隶属变更，罢免或辞任生效后卸下现职。武学、门派、私人交情与官场任命各按其事实发展。"]],"[mvu_update]官途·变量更新规则":[["/官途/官位名称 与 /官途/官阶 是文本，分别写正式职名及当时官阶、品秩。暂未授官留空，可先写 /官途/晋升途径，记下一步可争取的选授、考课或荐举及其条件。","/官途/官位名称 与 /官途/官阶 都是文本。前者填实际受任的职名，后者只填当时所属政权的品秩。能定到几品就写全，如「正七品」「从八品」，制度另分上下时保留完整称谓。采用其他秩序时写其可考的本制等第。职名、爵号、俸额或单独一个寄禄阶名均不足以代替可考的品秩。旧档只有阶名时，在能核实其年代及品秩的那一轮订正。品秩无据暂留空。候任者可先写 /官途/晋升途径。"],["/官途/直属上级、/官途/直属上级官名 分别写姓名、职名。/官途/隶属部门 写任职机关，/官途/办公地点 写官署或驻所，/官途/办公地点简介 写其职能与环境。","/官途/直属上级 填人物志所用姓名，/官途/直属上级官名 填职名。/官途/隶属部门 写任职机关，/官途/办公地点 写官署或驻所，/官途/办公地点简介 写其职能与环境。"],["/官途/直属下级 是数组，每人一项，格式为 {\"姓名\":\"…\",\"下级官名\":\"…\"}。任命新下属用 add 到 /官途/直属下级/-，已列属官调动按对应行 replace 或 remove。只知职名可把姓名留空。","/官途/直属下级 是数组，每人一项，格式为 {\"姓名\":\"…\",\"下级官名\":\"…\"}。新增用 add 到 /官途/直属下级/-，调动按行 replace 或 remove。上下级姓名与 /人物 或 /人物归档 的键完全一致。新得知姓名时在同轮为此人 add /人物/\u003c姓名>，只填写已知的姓名、职名和关系，是否在场照实判定。已有人物沿用旧档，重名用本局能区分二人的称谓作为稳定档名。仅有官名的上司或属官将姓名留空。"]]};

// 开局的直接写楼、MVU 提交与变量编辑器都以同一份已写入的快照为准。
function installCareer({hostWindow,mvu,on,events,cleanup,shared,expose}) {
  const context=()=>hostWindow?.SillyTavern?.getContext?.();
  const revisions=new Map(Object.entries(JINYONG_CAREER_REVISIONS).map(([name,lines])=>[name,new Map(lines)]));
  const revise=(name,content)=>reviseWorldPassages(content,revisions.get(name));
  let committed=null, pending=Promise.resolve(), queued=null, stopped=false, timer, lastWarning='';
  const getId=ctx=>ctx?.getCurrentChatId?.() ?? ctx?.chatId ?? '';
  function read() {
    const ctx=context(), chat=getId(ctx);
    if (!chat) return null;
    const actor=ctx.characters?.[ctx.characterId]?.avatar || '';
    let stat;
    for (let i=ctx.chat.length-1;i>=0;i--) {
      const msg=ctx.chat[i], data=msg?.variables?.[msg.swipe_id ?? 0]?.stat_data;
      if (data?.主角 && data.时空) {stat=data;break;}
    }
    const flag=stat?.官途开启 ?? '否';
    const owner=JSON.stringify([actor,chat]);
    const book=typeof getChatWorldbookName==='function'?getChatWorldbookName('current'):null;
    return {owner,chat,actor,flag,book,data:flag==='是'?JSON.stringify(stat?.官途 ?? {}):''};
  }
  function same(a,b) {return a?.owner===b?.owner && a?.flag===b?.flag && a?.book===b?.book;}
  function publish(state) {
    committed=state;
    shared.officeHandbook?.set(state?.chat ?? null,state?.flag==='是');
  }
  expose('currentOffice',()=>committed);
  async function apply(next,externalGuard) {
    function guard() {
      externalGuard?.();
      const live=read();
      if (stopped || live?.owner!==next.owner || live.flag!==next.flag) throw new Error('聊天或路途已经切换。');
    }
    guard();
    if (!['是','否'].includes(next.flag)) throw new Error('官途开启须填写「是」或「否」。');
    const active=next.flag==='是';
    let book=next.book;
    if (!book && active) {
      // 用固定长度的聊天标识命名，让中断的建书可以重试。绑定前再次核对当前聊天。
      const bytes=new TextEncoder().encode(next.owner);
      let hash=2166136261;
      for (const byte of bytes) hash=Math.imul(hash^byte,16777619)>>>0;
      const proposed='金庸官途 '+String(next.chat).replace(/[<>:"/\\\\|?*]/g,'').slice(-32)+' '+hash.toString(16);
      if (!getWorldbookNames().includes(proposed)) await createWorldbook(proposed,[]);
      guard();
      book=getChatWorldbookName('current') || proposed;
      if (!getChatWorldbookName('current')) await rebindChatWorldbook('current',book);
    }
    if (book) {
      guard();
      const binding=()=>{guard();if (getChatWorldbookName('current')!==book) throw new Error('聊天世界书已切换。');};
      binding();
      const primary=typeof getCharWorldbookNames==='function'?getCharWorldbookNames('current')?.primary:null;
      let sources=JINYONG_CAREER_TEMPLATES;
      if (active && primary && getWorldbookNames().includes(primary)) {
        const main=await getWorldbook(primary);
        sources=sources.map(t=>({...t,content:revise(t.name,main.find(e=>e.name===t.name && !e.extra?.jinyongCareerOwner)?.content ?? t.content)}));
      }
      function patch(rows) {
        binding();
        let changed=false;
        const owned=new Set(), sourceByName=new Map(sources.map(t=>[t.name,t]));
        const nextRows=rows.map(row=>{
          if (row.extra?.jinyongCareerOwner!==next.owner || !sourceByName.has(row.name)) return row;
          owned.add(row.name);
          const content=active?revise(row.name,row.content):row.content;
          if (row.enabled===active && row.content===content) return row;
          changed=true;return {...row,enabled:active,content};
        });
        if (active) for (const t of sources) {
          if (owned.has(t.name)) continue;
          // 同一本聊天世界书可以被手工绑定给两局。过滤条件只取本局当前回复的最新有效楼层。
          const ownerTest='chatId === '+JSON.stringify(next.chat)+' && (SillyTavern.characters?.[SillyTavern.characterId]?.avatar || "") === '+JSON.stringify(next.actor);
          const floorTest='SillyTavern.chat.map(m=>m.variables?.[m.swipe_id ?? 0]?.stat_data).findLast(s=>s?.主角 && s?.时空)?.官途开启 === "是"';
          nextRows.push({...t,enabled:true,content:'@@if '+ownerTest+' && '+floorTest+'\n'+t.content,
            extra:{jinyongCareerOwner:next.owner}});
          changed=true;
        }
        return changed?nextRows:rows;
      }
      const before=await getWorldbook(book);
      if (patch(before)!==before) await updateWorldbookWith(book,patch,{render:'debounced'});
      binding();
    }
    guard();publish({...next,book});lastWarning='';
  }
  function sync(externalGuard) {
    const next=read();
    if (!next) {if (committed) publish(null);return Promise.resolve();}
    if (!queued && same(next,committed)) {
      externalGuard?.();
      if (next.data!==committed.data) {committed=next;shared.refreshStatus?.();}
      return Promise.resolve();
    }
    if (!externalGuard && same(next,queued) && queued) return pending;
    queued=next;
    const run=pending.catch(()=>{}).then(()=>apply(next,externalGuard));
    pending=run.finally(()=>{if (queued===next) queued=null;});
    return pending;
  }
  function observe() {
    if (stopped) return;
    return sync().catch(error=>{
      if (!stopped && error.message!=='聊天或路途已经切换。' && lastWarning!==error.message) {
        lastWarning=error.message;console.warn('金庸官途',error);
      }
    });
  }
  expose('syncCareer',sync);
  function later() {clearTimeout(timer);timer=setTimeout(observe,50);}
  for (const key of ['CHAT_CHANGED','MESSAGE_SWIPED','MESSAGE_DELETED','MESSAGE_EDITED','MESSAGE_RECEIVED','GENERATION_ENDED']) on(events[key],later);
  on(events.GENERATION_AFTER_COMMANDS,observe);
  function watchMvu(api) {
    if (stopped || !api?.events) return;
    on(api.events.VARIABLE_INITIALIZED,later);on(api.events.VARIABLE_UPDATE_ENDED,later);
  }
  if (mvu || typeof Mvu!=='undefined') watchMvu(mvu || Mvu);
  else if (typeof waitGlobalInitialized==='function') void waitGlobalInitialized('Mvu').then(()=>watchMvu(Mvu)).catch(()=>{});
  // 助手的楼层变量编辑器直接存盘，没有 MVU 更新事件。
  const poll=hostWindow?.setInterval?.(observe,850);
  cleanup.push(()=>{stopped=true;clearTimeout(timer);hostWindow?.clearInterval?.(poll);publish(null);});
  return observe();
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


runJinyongScript('金庸官途·任官',installCareer,false);