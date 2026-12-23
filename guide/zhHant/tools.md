# 工具

畫布左側的豎條。

| | 按鈕 | 按鍵 |
|---|---|---|
| ![](img/icon-undo-button.png ':class=icon :no-zoom') | 復原 | <span data-k="edit-undo"></span> |
| ![](img/icon-redo-button.png ':class=icon :no-zoom') | 重做 | <span data-k="edit-redo"></span> |
| ![](img/icon-rail-onion-skin-button.png ':class=icon :no-zoom') | [切換洋蔥皮](/zhHant/onion-skin) | <span data-k="onion-skin-toggle"></span> |
| ![](img/icon-rail-deselect-button.png ':class=icon :no-zoom') | 取消選擇 | <span data-k="selection-deselect"></span> |
| ![](img/icon-rail-confirm-button.png ':class=icon :no-zoom') | [確認](/zhHant/tools?id=確認與取消) | <span data-k="edit-confirm"></span> |
| ![](img/icon-rail-visibility-solo-button.png ':class=icon :no-zoom') | 獨奏目前圖層 | <span data-k="layer-visibility-solo"></span> |
| ![](img/icon-tool-brush-button.png ':class=icon :no-zoom') | [筆刷](/zhHant/tools?id=筆刷) | <span data-k="tool-brush"></span> |
| ![](img/icon-tool-eraser-button.png ':class=icon :no-zoom') | [橡皮](/zhHant/tools?id=橡皮) | <span data-k="tool-eraser"></span> |
| ![](img/icon-tool-eyedropper-button.png ':class=icon :no-zoom') | [滴管](/zhHant/tools?id=滴管) | <span data-k="tool-eyedropper"></span> |
| ![](img/icon-tool-fill-button.png ':class=icon :no-zoom') | [填充](/zhHant/tools?id=填充) | <span data-k="tool-fill"></span> |
| ![](img/icon-tool-text-button.png ':class=icon :no-zoom') | [文字](/zhHant/tools?id=文字) | <span data-k="tool-text"></span> |
| ![](img/icon-tool-shape-button.png ':class=icon :no-zoom') | [形狀](/zhHant/tools?id=形狀) | <span data-k="tool-shape"></span> |
| ![](img/icon-tool-guide-button.png ':class=icon :no-zoom') | [參考線](/zhHant/tools?id=參考線) | <span data-k="tool-guide"></span> |
| ![](img/icon-tool-select-button.png ':class=icon :no-zoom') | [選擇](/zhHant/tools?id=選擇) | <span data-k="tool-select"></span> |
| ![](img/icon-tool-move-button.png ':class=icon :no-zoom') | [變形](/zhHant/tools?id=變形) | <span data-k="tool-transform-normal"></span> |
| ![](img/icon-tool-cut-button.png ':class=icon :no-zoom') | [裁切](/zhHant/tools?id=裁切) | <span data-k="tool-cut"></span> |

選取一個工具後，**工具庫**（它的種類）和 **工具設定**（它的數值）會換成這個工具的內容。工具按鈕會以您上次用過的種類重新開啟。

## 筆刷

| 工具庫 | 工具設定 |
|---|---|
| ![](img/tool-brush-library.png ':class=panel') | ![](img/tool-brush-settings.png ':class=panel') |

- 大小 · 不透明度 · 混合模式在畫布左邊緣的豎向膠囊上。製作和編輯筆刷 → [筆刷](/zhHant/brushes)

| 操作 | 按鍵 |
|---|---|
| 以 45° 為單位畫直線（畫的時候） | <kbd class="k-pc">Shift</kbd><kbd class="k-mac">⇧</kbd> |
| 從上一筆的終點畫直線（按住時點按） | <span data-k="canvas-line-hold"></span> |

## 橡皮

- 工具庫和工具設定與 [筆刷](/zhHant/tools?id=筆刷) 相同。橡皮會記住自己的筆刷和大小。

## 滴管

| 工具設定 |
|---|
| ![](img/tool-eyedropper-settings.png ':class=panel') |

- 使用其他工具時，按住 <kbd class="k-pc">Alt</kbd><kbd class="k-mac">⌥</kbd> 就會變成滴管。

## 填充

| 工具庫 | 工具設定 |
|---|---|
| ![](img/tool-fill-library.png ':class=panel') | ![](img/tool-fill-settings.png ':class=panel') |

- **展開** — 把填充區域向外擴，填到線條下面。
- **閉合縫隙** — 把有小斷口的線當作閉合的線。
- **填充到畫布之外** — 開啟後，跨過畫布邊緣的區域會一直填充到畫布外面。在畫布外沒有閉合的區域不會填充。
- **連續填充** — 按住拖曳，會把經過的區域都填上。
- **漸層** — 開啟時，用漸層填充區域。

## 文字

| 工具設定 |
|---|
| ![](img/tool-text-settings.png ':class=panel') |

