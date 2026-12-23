# 時間軸

顯示目前鏡頭的圖層和時間的面板。**一列是一個圖層；橫向是時間（影格）**。圖層列的格子和種類見 [圖層一覽](/zhHant/layers)。

![](img/timeline.png)

- 一個區塊就是一張畫稿。大數字是畫稿名稱；區塊末端的小數字是它的長度（影格數）。
- 面板底部的分頁在 **時間軸** 和 [分鏡面板](/zhHant/storyboard) 之間切換。
- 標尺（頂部的編號列）左端的按鈕用來選擇計數方式 — **影格數** · **秒+影格** · **頁**（每頁重新編號，換頁處標出 p2）。在標尺的一格上按一下右鍵或按兩下，再按 **新增/編輯標記**，會開啟 **新增標記** 視窗（按兩下標記則開啟 **編輯標記**，**刪除** 也在這裡），設定 **文字** · **顏色** · **長度**；放好的標記可以拖曳移動。

## 頂部的指令欄

| 位置 | 內容 |
|---|---|
| 左 | ![](img/icon-playback-skip-to-start-button.png ':class=icon :no-zoom') ![](img/icon-playback-play-button.png ':class=icon :no-zoom') ![](img/icon-playback-loop-toggle.png ':class=icon :no-zoom') ![](img/icon-timeline-camera-view-button.png ':class=icon :no-zoom') ![](img/icon-playback-record-voice-button.png ':class=icon :no-zoom') → [播放與錄音](/zhHant/playback) |
| 膠囊 | **鏡頭** · **圖層** · **影格** · **共用** · **Fx** |
| 右 | 鏡頭名稱 · 縮放（左右拖曳） · 符合視窗 · **⇄**（以攝影表顯示 / 以時間軸顯示） |


## 選擇與移動

區塊、儲存格、圖層、關鍵影格以及 [分鏡面板](/zhHant/storyboard) 上的鏡頭區塊，都遵循同樣的規則。

- **第一次拖曳是選擇**（一個或多個，也可以跨多列）。
- **再拖曳選取的部分就是移動。** 跨多列的選取範圍會一起移動，抓哪一列都一樣。
- 把區塊的前端往後拖，緊貼在前面的區塊會跟著變長；拖過區塊的末尾，經過的區塊會被刪除。往前拖時，區塊會蓋住前面的區塊而變長，被完全蓋住的區塊會被刪除。選取多個區塊時把前端往後拖，會按拖曳的格數隔區塊抽掉（1 格留下 1 · 3 · 5 · 7…，2 格留下 1 · 4 · 7…）。
- 移動的畫稿落到同一列上同名的畫稿上時，會詢問是否連結。
- **按兩下** 區塊會開啟它的編輯視窗（見下面的「編輯」）。

## 鏡頭膠囊

| 操作 | 內容 |
|---|---|
| ＋ 新增鏡頭 | 開啟一個視窗來定新鏡頭的名稱和畫布尺寸，然後在目前鏡頭之後新增。尺寸先填好目前鏡頭的；沒有鏡頭的位置使用預設值 |
| 圖層標記 | 鏡頭標籤 → [顏色標籤與鏡次](/zhHant/layer-labels) |
| 鏡頭人員 | 這個鏡頭的人員 |
| 畫布尺寸 | → [各鏡頭的畫布尺寸](/zhHant/canvas-size) |
| 建立連結鏡頭 · 轉換為連結鏡頭 | → [連結鏡頭](/zhHant/linked-cuts) |
| 將鏡頭分離為新專案（全部鏡頭一個專案 / 每個鏡頭一個專案） | 把所選鏡頭複製到新分頁的新專案裡。原來的專案保持不變 |

在 [分鏡面板](/zhHant/storyboard) 上重新命名鏡頭：選取它的鏡頭區塊，用 **編輯**（或按兩下）。拖曳最後一個區塊後面的鏡頭結尾控制桿，可以改變鏡頭長度。

## 圖層膠囊

![](img/pill-layer.png ':size=98')

