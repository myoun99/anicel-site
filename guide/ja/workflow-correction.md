# 修正作業

受け取ったカットを読み込んでタイムラインに並べ、修正を描いて返すまで。

## 1. カンバスサイズ

受け取った絵と同じサイズに合わせます。CLIP STUDIO・TVPaint のファイルで受け取ったときは、2 から始めます。

<!-- step:cut-size -->
![](img/icon-cut-menu-button.png ':class=icon :no-zoom') **カット** › **カンバスサイズ** → [カットごとのカンバスサイズ](/ja/canvas-size)
<!-- /step -->

## 2. 素材を読み込む

### CLIP STUDIO・TVPaint のファイルがあるとき

`.clip` や `.tvpp` があれば、そのファイルをそのまま開きます。レイヤー・タイミング・カンバスサイズをそのまま持った新しいプロジェクトとして開くので、3〜5 は飛ばして 6 へ進みます。元のファイルは変わりません。

<!-- step:program-file -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **プロジェクト** › **ファイルを開く** › **ファイル** → [TVPaint・CLIP STUDIO のファイル](/ja/files?id=other-apps)
<!-- /step -->

### カットフォルダで開く

カットはふつう、絵の入ったフォルダで届きます。デジタルタイムシート(**XDTS**・**TDTS**)が入っていれば、いっしょに読み込みます。

<!-- step:material-folder -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **プロジェクト** › **フォルダを開く** → [メディアパネルとインポート](/ja/media-pool)
<!-- /step -->

### ファイルを選んで開く

<!-- step:material-files -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **プロジェクト** › **ファイルを開く** › **ファイル** → [メディアパネルとインポート](/ja/media-pool)
<!-- /step -->

## 3. インポート画面

![](img/import-folder.png)

- **A1・A2・A3** のように番号だけが違う絵は1行にまとまり、**A** レイヤーの 1・2・3 になります。
- カラーラベルはフォルダ名の工程(`_lo`・`_gen` …)に従います。

<!-- step:import-window -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **配置先** › **新規レイヤー** · **レイヤーマーク** · **インポート** → [メディアパネルとインポート](/ja/media-pool)
<!-- /step -->

## 4. 空の行を削除

最初からある空の **A** の行は、名前をドラッグして選び、削除します。

<!-- step:empty-row -->
![](img/icon-shared-delete-button.png ':class=icon :no-zoom') **削除** → [レイヤーの概要](/ja/layers)
<!-- /step -->

## 5. タイミング

### デジタルタイムシートがあるとき

![](img/sheet-timed.png)

絵の長さ・カットの長さ・セリフ・カメラが、もうシートどおりに置かれています。→ [デジタルタイムシート](/ja/media-pool?id=digital-sheet)

### ないとき

![](img/material-timed.png)

行全体の長さをまとめて合わせ、長さの違う絵はブロックの端をドラッグして合わせます。

<!-- step:timing -->
![](img/icon-set-comma-3-button.png ':class=icon :no-zoom') **フレーム** › **行全体を選択** · **3コマに設定** → [タイムライン](/ja/timeline)
<!-- /step -->

<!-- step:cut-length -->
![](img/icon-cut-menu-button.png ':class=icon :no-zoom') **カット** › **カット尺** → [タイムライン](/ja/timeline)
<!-- /step -->

## 6. 再生

<!-- step:play -->
![](img/icon-playback-play-button.png ':class=icon :no-zoom') **再生 / 一時停止** → [再生と録音](/ja/playback)
<!-- /step -->

## 7. 修正

![](img/correction-drawn.png)

直す行を選び、その上に修正レイヤーを付けます。作監修正なら、ラベルも作画監督を選びます。

<!-- step:correction-layer -->
![](img/icon-add-layer-attach-above.png ':class=icon :no-zoom') **新規レイヤー** › **上にシンクのアタッチレイヤー** · **レイヤーマーク** › **レイアウト** › **演出** → [アタッチレイヤー](/ja/attach-layers)
<!-- /step -->

<!-- step:correction-draw -->
![](img/icon-tool-brush-button.png ':class=icon :no-zoom') **ブラシツール** → [ブラシ](/ja/brushes)
<!-- /step -->

## 8. 修正だけを書き出し

![](img/export-correction.png)

ラベルで修正を選ぶと、修正した絵だけがセルで出ます。タイムシートを直していなければ **書き出す種類** の **タイムシート** をオフにし、必要ならタイムシートも書き出します。

<!-- step:correction-export -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **プロジェクト** › **書き出し** › **セル · タイムシート** · **ラベル** › **レイアウト** › **演出** · **書き出す種類** › **タイムシート** → [書き出し](/ja/export)
<!-- /step -->
