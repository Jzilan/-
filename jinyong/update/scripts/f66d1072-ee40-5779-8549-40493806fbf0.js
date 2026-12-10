function installOfficeHandbook({shared,expose,cleanup}) {
  let chat=null, visible=false;
  function set(nextChat,nextVisible) {
    if (chat===nextChat && visible===nextVisible) return;
    chat=nextChat;visible=nextVisible;
    shared.refreshStatus?.();
  }
  expose('officeHandbook',{set,available:id=>visible && id===chat});
  const saved=shared.currentOffice?.();
  set(saved?.chat ?? null,!!saved?.routes.官途开启);
  cleanup.push(()=>set(null,false));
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


runJinyongScript('金庸官途·官署手札',installOfficeHandbook,false);