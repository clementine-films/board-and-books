/* The Grove · Shot List Sequencer · linked script lines (lined script).
   A shot's linked lines: shot.ln = [{a, b, t:[...]}]: a..b index the scene's script lines (non-blank lines of
   SCRIPTS[sc].text, slugline = 0); t keeps their text so the link can be found again after a script revision.
   SEQ.lnh[sc] = the script text the scene's links were last matched against (a short hash).
   In the shot panel: click a line (Shift-click to extend) or drag across lines, then "Link selected lines".
   Brackets show every shot's coverage of the scene; the open shot's is orange. Links feed split-strip eighths. */
(function(){
  'use strict';
  let pick=null;          // {id, sc, a, b} lines picked in the open shot's script, not linked yet
  let lastSel=null;       // the shot whose script was last drawn (scroll to its lines when a new shot opens)
  const hash=s=>{let h=5381;s=String(s||'');for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)+'.'+s.length};
  const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();

  // the scene's script as lines, each with its screenplay role (slug, character, parenthetical, dialogue, action)
  function lines(sc){const txt=(SCRIPTS[sc]||{}).text||'';const out=[];let dlg=false;
    for(const raw of txt.split('\n')){const l=raw.trim();if(!l){dlg=false;continue}
      let k='act';
      if(!out.length)k='slug';
      else if(/^[A-Z][A-Z0-9 .'’()\-#]+$/.test(l)&&l.length<34&&!/^(INT|EXT)[.\s]/.test(l)){k='chr';dlg=true}
      else if(dlg&&/^\(.*\)$/.test(l))k='par';
      else if(dlg){k='dlg'}
      else if(/^(INT|EXT|I\/E)[.\s]/.test(l))k='slug';
      out.push({t:l,k})}
    return out}
  // printed weight of each line, for dividing a scene's eighths (wrapped lines at screenplay widths)
  function weights(sc){return lines(sc).map(L=>{const w=L.k==='dlg'?35:L.k==='par'?25:L.k==='chr'?99:60;return Math.max(1,Math.ceil(L.t.length/w))+(L.k==='chr'||L.k==='par'?0:1)})}

  // find a link again after the script changed: each stored line is matched to the new script (same words, or
  // mostly the same words), in order and near where it was; the link spans what was found. Nothing found = gone.
  function sim(a,b){const A=new Set(norm(a).split(' ')),B=new Set(norm(b).split(' '));if(!A.size||!B.size)return 0;let n=0;A.forEach(w=>{if(B.has(w))n++});return n/Math.max(A.size,B.size)}
  function refind(r,L){const N=L.map(x=>norm(x.t));
    if(r.t&&r.b<L.length&&r.t.every((t,j)=>N[r.a+j]===norm(t)))return {a:r.a,b:r.b};
    const found=[];let from=0;
    for(let j=0;j<(r.t||[]).length;j++){const want=norm(r.t[j]);if(!want)continue;let best=-1,bd=1e9;
      for(let i=from;i<N.length;i++){if(N[i]!==want)continue;const d=Math.abs(i-(r.a+j));if(d<bd){bd=d;best=i}}
      if(best<0){let bs=0.6;for(let i=from;i<N.length;i++){const s=sim(r.t[j],L[i].t);if(s>bs||(s===bs&&best>=0&&Math.abs(i-(r.a+j))<Math.abs(best-(r.a+j)))){bs=s;best=i}}}
      if(best>=0){found.push(best);from=best}}
    if(!found.length)return null;
    // keep the run of found lines that sits together (a stray match far away isn't part of this link)
    const span=Math.max(3,(r.t||[]).length*2);let g=[found[0]],bestG=g;
    for(let i=1;i<found.length;i++){if(found[i]-found[i-1]<=span)g.push(found[i]);else{if(g.length>bestG.length)bestG=g;g=[found[i]]}}
    if(g.length>bestG.length)bestG=g;
    return {a:Math.min(...bestG),b:Math.max(...bestG)}}
  function sync(){if(!SEQ)return false;SEQ.lnh=SEQ.lnh||{};let changed=false;
    for(const sh of Object.values(SEQ.shots)){if(!sh.ln||!sh.ln.length)continue;const sc=sh.sc;const h=hash((SCRIPTS[sc]||{}).text);
      if(SEQ.lnh[sc]===h)continue;const L=lines(sc);
      const keep=[];for(const r of sh.ln){const f=L.length?refind(r,L):null;if(!f)continue;keep.push({a:f.a,b:f.b,t:L.slice(f.a,f.b+1).map(x=>x.t)})}
      sh.ln=merge(keep);changed=true}
    for(const sc in SCRIPTS){const h=hash(SCRIPTS[sc].text);if(SEQ.lnh[sc]!==h&&Object.values(SEQ.shots).some(x=>String(x.sc)===String(sc)&&x.ln&&x.ln.length)){SEQ.lnh[sc]=h;changed=true}}
    for(const sc in SEQ.lnh)if(!SCRIPTS[sc]){delete SEQ.lnh[sc];changed=true}
    return changed}
  function merge(rs){const s=rs.slice().sort((x,y)=>x.a-y.a);const out=[];for(const r of s){const p=out[out.length-1];
      if(p&&r.a<=p.b+1){if(r.b>p.b){p.t=p.t.concat(r.t.slice(p.b-r.a+1));p.b=r.b}}else out.push({a:r.a,b:r.b,t:r.t.slice()})}return out}
  // the lines a shot covers (a Set of line numbers)
  function covers(sh){const S0=new Set();for(const r of sh.ln||[])for(let i=r.a;i<=r.b;i++)S0.add(i);return S0}

  // bracket lanes: each shot with links in the scene gets a lane; shots whose lines don't overlap share one
  function lanes(sc){const shots=seqShots().filter(x=>String(x.sc)===String(sc)&&x.ln&&x.ln.length);const lane=[];const items=[];
    for(const x of shots){const lo=Math.min(...x.ln.map(r=>r.a)),hi=Math.max(...x.ln.map(r=>r.b));let k=0;
      while(lane[k]&&lane[k].some(([a,b])=>!(hi<a-1||lo>b+1)))k++;(lane[k]=lane[k]||[]).push([lo,hi]);items.push({x,k})}
    return {items,n:lane.length}}

  // the scene's script with lined-script brackets. o.cur = the open shot, o.inter = clickable lines (shot panel)
  // o.from / o.to: only those lines (a printed page); brackets running past the window stay open at that edge
  function linedHTML(sc,o){o=o||{};const L=lines(sc);if(!L.length)return '';const {items,n}=lanes(sc);
    const pk=o.inter&&pick&&pick.id===o.cur&&String(pick.sc)===String(sc)?pick:null;const f=o.from||0,t=o.to!=null?o.to:L.length-1;
    // o.colors: each shot its own color, shared by its bracket and the numbers of the lines it covers
    // (a line covered by several shots takes the color of the shot covering the fewest lines)
    const PAL=['#bd5103','#1f5fa8','#2e7d32','#7b1fa2','#c62828','#00796b','#6d4c41','#ad1457','#283593','#827717'];
    const colOf={};if(o.colors)items.forEach(({x},j)=>colOf[x.id]=PAL[j%PAL.length]);
    const numCol=i=>{if(!o.colors)return '';let best=null,bl=1e9;for(const {x} of items)for(const r of x.ln)if(i>=r.a&&i<=r.b&&r.b-r.a<bl){bl=r.b-r.a;best=x}return best?`;color:${colOf[best.id]}`:''};
    let h=`<div class="lnd${o.print?' pr':''}" style="grid-template-columns:${o.print?'44px':'24px'} minmax(0,1fr)${n?` repeat(${n},${o.print?'34px':'22px'})`:''}">`;
    L.forEach((ln,i)=>{if(i<f||i>t)return;const on=pk&&i>=pk.a&&i<=pk.b;const row=i-f+1;
      h+=`<div class="lnn" style="grid-row:${row}${numCol(i)}">${i+1}</div><div class="lnt k-${ln.k}${on?' pk':''}"${o.inter?` data-ln="${i}"`:''} style="grid-row:${row}">${esc(ln.t)}</div>`});
    for(const {x,k} of items)for(const r of x.ln){if(r.b<f||r.a>t)continue;const cur=x.id===o.cur;const lab=o.label?o.label(x):x.sh;
      const a=Math.max(r.a,f)-f+1,b=Math.min(r.b,t)-f+2;const cls=`lnb${cur?' on':''}${r.a<f?' ot':''}${r.b>t?' ob':''}`;
      h+=o.inter?`<button type="button" class="${cls}" style="grid-row:${a}/${b};grid-column:${3+k}" onclick="seqSel='${x.id}';render()" aria-label="Shot ${esc(x.sc)}${esc(x.sh)}, lines ${r.a+1} to ${r.b+1}"><span>${esc(lab)}</span></button>`
        :`<div class="${cls}" style="grid-row:${a}/${b};grid-column:${3+k}${colOf[x.id]?`;--lc:${colOf[x.id]}`:''}"><span>${esc(lab)}</span></div>`}
    return h+`</div>`}
  window.linedHTML=linedHTML;

  const rangeTxt=r=>r.a===r.b?`Line ${r.a+1}`:`Lines ${r.a+1}–${r.b+1}`;
  // the Script section of the shot panel
  function panelHTML(x){const L=lines(x.sc);if(!L.length)return '';const pk=pick&&pick.id===x.id&&String(pick.sc)===String(x.sc)?pick:null;
    const mine=(x.ln||[]);
    return `<div class="sec lnsec"><div class="lnhd"><h3>Script</h3>
      <button type="button" class="btn sm ${pk?'or':'idle'}" onclick="lnLink()">Link selected lines</button></div>
      ${pk?`<div class="lnpk">${rangeTxt(pk)} selected<button type="button" onclick="lnClear()">Clear</button></div>`:''}
      <div class="lnbox" id="lnbox" onmousedown="lnDown(event)" onmouseup="lnUp(event)">${linedHTML(x.sc,{cur:x.id,inter:true})}</div>
      ${mine.length?`<div class="lnlist">${mine.map((r,i)=>`<div class="lnli"><b>${rangeTxt(r)}</b><span>${esc(r.t[0]||'')}${r.t.length>1?' … '+esc(r.t[r.t.length-1]):''}</span><button type="button" onclick="lnUnlink('${x.id}',${i})">Unlink</button></div>`).join('')}</div>`:''}</div>`}
  window.lnPanelHTML=panelHTML;

  // picking lines: click, Shift-click, or drag across lines
  let downAt=null;
  const lineOf=n=>{while(n&&n!==document.body){if(n.dataset&&n.dataset.ln!=null)return +n.dataset.ln;n=n.parentNode}return null};
  window.lnDown=e=>{downAt=lineOf(e.target)};
  window.lnUp=e=>{const x=SEQ.shots[seqSel];if(!x)return;const sel=window.getSelection();let a=null,b=null;
    if(sel&&!sel.isCollapsed){a=lineOf(sel.anchorNode);b=lineOf(sel.focusNode);if(a==null)a=downAt;if(b==null)b=lineOf(e.target)}
    else{const i=lineOf(e.target);if(i==null)return;
      if(e.shiftKey&&pick&&pick.id===x.id){a=Math.min(pick.a,i);b=Math.max(pick.b,i)}
      else if(pick&&pick.id===x.id&&pick.a===i&&pick.b===i){pick=null;render();return}
      else{a=i;b=i}}
    if(a==null||b==null)return;if(sel)try{sel.removeAllRanges()}catch(_){}
    pick={id:x.id,sc:x.sc,a:Math.min(a,b),b:Math.max(a,b)};render()};
  window.lnClear=()=>{pick=null;render()};
  window.lnLink=()=>{const x=SEQ.shots[seqSel];if(!x)return;if(!pick||pick.id!==x.id){toast('Click a line in the script, or drag across lines, then link them');return}const L=lines(x.sc);
    x.ln=merge((x.ln||[]).concat([{a:pick.a,b:pick.b,t:L.slice(pick.a,pick.b+1).map(l=>l.t)}]));
    SEQ.lnh=SEQ.lnh||{};SEQ.lnh[x.sc]=hash((SCRIPTS[x.sc]||{}).text);pick=null;render()};
  window.lnUnlink=(id,i)=>{const x=SEQ.shots[id];if(!x||!x.ln)return;x.ln.splice(i,1);render()};
  window.GroveLined={lines,weights,covers,sync,hash};

  const css=`
.lnsec .lnhd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px}.lnsec .lnhd h3{margin:0}
.lnsec .lnhd .btn.idle{background:#fff;color:#111;border:1.5px solid #111}
.lnpk{display:flex;align-items:center;gap:10px;font:900 12px Lato,sans-serif;color:#bd5103;margin:-2px 0 6px}
.lnpk button,.lnli button{background:none;border:0;padding:0;font:900 12px Lato,sans-serif;color:#bd5103;cursor:pointer}
.lnbox{position:relative;background:#fffdf8;border:1px solid #d6cdbb;padding:10px 8px 10px 4px;max-height:420px;overflow:auto;user-select:text}
.lnd{display:grid;column-gap:6px;row-gap:0;align-items:start;font:12px/1.45 "Courier New",monospace;color:#000}
.lnn{grid-column:1;text-align:right;font:700 10px Lato,sans-serif;line-height:calc(12px * 1.45);padding-top:1px;color:#111;user-select:none}
.lnt{grid-column:2;padding:1px 4px 5px;cursor:text;white-space:pre-wrap;word-break:break-word}
.lnsec .lnt{cursor:pointer}.lnsec .lnt:hover{background:#fbefe2}
.lnt.k-slug{font-weight:700;text-transform:uppercase}.lnt.k-chr{padding-left:34%;padding-bottom:0}.lnt.k-par{padding-left:26%;padding-bottom:0}.lnt.k-dlg{padding-left:16%;padding-right:10%}
.lnt.pk,.lnsec .lnt.pk:hover{background:#fbd9bc}
.lnb{position:relative;margin:0;padding:0;border:0;background:none;cursor:pointer;justify-self:center;width:18px;min-height:18px;display:block;align-self:stretch}
.lnb::before{content:"";position:absolute;left:50%;top:15px;bottom:2px;border-left:2.5px solid #111;transform:translateX(-50%)}
.lnb::after{content:"";position:absolute;left:3px;right:3px;bottom:0;border-bottom:2.5px solid #111}
.lnb span{position:absolute;top:0;left:50%;transform:translateX(-50%);font:900 10.5px/14px Lato,sans-serif;color:#111;white-space:nowrap;background:#fffdf8;padding:0 1px}
.lnb.on::before,.lnb.on::after{border-color:#bd5103}.lnb.on span{color:#bd5103}
.lnb:hover::before,.lnb:hover::after{border-color:#bd5103}
.lnlist{margin-top:8px;display:flex;flex-direction:column;gap:4px}
.lnli{display:flex;gap:8px;align-items:baseline;font-size:12px}.lnli b{white-space:nowrap}.lnli span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lnd.pr{font-size:11pt;line-height:1.35}.lnd.pr .lnn{font-size:8pt;line-height:calc(11pt * 1.35)}.lnd.pr .lnb{width:32px}.lnd.pr .lnb span{font-size:8.5pt;background:#fff}
.lnd.pr{column-gap:10px}.lnd.pr .lnn{padding-right:6px}.lnd.pr .lnb::before,.lnd.pr .lnb::after{border-color:var(--lc,#111)}.lnd.pr .lnb span{color:var(--lc,#111)}.lnd.pr .lnb.ob::after{display:none}.lnd.pr .lnb.ob::before{bottom:0}.lnd.pr .lnb.ot span::after{content:" ↓"}
@media print{.lnbox{max-height:none;overflow:visible;border:0;background:none}}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  // keep the script box where it was across redraws; scroll to the open shot's lines when a shot is opened.
  // Links are matched again whenever a scene's script changes (a new revision from Script Desk or an import).
  const _r=render;render=function(){const box=document.getElementById('lnbox');const top=box?box.scrollTop:null;
    if(typeof PROD!=='undefined'&&PROD&&!SCN&&sync()){}
    if(pick&&(!SEQ.shots[pick.id]||pick.id!==seqSel))pick=null;
    _r();const nb=document.getElementById('lnbox');if(!nb)return;
    if(lastSel!==seqSel){lastSel=seqSel;const on=nb.querySelector('.lnb.on');if(on)nb.scrollTop=Math.max(0,on.offsetTop-30);else nb.scrollTop=0}
    else if(top!=null)nb.scrollTop=top};
})();
