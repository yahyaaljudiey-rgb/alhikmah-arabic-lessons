import re,sys,html,difflib
p,stt=sys.argv[1],sys.argv[2]
s=open(p,encoding='utf-8').read()
s=re.sub(r'base64,[A-Za-z0-9+/=]{200,}','',s)
def norm(s):
    s=html.unescape(re.sub(r'<[^>]+>',' ',s));s=re.sub(r'[ً-ْٰـ]','',s)
    s=re.sub('[أإآٱ]','ا',s).replace('ى','ي').replace('ة','ه').replace('ؤ','و').replace('ئ','ي')
    s=s.translate(str.maketrans('٠١٢٣٤٥٦٧٨٩','0123456789'));s=re.sub(r'[^\w\s]',' ',s)
    return s.split()
doc=norm(s);D=' '.join(doc)
for l in open(stt,encoding='utf-8'):
    a,b,t=l.rstrip('\n').split('\t')
    w=norm(t)
    if len(w)<2: continue
    if ' '.join(w) in D: continue
    # best fuzzy window
    n=len(w);best=0;bw=''
    for i in range(0,len(doc)-n+1):
        r=difflib.SequenceMatcher(None,w,doc[i:i+n]).ratio()
        if r>best: best,bw=r,' '.join(doc[i:i+n])
    print(f"{float(a):6.1f} r={best:.2f} صوت: «{' '.join(w)}»  ←  نص: «{bw}»")