| | 操作 | 按鍵 | |
|---|---|---|---|
| ![](img/icon-timeline-toolbar-add-layer-button.png ':class=icon :no-zoom') | 新增圖層 | <span data-k="layer-add"></span> | 用旁邊的 ▾ 選擇種類 → [圖層一覽](/zhHant/layers) |

按 **圖層** 開啟選單 — **重新命名圖層** · **解除附屬**。開啟 **圖層顏色** 後，圖層的黑色部分顯示為圖層顏色，白色部分顯示為輔助顏色（畫稿本身不變）。

![](img/menu-layer.png ':size=184')

## 影格膠囊

![](img/pill-frame.png ':size=331')

| | 操作 | 按鍵 | |
|---|---|---|---|
| ![](img/icon-new-frame-button.png ':class=icon :no-zoom') | 新增影格 | <span data-k="frame-new-drawing"></span> | 在選取的儲存格裡新增一張畫稿（在參數軌上則是新關鍵影格） |
| ![](img/icon-blank-exposure-button.png ':class=icon :no-zoom') | 清空 | <span data-k="frame-blank-exposure"></span> | 把選取的儲存格變成空儲存格 |
| ![](img/icon-toggle-mark-one-button.png ':class=icon :no-zoom') | 中間畫標記1 | <span data-k="frame-toggle-mark-one"></span> | → [動畫圖層](/zhHant/animation-layers) |
| ![](img/icon-toggle-mark-button.png ':class=icon :no-zoom') | 中間畫標記2 | <span data-k="frame-toggle-mark"></span> |  |
| ![](img/icon-push-blocks-button.png ':class=icon :no-zoom') | 推開（空出影格） | <span data-k="timeline-push-blocks"></span> | 在選取的位置空出空儲存格 |
| ![](img/icon-pull-blocks-button.png ':class=icon :no-zoom') | 拉回（收攏影格） | <span data-k="timeline-pull-blocks"></span> | 收攏選取位置的空儲存格 |
| ![](img/icon-set-comma-1-button.png ':class=icon :no-zoom') ![](img/icon-set-comma-2-button.png ':class=icon :no-zoom') ![](img/icon-set-comma-3-button.png ':class=icon :no-zoom') ![](img/icon-set-comma-4-button.png ':class=icon :no-zoom') ![](img/icon-set-comma-n-button.png ':class=icon :no-zoom') | 設為 1 · 2 · 3 · 4 · N 格 | <span data-k="timeline-comma-1 timeline-comma-2 timeline-comma-3 timeline-comma-4 timeline-comma-n"></span> | 一次設定選取區塊的長度（後面的區塊會相應收攏或後移） |

按 **影格** 會開啟清單 — **選取整列**（那一列上的所有區塊） · **刪除名稱前導零** · **自動建立影格**<span data-k="frame-auto-create" data-k-paren></span>：開啟時，只要在空儲存格裡畫就會生成畫稿 · **自動新增中間畫標記**<span data-k="frame-mark-every" data-k-paren></span>：每 n 格加一個標記。

## 共用膠囊

無論選取的是什麼（區塊 · 圖層 · 關鍵影格 · 鏡頭），都由同一組按鈕處理。

![](img/pill-shared.png ':size=308')

| | 操作 | 按鍵 | |
|---|---|---|---|
| ![](img/icon-shared-edit-button.png ':class=icon :no-zoom') | 編輯 | <span data-k="edit-instance"></span> | 所選內容的編輯視窗（[見下](/zhHant/timeline?id=編輯)） |
| ![](img/icon-shared-auto-name-button.png ':class=icon :no-zoom') | 自動命名 | <span data-k="edit-auto-name"></span> | 從起始編號開始，按順序給選取的區塊命名 |
| ![](img/icon-shared-cut-button.png ':class=icon :no-zoom') | 剪下 | <span data-k="edit-cut"></span> |  |
| ![](img/icon-shared-copy-button.png ':class=icon :no-zoom') | 複製 | <span data-k="edit-copy"></span> |  |
| ![](img/icon-shared-paste-independent-button.png ':class=icon :no-zoom') | 貼上獨立 | <span data-k="edit-paste-independent"></span> | 作為新畫稿貼上 |
| ![](img/icon-shared-paste-linked-button.png ':class=icon :no-zoom') | 貼上連結 | <span data-k="edit-paste-linked"></span> | 作為同一張畫稿貼上（改一個，兩個都變） |
| ![](img/icon-shared-unlink-button.png ':class=icon :no-zoom') | 取消連結 | <span data-k="edit-unlink"></span> | 把連結的畫稿或關鍵影格分開 |
| ![](img/icon-shared-duplicate-button.png ':class=icon :no-zoom') | 建立副本 | <span data-k="edit-duplicate"></span> | 複製選取的圖層（在分鏡面板上則是鏡頭） |
| ![](img/icon-shared-merge-button.png ':class=icon :no-zoom') | 合併 | <span data-k="edit-merge"></span> | 見下 |
| ![](img/icon-shared-delete-button.png ':class=icon :no-zoom') | 刪除 | <span data-k="edit-delete"></span> | 刪除所選內容（鏡頭 > 圖層 > 儲存格中較大的那一級） |
| ![](img/icon-shared-colour-edit-button.png ':class=icon :no-zoom') | 顏色編輯 |  | 修改或擦除所選畫稿的顏色 → [顏色](/zhHant/color) |

