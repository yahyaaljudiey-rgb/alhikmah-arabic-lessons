import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
src=sys.argv[1]
raw=subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
a=np.frombuffer(raw,dtype=np.float32)
m=WhisperModel('Zoont/faster-whisper-large-v3-turbo-int8-ct2',device='cpu',compute_type='int8',cpu_threads=2)
segs,_=m.transcribe(a,language='ar',beam_size=1,word_timestamps=False)
for s in segs: print(f"{s.start:.1f}\t{s.end:.1f}\t{s.text.strip()}",flush=True)
