# 畫布檢視

## 檢視膠囊

![](img/view-pill.png)

畫布底部的膠囊。空間不夠時，部分按鈕會收進 **⚙** 裡。

| | 按鈕 | 按鍵 |
|---|---|---|
| ![](img/icon-canvas-viewport-fit.png ':class=icon :no-zoom') | 符合視窗 | <span data-k="canvas-fit"></span> |
| ![](img/icon-canvas-viewport-reset.png ':class=icon :no-zoom') | 重設縮放（100%） | <span data-k="canvas-reset-view"></span> |
| ![](img/icon-canvas-viewport-zoom-out.png ':class=icon :no-zoom') | 縮小 | <span data-k="canvas-zoom-out"></span> |
| ![](img/icon-canvas-viewport-zoom-in.png ':class=icon :no-zoom') | 放大 | <span data-k="canvas-zoom-in"></span> |
| ![](img/icon-canvas-viewport-rotate-ccw.png ':class=icon :no-zoom') | 檢視向左旋轉 | <span data-k="canvas-rotate-ccw"></span> |
| ![](img/icon-canvas-viewport-rotate-cw.png ':class=icon :no-zoom') | 檢視向右旋轉 | <span data-k="canvas-rotate-cw"></span> |
| ![](img/icon-canvas-viewport-rotate-reset.png ':class=icon :no-zoom') | 轉正檢視（0°） | <span data-k="canvas-straighten"></span> |
| ![](img/icon-canvas-viewport-flip.png ':class=icon :no-zoom') | 檢視水平翻轉 | <span data-k="canvas-flip-horizontal"></span> |
| ![](img/icon-canvas-viewport-flip-vertical.png ':class=icon :no-zoom') | 檢視垂直翻轉 | <span data-k="canvas-flip-vertical"></span> |
| ![](img/icon-canvas-paper-color-button.png ':class=icon :no-zoom') ![](img/icon-canvas-pasteboard-color-button.png ':class=icon :no-zoom') ![](img/icon-canvas-backdrop-color-button.png ':class=icon :no-zoom') | [畫布顏色 · 底板顏色 · 背景顏色](/zhHant/canvas-view?id=顏色) | |

- 左右拖曳縮放或角度的數字可以平滑地改變；點鉛筆可以直接輸入。縮放範圍是 10 到 1600%。
- 按鍵和 ± 按固定檔位變化（10 · 25 · 50 · 75 · 100 · 125 · 150 · 200 · 300 · 400 · 800 · 1600%），旋轉鍵每次轉 15°。滑鼠滾輪以游標為中心縮放。
- 翻轉只翻轉檢視（畫稿本身不變）。

## 手動移動

| 按住並拖曳 | |
|---|---|
| <span data-k="canvas-pan-hold"></span> | 平移檢視 |
| <span data-k="canvas-rotate-hold"></span> | 旋轉檢視 |

- 拖曳畫布邊緣的捲動條也可以平移。
- 觸控和筆的操作見 [觸控與筆](/zhHant/touch-pen)。

## 底板

- 紙張外面也可以畫。外面那一圈就是 **底板**。匯出時會裁成紙張大小。
- 在 **底板顏色** 視窗裡選擇是否使用（預設為使用）以及它的大小（紙張的 1.5×、2× 或 3×，預設 3×）。

## 顏色

- **畫布顏色**：紙張的底色（僅用於顯示，不會進入畫稿）。
- **底板顏色**：紙張外面的顏色。
- **背景顏色**：再外面一圈視窗的顏色。

## 攝影機檢視

- 開啟時間軸播放按鈕旁邊的 **攝影機檢視**，攝影機框以外的部分會變暗。播放時也會按攝影機框顯示。
- 變暗的程度就是 Camera 列的不透明度。→ [Camera · Direction · Transition](/zhHant/camera-section)

## 游標

- 在 [偏好設定](/zhHant/preferences) → **Display** 裡選擇 **Brush / Pen / Crosshair**（預設 Crosshair）。選 **Brush** 時，用滑鼠懸停會顯示筆尖的形狀。
- 用手指觸控時游標會消失。
