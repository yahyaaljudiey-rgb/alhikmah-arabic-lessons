import sys,subprocess,numpy as np
src=sys.argv[1];s0,e0=float(sys.argv[2]),float(sys.argv[3])
raw=subprocess.run(['ffmpeg','-v','error','-ss',str(s0),'-to',str(e0),'-i',src,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
a=np.frombuffer(raw,dtype=np.float32)
from faster_whisper import WhisperModel
m=WhisperModel('Zoont/faster-whisper-large-v3-turbo-int8-ct2',device='cpu',compute_type='int8',cpu_threads=2)
segs,_=m.transcribe(a,language='ar',beam_size=5,word_timestamps=True,condition_on_previous_text=False)
def f0(x):
    fr=[];n=640
    for i in range(0,len(x)-n,320):
        w=x[i:i+n]*np.hanning(n)
        if np.sqrt((w**2).mean())<0.01: continue
        c=np.correlate(w,w,'full')[n-1:];lo,hi=16000//300,16000//70
        k=lo+np.argmax(c[lo:hi])
        if c[k]>0.3*c[0]: fr.append(16000/k)
    return np.median(fr) if fr else 0
for s in segs:
    x=a[int(s.start*16000):int(s.end*16000)]
    print(f"{s.start+s0:.1f}\t{s.end+s0:.1f}\tF0={f0(x):.0f}\t{s.text.strip()}")
