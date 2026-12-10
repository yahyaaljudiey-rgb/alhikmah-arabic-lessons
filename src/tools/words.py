import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
src,s0,e0=sys.argv[1],float(sys.argv[2]),float(sys.argv[3])
raw=subprocess.run(['ffmpeg','-v','error','-ss',str(s0),'-to',str(e0),'-i',src,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
a=np.frombuffer(raw,dtype=np.float32)
m=WhisperModel('Zoont/faster-whisper-large-v3-turbo-int8-ct2',device='cpu',compute_type='int8',cpu_threads=2)
segs,_=m.transcribe(a,language='ar',beam_size=5,word_timestamps=True,initial_prompt=sys.argv[4] if len(sys.argv)>4 else None)
for s in segs:
    for w in s.words: print(f"{w.start+s0:.2f}\t{w.end+s0:.2f}\t{w.probability:.2f}\t{w.word.strip()}")
