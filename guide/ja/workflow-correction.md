# 修正作業

受け取ったカットを読み込んでタイムラインに並べ、修正を描いて返すまで。

## 1. カンバスサイズ

受け取った絵と同じサイズに合わせます。

<!-- step:cut-size -->
![](img/icon-cut-menu-button.png ':class=icon :no-zoom') **カット** › **カンバスサイズ** → [カットごとのカンバスサイズ](/ja/canvas-size)
<!-- /step -->

## 2. 素材を読み込む

### カットフォルダで受け取ったとき

<!-- step:material-folder -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **プロジェクト** › **フォルダを開く** → [メディアパネルとインポート](/ja/media-pool)
<!-- /step -->

### 画像ファイルで受け取ったとき

<!-- step:material-files -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **プロジェクト** › **ファイルを開く** › **ファイル** → [メディアパネルとインポート](/ja/media-pool)
<!-- /step -->

### .clip・.tvpp で受け取ったとき

プロジェクトとして開きます。レイヤーとタイミングは入っているので、**6. 再生** から続けます。

<!-- step:material-document -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **プロジェクト** › **ファイルを開く** › **ファイル** → [TVPaint・CLIP STUDIO のファイル](/ja/files?id=other-apps)
<!-- /step -->

### シートを写真・PDF で受け取ったとき

<!-- step:material-sheet -->
![](img/icon-rail-group-rail-R5.png ':class=icon :no-zoom') **サブビューア** › **ファイルを開く** → [メディアパネルとインポート](/ja/media-pool)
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

![](img/material-timed.png)

行全体の長さをまとめて合わせ、長さの違う絵はブロックの端をドラッグしてシートどおりにします。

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

ラベルで修正を選ぶと、修正した絵だけがセルで出ます。タイムシートもいっしょに出ます。**A3e** のように名前の終わりに文字を付けるには、**命名** の **接尾辞** に書きます。

<!-- step:correction-export -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **プロジェクト** › **書き出し** › **セル** · **ラベル** › **レイアウト** › **演出** → [書き出し](/ja/export)
<!-- /step -->
