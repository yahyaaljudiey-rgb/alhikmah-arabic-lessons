/* محرّك دروس الوحدة ١٥ — شرائح، نقاط، تدريبات بتغذية فورية، مزامنة الصوت.
   © 2026 الأستاذ يحيى الجديعي — أكاديمية الحكمة */
const U=(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const AR=n=>Number(n).toLocaleString('ar-EG');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let score=0;const done=new Set();
function addScore(d){score+=d;const el=$('#score');if(el)el.textContent=(el.dataset.i||'🌱')+' '+AR(score)}
/* ---------- الشرائح ---------- */
let S=[],cur=0,onGo=[];
function dots(){const d=$('#dots');if(!d)return;d.innerHTML=S.map((s,i)=>`<button type="button" class="${i===cur?'on':''} ${done.has(i)?'done':''}" data-i="${i}" title="${s.dataset.t}" aria-label="${s.dataset.t}">${AR(i+1)}</button>`).join('');
 $$('button',d).forEach(b=>b.onclick=()=>go(+b.dataset.i))}
function go(i){cur=Math.max(0,Math.min(S.length-1,i));S.forEach((s,k)=>s.classList.toggle('on',k===cur));
 if(!S[cur].hasAttribute('data-ex')&&!S[cur].querySelector('[data-ex]'))done.add(cur);dots();$('#pos').textContent=S[cur].dataset.t;
 $('#prev').disabled=cur===0;$('#nxt').disabled=cur===S.length-1;window.scrollTo({top:0});
 $$('audio').forEach(a=>{if(!S[cur].contains(a))a.pause()});onGo.forEach(f=>f(cur,S[cur]))}
function init(){S=$$('.slide');$('#prev').onclick=()=>go(cur-1);$('#nxt').onclick=()=>go(cur+1);
 document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,[contenteditable]'))return;if(e.key==='ArrowLeft')go(cur+1);if(e.key==='ArrowRight')go(cur-1)});
 $$('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));go(0)}
function markDone(slideEl){const i=S.indexOf(slideEl);if(i>=0){done.add(i);dots()}}
/* ---------- تدريب متعدد الخطوات ----------
 item = {q:html, steps:[{ask, choices:[...], a:index, r:true(خط النص)}], ok:html, note:html}
 الإجابة الصحيحة في كل خطوة تُظهر الخطوة التالية؛ الخطأ يهتز ويبقى. */
function drill(box,items,opt={}){let i=0;const sl=box.closest('.slide');const prog=opt.prog?$(opt.prog):null;const list=opt.shuffle?shuffle(items):items;
 function draw(){if(i>=list.length){if(prog)prog.style.width='100%';
   box.innerHTML=`<div class="u-card u-done"><div class="big">${opt.end||'🌳 أحْسَنْت! أتْمَمْتَ التَّدْريب.'}</div><button type="button" class="u-btn ghost" data-r>أعِدِ التَّدْريب</button></div>`;
   $('[data-r]',box).onclick=()=>{i=0;draw()};markDone(sl);opt.onEnd&&opt.onEnd();return}
  const it=list[i];if(prog)prog.style.width=(i/list.length*100)+'%';
  box.innerHTML=`<div class="u-card"><div class="u-num">${AR(i+1)} / ${AR(list.length)}</div><div class="u-q">${it.q}</div><div data-st></div><div class="u-fb" role="status" aria-live="polite"></div></div>`;
  let s=0,miss=0;const st=$('[data-st]',box),fb=$('.u-fb',box);
  function step(){if(s>=it.steps.length){fb.className='u-fb ok';fb.innerHTML=it.ok||'✔ صَحيح';addScore(miss?1:2);it.after&&it.after(box);
    const n=document.createElement('button');n.type='button';n.className='u-btn u-next';n.textContent='التّالي';n.onclick=()=>{i++;draw()};$('.u-card',box).appendChild(n);n.focus();return}
   const p=it.steps[s];const order=p.keep?p.choices.map((c,k)=>k):shuffle(p.choices.map((c,k)=>k));
   const w=document.createElement('div');w.innerHTML=`${p.ask?`<div class="u-step">${p.ask}</div>`:''}<div class="u-opts">${order.map(k=>`<button type="button" class="u-opt${p.r?' r':''}" data-k="${k}">${p.choices[k]}</button>`).join('')}</div>`;st.appendChild(w);
   $$('.u-opt',w).forEach(b=>b.onclick=()=>{if(+b.dataset.k!==p.a){b.classList.add('no');b.disabled=true;miss++;fb.className='u-fb bad';fb.innerHTML=p.hint||'حاوِلْ مَرَّةً أُخْرى 🌱';return}
    b.classList.add('yes');$$('.u-opt',w).forEach(o=>o.disabled=true);fb.textContent='';p.then&&p.then(box);s++;step()})}
  step()}
 draw()}
/* ---------- كشف إجابة نموذجية (للأسئلة المفتوحة) ---------- */
function reveal(box,items,opt={}){box.innerHTML=items.map((it,k)=>`<div class="u-card" style="margin-bottom:10px"><div class="u-q" style="text-align:start;margin:0">${AR(k+1)}. ${it.q}</div>
 <button type="button" class="u-btn ghost" data-k="${k}" aria-expanded="false">${opt.btn||'أظْهِرِ الإجابَة'}</button><div class="u-text" data-a="${k}" hidden style="margin-top:8px;color:var(--u-main-d)">${it.a}</div></div>`).join('');
 const sl=box.closest('.slide');let seen=new Set();
 $$('button[data-k]',box).forEach(b=>b.onclick=()=>{const a=$(`[data-a="${b.dataset.k}"]`,box);a.hidden=!a.hidden;b.setAttribute('aria-expanded',String(!a.hidden));b.textContent=a.hidden?(opt.btn||'أظْهِرِ الإجابَة'):'أخْفِ';
  if(!a.hidden){seen.add(b.dataset.k);if(seen.size===items.length)markDone(sl)}})}
/* ---------- الصوت المتزامن ----------
 lines: عناصر فيها data-s (بداية) و data-e (نهاية) بالثواني. */
function syncAudio(audio,lines,opt={}){let stopAt=null;
 const ready=f=>{if(audio.readyState>=1)f();else audio.addEventListener('loadedmetadata',f,{once:true})};
 audio.addEventListener('timeupdate',()=>{const t=audio.currentTime;lines.forEach(l=>l.classList.toggle('now',t>=+l.dataset.s&&t<+l.dataset.e));
  if(stopAt!==null&&t>=stopAt){audio.pause();stopAt=null}});
 audio.addEventListener('pause',()=>{if(audio.ended)lines.forEach(l=>l.classList.remove('now'))});
 lines.forEach(l=>{l.dataset.a='1';l.tabIndex=0;l.title='اضْغَطْ لِتَسْمَعَ هَذا المَقْطَع';
  const play=()=>ready(()=>{audio.currentTime=+l.dataset.s;stopAt=+l.dataset.e;audio.play().catch(()=>{})});
  l.onclick=play;l.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();play()}}});
 return {playAll:()=>ready(()=>{stopAt=null;audio.currentTime=opt.from||0;audio.play().catch(()=>{})}),
  seg:(s,e)=>ready(()=>{audio.currentTime=s;stopAt=e;audio.play().catch(()=>{})})}}
/* ---------- ترتيب الكلمات لبناء جملة ----------
 items: [{w:'الكلمة', tiles:['…'], ok:[[ترتيبات صحيحة بالفهارس]] (اختياري؛ الأصل ترتيب tiles)}] */
function order(box,items,opt={}){let i=0;const sl=box.closest('.slide');const prog=opt.prog?$(opt.prog):null;
 function draw(){if(i>=items.length){if(prog)prog.style.width='100%';box.innerHTML=`<div class="u-card u-done"><div class="big">${opt.end||'🌳 أحْسَنْت!'}</div><button type="button" class="u-btn ghost" data-r>أعِد</button></div>`;$('[data-r]',box).onclick=()=>{i=0;draw()};markDone(sl);return}
  const it=items[i];if(prog)prog.style.width=(i/items.length*100)+'%';const valid=it.ok||[it.tiles.map((_,k)=>k)];let picked=[],miss=0;
  const ord=shuffle(it.tiles.map((_,k)=>k));
  box.innerHTML=`<div class="u-card"><div class="u-num">${AR(i+1)} / ${AR(items.length)}</div>${it.w?`<div class="u-step">الكَلِمَة: <span class="u-kind" style="font-size:1.2rem">${it.w}</span></div>`:''}
   <div class="u-q" data-line style="min-height:2em;border-bottom:3px dashed var(--u-line)">&nbsp;</div><div class="u-opts" data-t>${ord.map(k=>`<button type="button" class="u-opt r" data-k="${k}">${it.tiles[k]}</button>`).join('')}</div>
   <div class="u-fb" role="status" aria-live="polite"></div><button type="button" class="u-btn ghost" data-undo style="margin-top:8px">↺ ابْدَأْ مِنْ جَديد</button></div>`;
  const line=$('[data-line]',box),fb=$('.u-fb',box);
  const render=()=>{line.innerHTML=picked.length?picked.map(k=>it.tiles[k]).join(' '):'&nbsp;'};
  $('[data-undo]',box).onclick=()=>{picked=[];render();$$('[data-t] .u-opt',box).forEach(b=>{b.disabled=false;b.classList.remove('yes','no')});fb.textContent=''};
  $$('[data-t] .u-opt',box).forEach(b=>b.onclick=()=>{const k=+b.dataset.k;const nxt=[...picked,k];
   if(!valid.some(v=>nxt.every((x,j)=>it.tiles[v[j]]===it.tiles[x]))){b.classList.add('no');miss++;fb.className='u-fb bad';fb.textContent='لَيْسَتْ هَذِهِ الكَلِمَةَ التّالِيَة';setTimeout(()=>b.classList.remove('no'),400);return}
   picked=nxt;b.disabled=true;b.classList.add('yes');fb.textContent='';render();
   if(picked.length===it.tiles.length){fb.className='u-fb ok';fb.innerHTML=it.okMsg||'✔ جُمْلَةٌ صَحيحَة';addScore(miss?1:2);$('[data-undo]',box).remove();
    const n=document.createElement('button');n.type='button';n.className='u-btn u-next';n.textContent='التّالي';n.onclick=()=>{i++;draw()};$('.u-card',box).appendChild(n);n.focus()}})}
 draw()}
return {$,$$,AR,shuffle,init,go,drill,reveal,order,syncAudio,addScore,markDone,onGo:f=>onGo.push(f),score:()=>score};
})();
