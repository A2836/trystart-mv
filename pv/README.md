# 工程指南

[首页](../README.md)　·　[制作手记](../docs/production.md)　·　[镜表](../分镜.md)

## 预览与导出

以下命令在本目录执行。建议 Node.js 22.18+ 或 24 LTS，使用仓库锁定的 Remotion 4.0.552。首次渲染可能下载浏览器。使用 macOS 的宋体、苹方、Bodoni 72 和 Times New Roman 最接近原工程，其他平台可能发生替代与换行差异。

```sh
npm ci
npm run lint
npm run dev
```

Studio 中选择 `MyComp`。工程以 1280 × 720 为逻辑坐标，画面位于 y=92 至 628 之间。4K 栅格化后上下各有 276 像素遮幅。资料库代表帧裁去了遮幅，便于放大看图。

|命令|输出|
|---|---|
|`npm run render`|静音 3840 × 2160，24 fps，写入 out/TryStart-4K.mp4|
|`npm run cover`|重新绘制无字仰头封面，写入 out/cover.png。交付用的 [JPG](../art/cover.jpg) 已附 72 dpi 与 sRGB 信息。|
|`npm run render:audio`|使用个人有权使用的 public/song.mp3 渲染，输出与静音版同名。|
|`npm run dev -- --props=with-audio.json`|在 Studio 中启用本地配乐。|

音源需与制作版的开头、速度和时长一致。画面已经嵌字，SRT 用于校对与剪辑。渲染会覆盖同名输出文件。请勿将本地音源或含音源的 bundle 提交或部署到公共位置。

## 分镜、相机与标题

- [shots.txt](shots.txt) 每行依次是起拍、标题、场景键、动作。最后一行的 840 是出点。第 1–20、130–131 镜直接在这里维护。
- [verse2.txt](verse2.txt)、[solo.txt](solo.txt) 和 [reprise.txt](reprise.txt) 分别维护第 21–48、49–105、106–129 镜。运行 integrate.py 会重写 shots.txt 的中间段，board.py 会重写 src/Composition.tsx 和上一级分镜表。先保存 Studio 中的手动修改。
- [Shot.tsx](src/Shot.tsx) 和 [CameraV7.tsx](src/CameraV7.tsx) 负责第一段、掌心过渡和片尾。[SequenceV7.tsx](src/SequenceV7.tsx) 组合夜城和返场，[Plates.tsx](src/Plates.tsx) 给出归一化取景中心、缩放、旋转和弧高。
- [TitleCard.tsx](src/TitleCard.tsx) 控制头尾。[TypeMotion.tsx](src/TypeMotion.tsx) 编排每句歌词，[cues.py](cues.py) 保存起止拍。半拍对应四帧。
- 多处动画按起拍分派。调整入点后，同步修改组件内的拍号和跨镜运动长度。跨过第 91/101、774/778 拍时，优先检查动作是否连续。

```sh
python3 integrate.py
python3 board.py
python3 cues.py
```

## 画笔与动作

[Ink.tsx](src/Ink.tsx) 给各层着色，细修演奏神情、琴弦和递星时的手眼。[Stride.tsx](src/Stride.tsx) 对跨步原画进行关节裁切。[Projector.tsx](src/Projector.tsx) 控制胶片进片和颗粒。四格原画按左上、右上、左下、右下编号 0–3。v11 的前三格替换了部分旧机位，solo/concert 与 solo/guitar 是演奏修订稿。

仓库已带 [contours.ts](src/contours.ts) 的 51 组路径。仅在更换同布局 PNG 或调整取色阈值后，才需要运行以下命令。更换构图时还要校对描线、裁切位置和镜头中心。

```sh
npm ci --prefix artwork
node artwork/trace.cjs
```

[Playing.tsx](src/Playing.tsx) 和 [Hands.tsx](src/Hands.tsx) 绘制独立的拨弦、指弹、落键及打击动作。[Solo.tsx](src/Solo.tsx) 按三频段强度调节镜头和特效。[meter.ts](src/meter.ts) 只存每帧的三个强度值。换音源时可在装有 NumPy 的 Python 环境中运行 `ff="$(command -v ffmpeg)" python3 attacks.py`。算法按 24 kHz 单声道计算频谱变化，取第 460 至 644 拍之间的 1472 帧，给器乐段前后各留一拍余量。

## 维护离线资料库

在仓库根目录运行以下命令。资料库读取实际分镜与歌词，设定集中的镜号和文字按 V12 编辑。改动镜头顺序时同步维护 scripts/book.py。PDF 可用浏览器打开 book/index.html 后打印，选择背景图形、无边距、原始比例，关闭页眉和页脚。

```sh
python3 scripts/catalog.py
python3 scripts/book.py
python3 scripts/check.py
```

有本地 24 fps 母版时，可在更新镜表后运行 `python3 scripts/stills.py "/path/to/master.mp4"`。需有 FFmpeg。脚本更新 frames 和 book/studies 下的连续帧。抽帧位置见 [shots.csv](../archive/shots.csv) 的 poster 列。选帧优先取镜头中点，遇到字幕入出场会向对应唱句中心靠拢。入点和出点保留原始帧号。

可选的 [print.cjs](../scripts/print.cjs) 将静态设定集离线排印为 PDF。在独立环境安装 Playwright 及其 Chromium 后，从仓库根目录执行 `node scripts/print.cjs`。页面与 PDF 的图片和文字使用相对路径，换机器后字体可能不同。
