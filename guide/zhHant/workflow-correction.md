# 修正工作

從匯入收到的鏡頭、排到時間軸，到畫好修正並交回。

## 1. 畫布尺寸

與收到的畫稿保持相同尺寸。如果收到的是 CLIP STUDIO 或 TVPaint 檔案，從第 2 步開始。

<!-- step:cut-size -->
![](img/icon-cut-menu-button.png ':class=icon :no-zoom') **鏡頭** › **畫布尺寸** → [各鏡頭的畫布尺寸](/zhHant/canvas-size)
<!-- /step -->

## 2. 匯入素材

### 有 CLIP STUDIO 或 TVPaint 檔案時

如果有 `.clip` 或 `.tvpp`，直接開啟那個檔案。它會作為新專案開啟，圖層、時間和畫布尺寸都與檔案相同，所以跳過第 3～5 步，直接到第 6 步。原檔案不會改變。

<!-- step:program-file -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **專案** › **開啟檔案** › **檔案** → [TVPaint 和 CLIP STUDIO 檔案](/zhHant/files?id=other-apps)
<!-- /step -->

### 開啟鏡頭資料夾

鏡頭通常以裝有畫稿的資料夾送來。裡面有數位攝影表（**XDTS** · **TDTS**）時會一起匯入。

<!-- step:material-folder -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **專案** › **開啟資料夾** → [媒體面板與匯入](/zhHant/media-pool)
<!-- /step -->

### 自己選擇檔案開啟

<!-- step:material-files -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **專案** › **開啟檔案** › **檔案** → [媒體面板與匯入](/zhHant/media-pool)
<!-- /step -->

## 3. 匯入視窗

![](img/import-folder.png)

- 像 **A1 · A2 · A3** 這樣只有編號不同的圖片會合成一列，成為 **A** 圖層的第 1 · 2 · 3 張。
- 顏色標籤按資料夾名稱裡的工序（`_lo` · `_gen` …）決定。

<!-- step:import-window -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **放入** › **新圖層** · **圖層標記** · **匯入** → [媒體面板與匯入](/zhHant/media-pool)
<!-- /step -->

## 4. 刪除空列

一開始就有的空 **A** 列，拖曳名稱選取後刪除。

<!-- step:empty-row -->
![](img/icon-shared-delete-button.png ':class=icon :no-zoom') **刪除** → [圖層一覽](/zhHant/layers)
<!-- /step -->

## 5. 時間

### 有數位攝影表時

![](img/sheet-timed.png)

每張畫的長度、鏡頭長度、台詞和攝影機都已按攝影表排好。→ [數位攝影表](/zhHant/media-pool?id=digital-sheet)

### 沒有時

![](img/material-timed.png)

先統一整列的長度，長度不同的畫稿再拖曳區塊的末端調整。

<!-- step:timing -->
![](img/icon-set-comma-3-button.png ':class=icon :no-zoom') **影格** › **選取整列** · **設為 3 格** → [時間軸](/zhHant/timeline)
<!-- /step -->

<!-- step:cut-length -->
![](img/icon-cut-menu-button.png ':class=icon :no-zoom') **鏡頭** › **鏡頭時長** → [時間軸](/zhHant/timeline)
<!-- /step -->

## 6. 播放

<!-- step:play -->
![](img/icon-playback-play-button.png ':class=icon :no-zoom') **播放 / 暫停** → [播放與錄音](/zhHant/playback)
<!-- /step -->

## 7. 修正

![](img/correction-drawn.png)

選取要修正的列，在上方附上修正圖層。如果是作畫監督的修正，標籤也選作畫監督。

<!-- step:correction-layer -->
![](img/icon-add-layer-attach-above.png ':class=icon :no-zoom') **新增圖層** › **在上方新增同步附屬圖層** · **圖層標記** › **設計稿** › **演出** → [附屬圖層](/zhHant/attach-layers)
<!-- /step -->

<!-- step:correction-draw -->
![](img/icon-tool-brush-button.png ':class=icon :no-zoom') **筆刷工具** → [筆刷](/zhHant/brushes)
<!-- /step -->

## 8. 只匯出修正

![](img/export-correction.png)

標籤選為修正後，只有修正過的畫稿作為賽璐珞匯出。沒有改過攝影表時，在 **匯出種類** 裡關掉 **攝影表**，需要時也匯出攝影表。

<!-- step:correction-export -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **專案** › **匯出** › **賽璐珞 · 攝影表** · **標籤** › **設計稿** › **演出** · **匯出種類** › **攝影表** → [匯出](/zhHant/export)
<!-- /step -->
