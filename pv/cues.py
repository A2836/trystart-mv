from pathlib import Path
import json
# onset and release in 180 BPM beats; a half beat is four video frames.
lines=[]
def add(offset,rows):
 for start,end,text in rows:lines.append([round(8*(offset+start)),round(8*(offset+end)),text])
add(0,[
(51,58,'在未知的航道'),(59,68.5,'迎着风和雨向前奔跑'),
(69,74,'不管有再多'),(74,81,'荆棘或嘲笑'),
(83,90,'无人在意的渺小'),(91,100.5,'内心也有希望在闪耀'),(101,109,'勇气化作歌与欢笑'),(109,114,'在这一秒')])
add(216,[(51,58,'在城市的喧闹'),(59,68.5,'迷茫如何面对无路可逃'),(69,77,'太多的焦躁与烦恼'),(77,82,'在这一秒'),
(83,90,'尝试把黑暗赶跑'),(91,100.5,'清扫脑海的乌云和困扰'),(101,109,'重新站起面对此刻'),(109,114,'不再逃')])
for offset in [0,216]:
 add(offset,[(121,130,'与天空对望着' if offset else '被困惑包围着'),(137,146,'割舍所有牵扯' if offset else '在寻找着什么'),(147,155,'或许难过　或许挫折'),(155,162.5,'不试一试怎么知道呢')])
for offset in [0,216,560]:
 add(offset,[(163,170,'在梦想的舞台'),(171,182,'要用尽全力去爱才精彩' if offset else '要用尽全力去唱才精彩'),(182,186,'在未来'),(186,193,'Have a Try'),
 (195,202,'用回忆的绚烂' if offset else '用回忆的黑白'),(203,214,'描绘渲染我们内心的节拍' if offset else '描绘内心勾勒着的情感'),
 (214,218,'在未来' if offset else '就现在'),(218,225.5,'Have a Try'),(227,234,'晴空下的你和我'),(234,239 if not offset else 245,'在等待')])
add(0,[(643,647,'就是现在吧'),(647,651.5,'大家一起唱'),(652,658,'我们的未来'),
(691,698,'在回忆的空白'),(699,710,'哪怕无人问津也有热爱'),(710,714,'就现在'),(714,718,'Have a Try'),(718,722.5,'一起来')])
lines.sort()
assert all(a<b<=c for (a,b,_),(c,_,_) in zip(lines,lines[1:]))
def tc(n):
 s,ms=divmod(round(n*1000/24),1000)
 return '00:%02d:%02d,%03d'%(s//60,s%60,ms)
Path('../TryStart.srt').write_text(''.join(f'{i}\n{tc(a)} --> {tc(b)}\n{text}\n\n' for i,(a,b,text) in enumerate(lines,1)).rstrip()+"\n")
Path('src/cues.ts').write_text('export const cues: [number, number, string][] = '+"[\n" + "".join("  " + json.dumps(item,ensure_ascii=False) + ",\n" for item in lines) + "]"+';\n')
print(len(lines))
