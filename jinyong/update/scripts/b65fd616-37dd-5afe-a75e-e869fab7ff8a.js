const JINYONG_CAREER_TEMPLATES = [{"name":"官途·仕宦设定","content":"\u003c官途·仕宦设定>\n以本楼时空、实际效忠的政权和已定身份推演仕途。同处一部作品也可能分属不同朝廷。官位写实际职掌，官阶写受任者在该年、该政权制度下的品秩。行品制时写明正、从及该制度确有的上、下等次，采用其他秩序时沿用当地相应的等级称谓。任命或现行制度可确定品秩时写出完整等级。宋代差遣与寄禄官分别核对，以「知某县事」这样的差遣单独入档时，品秩待考。\n初入官途可为应选之士、候补之人或已有官身者。师友引见、荐书、应试、军功和考课各有适用身份与时机。写清眼前能争取什么、须由谁举荐或核准。任命须在剧情中生效，许诺与传闻只形成机会。\n职权随实授职掌和辖区而定。中央官以政权国号标明全国范围。地方官的辖区从本政权国家以下实际存在的最大一级写至本职所辖，省、路、府、州、县、镇按当时隶属择用。出巡所到、办公官署和负责地区分别记述。\n上下级只记直接统属者。已知姓名者以人物志同一姓名入册，初识时只记已经获知的姓名、身份和任职关系。归档人物沿用原名。只知官名时记官名，待姓名明了再补记。调任时交代交印、赴任和隶属变更，罢免或辞任生效后卸下现职。武学、门派、私人交情与官场任命各按其事实发展。\n\u003c/官途·仕宦设定>","enabled":false,"strategy":{"type":"constant"},"position":{"type":"after_character_definition","order":12},"recursion":{"prevent_incoming":true,"prevent_outgoing":true}},{"name":"[mvu_update]官途·变量更新规则","content":"官途变量更新规则\n本楼 /官途开启 为「是」时，根据开局已明示的任命或本轮已经生效的任免维护 /官途。沿用本卡唯一的 JSONPatch 提交。\n/官途/官位名称 与 /官途/官阶 都是文本。前者填实际受任的职名，后者只填当时所属政权的品秩。能定到几品就写全，如「正七品」「从八品」，制度另分上下时保留完整称谓。采用其他秩序时写其可考的本制等第。职名、爵号、俸额或单独一个寄禄阶名均不足以代替可考的品秩。旧档只有阶名时，在能核实其年代及品秩的那一轮订正。品秩无据暂留空。候任者可先写 /官途/晋升途径。\n/官途/负责地区 是文本。地方官以「／」按最大适用行政层级写到本职辖地，层数随时代与实际职权而定。中央官直接写所属国号，例如「大宋」。\n/官途/直属上级 填人物志所用姓名，/官途/直属上级官名 填职名。/官途/隶属部门 写任职机关，/官途/办公地点 写官署或驻所，/官途/办公地点简介 写其职能与环境。\n/官途/直属下级 是数组，每人一项，格式为 {\"姓名\":\"…\",\"下级官名\":\"…\"}。新增用 add 到 /官途/直属下级/-，调动按行 replace 或 remove。上下级姓名与 /人物 或 /人物归档 的键完全一致。新得知姓名时在同轮为此人 add /人物/\u003c姓名>，只填写已知的姓名、职名和关系，是否在场照实判定。已有人物沿用旧档，重名用本局能区分二人的称谓作为稳定档名。仅有官名的上司或属官将姓名留空。\n升迁、调任时同步核实官阶、辖区、部门、办公地点及上下级。辞任或罢免生效后清空现职及统属，可保留下一步晋升途径。临时赴京只更新行程，谈话中的提名只更新途径。入仕路线由玩家的路线选择决定。","enabled":false,"strategy":{"type":"constant"},"position":{"type":"before_character_definition","order":9997},"recursion":{"prevent_incoming":true,"prevent_outgoing":true}}];
const JINYONG_CAREER_REVISIONS = {"官途·仕宦设定":[["以本楼时空、实际效忠的政权和已定身份推演仕途。同处一部作品也可能分属不同朝廷。称职名、品秩、官署和辖区时，以该政权当时的制度及本局已发生的任命为据。","以本楼时空、实际效忠的政权和已定身份推演仕途。同处一部作品也可能分属不同朝廷。官位写实际职掌，官阶写受任者在该年、该政权制度下的品秩。行品制时写明正、从及该制度确有的上、下等次，采用其他秩序时沿用当地相应的等级称谓。任命或现行制度可确定品秩时写出完整等级。宋代差遣与寄禄官分别核对，以「知某县事」这样的差遣单独入档时，品秩待考。"],["上下级只记直接统属者。知道官名而未见其人可以先记官名。调任时交代交印、赴任和隶属变更，罢免或辞任生效后卸下现职。武学、门派、私人交情与官场任命各按其事实发展。","上下级只记直接统属者。已知姓名者以人物志同一姓名入册，初识时只记已经获知的姓名、身份和任职关系。归档人物沿用原名。只知官名时记官名，待姓名明了再补记。调任时交代交印、赴任和隶属变更，罢免或辞任生效后卸下现职。武学、门派、私人交情与官场任命各按其事实发展。"]],"[mvu_update]官途·变量更新规则":[["/官途/官位名称 与 /官途/官阶 是文本，分别写正式职名及当时官阶、品秩。暂未授官留空，可先写 /官途/晋升途径，记下一步可争取的选授、考课或荐举及其条件。","/官途/官位名称 与 /官途/官阶 都是文本。前者填实际受任的职名，后者只填当时所属政权的品秩。能定到几品就写全，如「正七品」「从八品」，制度另分上下时保留完整称谓。采用其他秩序时写其可考的本制等第。职名、爵号、俸额或单独一个寄禄阶名均不足以代替可考的品秩。旧档只有阶名时，在能核实其年代及品秩的那一轮订正。品秩无据暂留空。候任者可先写 /官途/晋升途径。"],["/官途/直属上级、/官途/直属上级官名 分别写姓名、职名。/官途/隶属部门 写任职机关，/官途/办公地点 写官署或驻所，/官途/办公地点简介 写其职能与环境。","/官途/直属上级 填人物志所用姓名，/官途/直属上级官名 填职名。/官途/隶属部门 写任职机关，/官途/办公地点 写官署或驻所，/官途/办公地点简介 写其职能与环境。"],["/官途/直属下级 是数组，每人一项，格式为 {\"姓名\":\"…\",\"下级官名\":\"…\"}。任命新下属用 add 到 /官途/直属下级/-，已列属官调动按对应行 replace 或 remove。只知职名可把姓名留空。","/官途/直属下级 是数组，每人一项，格式为 {\"姓名\":\"…\",\"下级官名\":\"…\"}。新增用 add 到 /官途/直属下级/-，调动按行 replace 或 remove。上下级姓名与 /人物 或 /人物归档 的键完全一致。新得知姓名时在同轮为此人 add /人物/\u003c姓名>，只填写已知的姓名、职名和关系，是否在场照实判定。已有人物沿用旧档，重名用本局能区分二人的称谓作为稳定档名。仅有官名的上司或属官将姓名留空。"]]};
const JINYONG_ROUTE_ID = "b65fd616-37dd-5afe-a75e-e869fab7ff8a";
const JINYONG_ROUTE_BOOKS = [{"flag":"选择","name":"路途选择","content":"\u003c路途选择>\n玩家开局选一条路。此后以玩家明确参军、称帝或退出相应玩法的决定启停路途。谈论朝廷、见到军官、进入军营或拜见天子均按原有路途继续。两个开关可分别保存在同一局，已获身份与实际任命分别推演。\n本卡根变量另含 /从军、/军旅、/皇帝、/朝廷。两个开关仅接受字符串「是」「否」，旧档缺项视作「否」。按本楼唯一的 JSONPatch 提交，首次向旧档写入新根字段用 add。开启时可在同轮补齐已有事实，关闭时保存已有资料。军旅与朝廷的字段和记录见相应专用条目。\n\u003c/路途选择>","enabled":false,"strategy":{"type":"constant"},"position":{"type":"before_character_definition","order":9998},"recursion":{"prevent_incoming":true,"prevent_outgoing":true}},{"flag":"从军","name":"从军·军籍与功勋","content":"\u003c从军·军籍与功勋>\n以当前年份、政权、军营和实际委任写从军经历。投营、入籍、受职、领兵各有先后。新卒可以没有军职或部下，已经受任的人可带已有部曲开场。官名用本军当时确有的军职，如所在制度确有百夫长、千夫长或某号将军才依制填写。官阶记这一军职当时确有的品秩或本制等第。\n军籍以实际驻守、受命地区为准。隶属军营、直辖长官和所部统领各记一处。多支部伍分别记旗号、实有人数、兵种、统领、军心和服从度。补员、调拨、归建、离营均据实际交割调整。军心看部众的士气与信任，服从度看军令在本部执行的情况，两项可有不同变化。\n功勋逐件写日期、具体事迹与已经给出的奖叙。例如护送灾民归乡、救护伤员、清点军粮补发欠饷。荐举、考核、空缺与正式任命分别书写，提名本身不改变军阶。\n\u003c/从军·军籍与功勋>","enabled":false,"strategy":{"type":"constant"},"position":{"type":"after_character_definition","order":13},"recursion":{"prevent_incoming":true,"prevent_outgoing":true}},{"flag":"从军","name":"[mvu_update]从军·变量更新规则","content":"\u003c从军·变量更新规则>\n/从军 为「是」时维护 /军旅。开局根据身份补齐已确立的职务和部伍。入营未授职、没有部曲时相应留空。沿用本卡唯一的 JSONPatch。\n/军旅 的文本字段为 官名、官阶、镇守地界、直属上级、直属上级官名、晋升途径、隶属军营。官名只用军队职名，官阶依所属朝代和军制填写。晋升途径写当前可争取的考选、荐举或授职条件。\n/军旅/功勋 以每项功勋名为键，值为 {\"日期\":\"公元1199年08月15日\",\"事迹\":\"写清发生了什么和结果\",\"奖叙\":\"已颁奖叙，待核则留空\"}。同一件功勋获奖后只补该记录。\n/军旅/麾下军队 以各支部队名称为键，每支填写 {\"数量\":120,\"兵种\":\"步军\",\"统领\":\"人物志档名\",\"军心\":65,\"服从度\":72}。数量为非负整数，每支独立维护。军心与服从度范围各为 0 至 100。未查明数目填 null，确认为零写 0。移交、改编同一批人时核对旧记录，防止重复记兵。\n直属上级与每一支统领使用 /人物 或 /人物归档 中的唯一档名。已知姓名的新人物同轮加入 /人物，填写已知军职及关系，是否在场按事实。只知职名时保留职名，姓名留空。\n\u003c/从军·变量更新规则>","enabled":false,"strategy":{"type":"constant"},"position":{"type":"before_character_definition","order":9997},"recursion":{"prevent_incoming":true,"prevent_outgoing":true}},{"flag":"皇帝","name":"皇帝·朝廷与宫闱","content":"\u003c皇帝·朝廷与宫闱>\n皇帝路线以所选时点实际统治的政权开场。开局交代国号、在用年号、已知国库和国家兵籍。尚待即位时写清所处局势，至即位生效再登记天子职掌。朝仪、官名、宫闱位次随本朝制度。国库与主角私财分账。颁行的国策须写目标、施行范围和执行结果。\n初次登基按本朝中央官署逐署编制完整名册，纳入所有在任中央正一、从一、正二、从二品官员，采用其他官制时用本朝相当层级并写实际品秩。多人同职分席登记，兼官注明，待考或出缺的席位保留。拜相、调任、罢免、补缺后重新核对。只出场几位大臣的一场朝会仍沿用全册。忠诚度依各人与皇帝的立场和经历分别更新。\n朝班由天子居首。各大臣分别记直属于谁、分管何事；把分管范围内已经确立的属官逐席接入同一名册，按真实委任逐层上溯到天子。直属御前的文武长官平列，同一上级之下按本朝品阶由高到低。官品相邻并不足以认定两人存在统属。兼领两职分席归入各自官署，调任时随职掌修正上下级。\n国中民心取百姓对政权的支持，幸福度取衣食、生计、安居状况，两项独立评估。军籍按兵种汇总实有士兵。周边政权各立一条，同样核对其领导人、民心、民生和各兵种所占人数，未知消息留待使节、国书或其他可信消息证实。\n后宫按当朝位阶登记，每位分别记相貌、家族、好感和最近相见。容貌六级依次为丑陋不堪、其貌不扬、相貌平平、清秀可人、明艳动人、国色天香。召见、问安和探病都可算实际相见。最近临幸只记人物与故事日期。贡献、往来、失约等各依本人的遭遇改变好感。\n\u003c/皇帝·朝廷与宫闱>","enabled":false,"strategy":{"type":"constant"},"position":{"type":"after_character_definition","order":14},"recursion":{"prevent_incoming":true,"prevent_outgoing":true}},{"flag":"皇帝","name":"[mvu_update]皇帝·变量更新规则","content":"\u003c皇帝·变量更新规则>\n/皇帝 为「是」时维护 /朝廷。开局按当前国号、年代和身份建完整的朝廷簿册。沿用本卡唯一的 JSONPatch。旧档尚无记录时 add /朝廷 后再改子项。数字未知用 null，明确为零用 0。\n/朝廷/国号、/朝廷/年号 为文本。民心、幸福度 各在 0 至 100 之间。国库以银两记录实存数，可含小数。收支在实际入库、支出时入账一次，宝物另册。无年号时记录本国纪年实际情况。\n/朝廷/顶层官员 以官署、官职和必要的席次组成稳定键，逐席填写 {\"姓名\":\"人物志档名\",\"官职\":\"实际职名\",\"品阶\":\"本朝品秩\",\"忠诚度\":65}。军政中央一二品大员应完整列入，含正从与多人同职；采用其他等第的政权按本制相当层级填写。出缺或姓名待核时保留官职、品阶，姓名留空，忠诚度为 null。已知身份的官员同轮入人物志。\n每席另填 直属上级席位、分管事务、品序。天子亲领的席位写 \"直属上级席位\":\"御前\"，其余精确引用同一名册中的上级席位键；分管事务写实掌的官署或职事。把这些大员直接和间接管理的已知属官也逐席录入，包括品阶较低者。多级关系逐层连接，不能自指或互指；席位更名时同步改下属的引用。旧档或未查清统属时留空，日后查实再补。品序按同一朝廷的班次填写正整数，序小在前；常规九品按正一为 1、从一为 2 依次至从九为 18，其他制度按本朝班次，无据填 null。\n/朝廷/国策 以国策名为键，值为 {\"内容\":\"已经颁行的措施\",\"施行情况\":\"现行范围与进度\"}。/朝廷/国家兵力 及每个邻国的 国家兵力 均为 {\"兵种\":{\"步军\":3200,\"骑军\":600},\"未分兵种\":200}。总兵力由脚本求和（示例为 4000 人）。只知总数时记在未分兵种，查知兵种人数后从未分类中划出，禁止重复累加。全部核清且均已分类时未分兵种填 0，只掌握部分兵种而余数不明时填 null，总数保留待核。未取得兵籍的国家各数留空。\n/朝廷/后宫 以人物志档名为键，值含 位阶、容貌、家族、好感度、最近相见。六级容貌按设定写；好感度为 0 至 100。实际见面才更新最近相见。/朝廷/最近临幸妃子 为 {\"姓名\":\"同一档名\",\"日期\":\"本卡纪年日期\"}。仅在已发生时登记。脚本以实际剧情日期结算，每连续满 30 日未相见好感减 1，同日只结算一次；疏候结算日由脚本管理，勿再人工扣同一笔。新入册从登记日起算。\n/朝廷/宝库宝物 以宝物名为键，值为 {\"数量\":1,\"说明\":\"来历、形制或功用\"}。/朝廷/周遭国家 以国名为键，值为 {\"国家民心\":null,\"国民幸福度\":null,\"国家领导人\":\"人物志档名\",\"国家兵力\":{\"兵种\":{},\"未分兵种\":null}}；两项民情均为 0 至 100。\n官员、妃子、最近临幸者及邻国领导人沿用 /人物 或 /人物归档 的键，新人物在得知姓名后同轮入档，仅填已知信息。人名可与职名分别更新；重名按本局稳定称谓区分。各项国家数据与主角人物好感分账。\n\u003c/皇帝·变量更新规则>","enabled":false,"strategy":{"type":"constant"},"position":{"type":"before_character_definition","order":9997},"recursion":{"prevent_incoming":true,"prevent_outgoing":true}}];

