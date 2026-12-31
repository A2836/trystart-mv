"""Typeset the 16-page illustrated production book. All links stay relative."""
import csv
from pathlib import Path

root = Path(__file__).resolve().parents[1]
with (root/'archive/shots.csv').open(encoding='utf-8-sig') as f:
    shots = list(csv.DictReader(f))
pages = []


def fig(src, caption=''):
    if isinstance(src, int):
        src = '../' + shots[src-1]['image'] if src <= len(shots) else f'studies/{src}.jpg'
    return (f'<figure><img src="{src}" alt="{caption}">' +
            (f'<figcaption>{caption}</figcaption>' if caption else '') + '</figure>')


def row(items, n=None, css='row'):
    return f'<div class="{css}" style="--n:{n or len(items)}">' + ''.join(fig(*item) for item in items) + '</div>'


def page(label, heading, body, ref, theme=''):
    num = len(pages)+1
    title = f'<h2>{heading}</h2>' if heading else ''
    pages.append(f"""<section class="{theme}"><header><span>TryStart　 /　 制作设定集</span>
<span><b>✦</b>　{label}</span></header>{title}{body}
<footer><span>{ref}</span><span>{num:02}　/　16</span></footer></section>""")


pages.append("""<section class="start">
<img src="../art/cover.jpg" alt="洛天依仰望四芒星">
<div class="line mono"><span>MV　/　ART BOOK</span><span>EDITION　12</span></div>
<article><h1>TryStart</h1><h2>把星递给你</h2><p>音乐影像制作设定集</p></article>
<div class="bottomline mono">Tryband Feat.洛天依</div></section>""")

chapter_list = ''.join(f'<div><b class="mono">{a:03}–{z:03}</b>{shots[a-1]["chapter"]}<span class="mono">{shots[a-1]["tcIn"]}</span></div>'
                       for a,z in [(1,20),(21,48),(49,105),(106,117),(118,131)])
page('STORY　/　故事线', '', f"""
<div class="cols" style="--w:577px;margin-top:28px"><article>
<h2 style="margin-top:0">星一直领先半步</h2>
<p>耳饰上掉下一点蓝光。天依抬头，追着它穿过雨幕和夜城。第一次伸手，光从指缝漏了出去。沿着掌心的光，她走上了舞台。</p>
<p>等她终于把星捧稳，镜头才给出答案。她一直想递给的人，就在银幕这一边。</p>
<div class="chapters">{chapter_list}</div>
</article><div>{fig(4)}{fig(47)}{fig(125)}</div></div>""",
     '全长 04:40　 /　 时间码按分、秒、帧标记　 /　 24 FPS', 'night')

palette = ''.join(f'<div style="background:#{c};color:#{t}">{name}<b>#{c}</b></div>' for name,c,t in [
    ('墨蓝','121B30','FAFAF6'), ('夜景中间色','254B76','FAFAF6'), ('星光蓝','24AFF5','121B30'),
    ('浅蓝阴影','C4E0EF','121B30'), ('纸白','FAFAF6','121B30')])
page('COLOUR　/　色彩', '留下三种主色', f"""
{row([(6,'006　/　白昼，深色轮廓从纸白上跳出来。'),(20,'020　/　夜晚，白色轮廓落在深蓝里。')])}
<div class="palette">{palette}</div>
<div class="grid" style="gap:50px">
<article><h3>蓝色指路</h3><p>白天看飘带，夜里看星星。人物和底色互换明暗时，蓝色始终跟着视线走。走到舞台，它又成了台下的应援棒。</p></article>
<article><h3>让夜景有纵深</h3><p>夜城保留一层暗蓝，把远楼推到人物后面。亮场则用浅蓝留下袖口和手指的转折，让轮廓在近景里也读得清。</p></article></div>""",
     '主色取自 Ink.tsx　 /　 pigments', 'mist')

