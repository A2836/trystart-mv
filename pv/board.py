from pathlib import Path
rows=[x.split('|') for x in Path('shots.txt').read_text().splitlines()]
def tc(b):
 s,f=divmod(int(b)*8,24)
 return '%02d:%02d:%02d'%(s//60,s%60,f)
out=['# TryStart　／　把星递给你','Tryband Feat.洛天依　·　动态分镜 12 · 4K UHD　·　180 BPM　·　24 fps　·　每拍 8 帧　·　时间码为分:秒:帧','天依追星穿过夜城，经楼梯登上天台，站到聚光灯下。第 49–105 镜为大 Solo。返场时灯海回应她的歌声，她将一路追寻的星递给观众。','歌词时间以同目录 TryStart.srt 为准，表中镜名仅用于定位。出点为下一镜第一帧，演奏动作仅作表演示意。','|镜号|入点|出点|段落 / 提示|动作和转场|','|---|---|---|---|---|']
for i,((b,n,k,d),(e,*_)) in enumerate(zip(rows,rows[1:]),1):
 out.append(f'|{i:02}|{tc(b)}|{tc(e)}|{n}|{d}|')
Path('../分镜.md').write_text('\n\n'.join(out[:4])+'\n\n'+'\n'.join(out[4:]))
code="""import {Composition,Sequence,Html5Audio,staticFile,getInputProps} from 'remotion';
import {Shot} from './Shot';
import {SequenceV7} from './SequenceV7';
import {Solo} from './Solo';
export const MyComposition=()=> <Composition id="MyComp" width={3840} height={2160} fps={24} durationInFrames={6720} component={Film}/>;
const Film=()=> <>
{getInputProps()?.withAudio === true && <Html5Audio src={staticFile('song.mp3')}/>}
"""
for i,((b,n,k,d),(e,*_)) in enumerate(zip(rows,rows[1:]),1):
 kind='Solo' if 468<=int(b)<643 else 'SequenceV7' if 240<=int(b)<461 or 643<=int(b)<820 else 'Shot'
 code+=f'<Sequence name="{i:02} {n}" from={{{int(b)*8}}} durationInFrames={{{(int(e)-int(b))*8}}}><{kind} k="{k}" b={{{b}}}/></Sequence>\n'
Path('src/Composition.tsx').write_text(code.replace(' from={0}', '')+'</>')