// 开局的直接写楼、MVU 提交与变量编辑器都以同一份已写入的快照为准。
function installCareer({hostWindow,mvu,on,events,cleanup,shared,expose}) {
  const context=()=>hostWindow?.SillyTavern?.getContext?.();
  const revisions=new Map(Object.entries(JINYONG_CAREER_REVISIONS).map(([name,lines])=>[name,new Map(lines)]));
  const revise=(name,content)=>reviseWorldPassages(content,revisions.get(name));
  let committed=null, pending=Promise.resolve(), queued=null, stopped=false, timer, lastWarning='', journalFilter;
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
    const routes={群侠:stat?.时空?.模式==='金庸群侠',官途开启:!!shared['路途官途开启'] && flag==='是',从军:!!shared['路途从军'] && stat?.从军==='是',
      皇帝:!!shared['路途皇帝'] && stat?.皇帝==='是',选择:!!stat && !!(shared['路途从军'] || shared['路途皇帝'])};
    const owner=JSON.stringify([actor,chat]);
    const book=typeof getChatWorldbookName==='function'?getChatWorldbookName('current'):null;
    const journal=routes.选择?JSON.stringify({
      从军:stat.从军==='是'?'是':'否',皇帝:stat.皇帝==='是'?'是':'否',
      ...(routes.从军?{军旅:stat.军旅 || {}}:{}),...(routes.皇帝?{朝廷:stat.朝廷 || {}}:{}),
    }):'';
    return {owner,chat,actor,flag,book,routes,signature:JSON.stringify(routes),
      journal,officeData:routes.官途开启?JSON.stringify(stat.官途):''};
  }
  function same(a,b) {return a?.owner===b?.owner && a?.signature===b?.signature && a?.book===b?.book;}
  function publish(state) {
    committed=state;
    const ctx=context(),journal=state?.journal;
    if (journal) {
      // 酒馆的文本补全和聊天补全都读取深度提示；推演时取真实楼层，避免把模板源码送入正文。
      const json=journal.replaceAll('<','\\u003c').replaceAll('>','\\u003e').replaceAll('{{','\\u007b\\u007b');
      journalFilter=()=>{
        const live=context(), stamp=live?.characters?.[live.characterId]?.data?.extensions?.jinyong_release;
        return !stopped && !!stamp?.preview && !!stamp.scripts?.includes(JINYONG_ROUTE_ID) && same(state,read());
      };
      ctx?.setExtensionPrompt?.(JINYONG_ROUTE_ID,'<路途现况>\n'+json+'\n</路途现况>',1,0,false,0,journalFilter);
    } else if(journalFilter && ctx?.extensionPrompts?.[JINYONG_ROUTE_ID]?.filter===journalFilter) {
      ctx.setExtensionPrompt(JINYONG_ROUTE_ID,'',-1,0);
      journalFilter=null;
    }
    shared.officeHandbook?.set(state?.chat ?? null,!!state?.routes.官途开启);
    shared.refreshStatus?.();
  }
  expose('currentOffice',()=>committed);
  async function apply(next,externalGuard) {
    function guard() {
      externalGuard?.();
      const live=read();
      if (stopped || live?.owner!==next.owner || live.signature!==next.signature) throw new Error('聊天或路途已经切换。');
    }
    guard();
    if (!['是','否'].includes(next.flag)) throw new Error('官途开启须填写「是」或「否」。');
    const active=Object.values(next.routes).some(Boolean);
    let book=next.book;
    if (!book && active) {
      // 用固定长度的聊天标识命名，让中断的建书可以重试。绑定前再次核对当前聊天。
      const bytes=new TextEncoder().encode(next.owner);
      let hash=2166136261;
      for (const byte of bytes) hash=Math.imul(hash^byte,16777619)>>>0;
      const proposed='金庸路途 '+String(next.chat).replace(/[<>:"/\\\\|?*]/g,'').slice(-32)+' '+hash.toString(16);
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
      let sources=[{flag:'群侠',name:'金庸群侠·本局专册',content:'此聊天接续《金庸群侠》专册。群侠当期人物、事件与已闻证词随本局读取。',strategy:{type:'constant'},position:{type:'before_character_definition',order:13},recursion:{prevent_incoming:true,prevent_outgoing:true}},...JINYONG_CAREER_TEMPLATES.map(t=>({...t,flag:'官途开启'})),...JINYONG_ROUTE_BOOKS];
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
          const enabled=next.routes[sourceByName.get(row.name).flag];
          const content=enabled?revise(row.name,row.content):row.content;
          if (row.enabled===enabled && row.content===content) return row;
          changed=true;return {...row,enabled,content};
        });
        if (active) for (const {flag,...t} of sources) {
          if (!next.routes[flag] || owned.has(t.name)) continue;
          // 同一本聊天世界书可以被手工绑定给两局。过滤条件只取本局当前回复的最新有效楼层。
          const ownerTest='chatId === '+JSON.stringify(next.chat)+' && (SillyTavern.characters?.[SillyTavern.characterId]?.avatar || "") === '+JSON.stringify(next.actor);
          const selected='SillyTavern.chat.map(m=>m.variables?.[m.swipe_id ?? 0]?.stat_data).findLast(s=>s?.主角 && s?.时空)';
          const stamp='SillyTavern.characters?.[SillyTavern.characterId]?.data?.extensions?.jinyong_release';
          const beta='('+stamp+'?.preview && '+stamp+'?.scripts?.includes('+JSON.stringify(JINYONG_ROUTE_ID)+'))';
          const floorTest=flag==='群侠'?beta+' && '+selected+'?.时空?.模式 === "金庸群侠"':flag==='选择'?beta+' && !!'+selected:
            (flag==='官途开启'?'':beta+' && ')+selected+'?.['+JSON.stringify(flag)+'] === "是"';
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
    guard();publish({...read(),book});lastWarning='';
  }
  function sync(externalGuard) {
    const next=read();
    if (!next) {if (committed) publish(null);return Promise.resolve();}
    if (!queued && same(next,committed)) {
      externalGuard?.();
      if (next.journal!==committed.journal || next.officeData!==committed.officeData) publish(next);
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


runJinyongScript('金庸路途·同步',installCareer,false);