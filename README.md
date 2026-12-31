# TryStart · 把星递给你

**Tryband Feat.洛天依**　｜　MV 制作设定集与 Remotion 工程　｜　V12

**[进入在线分镜与原画资料库 ↗](https://a2836.github.io/trystart-mv/)**　·　[在线翻阅设定集](https://a2836.github.io/trystart-mv/book/)　·　[下载离线版 ZIP](https://github.com/A2836/trystart-mv/archive/refs/heads/main.zip)

[![天依把星递向观众](frames/125.jpg)](https://a2836.github.io/trystart-mv/)

耳饰边的一颗星掉了下来。天依追着它跑过风雨，穿过夜城，走进舞台的光里。直到最后，她才把这颗星递给银幕前的人。

[翻阅 16 页设定集](book/TryStart.pdf)　·　[查看 131 镜分镜表](分镜.md)　·　[制作手记](docs/production.md)　·　[工程指南](pv/README.md)　·　[无字封面](art/cover.jpg)

## 如何浏览

**想找某一镜**　打开[在线资料库](https://a2836.github.io/trystart-mv/)，输入镜号 `097`、入点 `03:30:00`、歌词、场景或动作。点击缩略图查看大图、时长、字幕和对应的源文件。用左右键翻页，Esc 关闭。

**想离线浏览**　下载仓库 ZIP 并完整解压，双击根目录的 [index.html](index.html)。保留各目录的相对位置，浏览器就能直接读取图片和数据，无需安装依赖。

**想看原画怎么变成成片**　切到「原画与过程」，查看 15 张 PNG 原画、跑步动作表、色阶对照、演奏特写、品丝修订和唱片封面。四格原画包含历史方案，镜头定稿以 [frames](frames) 里的 4K 成片抽帧为准。

**想导入剪辑软件或表格**　使用 [分镜 CSV](archive/shots.csv)、[字幕 CSV](archive/cues.csv)、[SRT](TryStart.srt) 和 [物料清单](archive/materials.csv)。CSV 采用带 BOM 的 UTF-8。入点包含本帧，出点指向下一镜首帧。

## 一条星光的路线

|段落|镜号|入点 · 分秒帧|画面线索|
|---|---:|---|---|
|[追星](frames/04.jpg)|001–020|00:00:00|蓝线从片名下方伸出，成为脚下的地平线。|
|[夜行与登台](frames/26.jpg)|021–048|01:20:00|车窗、十字路口与瞳孔接力，把镜头带到天台。|
|[大 Solo](art/performance.jpg)|049–105|02:33:16|手心的光落到琴弦上，吉他、贝斯、键盘和鼓逐层加入。|
|[返场](frames/107.jpg)|106–117|03:34:08|天依递出麦克风，镜头转身，灯海回应。|
|[递星与尾奏](frames/125.jpg)|118–131|04:01:00|双手打开，星光越过画框。最后只留曲名和一点蓝。|

|![夜城](frames/21.jpg)|![平视举拳](frames/119.jpg)|![独奏](frames/88.jpg)|
|:---|:---|:---|
|021　入城|119　全力|088　沉浸|

全片 **04:40**，180 BPM，24 fps，每拍 8 帧，共 840 拍、6,720 帧。画布为 3840 × 2160，上下保留遮幅。设定集第 6 和 14 页拆解跨镜运动，第 11–13 页拆解 57 镜器乐段。

## 更新网站

GitHub Pages 从 `main` 分支根目录直接发布静态文件。首页是 [index.html](index.html)，设定集是 [book/index.html](book/index.html)。在仓库的 **Settings → Pages → Build and deployment** 中选择 **Deploy from a branch → main → / (root)**。根目录的 `.nojekyll` 让 Pages 原样发布文件。

只调整页面时，修改 HTML、[样式](archive/style.css) 或 [浏览脚本](archive/viewer.js) 即可。更新分镜或物料时，在仓库根目录运行以下命令，按需[重新生成 PDF](pv/README.md)。

```sh
python3 scripts/catalog.py
python3 scripts/book.py
python3 scripts/check.py
```

将修改和生成的文件一并提交到 `main`。在 **Actions → pages build and deployment** 查看发布进度，完成后打开[网站](https://a2836.github.io/trystart-mv/)检查图片和搜索。页面使用相对路径，无需启动 Remotion 或运行前端构建。

## 运行 Remotion 工程

建议使用 Node.js 22.18+ 或 24 LTS。在仓库根目录执行以下命令，再在 Studio 中选择 `MyComp`。

```sh
cd pv
npm ci
npm run dev
```

默认静音。预览与渲染使用已经提取的矢量轮廓和三频段强度数据。可以先导出第 97–100 镜，再决定是否渲染整片。

```sh
npx remotion render MyComp out/four-beats.mp4 --frames=5040-5071 --scale=0.25
npm run render
npm run cover
```

[工程指南](pv/README.md) 说明了如何接入有使用权的音源、重建镜表、提取轮廓和更新设定集。

## 开源与作品权利

本仓库的原创程序代码按 [MIT](LICENSE) 开源。音乐、歌词、角色形象、插图、封面、分镜和作品数据单独保留权利。仓库未附音频、成片、角色三视图原件及字体文件。使用前请看 [RIGHTS.md](RIGHTS.md)，尤其是 Remotion 的独立许可条件。
