/* رسوم الوحدة ١٢ «الشباب» — درجات صاعدة وشمس مشرقة؛ أشخاص مبسّطون محتشمون بلا ملامح.
   © 2026 الأستاذ يحيى الجديعي — أكاديمية الحكمة */
(()=>{
const {svg,person,tree}=ART;
const K={b:'#1d5fbf',bD:'#14468f',bS:'#e3edfb',c:'#c4462c',cS:'#fbe7e1',g:'#2a8a55',sun:'#f0b429',ink:'#141c2b',wall:'#f6efe4',grey:'#c9d0db',sky:'#eaf2fd'};
const steps=(x,y,n,w,h,col)=>[...Array(n)].map((_,i)=>`<rect x="${x+i*w}" y="${y-(i+1)*h}" width="${w}" height="${(i+1)*h}" fill="${col}" opacity="${.45+i*.11}"/>`).join('');
const sun=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${K.sun}"/>${[...Array(10)].map((_,i)=>`<rect x="-2.5" y="${-r-14}" width="5" height="10" rx="2.5" fill="${K.sun}" transform="rotate(${i*36})"/>`).join('')}</g>`;
ART.emblem=()=>svg('0 0 64 64',`${sun(17,17,7)}${steps(14,60,4,12,10,K.b)}`,'شعار الوحدة ١٢');
const S=ART.S;
/* مراحل العمر: طفل، مراهق، شاب، رجل، شيخ */
S.ages=()=>svg('0 0 400 300',`<rect width="400" height="300" fill="${K.sky}"/>${sun(340,60,26)}${steps(20,280,5,72,38,K.b)}
 ${[[56,.55,'#7fb2ea',{}],[128,.72,K.c,{cap:'#fff'}],[200,.9,K.g,{cap:'#fff',arm:'up'}],[272,1,K.bD,{cap:'#fff'}],[344,.95,'#8a8f99',{cap:'#fff'}]].map(([x,s,col,o],i)=>person(x,280-(i+1)*38,col,{...o,s})).join('')}
 <path d="M344 ${280-5*38} l14 -4 v40" stroke="#6b4a2a" stroke-width="3" fill="none" opacity="0"/>`,'درجات العمر: من الطفولة إلى الشيخوخة');
S.c144=()=>svg('0 0 400 300',`<rect width="400" height="300" fill="${K.wall}"/><rect x="0" y="230" width="400" height="70" fill="#e6dccb"/>
 <rect x="40" y="70" width="120" height="90" rx="6" fill="${K.sky}" stroke="${K.grey}" stroke-width="4"/>${sun(120,100,12)}
 ${person(160,250,'#8a8f99',{cap:'#fff',s:1.25})}${person(260,250,K.b,{cap:'#fff',s:1.1,arm:'point'})}
 <g transform="translate(300 90)"><rect x="-60" y="-30" width="120" height="50" rx="16" fill="#fff" stroke="${K.b}" stroke-width="3"/><path d="M-20 20 l-10 18 l26 -18" fill="#fff" stroke="${K.b}" stroke-width="3"/><text y="4" font-family="NaskhL,serif" font-weight="700" font-size="20" fill="${K.bD}" text-anchor="middle">لِماذا؟</text></g>`,'شاب يسأل وجدّه يستمع: حوار بين جيلين');
S.c145=()=>svg('0 0 400 300',`<rect width="400" height="300" fill="${K.sky}"/>
 <text x="270" y="170" font-family="AmiriL,serif" font-weight="700" font-size="110" fill="${K.c}" text-anchor="middle">دْ</text><text x="140" y="170" font-family="AmiriL,serif" font-weight="700" font-size="110" fill="${K.b}" text-anchor="middle">دَ</text>
 <path d="M220 200 Q200 240 175 205" stroke="${K.g}" stroke-width="6" fill="none" marker-end=""/><path d="M175 205 l4 14 l10 -10z" fill="${K.g}"/>
 <text x="200" y="270" font-family="AmiriL,serif" font-weight="700" font-size="46" fill="${K.ink}" text-anchor="middle">قَدْ دَخَلَ = قَدَّخَلَ</text>`,'حرفان مثلان يلتقيان فيصيران حرفًا مشدّدًا');
S.c146=()=>svg('0 0 400 300',`<rect width="400" height="300" fill="#f4f6fb"/>
 ${[['يَدْعو','و',90],['يَرْمي','ي',200],['يَسْعى','ى',310]].map(([w,l,x],i)=>`<g transform="translate(${x} 130)"><rect x="-52" y="-40" width="104" height="70" rx="12" fill="#fff" stroke="${K.b}" stroke-width="3"/><text y="12" font-family="AmiriL,serif" font-weight="700" font-size="40" fill="${K.ink}" text-anchor="middle">${w}</text><text x="-30" y="${110}" font-family="AmiriL,serif" font-weight="700" font-size="38" fill="${K.c}" text-anchor="middle" opacity=".8">${l}</text><path d="M-30 46 v22" stroke="${K.c}" stroke-width="3" stroke-dasharray="4 4"/></g>`).join('')}
 <text x="200" y="50" font-family="NaskhL,serif" font-weight="700" font-size="24" fill="${K.bD}" text-anchor="middle">لَمْ … ← يَسْقُطُ حَرْفُ العِلَّة</text>`,'حرف العلة يسقط من آخر المضارع المجزوم');
})();
