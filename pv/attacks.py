# 24 fps visual envelopes only, no pitch detection
import subprocess, numpy as np, os,json
from pathlib import Path
a=np.frombuffer(subprocess.check_output([os.environ['ff'],'-v','error','-i','public/song.mp3','-t','216','-ac','1','-ar','24000','-f','f32le','-']),dtype='<f4')
w=np.lib.stride_tricks.sliding_window_view(np.pad(a,(512,512)),1024)[::250]
sp=np.abs(np.fft.rfft(w*np.hanning(1024)))
def envelope(lo,hi):
 ix=slice(round(lo/23.4375),round(hi/23.4375))
 mag=sp[:,ix]
 flux=np.maximum(0,np.diff(mag,axis=0)).sum(axis=1).reshape(-1,4).max(axis=1)
 v=flux[460*8:644*8]
 v=np.clip((v-np.percentile(v,39))/np.percentile(v,96),0,1)
 return np.round(v,3)
d=np.stack([envelope(30,170),envelope(170,3000),envelope(3400,10900)],axis=1)
Path('src/meter.ts').write_text('export const meter:number[][]='+json.dumps(d.tolist(),separators=(',',':'))+';\n')
for i in range(0,184,8):
 print(i+460,' | '.join(''.join(' .:iX#'[round(x*5)] for x in row.reshape(-1,4).max(axis=1)) for row in d[i*8:(i+8)*8].T))
