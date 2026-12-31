"""Build the offline catalogue and spreadsheet exports from the PV timeline."""
import csv
import hashlib
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
pv = root / 'pv'
dest = root / 'archive'
dest.mkdir(exist_ok=True)
chapters = [(0, '追星'), (240, '夜行与登台'), (461, '大 Solo'), (643, '返场'), (723, '递星与尾奏')]


def tc(frame):
    secs, ff = divmod(frame, 24)
    return f'{secs//60:02}:{secs%60:02}:{ff:02}'


def read(name):
    return (pv / name).read_text(encoding='utf-8')


def export(name, rows):
    with (dest / name).open('w', encoding='utf-8-sig', newline='') as stream:
        writer = csv.DictWriter(stream, fieldnames=rows[0], lineterminator='\n')
        writer.writeheader()
        writer.writerows(rows)


def poster(first, last):
    if first == 820*8:
        return first + 80
    mid = (first+last)//2
    centers = [(s+e)//2 for s, e, _ in cues if first <= s < last]
    if centers and not any(s+12 < mid < e-6 for s, e, _ in cues):
        return min(centers, key=lambda f: abs(f-mid))
    return mid


def component(beat):
    if 468 <= beat < 643:
        return 'Solo'
    if 240 <= beat < 461 or 643 <= beat < 820:
        return 'SequenceV7'
    return 'Shot'


raw = read('src/cues.ts').split('=', 1)[1].strip().rstrip(';')
cues = json.loads(re.sub(r',\s*\]', ']', raw))
rows = [row.split('|') for row in read('shots.txt').splitlines()]
assert rows[0][0] == '0' and rows[-1][0] == '840'
assert all(0 <= a < z <= 6720 for a, z, _ in cues)
shots = []
for idx, ((start, title, key, note), (stop, *_)) in enumerate(zip(rows, rows[1:]), 1):
    beat = int(start)
    section = max(i for i, (first, _) in enumerate(chapters) if beat >= first)
    a, z = beat*8, int(stop)*8
    assert a < z, title
    captions = [txt for s, e, txt in cues if s < z and e > a]
    shots.append(dict(id=idx, chapter=chapters[section][1], title=title, key=key,
                      tcIn=tc(a), tcOut=tc(z), beatIn=beat, beats=(z-a)//8, frameIn=a,
                      frameOut=z, poster=poster(a, z), image=f'frames/{idx:02}.jpg',
                      note=note, lyrics=' ／ '.join(captions), component=component(beat)))
export('shots.csv', shots)
export('cues.csv', [dict(id=i, tcIn=tc(s), tcOut=tc(e), frameIn=s, frameOut=e, text=t)
                    for i, (s, e, t) in enumerate(cues, 1)])
gallery = [
    ('art/cover.jpg', '唱片封面', '仰头侧脸定稿，4000 × 4000，RGB，72 dpi，无字。'),
    ('art/stride.jpg', '跑步动作表', '16 个连续姿态，按行从左向右读。'),
    ('art/compare.jpg', 'V8 色阶对照', '每行左为早期画面，右为统一蓝白剪影后的处理。'),
    ('art/performance.jpg', 'V12 演奏特写', '表情、落键、拨片、指弹与鼓槌的检查样张。'),
    ('art/frets.png', '品丝修订', '检查琴颈两侧的收束和弦、品丝之间的关系。'),
    ('portraits', '仰头与合掌', '透明原画。左为侧脸，右为闭眼正面。'),
    ('poses', '站立与腾空', '站立、跨步、支撑、腾空。跨步姿势用于关节分层。'),
    ('hand', '向星伸手', '透明原画。白昼与夜景共用同一只手的轮廓。'),
    ('v7/city', '夜行入城', '城市、鞋尖、路口、车窗。第 21、24–26 镜。'),
    ('v7/rise', '向光推门', '瞳孔、阶梯、推门、抬头。阶梯为早期构图。'),
    ('v7/roof', '天台的风', '天台、松手、合眼、回望。第 34、36、37、47 镜。'),
    ('v7/stage', '第一次站上舞台', '场馆、歌唱、跃起、递光。跃起为早期构图。'),
    ('v7/call', '观众的回应', '递麦、灯海、背影、嘴唇。第 106–109 镜。'),
    ('v7/coda', '伸向观众', '照片、接星、举拳、递星。举拳为早期构图。'),
    ('v11', 'V11 机位修订', '前三格用于第 33、41、119 镜。右下为过渡稿。'),
    ('solo/lead', '主音吉他习作', '过程稿。后续版本将演奏表情调整为专注与微笑。'),
    ('solo/rhythm', '节奏组', '右上为俯视鼓组。其余保留作构图记录。'),
    ('solo/detail', '按弦与键盘', '右下为高音区手部。独立动画另见 Hands.tsx。'),
    ('solo/concert', 'V12 乐手', '眼神、键盘、鼓组、贝斯，留住眼睫与唇线。'),
    ('solo/guitar', 'V12 吉他', '近景、半身、左手、闭眼独奏。右上已修正品丝。'),
]
assets = []
for i, (key, name, note) in enumerate(gallery):
    file = key if key.startswith('art/') else f'pv/public/{key}.png'
    data = (root / file).read_bytes()
    assets.append(dict(title=name, category='封面与过程' if i < 5 else '原画',
                       image=file, note=note, size=len(data), sha256=hashlib.sha256(data).hexdigest()))
export('materials.csv', assets)
library = dict(chapters=[label for _, label in chapters], shots=shots, assets=assets)
(dest / 'data.js').write_text('window.library = ' + json.dumps(library, ensure_ascii=False,
                                indent=2) + ';\n', encoding='utf-8')
print(f'{len(shots)} shots / {len(cues)} cues / {len(assets)} art files')