page('CHARACTER　/　角色', '', f"""
<div class="cols" style="--w:486px;margin-top:31px">
<article>{fig('../pv/public/portraits.png','原画 01　 /　 侧脸与合掌，透明底。')}
<div class="space">{fig(18,'018　/　发梢、睫毛与眼睛里的星。')}</div></article>
<article><h2 style="margin-top:0">认出天依</h2>
<p>先从 ACE AI 三视图里找出缩小后仍看得清的形状。发髻上方的两个环、向后挑起的耳翼、颈间的菱形，在纯色里也能连成一条辨认她的线索。</p>
<div class="block"><h3>侧脸留出视线</h3><p class="note">鼻尖朝右，右边的空白留给星。封面沿用这个角度，去掉片名和署名，只留下头发的轮廓与视线的落点。</p></div>
<div class="block"><h3>正面留出双手</h3><p class="note">闭眼合掌时，颈间的菱形就在两手上方。到了结尾，手掌彻底打开，蓝光占据同一条中轴。</p></div></article></div>""",
     '原画　 /　 portraits.png　 ·　 角色裁切　 /　 Tianyi.tsx')

page('MOTION　/　动作', '', f"""
<div class="cols" style="--w:395px;margin-top:26px"><article>
<div class="kicker">16 f.</div><h2>两拍跑一轮</h2>
<p>先把跨步原画分成躯干、上下臂、大腿、小腿和脚。每一帧分别给出关节角度，膝盖的位置决定脚踝从哪里开始转。</p>
<div class="block"><h3>错开八帧</h3><p class="note">右脚落地时，另一条腿正往前收。远侧肢体稍亮，摆臂与腿保持反向，剪影重叠时仍看得出前后。</p></div>
<div class="block"><h3>脚下的速度</h3><p class="note">每拍让身体起伏一次。飘带跟在身后，近处速度线先掠过，远山和风机缓慢后退。</p></div></article>
{fig('../art/stride.jpg','004　/　从左到右逐行阅读。第 9 格开始交换支撑腿。')}</div>""",
     'Stride.tsx　 /　 一轮 16 帧　 ·　 左右相差 8 帧　 ·　 约 0.67 秒', 'night')

page('CONTINUITY　/　连续镜头', '换词时，镜头继续走', f"""
{row([(731,'F0731　入镜'),(807,'F0807　前一镜末帧'),(808,'F0808　下一句起点'),(830,'F0830　顺着字弧移开')])}
<div class="cols space" style="--w:610px">
{fig(10,'010　/　字沿着声波向外展开，星还在视线的延长线上。')}
<article><h3>把两次仰头接成一次</h3>
<p>第 9 镜推向眼睛。第 10 镜换了词，摄影机沿同一条弧线继续上移，再慢慢拉远。两张几乎相同的侧脸之间，最容易露出破绽的是突然归零的速度。</p>
<p class="note">两镜共享 192 帧。后一镜从局部帧 80 继续，缩放从约 1.06 倍推到 2.08 倍，再回到起点。</p>
</article></div>""", '009–010　 /　 00:30:08 — 00:38:08　 /　 CameraV7.tsx')

page('CITY　/　空间', '从一座城，走进一只眼睛', f"""
{row([(21,'021　高空下降，先找到铁轨。'),(22,'022　跟住末班车，窗框横扫。'),(23,'023　沿信号灯向下摇。'),(24,'024　接一只鞋尖，踩碎倒影。'),(25,'025　抬高机位，路口逐渐转正。'),(27,'027　城市缩成瞳孔里的一道光。')],3)}
<p class="space">车窗、斑马线、瞳孔都能把画面一分为二。用它们接住上一镜的运动方向，第二段主歌就有了自己的路线。等眼睛闭上，下一拍只剩一个放大的「秒」字。</p>""",
     '021–028　 /　 夜行段选镜　 /　 城市与车窗来自 city.png', 'night')

page('CAMERA　/　机位', '把视点移到她的眼睛附近', f"""
<div class="cols" style="--w:497px;margin-top:12px">
<article>{fig('studies/v11.jpg','V11 机位修订原画　/　前三格进入定稿，右下为演奏过程稿。')}
<div class="space">{fig(41,'041　/　从上方拉开，双臂和星空一起进入画面。')}</div></article>
<article><h3>033　楼梯侧跟</h3><p>让栏杆斜着从身后退出。镜头跟上肩线，再顺着侧脸冲进天台的白光，观众能看到她跑向哪里。</p>
<div class="block"><h3>041　从上方迎接</h3><p>腾空时把相机移到上方。先看到笑脸，再看见张开的双臂。飘带划过画框，接到下一镜的双手。</p></div>
<div class="block"><h3>119　与观众平视</h3><p>把举拳、麦克风和笑脸收在同一幅半身像里。两边的烟花补足向上的力量。</p></div></article></div>""",
     'v11.png　 /　 取景参数见 Plates.tsx 的第 331、398、731 拍', 'mist')

