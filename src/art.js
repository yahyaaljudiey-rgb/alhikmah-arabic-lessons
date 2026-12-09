/* رسوم أصلية للوحدة ١٥ (SVG) — أسلوب مسطّح بلا خطوط خارجية، بألوان الهوية.
   الأشخاص أشكال مبسّطة محتشمة بلا ملامح وجه.
   © 2026 الأستاذ يحيى الجديعي — أكاديمية الحكمة */
const ART=(()=>{
const C={main:'#0d7a6f',mainD:'#075a52',mainS:'#dff2ee',alt:'#c95a0c',altS:'#fcebdc',leaf:'#3f8f34',leafL:'#7cbf5a',leafS:'#e6f3df',
 smog:'#7d8592',smogL:'#b9bfc8',sky:'#d9eef6',ink:'#15212b',sand:'#ead9b5',soil:'#8a5a35',sea:'#5fb3c9',seaD:'#3a8fa8',skin:'#d9a27a',skin2:'#b97f58',white:'#fff',gold:'#e9b730',fire:'#f08a24',fireL:'#ffc23d'};
const svg=(vb,body,label)=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label||''}">${body}</svg>`;
/* شعار الوحدة: قطرة ماء فيها ورقة، وخيط دخان يخرج منها */
const emblem=()=>svg('0 0 64 64',`
 <path d="M30 6C22 18 12 28 12 40a18 18 0 0 0 36 0C48 28 38 18 30 6z" fill="${C.main}"/>
 <path d="M30 22c-8 6-11 14-9 22 8-1 13-7 14-16" fill="${C.leafL}"/>
 <path d="M21 44c4-6 8-11 13-16" stroke="${C.mainD}" stroke-width="2" fill="none" stroke-linecap="round"/>
 <path d="M44 8q-4 5 0 10t0 10M52 6q-4 5 0 10t0 10" stroke="${C.alt}" stroke-width="3" fill="none" stroke-linecap="round"/>`,'شعار الوحدة ١٥');
/* شخص مبسّط: x,y = موضع القدمين؛ col لون الثوب؛ opt: cap (طاقية)، scarf (حجاب)، arm: 'up'|'down'|'point'، s مقياس */
function person(x,y,col,opt={}){const s=opt.s||1,skin=opt.dark?C.skin2:C.skin;
 const arm=opt.arm||'down';const A={down:'M-14 -46 L-20 -18',up:'M-14 -46 L-26 -74',point:'M-14 -46 L-40 -50'};const B={down:'M14 -46 L20 -18',up:'M14 -46 L24 -70',point:'M14 -46 L20 -18'};
 return `<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M-15 0 L-12 -52 Q0 -60 12 -52 L15 0 Z" fill="${col}"/>
 <path d="${A[arm]}" stroke="${col}" stroke-width="9" stroke-linecap="round"/><path d="${B[arm==='point'?'down':arm]||B.down}" stroke="${col}" stroke-width="9" stroke-linecap="round"/>
 <circle cx="0" cy="-66" r="11" fill="${skin}"/>
 ${opt.scarf?`<path d="M-13 -64 Q-13 -82 0 -82 Q13 -82 13 -64 L15 -50 Q0 -44 -15 -50 Z" fill="${opt.scarf}"/><circle cx="0" cy="-64" r="8" fill="${skin}"/>`:''}
 ${opt.cap?`<path d="M-10 -72 Q0 -82 10 -72 Z" fill="${opt.cap}"/>`:''}
 </g>`}
const tree=(x,y,s=1,col=C.leaf)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-30" width="8" height="30" rx="3" fill="${C.soil}"/><circle cx="0" cy="-44" r="20" fill="${col}"/><circle cx="-13" cy="-34" r="13" fill="${col}"/><circle cx="13" cy="-34" r="13" fill="${col}"/></g>`;
const palm=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0 Q-6 -40 2 -70 L6 -70 Q2 -40 5 0Z" fill="${C.soil}"/>${[[-40,-62],[-34,-84],[40,-64],[32,-86],[0,-94]].map(([dx,dy])=>`<path d="M4 -70 Q${dx/2} ${dy-10} ${dx} ${dy}" stroke="${C.leaf}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
const smoke=(x,y,s=1,col=C.smogL)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${col}"><circle cx="0" cy="0" r="10"/><circle cx="8" cy="-14" r="13"/><circle cx="-4" cy="-30" r="15"/><circle cx="10" cy="-46" r="17" opacity=".8"/><circle cx="-2" cy="-64" r="18" opacity=".55"/></g>`;
const flame=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C-18 -4 -20 -22 -8 -36 C-8 -26 -2 -24 0 -30 C2 -40 -2 -48 4 -58 C10 -44 22 -34 18 -14 C16 -4 8 0 0 0Z" fill="${C.fire}"/><path d="M0 0 C-8 -2 -10 -12 -4 -20 C-2 -14 2 -14 3 -20 C8 -14 10 -8 8 -4 C6 0 3 0 0 0Z" fill="${C.fireL}"/></g>`;
const deadTree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="#5a4636" stroke-width="5" stroke-linecap="round" fill="none"><path d="M0 0 V-46 M0 -28 L-14 -42 M0 -38 L12 -52 M-14 -42 L-18 -52"/></g>`;
const bag=(x,y,s=1,col='#5b6b7a')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 0 Q-16 -16 -6 -22 L-4 -28 L4 -28 L6 -22 Q16 -16 12 0Z" fill="${col}"/></g>`;
const can=(x,y,r=0,col=C.alt)=>`<rect x="${x}" y="${y}" width="9" height="14" rx="2" fill="${col}" transform="rotate(${r} ${x+4} ${y+7})"/>`;
const bottle=(x,y,r=0)=>`<g transform="rotate(${r} ${x} ${y})"><rect x="${x}" y="${y}" width="7" height="18" rx="3" fill="#9fd3e0"/><rect x="${x+2}" y="${y-4}" width="3" height="5" fill="#4a8ea3"/></g>`;
const trash=(x,y)=>can(x,y,20)+bottle(x+16,y+2,-60)+can(x+34,y+4,-15,'#5b6b7a')+bottle(x-14,y+4,30)+`<path d="M${x+46} ${y+14} l10 -6 l6 8z" fill="#e2e6ea"/>`;
const gazelle=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#c98f4f"><ellipse cx="0" cy="-22" rx="22" ry="10"/><path d="M18 -26 L28 -46 L34 -44 L26 -24Z"/><ellipse cx="32" cy="-46" rx="7" ry="5"/><path d="M30 -50 Q28 -62 22 -66 M34 -50 Q34 -62 30 -68" stroke="#6b4a2a" stroke-width="2.5" fill="none"/><rect x="-16" y="-16" width="4" height="16"/><rect x="-6" y="-16" width="4" height="16"/><rect x="8" y="-16" width="4" height="16"/><rect x="15" y="-16" width="4" height="16"/></g>`;
const fish=(x,y,s=1,col='#f2a65a')=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="12" ry="6" fill="${col}"/><path d="M10 0 L20 -6 L20 6Z" fill="${col}"/></g>`;
const plane=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0 Q-40 -8 -30 -8 L30 -8 Q44 -6 46 0 Q44 6 30 6 L-30 6 Q-40 6 -40 0Z" fill="#fff"/><path d="M-4 -6 L-18 -26 L-8 -26 L12 -6Z M-4 6 L-16 22 L-6 22 L12 6Z M-34 -6 L-40 -20 L-32 -20 L-24 -6Z" fill="${C.main}"/>${[0,1,2,3,4].map(i=>`<circle cx="${-14+i*10}" cy="-1" r="2.5" fill="${C.seaD}"/>`).join('')}</g>`;
const sun=(x,y,r=22,col=C.gold)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${col}"/>${[...Array(10)].map((_,i)=>`<rect x="-2" y="${-r-14}" width="4" height="9" rx="2" fill="${col}" transform="rotate(${i*36})"/>`).join('')}</g>`;
const factory=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-40" width="80" height="40" fill="#9aa3ad"/><path d="M-40 -40 L-20 -56 L-20 -40 L0 -56 L0 -40 L20 -56 L20 -40Z" fill="#9aa3ad"/><rect x="24" y="-90" width="12" height="50" fill="#c9cdd3"/><rect x="24" y="-80" width="12" height="6" fill="${C.alt}"/>${[0,1,2].map(i=>`<rect x="${-32+i*22}" y="-28" width="12" height="12" fill="#e9eef2"/>`).join('')}</g>`;
const cloudG=(x,y,s=1,col='#fff')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${col}"><circle cx="-18" cy="0" r="12"/><circle cx="0" cy="-8" r="16"/><circle cx="18" cy="0" r="12"/><rect x="-18" y="0" width="36" height="12"/></g>`;

/* ===== مشاهد الدروس ===== */
const S={};
/* 189: مَن يحمي البيئة ومَن يفسدها — الطائرة فوق نصفين */
S.c189=()=>svg('0 0 400 300',`
 <rect width="400" height="300" fill="${C.sky}"/>
 <rect width="200" height="300" fill="#e3e1dc"/>
 ${smoke(70,150,1.4)}${smoke(150,160,1.1,'#cfd3d8')}
 <path d="M0 210 Q100 190 200 205 L200 300 L0 300Z" fill="#b8a27a"/>
 <path d="M200 205 Q300 186 400 200 L400 300 L200 300Z" fill="#9ccf7a"/>
 ${deadTree(40,240)}${flame(64,240,1.1)}${flame(110,236,.8)}${deadTree(140,236,.8)}${trash(120,256)}
 ${tree(260,236,1)}${tree(360,230,.8,'#5aa548')}${person(305,262,C.main,{cap:'#fff',arm:'down'})}
 <path d="M318 262 l14 -16" stroke="${C.soil}" stroke-width="4"/>${tree(336,248,.35,C.leafL)}
 ${gazelle(230,282,.75)}
 ${plane(200,70,1.3)}
 <path d="M200 0 V300" stroke="#fff" stroke-width="3" stroke-dasharray="6 8" opacity=".8"/>`,'طائرة المنظمة فوق أرض تُحرق ونفايات، وأرض تُزرع ويُحمى فيها الغزال');
S.burn=()=>svg('0 0 200 150',`<rect width="200" height="150" fill="#e8e3da"/>${smoke(60,90,1.1)}${smoke(130,84,.9,'#cfd3d8')}<path d="M0 120 Q100 108 200 118 L200 150 L0 150Z" fill="#b8a27a"/>${deadTree(40,124)}${flame(70,126,1.2)}${deadTree(120,122,.9)}${flame(140,124,.9)}`,'غابة تحترق');
S.hunt=()=>svg('0 0 200 150',`<rect width="200" height="150" fill="#eef1e6"/><path d="M0 116 Q100 104 200 114 L200 150 L0 150Z" fill="#c9b98a"/>${gazelle(120,122,1)}<path d="M40 118 L40 80 M24 118 L56 80 M56 118 L24 80" stroke="#6d5a4a" stroke-width="4"/><path d="M20 120 h40" stroke="#6d5a4a" stroke-width="3"/>`,'فخّ يصطاد الحيوانات');
S.landTrash=()=>svg('0 0 200 150',`<rect width="200" height="150" fill="#eef0f2"/><path d="M0 104 Q100 92 200 102 L200 150 L0 150Z" fill="#c2b089"/>${trash(30,112)}${trash(100,118)}${bag(170,124)}${bag(80,128,.8,'#3d4b58')}`,'نفايات مُلقاة في البَرّ');
S.seaTrash=()=>svg('0 0 200 150',`<rect width="200" height="150" fill="#e6f1f4"/><path d="M0 70 Q50 62 100 70 T200 70 L200 150 L0 150Z" fill="${C.sea}"/>${bottle(40,76,70)}${can(100,74,30)}${bag(150,86,.7)}${fish(60,120,1,'#c4c9cf')}${fish(130,110,1)}<path d="M0 74 Q50 66 100 74 T200 74" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`,'نفايات مُلقاة في البحر');
S.plant=()=>svg('0 0 200 150',`<rect width="200" height="150" fill="#e8f4ef"/><path d="M0 112 Q100 100 200 110 L200 150 L0 150Z" fill="#c8a978"/><path d="M0 132 Q100 122 200 130 L200 150 L0 150Z" fill="#9ccf7a"/>${tree(150,116,.7,C.leafL)}${tree(176,112,.5,C.leaf)}${person(70,120,C.main,{cap:'#fff',arm:'point'})}${tree(34,118,.35,C.leafL)}`,'ناس يزرعون الأرض لإيقاف التصحّر');
S.protect=()=>svg('0 0 200 150',`<rect width="200" height="150" fill="#eef6e6"/><path d="M0 110 Q100 98 200 108 L200 150 L0 150Z" fill="#a9d083"/>${gazelle(130,124,1)}${gazelle(170,128,.6)}${person(50,124,C.leaf,{cap:'#fff',arm:'up'})}<path d="M86 86 q10 -16 20 0 q-10 18 -20 0z" fill="${C.alt}" opacity=".0"/>`,'ناس يحافظون على الحيوانات النادرة');
/* 190: علامات النصب — خمس ورقات على غصن */
S.c190=()=>svg('0 0 400 300',`<rect width="400" height="300" fill="#eef7f3"/><path d="M20 150 H380" stroke="${C.soil}" stroke-width="10" stroke-linecap="round"/>
 ${[['الفَتْحَة','#0d7a6f'],['الكَسْرَة','#c95a0c'],['الياء','#3f8f34'],['الألِف','#6a4fb3'],['حَذْفُ النّون','#b33a5a']].map(([t,c],i)=>{const x=340-i*70;return `<g transform="translate(${x} 146)"><path d="M0 0 C24 -10 36 -40 26 -70 C4 -58 -6 -30 0 0Z" fill="${c}"/></g><text x="${x}" y="196" font-family="NaskhL,serif" font-weight="700" font-size="16" fill="${c}" text-anchor="middle">${t}</text>`}).join('')}`,'خمس ورقات على غصن: علامات النصب الخمس');
/* 191: الأرض والحرارة */
S.c191=()=>svg('0 0 400 300',`<rect width="400" height="300" fill="#fdf1e3"/>${sun(330,62,30,'#f3a53a')}
 <circle cx="180" cy="170" r="92" fill="${C.sea}"/><path d="M120 120 q30 -20 50 0 q10 30 -20 40 q-30 0 -30 -40z M200 150 q40 -10 60 20 q-10 40 -40 40 q-30 -10 -20 -60z M150 220 q20 -10 40 10 q-20 20 -40 -10z" fill="#9ccf7a"/>
 <path d="M150 90 q-20 -30 0 -50 M180 84 q-16 -26 4 -48 M210 90 q-20 -30 0 -50" stroke="${C.alt}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
 <g transform="translate(320 120)"><rect x="-12" y="0" width="24" height="120" rx="12" fill="#fff" stroke="#c9cdd3" stroke-width="3"/><circle cx="0" cy="128" r="20" fill="#e2452f"/><rect x="-6" y="30" width="12" height="96" rx="6" fill="#e2452f"/>${[0,1,2,3,4].map(i=>`<rect x="14" y="${20+i*20}" width="10" height="3" fill="#9aa3ad"/>`).join('')}</g>`,'الأرض وميزان حرارة مرتفع');
S.speakA=()=>svg('0 0 200 150',`<rect width="200" height="150" fill="#eef0f2"/><path d="M0 92 Q100 82 200 92 L200 150 L0 150Z" fill="#c2a473"/>${deadTree(150,96,.9)}${trash(20,104)}${trash(80,118)}${bag(150,126)}${trash(120,100)}${bag(40,134,.7,'#3d4b58')}`,'الصورة الأولى: أرض مليئة بالنفايات');
S.speakB=()=>svg('0 0 200 150',`<rect width="200" height="150" fill="#eaf5ee"/><path d="M0 100 Q100 90 200 100 L200 150 L0 150Z" fill="#c9b386"/>${tree(176,100,.6)}${person(60,128,C.main,{cap:'#fff',arm:'down'})}${bag(84,128,1,'#2f6fb3')}${person(126,126,C.leaf,{cap:'#fff',arm:'down'})}<path d="M140 108 L160 128" stroke="#555" stroke-width="3"/>${trash(160,128)}`,'الصورة الثانية: شباب ينظّفون الأرض');
/* 192: وسائل المحافظة — يدان تغرسان فسيلة، وقطرة ماء */
S.c192=()=>svg('0 0 400 300',`<rect width="400" height="300" fill="#e8f4ef"/><path d="M0 236 Q200 214 400 232 L400 300 L0 300Z" fill="#c8a978"/>
 ${palm(150,240,1.15)}${tree(300,236,.9,C.leafL)}${tree(350,240,.6)}
 ${person(90,262,C.main,{cap:'#fff',arm:'point',s:1.15})}<path d="M122 236 q8 -14 20 -8" stroke="${C.soil}" stroke-width="4" fill="none"/>
 <path d="M240 60 C228 78 220 90 220 102 a20 20 0 0 0 40 0 C260 90 252 78 240 60Z" fill="${C.sea}"/>
 <path d="M300 40 h40 v12 h-14 v12 h-12 v-12 h-14z" fill="#9aa3ad"/><path d="M320 68 C316 74 314 78 314 82 a6 6 0 0 0 12 0 C326 78 324 74 320 68Z" fill="${C.sea}"/>`,'يد تغرس فسيلة نخل، وقطرة ماء');
S.drop=()=>svg('0 0 200 150',`<rect width="200" height="150" fill="#e6f1f4"/><path d="M80 30 h50 v14 h-18 v16 h-14 v-16 h-18z" fill="#9aa3ad"/><path d="M105 70 C99 80 96 86 96 92 a9 9 0 0 0 18 0 C114 86 111 80 105 70Z" fill="${C.sea}"/><path d="M70 120 h70 l-8 24 h-54z" fill="#fff" stroke="#c9cdd3" stroke-width="3"/><path d="M76 128 h58" stroke="${C.sea}" stroke-width="6"/>`,'صنبور يقطر في إناء: لا إسراف');
/* 193: علامات الجزم — مِقَصّ التقليم */
S.c193=()=>svg('0 0 400 300',`<rect width="400" height="300" fill="#f3f7ef"/>
 <path d="M40 220 Q200 180 360 200" stroke="${C.soil}" stroke-width="9" fill="none" stroke-linecap="round"/>
 ${[[90,206,C.alt,'حَذْفُ حَرْفِ العِلَّة'],[200,192,'#b33a5a','حَذْفُ النّون'],[310,198,C.main,'السُّكون']].map(([x,y,c,t])=>`<g transform="translate(${x} ${y})"><path d="M0 0 C26 -8 40 -36 30 -62 C6 -52 -6 -26 0 0Z" fill="${c}"/><text x="0" y="52" font-family="NaskhL,serif" font-weight="700" font-size="18" fill="${c}" text-anchor="middle">${t}</text></g>`).join('')}
 <g transform="translate(200 80) rotate(-20)"><circle cx="-26" cy="20" r="12" fill="none" stroke="${C.ink}" stroke-width="6"/><circle cx="26" cy="20" r="12" fill="none" stroke="${C.ink}" stroke-width="6"/><path d="M-18 12 L30 -40 M18 12 L-30 -40" stroke="#9aa3ad" stroke-width="7" stroke-linecap="round"/></g>`,'مقصّ تقليم فوق ثلاث ورقات: علامات الجزم الثلاث');
/* 194: كراسة وقلم */
S.c194=()=>svg('0 0 400 300',`<rect width="400" height="300" fill="#eef5f3"/>
 <g transform="translate(200 160) rotate(-6)"><rect x="-130" y="-100" width="260" height="190" rx="10" fill="#fff" stroke="${C.line||'#d5e2de'}" stroke-width="3"/>${[...Array(7)].map((_,i)=>`<path d="M-110 ${-66+i*24} H110" stroke="#d5e2de" stroke-width="2"/>`).join('')}<path d="M-110 -66 H40 M-110 -42 H80 M-110 -18 H10" stroke="${C.main}" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="40" r="34" fill="${C.sea}"/><path d="M62 30 q14 -12 26 0 q4 16 -10 20 q-16 -2 -16 -20z" fill="#9ccf7a"/></g>
 <g transform="translate(300 90) rotate(40)"><rect x="-6" y="-70" width="12" height="110" rx="3" fill="${C.alt}"/><path d="M-6 40 L0 58 L6 40Z" fill="${C.ink}"/></g>`,'كراسة فيها كتابة عن الأرض، وقلم');
/* 195: قلم القصب والدواة */
S.c195=()=>svg('0 0 400 300',`<rect width="400" height="300" fill="#f7f4ec"/>
 <path d="M80 200 h240" stroke="#e0d8c4" stroke-width="2"/><text x="200" y="170" font-family="ArefRuqaa,serif" font-size="58" fill="${C.ink}" text-anchor="middle">إنَّ السَّفينَةَ</text>
 <g transform="translate(320 220)"><path d="M-30 0 h60 l-6 40 h-48z" fill="${C.ink}"/><ellipse cx="0" cy="0" rx="30" ry="8" fill="#2c3a46"/></g>
 <g transform="translate(300 160) rotate(30)"><rect x="-5" y="-110" width="10" height="120" rx="4" fill="#c79a5b"/><path d="M-5 10 L0 26 L5 10Z" fill="#5a3f22"/></g>`,'قلم قصب ودواة وكتابة بخط الرقعة');
return {C,emblem,person,tree,S,svg};
})();