- 點一下在那裡輸入文字，或拖出一個那麼寬的文字框。點已有的文字可以再次編輯。
- 文字會進入 **那個儲存格的畫稿裡**（沒有單獨的文字圖層）。
- 用 **匯入字型檔案**（.ttf · .otf · .ttc）匯入的字型會隨專案檔案一起儲存。

## 形狀

| 工具庫 | 工具設定 |
|---|---|
| ![](img/tool-shape-library.png ':class=panel') | ![](img/tool-shape-settings.png ':class=panel') |

- 用目前筆刷繪製。按住 <kbd class="k-pc">Shift</kbd><kbd class="k-mac">⇧</kbd> 可以暫時切換 **鎖定比例**。

## 參考線

| 工具庫 | 工具設定 |
|---|---|
| ![](img/tool-guide-library.png ':class=panel') | ![](img/tool-guide-settings.png ':class=panel') |

- **每個鏡頭** 有自己的參考線。對稱參考線同時只有一條起作用；透視參考線可以多條一起起作用。
- 拖曳畫布上的控制桿，可以移動原點、角度、消失點和視平線。
- 在工具庫的參考線列上變更顏色和不透明度。切換到其他工具時線條保持不變。
- 在透視參考線的工具設定中，設定視平線的顯示、顏色和位置，以及每個滅點的位置和線條密度（最高 192）。

## 選擇

| 工具庫 | 工具設定 |
|---|---|
| ![](img/tool-select-library.png ':class=panel') | ![](img/tool-select-settings.png ':class=panel') |

| 按鍵 | 模式 |
|---|---|
| 按下時按住 <kbd class="k-pc">Shift</kbd><kbd class="k-mac">⇧</kbd> | 新增到選取範圍 |
| 開始拖曳後按住 <kbd class="k-pc">Alt</kbd><kbd class="k-mac">⌥</kbd>（直到放開） | 從選取範圍減去 |
| 兩者都按 | 與選取範圍交叉（只保留重疊部分） |

- 拖曳時使用的按鍵可在 **設定**（⚙）→ **鍵盤快速鍵** 的 **工具輔助鍵** 裡變更。像 <kbd class="k-pc">Alt</kbd><kbd class="k-mac">⌥</kbd> 這樣畫布也會用到的鍵（移動 · 滴管），按下之前就按住時歸畫布，拖曳途中按下時歸工具。
- 點多邊形的第一個點或按 <span data-k="edit-confirm"></span> 來閉合多邊形。不拖曳只點一下會清除選取範圍。
- 移到其他儲存格或圖層時，選取範圍會保留。
- 選取範圍完成後，選取範圍下方的膠囊裡有 **取消選擇** · **在畫布內反向選取** · **反向選取到畫布之外** · **消除鋸齒** 按鈕。

## 變形

| 工具庫 | 工具設定 |
|---|---|
| ![](img/tool-move-library.png ':class=panel') | ![](img/tool-move-settings.png ':class=panel') |

| 模式 | 按鍵 |
|---|---|
| 普通變形 | <span data-k="tool-transform-normal"></span> |
| 自由變形 | <span data-k="tool-transform-free"></span> |

- 在框內拖曳是移動，框外拖曳是旋轉，拖角是縮放（拖曳途中按 <kbd class="k-pc">Alt</kbd><kbd class="k-mac">⌥</kbd> = 以對角為基準），拖邊的中點是單方向縮放。
- 沒有選取範圍時，整張畫稿一起變形。
- 在時間軸上選取 **多個儲存格和圖層** 再變形，範圍內的每張畫稿都會得到同樣的變形（隱藏的圖層和空儲存格會跳過）。
- 拿起變形工具時，框下方的膠囊裡有 **消除鋸齒** · **水平翻轉** · **垂直翻轉** · ✓（**套用**） · ✕（**取消**） 按鈕。

## 裁切

| 工具庫 | 工具設定 |
|---|---|
| ![](img/tool-cut-library.png ':class=panel') | ![](img/tool-cut-settings.png ':class=panel') |

- 把圈起來的部分拿起來，可以移動。關閉 **刪除原圖** 就變成複製。**參考** 選擇讀取的對象：**顯示** / **圖層**。
- **印章** — 點一下把拿著的東西蓋一次，拖曳可以連續蓋。拖曳時蓋章的間隔由工具設定裡的 **間距** 決定（相對於拿著的畫的大小的 %，一開始是 100%）。**註冊為筆尖** 會把它做成筆刷筆尖。

## 確認與取消

| | 按鍵 |
|---|---|
| 確認 ![](img/icon-rail-confirm-button.png ':class=icon :no-zoom') | <span data-k="edit-confirm"></span> |
| 取消 | <span data-k="selection-transform-cancel"></span> |

- 套用之前，復原會一步一步退回每個操作；套用之後，整個變形會一次復原。
- 切換到別的工具時，正在進行的變形會被套用。