page('LETTERING　/　歌词', '下一行字也有自己的走位', f"""
{row([(25,'路口　/　字块顺着车道线斜切。'),(26,'车窗　/　竖排，沿窗框往下读。'),(28,'秒针　/　最后一字放大成表盘。'),(30,'云层　/　把半句送上鸟群的轨迹。'),(40,'舞台　/　蓝色重音落在话筒前。'),(117,'起跳　/　横线随三个字一起抬升。')],3)}
<div class="grid space" style="gap:40px"><p>每句都用全曲帧号计时。镜头可以在半句中间切走，文字仍按原来的进度读下去。长音处，把空白交给声波和灯海。</p>
<p>中文用宋体和苹方交替，英文用斜体。深色底上的白字加一层柔和投影，在细线经过时保住笔画间的空隙。</p></div>""",
     '62 条歌词提示　 /　 TypeMotion.tsx　 ·　 cues.ts　 ·　 TryStart.srt')

page('PROJECTION　/　回忆', '每六帧，胶片往前走一格', f"""
<div class="wide reel">{row([(1566,),(1572,),(1578,),(1584,)])}</div>
<div class="cols space" style="--w:610px">{fig(17,'017　/　手心刚要接住星，下一格就把它带走。')}
<article><h3>在移动和停格之间</h3>
<p>前半段快速进片，后半段把一格画面留在片门里。每秒换四格，侧脸、腾空、站立轮流显影。字幕留在片孔下方，眼睛不必跟着跑。</p>
<div class="block"><p class="note">齿孔与画格同速前进。暗角固定在片门两侧，颗粒和细小抖动逐帧改变。负片偶尔翻出纸白的人形。</p></div></article></div>
""", '017　 /　 F1566 → F1572 → F1578 → F1584　 /　 Projector.tsx', 'night')

groups = [(49,51,'余响','掌心的光移到琴弦'),(52,56,'清音','拨片先走，镜头跟上'),
          (57,64,'低音','换成四弦，机位下沉'),(65,73,'键盘','沿琴键转向乐手'),
          (74,87,'齐奏','鼓槌与扫弦对切'),(88,105,'爆发','一拍一镜，再合成三屏')]
table = ''
for a,z,part,action in groups:
    duration = sum(int(s['beats']) for s in shots[a-1:z])
    table += (f'<tr><td>{part}</td><td>{shots[a-1]["tcIn"]}</td><td>{a:03}–{z:03}</td>'
              f'<td>{duration}</td><td>{z-a+1}</td><td>{duration/(z-a+1):.2f}</td><td>{action}</td></tr>')
bars = ''.join(f'<i style="flex:{s["beats"]}"></i>' for s in shots[48:105])
page('SOLO　/　剪辑', '一分钟，五十七镜', f"""
<p>第 49 镜留给人声的余响。把一颗星收进掌心，再把星尖的反光接到琴弦上。乐器逐件加入，单镜的平均长度从七拍缩到两拍以内，最后才用连续的八帧短镜。</p>
<div class="ruler">{bars}</div>
<div class="line mono"><small>02:33:16　/　每块代表一镜，宽度按拍数分配</small><small>03:34:08</small></div>
<table class="space"><thead><tr><th>段落</th><th>入点</th><th>镜号</th><th>拍数</th><th>镜数</th><th>拍 / 镜</th><th>动作</th></tr></thead><tbody>{table}</tbody></table>
<p class="note space">182 拍，共 1,456 帧。第 49 镜由 Shot 接入，第 50–105 镜在 Solo 中完成。低频带动机位下沉，高频带出高光与短促震动。</p>""",
     '049–105　 /　 02:33:16 — 03:34:08　 /　 solo.txt　 ·　 Solo.tsx', 'mist')