**合併** — 把選取的圖層（兩個以上，或一個資料夾）合成一個圖層 — 按看到的樣子烘焙，成為最上面的圖層（一次復原）。如果看起來可能會變，會先詢問。合併帶有附屬的圖層時，沒選取的附屬會繼續附在結果上。連結鏡頭的圖層會在相連結的鏡頭裡一起合併，連結影像的圖層和沒選主圖層而單獨選取的附屬也按看到的樣子烘焙。分鏡圖層和它的附屬只在它們之間合併。目前會跳過：含有帶指示的區塊的圖層，以及連結鏡頭裡帶有附屬或本身是附屬的圖層。

影格選取範圍裡有同一列的兩個以上的區塊時，**合併** 會逐列把它們變成 **一個區塊** — 從最左邊的區塊開始處到最後一個區塊結束處（包括中間的空儲存格），名稱取最左邊的區塊，重疊處以最左邊區塊的畫稿在上（一次復原）。

## 編輯

選取區塊後按 **編輯** <span data-k="edit-instance" data-k-paren></span>，或按兩下區塊，會開啟與所選內容相應的視窗。

![](img/se-edit.png)

| 選取的是 | 在視窗裡設定的內容 |
|---|---|
| 畫稿區塊（動畫 · 分鏡 · 影像） | 畫稿名稱 |
| SE 區塊 | 名稱（說話者） · 類型（ON · OFF · MONO） · 台詞 · 已連結音訊 → [聲音（SE）圖層](/zhHant/sound-layers) |
| Direction 區塊 | 指示（PAN 等） · 名稱 · 起點 · 終點 → [Camera · Direction · Transition](/zhHant/camera-section) |
| Transition 區塊 | 轉場的種類（FI · FO 等） |
| 參數軌上的關鍵影格 | 關鍵影格的名稱 · 速度 · 路徑 · 漂浮 → [效果與變形](/zhHant/effects) |
| 圖層 | 圖層名稱（可以多個一起改） |
| 分鏡面板上的鏡頭 | 鏡頭名稱 |

## 攝影表顯示

按右端的 **⇄**（以攝影表顯示），時間軸會像紙質攝影表一樣變成 **豎向**（時間從上往下走；從左到右是 ACTION · SE · CAM 欄）。功能與時間軸相同，方向鍵也按攝影表的方向走。→ [快速鍵](/zhHant/shortcuts)

## 縮放

- 左右拖曳右側的縮放數字，可以改變儲存格的寬度。**時間軸符合視窗** 會把整個鏡頭放進面板。
- 按住 Alt 捲動滾輪，會以游標位置為中心縮放（攝影表和 [分鏡面板](/zhHant/storyboard) 也一樣）。在影格區域用雙指張開或捏合也會縮放，以雙指之間為中心（[觸控與筆](/zhHant/touch-pen) 裡的 **雙指拖曳** 為 **畫面（平移·縮放·旋轉）** 時）。
- 開啟 [偏好設定](/zhHant/preferences) → **Display** → **Frame lines inside blocks**，區塊的裡面也會按每一影格畫豎線。
