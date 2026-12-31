import {Composition,Sequence,Html5Audio,staticFile,getInputProps} from 'remotion';
import {Shot} from './Shot';
import {SequenceV7} from './SequenceV7';
import {Solo} from './Solo';
export const MyComposition=()=> <Composition id="MyComp" width={3840} height={2160} fps={24} durationInFrames={6720} component={Film}/>;
const Film=()=> <>
{getInputProps()?.withAudio === true && <Html5Audio src={staticFile('song.mp3')}/>}
<Sequence name="01 四下敲击" durationInFrames={32}><Shot k="count" b={0}/></Sequence>
<Sequence name="02 第一次发光" from={32} durationInFrames={128}><Shot k="face" b={4}/></Sequence>
<Sequence name="03 TryStart" from={160} durationInFrames={128}><Shot k="title" b={20}/></Sequence>
<Sequence name="04 起跑" from={288} durationInFrames={120}><Shot k="run" b={36}/></Sequence>
<Sequence name="05 在未知的航道" from={408} durationInFrames={64}><Shot k="road" b={51}/></Sequence>
<Sequence name="06 迎着风和雨向前奔跑" from={472} durationInFrames={80}><Shot k="rain" b={59}/></Sequence>
<Sequence name="07 荆棘或嘲笑" from={552} durationInFrames={112}><Shot k="thorn" b={69}/></Sequence>
<Sequence name="08 无人在意的渺小" from={664} durationInFrames={64}><Shot k="small" b={83}/></Sequence>
<Sequence name="09 希望在闪耀" from={728} durationInFrames={80}><Shot k="face" b={91}/></Sequence>
<Sequence name="10 勇气化作歌与欢笑" from={808} durationInFrames={112}><Shot k="wave" b={101}/></Sequence>
<Sequence name="11 被困住" from={920} durationInFrames={128}><Shot k="cage" b={115}/></Sequence>
<Sequence name="12 在寻找着什么" from={1048} durationInFrames={128}><Shot k="hole" b={131}/></Sequence>
<Sequence name="13 不试一试怎么知道呢" from={1176} durationInFrames={128}><Shot k="reach" b={147}/></Sequence>
<Sequence name="14 梦想的舞台" from={1304} durationInFrames={152}><Shot k="stage" b={163}/></Sequence>
<Sequence name="15 在未来" from={1456} durationInFrames={32}><Shot k="run" b={182}/></Sequence>
<Sequence name="16 Have a Try" from={1488} durationInFrames={72}><Shot k="reach" b={186}/></Sequence>
<Sequence name="17 回忆的黑白" from={1560} durationInFrames={152}><Shot k="memory" b={195}/></Sequence>
<Sequence name="18 就现在" from={1712} durationInFrames={32}><Shot k="face" b={214}/></Sequence>
<Sequence name="19 Have a Try" from={1744} durationInFrames={72}><Shot k="fly" b={218}/></Sequence>
<Sequence name="20 你和我 在等待" from={1816} durationInFrames={104}><Shot k="sky" b={227}/></Sequence>
<Sequence name="21 夜行 · 入城" from={1920} durationInFrames={64}><SequenceV7 k="city" b={240}/></Sequence>
<Sequence name="22 夜行 · 末班车" from={1984} durationInFrames={56}><SequenceV7 k="rail" b={248}/></Sequence>
<Sequence name="23 夜行 · 换灯" from={2040} durationInFrames={48}><SequenceV7 k="signal" b={255}/></Sequence>
<Sequence name="24 夜行 · 水花" from={2088} durationInFrames={48}><SequenceV7 k="boot" b={261}/></Sequence>
<Sequence name="25 在城市的喧闹" from={2136} durationInFrames={64}><SequenceV7 k="cross" b={267}/></Sequence>
<Sequence name="26 无路可逃" from={2200} durationInFrames={80}><SequenceV7 k="glass" b={275}/></Sequence>
<Sequence name="27 焦躁与烦恼" from={2280} durationInFrames={64}><SequenceV7 k="eye" b={285}/></Sequence>
<Sequence name="28 在这一秒" from={2344} durationInFrames={48}><SequenceV7 k="second" b={293}/></Sequence>
<Sequence name="29 尝试把黑暗赶跑" from={2392} durationInFrames={64}><SequenceV7 k="door" b={299}/></Sequence>
<Sequence name="30 清扫乌云" from={2456} durationInFrames={80}><SequenceV7 k="air" b={307}/></Sequence>
<Sequence name="31 重新站起" from={2536} durationInFrames={64}><SequenceV7 k="rise" b={317}/></Sequence>
<Sequence name="32 不再逃" from={2600} durationInFrames={48}><SequenceV7 k="break" b={325}/></Sequence>
<Sequence name="33 追光 · 阶梯" from={2648} durationInFrames={48}><SequenceV7 k="stairs" b={331}/></Sequence>
<Sequence name="34 与天空对望着" from={2696} durationInFrames={80}><SequenceV7 k="roof" b={337}/></Sequence>
<Sequence name="35 风的形状" from={2776} durationInFrames={48}><SequenceV7 k="thread" b={347}/></Sequence>
<Sequence name="36 割舍所有牵扯" from={2824} durationInFrames={80}><SequenceV7 k="loose" b={353}/></Sequence>
<Sequence name="37 或许难过　或许挫折" from={2904} durationInFrames={64}><SequenceV7 k="bow" b={363}/></Sequence>
<Sequence name="38 不试一试怎么知道呢" from={2968} durationInFrames={64}><SequenceV7 k="question" b={371}/></Sequence>
<Sequence name="39 聚光灯下" from={3032} durationInFrames={64}><SequenceV7 k="arena" b={379}/></Sequence>
<Sequence name="40 要用尽全力去爱" from={3096} durationInFrames={88}><SequenceV7 k="vocal" b={387}/></Sequence>
<Sequence name="41 失重" from={3184} durationInFrames={32}><SequenceV7 k="lift" b={398}/></Sequence>
<Sequence name="42 掌心的光" from={3216} durationInFrames={72}><SequenceV7 k="catch" b={402}/></Sequence>
<Sequence name="43 洗出回忆" from={3288} durationInFrames={64}><SequenceV7 k="prints" b={411}/></Sequence>
<Sequence name="44 内心的节拍" from={3352} durationInFrames={88}><SequenceV7 k="offer" b={419}/></Sequence>
<Sequence name="45 在未来" from={3440} durationInFrames={32}><SequenceV7 k="ripple" b={430}/></Sequence>
<Sequence name="46 响起的回应" from={3472} durationInFrames={72}><SequenceV7 k="birds" b={434}/></Sequence>
<Sequence name="47 天台上的回望" from={3544} durationInFrames={56}><SequenceV7 k="dusk" b={443}/></Sequence>
<Sequence name="48 在等待" from={3600} durationInFrames={88}><SequenceV7 k="meteor" b={450}/></Sequence>
<Sequence name="49 余响 · 掌心" from={3688} durationInFrames={56}><Shot k="fade" b={461}/></Sequence>
<Sequence name="50 余响 · 共振" from={3744} durationInFrames={64}><Solo k="strings" b={468}/></Sequence>
<Sequence name="51 余响 · 眼神" from={3808} durationInFrames={48}><Solo k="eye" b={476}/></Sequence>
<Sequence name="52 清音 · 起拨" from={3856} durationInFrames={64}><Solo k="pick" b={482}/></Sequence>
<Sequence name="53 清音 · 换把" from={3920} durationInFrames={48}><Solo k="fret" b={490}/></Sequence>
<Sequence name="54 清音 · 俯首" from={3968} durationInFrames={48}><Solo k="player" b={496}/></Sequence>
<Sequence name="55 清音 · 弦波" from={4016} durationInFrames={48}><Solo k="strings" b={502}/></Sequence>
<Sequence name="56 清音 · 藏拍" from={4064} durationInFrames={48}><Solo k="pick" b={508}/></Sequence>
<Sequence name="57 低音 · 切入" from={4112} durationInFrames={32}><Solo k="pluck" b={514}/></Sequence>
<Sequence name="58 低音 · 压肩" from={4144} durationInFrames={32}><Solo k="bass" b={518}/></Sequence>
<Sequence name="59 低音 · 应答" from={4176} durationInFrames={32}><Solo k="fret" b={522}/></Sequence>
<Sequence name="60 低音 · 勾弦" from={4208} durationInFrames={32}><Solo k="pluck" b={526}/></Sequence>
<Sequence name="61 低音 · 双线" from={4240} durationInFrames={48}><Solo k="duo" b={530}/></Sequence>
<Sequence name="62 低音 · 俯拍" from={4288} durationInFrames={32}><Solo k="bass" b={536}/></Sequence>
<Sequence name="63 低音 · 起势" from={4320} durationInFrames={32}><Solo k="wide" b={540}/></Sequence>
<Sequence name="64 低音 · 切分" from={4352} durationInFrames={16}><Solo k="pick" b={544}/></Sequence>
<Sequence name="65 键盘 · 落键" from={4368} durationInFrames={32}><Solo k="piano" b={546}/></Sequence>
<Sequence name="66 键盘 · 侧跟" from={4400} durationInFrames={32}><Solo k="keys" b={550}/></Sequence>
<Sequence name="67 键盘 · 右手" from={4432} durationInFrames={24}><Solo k="keyhand" b={554}/></Sequence>
<Sequence name="68 键盘 · 回拨" from={4456} durationInFrames={24}><Solo k="pluck" b={557}/></Sequence>
<Sequence name="69 键盘 · 回旋" from={4480} durationInFrames={32}><Solo k="piano" b={560}/></Sequence>
<Sequence name="70 键盘 · 叠奏" from={4512} durationInFrames={32}><Solo k="duokey" b={564}/></Sequence>
<Sequence name="71 键盘 · 推弦" from={4544} durationInFrames={24}><Solo k="fret" b={568}/></Sequence>
<Sequence name="72 键盘 · 抬头" from={4568} durationInFrames={24}><Solo k="keys" b={571}/></Sequence>
<Sequence name="73 键盘 · 屏息" from={4592} durationInFrames={16}><Solo k="eye" b={574}/></Sequence>
<Sequence name="74 齐奏 · 过门" from={4608} durationInFrames={16}><Solo k="snare" b={576}/></Sequence>
<Sequence name="75 齐奏 · 俯冲" from={4624} durationInFrames={16}><Solo k="top" b={578}/></Sequence>
<Sequence name="76 齐奏 · 正面" from={4640} durationInFrames={16}><Solo k="drums" b={580}/></Sequence>
<Sequence name="77 齐奏 · 扫弦" from={4656} durationInFrames={32}><Solo k="wide" b={582}/></Sequence>
<Sequence name="78 齐奏 · 落镲" from={4688} durationInFrames={16}><Solo k="crash" b={586}/></Sequence>
<Sequence name="79 齐奏 · 琴桥" from={4704} durationInFrames={16}><Solo k="pick" b={588}/></Sequence>
<Sequence name="80 齐奏 · 背拍" from={4720} durationInFrames={24}><Solo k="bass" b={590}/></Sequence>
<Sequence name="81 齐奏 · 对击" from={4744} durationInFrames={16}><Solo k="snare" b={593}/></Sequence>
<Sequence name="82 齐奏 · 高把" from={4760} durationInFrames={24}><Solo k="fret" b={595}/></Sequence>
<Sequence name="83 齐奏 · 反打" from={4784} durationInFrames={16}><Solo k="top" b={598}/></Sequence>
<Sequence name="84 齐奏 · 主旋律" from={4800} durationInFrames={24}><Solo k="player" b={600}/></Sequence>
<Sequence name="85 齐奏 · 同步" from={4824} durationInFrames={24}><Solo k="duodrum" b={603}/></Sequence>
<Sequence name="86 齐奏 · 连击" from={4848} durationInFrames={16}><Solo k="snare" b={606}/></Sequence>
<Sequence name="87 齐奏 · 起跳" from={4864} durationInFrames={16}><Solo k="crash" b={608}/></Sequence>
<Sequence name="88 爆发 · 沉浸" from={4880} durationInFrames={32}><Solo k="hero" b={610}/></Sequence>
<Sequence name="89 爆发 · 速拨" from={4912} durationInFrames={16}><Solo k="pick" b={614}/></Sequence>
<Sequence name="90 爆发 · 推弦" from={4928} durationInFrames={16}><Solo k="fret" b={616}/></Sequence>
<Sequence name="91 爆发 · 落槌" from={4944} durationInFrames={16}><Solo k="drums" b={618}/></Sequence>
<Sequence name="92 爆发 · 跳切" from={4960} durationInFrames={16}><Solo k="wide" b={620}/></Sequence>
<Sequence name="93 爆发 · 低音" from={4976} durationInFrames={16}><Solo k="pluck" b={622}/></Sequence>
<Sequence name="94 爆发 · 冲顶" from={4992} durationInFrames={16}><Solo k="hero" b={624}/></Sequence>
<Sequence name="95 爆发 · 交叉" from={5008} durationInFrames={16}><Solo k="duodrum" b={626}/></Sequence>
<Sequence name="96 爆发 · 鼓花" from={5024} durationInFrames={16}><Solo k="snare" b={628}/></Sequence>
<Sequence name="97 爆发 · 瞳孔" from={5040} durationInFrames={8}><Solo k="eye" b={630}/></Sequence>
<Sequence name="98 爆发 · 触弦" from={5048} durationInFrames={8}><Solo k="pick" b={631}/></Sequence>
<Sequence name="99 爆发 · 重击" from={5056} durationInFrames={8}><Solo k="top" b={632}/></Sequence>
<Sequence name="100 爆发 · 擦镲" from={5064} durationInFrames={8}><Solo k="crash" b={633}/></Sequence>
<Sequence name="101 爆发 · 三连屏" from={5072} durationInFrames={16}><Solo k="trio" b={634}/></Sequence>
<Sequence name="102 爆发 · 上行" from={5088} durationInFrames={8}><Solo k="fret" b={636}/></Sequence>
<Sequence name="103 爆发 · 顿挫" from={5096} durationInFrames={8}><Solo k="snare" b={637}/></Sequence>
<Sequence name="104 爆发 · 扫弦" from={5104} durationInFrames={16}><Solo k="wide" b={638}/></Sequence>
<Sequence name="105 爆发 · 余光" from={5120} durationInFrames={24}><Solo k="hero" b={640}/></Sequence>
<Sequence name="106 就是现在吧" from={5144} durationInFrames={32}><SequenceV7 k="invite" b={643}/></Sequence>
<Sequence name="107 大家一起唱" from={5176} durationInFrames={40}><SequenceV7 k="crowd" b={647}/></Sequence>
<Sequence name="108 我们的未来" from={5216} durationInFrames={56}><SequenceV7 k="back" b={652}/></Sequence>
<Sequence name="109 长音 · 呼唤" from={5272} durationInFrames={64}><SequenceV7 k="mouth" b={659}/></Sequence>
<Sequence name="110 长音 · 传播" from={5336} durationInFrames={64}><SequenceV7 k="pulse" b={667}/></Sequence>
<Sequence name="111 长音 · 应答" from={5400} durationInFrames={64}><SequenceV7 k="panels" b={675}/></Sequence>
<Sequence name="112 长音 · 破晓" from={5464} durationInFrames={64}><SequenceV7 k="burst" b={683}/></Sequence>
<Sequence name="113 在回忆的空白" from={5528} durationInFrames={64}><SequenceV7 k="blank" b={691}/></Sequence>
<Sequence name="114 哪怕无人问津" from={5592} durationInFrames={88}><SequenceV7 k="photo" b={699}/></Sequence>
<Sequence name="115 就现在" from={5680} durationInFrames={32}><SequenceV7 k="ignite" b={710}/></Sequence>
<Sequence name="116 Have a Try" from={5712} durationInFrames={32}><SequenceV7 k="signalback" b={714}/></Sequence>
<Sequence name="117 一起来" from={5744} durationInFrames={40}><SequenceV7 k="together" b={718}/></Sequence>
<Sequence name="118 终场 · 开台" from={5784} durationInFrames={64}><SequenceV7 k="finalstage" b={723}/></Sequence>
<Sequence name="119 终场 · 全力" from={5848} durationInFrames={88}><SequenceV7 k="fist" b={731}/></Sequence>
<Sequence name="120 终场 · 越界" from={5936} durationInFrames={32}><SequenceV7 k="shards" b={742}/></Sequence>
<Sequence name="121 终场 · 对视" from={5968} durationInFrames={72}><SequenceV7 k="look" b={746}/></Sequence>
<Sequence name="122 终场 · 重逢" from={6040} durationInFrames={64}><SequenceV7 k="carousel" b={755}/></Sequence>
<Sequence name="123 终场 · 共鸣" from={6104} durationInFrames={88}><SequenceV7 k="constellation" b={763}/></Sequence>
<Sequence name="124 在未来" from={6192} durationInFrames={32}><SequenceV7 k="arms" b={774}/></Sequence>
<Sequence name="125 把星递给你" from={6224} durationInFrames={72}><SequenceV7 k="give" b={778}/></Sequence>
<Sequence name="126 晴空下的你和我" from={6296} durationInFrames={56}><SequenceV7 k="clear" b={787}/></Sequence>
<Sequence name="127 在等待" from={6352} durationInFrames={88}><SequenceV7 k="near" b={794}/></Sequence>
<Sequence name="128 尾奏 · 归途" from={6440} durationInFrames={64}><SequenceV7 k="return" b={805}/></Sequence>
<Sequence name="129 尾奏 · 回信" from={6504} durationInFrames={56}><SequenceV7 k="postcard" b={813}/></Sequence>
<Sequence name="130 片尾 · TryStart" from={6560} durationInFrames={104}><Shot k="title" b={820}/></Sequence>
<Sequence name="131 余响" from={6664} durationInFrames={56}><Shot k="end" b={833}/></Sequence>
</>