page('PERFORMANCE　/　修画', '把力量放到指尖上', f"""
{row([(51,'051　/　视线落在弦上。'),(52,'052　/　手掌挡住下方的琴弦。'),(65,'065　/　落键带出蓝色。')])}
<div class="cols space" style="--w:565px"><article>
{fig('../art/frets.png','品丝修订　/　放大琴颈，沿两侧边缘检查每一格的收束。')}</article>
<article><h3>表情放松，动作加重</h3>
<p>侧脸保留细小的唇线和睫毛。镜头跟着拨片急停，指尖让弦弹开，真正的重拍落在手上。手部轮廓单独绘制，让弦和黑键从掌心后方经过。</p>
<p class="note">琴颈先确定两侧边线，再逐格校正品丝。半身镜头另叠六条细弦，放大时仍能分辨。演奏动作只作视觉示意。</p></article></div>""",
     'V12　 /　 Hands.tsx　 ·　 Playing.tsx　 ·　 Ink.tsx')

page('FOUR BEATS　/　节奏', '四拍，把四个动作连起来', f"""
{row([(97,'01　/　03:30:00　　推近眼睛'),(98,'02　/　03:30:08　　拨片落下'),(99,'03　/　03:30:16　　俯冲鼓组'),(100,'04　/　03:31:00　　扫过镲面')],2)}
""", '097–100　 /　 每镜 8 帧　 ·　 下一拍，琴键、吉他、鼓组合成三屏。', 'night')

page('FINALE　/　递星', '这一次，星越过了画框', f"""
{row([(6193,'掌心　F6193'), (6223,'换镜前　F6223'),(6224,'换镜后　F6224'),(6259,'对视　F6259'),(6277,'越界　F6277')])}
<div class="cols space" style="--w:645px">
{fig(125,'125　/　递星。字被分在双手两侧，正中留给观众。')}
<article><h3>从手心拉到笑脸</h3>
<p>第 124 镜从双手开始，下一镜继续后拉。直到看清天依的眼睛，蓝星才突然向前，追上镜头。</p>
<p class="note">两镜共享 104 帧。第 32 帧切换镜号，缩放继续从 2.24 倍向 1.04 倍靠近。最后四分之一段，星芒迅速铺满画面，切进云海。</p></article></div>""",
     '124–125　 /　 04:18:00 — 04:22:08　 /　 SequenceV7.tsx　 ·　 Plates.tsx')

page('WORKFLOW　/　制作记录', '从分镜表到 4K 成片', f"""
<div class="cols" style="--w:461px">
<article>{fig('../art/compare.jpg','V8　/　左为早期画面，右为蓝白剪影处理。')}</article>
<article><h3>01　先定拍点</h3><p class="note">用 Rough Mix 对齐 180 BPM 拍网。每拍 8 帧，整曲 840 拍。镜表记录入拍和动作，字幕另记每句的起止帧。</p>
<div class="block"><h3>02　分色与运镜</h3><p class="note">从 15 张原画取得 51 组轮廓。V7 增加夜行和返场的取景，V8 将照片式的明暗压回剪影，再按景别补细线。</p></div>
<div class="block"><h3>03　连看前后一镜</h3><p class="note">片头连续 16 拍同屏显示歌名和署名，片尾只留歌名。V11 调整视点，V12 核对表情、手指和琴颈。</p></div>
<div class="block"><h3>04　交付与归档</h3><p class="note">在 3840 × 2160 画布逐帧绘制，保留上下遮幅。用定稿回抽每镜代表帧，按镜号关联歌词、运镜说明和实现文件。</p></div></article></div>""",
     'Remotion　 /　 3,840 × 2,160　 ·　 24 FPS　 ·　 6,720 帧', 'mist')

page('END　/　尾声', '', f"""
<div class="wide" style="margin-top:26px">{fig(127)}</div>
<div class="line" style="margin:18px 0"><div class="kicker">TryStart</div>
<div style="text-align:right"><h3>把星递给你</h3><small>Tryband Feat.洛天依</small></div></div>""",
     '图像与文字保留相关权利　 /　 代码许可及物料范围见仓库 RIGHTS.md', 'night endpage')

assert len(pages) == 16
(root/'book/index.html').write_text("""<!doctype html>
<html lang="zh-Hans"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>TryStart · 把星递给你 — 制作设定集</title>
<link href="book.css" rel="stylesheet"><main>
""" + '\n'.join(pages) + '\n</main></html>\n', encoding='utf-8')
