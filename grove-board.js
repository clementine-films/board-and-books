/* The Grove · Schedule and Shot List Sequencer on shared records.
   The two tools are the same program (index.html) showing different pages. Both read and write one production's
   shared records through GroveData, so a scene, day, cast member or location is one record that every tool uses.
     scene~N, script~N, day~N, cast~N, loc~N, el~N, board, link   area 'base' (every tool reads them)
     sched, ver~id                                                 area 'sched' (Schedule only)
     shot~id, seq                                                  area 'seq' (Sequencer only)
   Saving compares each record with what was last sent and writes only the ones that changed. */
(function(){
  'use strict';
  const enc=k=>encodeURIComponent(String(k)).replace(/\./g,'%2E');
  const TOOLNAV={
    sched:[['Prepare',['Setup','Scene Data','Elements']],['Schedule',['Schedule','Versions & History']],['Check',['Rules & Validation']],['Share',['Print & Reports']],['Design',['Strip Colors','Layouts']]],
    seq:[['Shots',['Shot List','Day Shooting Order']],['Totals',['Scene Totals']],['Setup',['Lighting Key','Timing']]]};
  const FIRST={sched:'Schedule',seq:'Shot List'};
  let H=null,TOOL=null,last=new Map(),offRemote=null,remoteT=0;

  function toRecs(st,prod){const R=new Map();const add=(id,t,ar,w,d)=>R.set(id,{t,ar,w,d});const B=['sched','seq'];
    for(const k in st.S||{})add('scene~'+enc(k),'scene','base',B,{k,s:st.S[k]});
    for(const k in st.SCRIPTS||{})add('script~'+enc(k),'script','base',B,{k,s:st.SCRIPTS[k]});
    for(const k in st.DAYS||{})add('day~'+enc(k),'day','base',B,{k,s:st.DAYS[k]});
    for(const k in st.CAST||{})add('cast~'+enc(k),'cast','base',['sched','seq','people'],{k,s:st.CAST[k]});
    for(const k in st.LOCS||{})add('loc~'+enc(k),'loc','base',['sched','loc'],{k,s:st.LOCS[k]});
    for(const k in st.EL||{})add('el~'+enc(k),'el','base',['sched','needs'],{k,s:st.EL[k]});
    add('board','board','base',B,{BOARD:st.BOARD||{},BONE:st.BONE||[]});
    add('sched','sched','sched',['sched'],{P:st.P,RULES:st.RULES||[],SC:st.SC,ECATS:st.ECATS});
    const SQ=Object.assign({},st.SEQ||{});const shots=SQ.shots||{};delete SQ.shots;
    for(const k in shots)add('shot~'+enc(k),'shot','seq',['seq'],{k,s:shots[k]});
    add('seq','seq','seq',['seq'],SQ);
    add('link','link','base',B,{sd:(prod&&prod.sd)||null});
    for(const v of (prod&&prod.versions)||[])add('ver~'+enc(v.id),'ver','sched',['sched'],v);
    return R}

  function fromRecs(){const st=emptyState();const one={};let days=false;
    st.S={};st.SCRIPTS={};st.CAST={};st.LOCS={};st.EL={};const shots={};const vers=[];
    for(const r of H.all()){const d=r.d||{};switch(r.t){
      case 'scene':st.S[d.k]=d.s;break;case 'script':st.SCRIPTS[d.k]=d.s;break;
      case 'day':if(!days){st.DAYS={};days=true}st.DAYS[d.k]=d.s;break;
      case 'cast':st.CAST[d.k]=d.s;break;case 'loc':st.LOCS[d.k]=d.s;break;case 'el':st.EL[d.k]=d.s;break;
      case 'shot':shots[d.k]=d.s;break;case 'ver':vers.push(d);break;default:one[r.t]=d}}
    if(one.board){st.BOARD=one.board.BOARD||{};st.BONE=one.board.BONE||[]}
    if(days)for(const k in st.DAYS)if(!st.BOARD[k])st.BOARD[k]=freshDay();
    if(one.sched){st.P=one.sched.P||st.P;st.RULES=one.sched.RULES||[];st.SC=one.sched.SC||st.SC;st.ECATS=one.sched.ECATS||st.ECATS}
    st.SEQ=Object.assign(seqDefault(),one.seq||{},{shots});
    const sd=one.link&&one.link.sd||null;st.sd=sd;
    const prod={id:H.id,title:H.doc.title||'Untitled production',created:H.doc.created||Date.now(),updated:Date.now(),sd,
      versions:vers.sort((a,b)=>(b.at||0)-(a.at||0))};
    return {prod,st}}

  // compare with what was last sent; send only the records that changed
  function push(){if(!H||!PROD)return;const R=toRecs(snapState(),PROD);let n=0;
    for(const [id,o] of R){const j=JSON.stringify(o.d);if(last.get(id)===j)continue;if(H.put(id,o)){last.set(id,j);n++;H.started(o.ar)}}
    for(const id of [...last.keys()])if(!R.has(id)){if(H.remove(id))n++;last.delete(id)}
    if(n){setSave(navigator.onLine?'Saving…':'Saved on this device');if(window.GroveTeam)GroveTeam.changed(H)}}
  function remember(){if(!H||!PROD)return;const k='g.where';let o={};try{o=JSON.parse(localStorage.getItem(k)||'{}')}catch(e){}
    o[H.id]={tool:TOOL,page};try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}}
  function where(pid){try{return JSON.parse(localStorage.getItem('g.where')||'{}')[pid]||null}catch(e){return null}}

  function applyRemote(){clearTimeout(remoteT);if(!H||!PROD)return;if(SCN){remoteT=setTimeout(applyRemote,2000);return}
    push();const {prod,st}=fromRecs();PROD.sd=prod.sd;PROD.versions=prod.versions;PROD.title=prod.title;
    undoBusy=true;try{setData(st)}finally{undoBusy=false}
    last=new Map([...toRecs(snapState(),PROD)].map(([id,o])=>[id,JSON.stringify(o.d)]));try{curSnap=dataSnap()}catch(e){}
    render()}

  // ---- the Board program's save and open, now on shared records
  saveNow=function(){if(!PROD||!H)return;push();remember()};
  saveSoon=function(){if(!PROD||!H)return;clearTimeout(saveT);saveT=setTimeout(saveNow,500)};
  pushAcct=async function(){};
  openById=function(id){if(window.GroveShell)GroveShell.open(id)};
  goHome=function(){if(window.GroveShell)GroveShell.home();else leave()};
  {const _go=go;go=function(p){_go(p);remember()}}
  // the side menu shows only this tool's pages
  {const _r=render;render=function(){if(TOOL){NAV.length=0;TOOLNAV[TOOL].forEach(x=>NAV.push(x))}_r();if(window.GroveShell&&PROD)GroveShell.toolChrome()}}

  // open one of the two tools on an open production
  function show(h,tool,pg){const same=H===h&&PROD;H=h;TOOL=tool;
    if(!offRemote||!same){if(offRemote)offRemote();offRemote=H.on((ids,src)=>{
      if(src==='local'){setSave(H.pending()?'Saving…':'Saved');return}
      if(ids.some(i=>i[0]!=='$')){clearTimeout(remoteT);remoteT=setTimeout(applyRemote,300)}})}
    if(!same){const rec=fromRecs();openProd(rec);last=new Map([...toRecs(snapState(),PROD)].map(([id,o])=>[id,JSON.stringify(o.d)]))}
    else document.querySelector('.wrap').hidden=false;
    page=pg||FIRST[tool];if(tool==='sched'&&page==='Schedule'&&!Object.keys(S).length)page='Scene Data';
    render();remember();setSave(H.pending()?'Saving…':'Saved')}
  async function leave(){if(PROD){saveNow();if(H)await H.flush()}if(offRemote){offRemote();offRemote=null}
    if(SCN){try{scnSync();setData(JSON.parse(WORK))}catch(e){}SCN=null;WORK=null}
    PROD=null;TOOL=null;last=new Map();try{closeAdj&&closeAdj()}catch(e){}
    document.querySelector('.wrap').hidden=true;const t=document.querySelector('.top');if(t)t.hidden=true;H=null}
  // fill a new production's records from a whole state (the sample)
  function seed(h,st,prod){const R=toRecs(st,prod||{});for(const [id,o] of R)h.put(id,o);return h.flush()}

  // one shoot day's Day Schedule as plain HTML (for a shared document). Uses the open tool's data when this production
  // is open in it, otherwise reads the production's records for a moment and puts the tool's data back.
  function dayHTML(h,d){const cur=H===h&&PROD;let old=null,H0=H;
    if(!cur){old=snapState();H=h;setData(fromRecs().st);H=H0}
    let out='';try{applyCal();const E=evaluate(BOARD);if(!E.L[d])return '';const k=dsDay;dsDay=+d;out=dsHTML(E);dsDay=k}
    finally{if(!cur)setData(old)}
    const div=document.createElement('div');div.innerHTML=out;div.querySelectorAll('.dstop,button,select,input,script').forEach(x=>x.remove());
    div.querySelectorAll('[onclick],[onchange],[oninput]').forEach(x=>{x.removeAttribute('onclick');x.removeAttribute('onchange');x.removeAttribute('oninput')});
    return div.innerHTML}
  window.GroveBoard={show,leave,seed,where,dayHTML,tool:()=>TOOL,handle:()=>H,
    // Script Desk link for a production that was just created
    linkScriptDesk(id){const b={querySelector:()=>({})};return sdPick(id,0,b)}};
})();
