# 修正工作

从导入收到的镜头、排到时间轴，到画好修正并交回。

## 1. 画布尺寸

与收到的画稿保持相同尺寸。

<!-- step:cut-size -->
![](img/icon-cut-menu-button.png ':class=icon :no-zoom') **镜头** › **画布尺寸** → [各镜头的画布尺寸](/zhHans/canvas-size)
<!-- /step -->

## 2. 导入素材

### 收到的是镜头文件夹

<!-- step:material-folder -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **项目** › **打开文件夹** → [媒体面板与导入](/zhHans/media-pool)
<!-- /step -->

### 收到的是多张图片

<!-- step:material-files -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **项目** › **打开文件** › **文件** → [媒体面板与导入](/zhHans/media-pool)
<!-- /step -->

### 收到的是 .clip 或 .tvpp

会作为项目打开，图层和时间都已带入，从 **6. 播放** 继续即可。

<!-- step:material-document -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **项目** › **打开文件** › **文件** → [TVPaint 和 CLIP STUDIO 文件](/zhHans/files?id=other-apps)
<!-- /step -->

### 摄影表是照片或 PDF

<!-- step:material-sheet -->
![](img/icon-rail-group-rail-R5.png ':class=icon :no-zoom') **副查看器** › **打开文件** → [媒体面板与导入](/zhHans/media-pool)
<!-- /step -->

## 3. 导入窗口

![](img/import-folder.png)

- 像 **A1 · A2 · A3** 这样只有编号不同的图片会合成一行，成为 **A** 图层的第 1 · 2 · 3 张。
- 颜色标签按文件夹名里的工序（`_lo` · `_gen` …）决定。

<!-- step:import-window -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **放入** › **新图层** · **图层标记** · **导入** → [媒体面板与导入](/zhHans/media-pool)
<!-- /step -->

## 4. 删除空行

一开始就有的空 **A** 行，拖动名称选中后删除。

<!-- step:empty-row -->
![](img/icon-shared-delete-button.png ':class=icon :no-zoom') **删除** → [图层一览](/zhHans/layers)
<!-- /step -->

## 5. 时间

![](img/material-timed.png)

先统一整行的长度，长度不同的画稿再拖动块的末端，对照摄影表调整。

<!-- step:timing -->
![](img/icon-set-comma-3-button.png ':class=icon :no-zoom') **帧** › **选择整行** · **设为 3 格** → [时间轴](/zhHans/timeline)
<!-- /step -->

<!-- step:cut-length -->
![](img/icon-cut-menu-button.png ':class=icon :no-zoom') **镜头** › **镜头时长** → [时间轴](/zhHans/timeline)
<!-- /step -->

## 6. 播放

<!-- step:play -->
![](img/icon-playback-play-button.png ':class=icon :no-zoom') **播放 / 暂停** → [播放与录音](/zhHans/playback)
<!-- /step -->

## 7. 修正

![](img/correction-drawn.png)

选中要修正的行，在上方附上修正图层。如果是作画监督的修正，标签也选作画监督。

<!-- step:correction-layer -->
![](img/icon-add-layer-attach-above.png ':class=icon :no-zoom') **新建图层** › **在上方添加同步附属图层** · **图层标记** › **设计稿** › **演出** → [附属图层](/zhHans/attach-layers)
<!-- /step -->

<!-- step:correction-draw -->
![](img/icon-tool-brush-button.png ':class=icon :no-zoom') **画笔工具** → [画笔](/zhHans/brushes)
<!-- /step -->

## 8. 只导出修正

![](img/export-correction.png)

标签选为修正后，只有修正过的画稿作为赛璐珞导出，摄影表也会一起导出。要像 **A3e** 这样在名称末尾加字母，请写在 **命名** 的 **后缀** 里。

<!-- step:correction-export -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **项目** › **导出** › **赛璐珞** · **标签** › **设计稿** › **演出** → [导出](/zhHans/export)
<!-- /step -->
