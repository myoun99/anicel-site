# タイムライン

いまのカットのレイヤーと時間を扱うパネルです。**一行がひとつのレイヤー、横が時間(フレーム)** です。レイヤーの行の欄と種類は[レイヤーの概要](/ja/layers)にあります。

![](img/timeline.png)

- ブロックひとつが絵一枚です。大きい数字は絵の名前、ブロックの端の小さい数字は長さ(フレーム数)です。
- パネル下部のタブで、**タイムライン** と[コンテパネル](/ja/storyboard)を切り替えます。
- ルーラー(いちばん上の番号の行)の左端のボタンで数え方を選びます — **コマ数**・**秒+コマ**・**ページ**(枚ごとに番号を数え直し、枚が変わる位置に p2 のように表示)。ルーラーのコマを右クリックかダブルクリックして **マーカーを追加／編集** を押すと **マーカーの新規作成** の画面(マーカーをダブルクリックすると **マーカーの編集**、**削除** もここ)が開いて **テキスト**・**色**・**長さ** を決め、置いたマーカーはドラッグで動かします。

## 上部のコマンドの行

| 場所 | 内容 |
|---|---|
| 左 | ![](img/icon-playback-skip-to-start-button.png ':class=icon :no-zoom') ![](img/icon-playback-play-button.png ':class=icon :no-zoom') ![](img/icon-playback-loop-toggle.png ':class=icon :no-zoom') ![](img/icon-timeline-camera-view-button.png ':class=icon :no-zoom') ![](img/icon-playback-record-voice-button.png ':class=icon :no-zoom') → [再生と録音](/ja/playback) |
| ピル | **カット**・**レイヤー**・**フレーム**・**共用**・**Fx** |
| 右 | カット名・ズーム(左右にドラッグ)・タイムラインを全体表示・**⇄**(Xシートで表示 / タイムラインで表示) |


## 選ぶ・動かす

ブロック・コマ・レイヤー・キー・[コンテパネル](/ja/storyboard)のカットブロック、すべて同じルールです。

- **最初のドラッグで選びます**(ひとつでも複数でも、複数の行にまたがっても)。
- **選んだところをもう一度ドラッグすると動かします。** 複数の行にまたがる選択は、どの行でつかんでもいっしょに動きます。
- ブロックの前の端を後ろへドラッグすると、前にくっついたブロックがついて伸び、ブロックの終わりを越えると通り過ぎたブロックが消えます。前へドラッグすると前のブロックにかぶさって伸び、すっかり隠れたブロックは消えます。複数のブロックを選んだまま前の端を後ろへドラッグすると、引いたコマ数ずつ飛ばして間引きます(1コマなら 1・3・5・7…、2コマなら 1・4・7… が残る)。
- 動かした絵が、その行の同じ名前の絵の上に置かれると、リンクするかをたずねます。
- ブロックを **ダブルクリック** すると、そのブロックの編集画面が開きます(下の「編集」)。

## カットのピル

| 操作 | 内容 |
|---|---|
| ＋ 新規カット | 名前とカンバスサイズを決める画面が開き、いまのカットの後ろに新しいカットができます。サイズにはいまのカットのものが先に入っていて、カットのない位置では既定値です |
| レイヤーマーク | カットのラベル → [カラーラベルとテイク](/ja/layer-labels) |
| カットスタッフ | このカットのスタッフ |
| カンバスサイズ | → [カットごとのカンバスサイズ](/ja/canvas-size) |
| 兼用カットを作成・兼用カットに変換 | → [兼用カット](/ja/linked-cuts) |
| カットを新規プロジェクトに分離（全カットで1プロジェクト / カットごとに1プロジェクト） | 選んだカットを新しいタブの新しいプロジェクトにコピーします。元のプロジェクトはそのままです |

カット名は、[コンテパネル](/ja/storyboard)でカットブロックを選んで **編集**(またはダブルクリック)で変えます。カットの長さは、最後のブロックの後ろにあるカットの終わりのハンドルをドラッグして変えます。

## レイヤーのピル

![](img/pill-layer.png ':size=116')

| | 操作 | キー | |
|---|---|---|---|
| ![](img/icon-timeline-toolbar-add-layer-button.png ':class=icon :no-zoom') | 新規レイヤー | <span data-k="layer-add"></span> | 横の ▾ で種類を選ぶ → [レイヤーの概要](/ja/layers) |

**レイヤー** を押すとメニューが開きます — **レイヤー名を変更**・**アタッチを解除**。**レイヤーカラー** をオンにすると、黒いところはレイヤーカラーで、白いところはサブカラーで見えます(描いた絵はそのまま)。

![](img/menu-layer.png ':size=184')

## フレームのピル

![](img/pill-frame.png ':size=361.5')

| | 操作 | キー | |
|---|---|---|---|
| ![](img/icon-new-frame-button.png ':class=icon :no-zoom') | 新規フレーム | <span data-k="frame-new-drawing"></span> | 選んだコマに新しい絵(レーンでは新しいキー) |
| ![](img/icon-blank-exposure-button.png ':class=icon :no-zoom') | 空にする | <span data-k="frame-blank-exposure"></span> | 選んだコマを空きコマに |
| ![](img/icon-toggle-mark-one-button.png ':class=icon :no-zoom') | 中割りマーク1 | <span data-k="frame-toggle-mark-one"></span> | → [アニメーションレイヤー](/ja/animation-layers) |
| ![](img/icon-toggle-mark-button.png ':class=icon :no-zoom') | 中割りマーク2 | <span data-k="frame-toggle-mark"></span> |  |
| ![](img/icon-push-blocks-button.png ':class=icon :no-zoom') | 押し出し(コマを開ける) | <span data-k="timeline-push-blocks"></span> | 選んだ位置に空きコマを開ける |
| ![](img/icon-pull-blocks-button.png ':class=icon :no-zoom') | 詰め(コマを詰める) | <span data-k="timeline-pull-blocks"></span> | 選んだ位置の空きコマを詰める |
| ![](img/icon-set-comma-1-button.png ':class=icon :no-zoom') ![](img/icon-set-comma-2-button.png ':class=icon :no-zoom') ![](img/icon-set-comma-3-button.png ':class=icon :no-zoom') ![](img/icon-set-comma-4-button.png ':class=icon :no-zoom') ![](img/icon-set-comma-n-button.png ':class=icon :no-zoom') | 1・2・3・4・N コマ | <span data-k="timeline-comma-1 timeline-comma-2 timeline-comma-3 timeline-comma-4 timeline-comma-n"></span> | 選んだブロックの長さをまとめて(後ろのブロックは詰まったり送られたりする) |

**フレーム** を押すと一覧が開きます — **行全体を選択**(その行のブロックすべて)・**名前の先頭の0を削除**・**フレーム自動生成**<span data-k="frame-auto-create" data-k-paren></span>:オンにしておくと、空きコマに描くだけで絵ができる・**中割りマークを自動追加**<span data-k="frame-mark-every" data-k-paren></span>:n コマごとにマーク。

## 共用のピル

何を選んでいても(ブロック・レイヤー・キー・カット)、同じボタンが応えます。

![](img/pill-shared.png ':size=308')

| | 操作 | キー | |
|---|---|---|---|
| ![](img/icon-shared-edit-button.png ':class=icon :no-zoom') | 編集 | <span data-k="edit-instance"></span> | 選んだものの編集画面([下](/ja/timeline?id=編集)) |
| ![](img/icon-shared-auto-name-button.png ':class=icon :no-zoom') | 自動命名 | <span data-k="edit-auto-name"></span> | 選んだブロックに開始番号から順に名前 |
| ![](img/icon-shared-cut-button.png ':class=icon :no-zoom') | 切り取り | <span data-k="edit-cut"></span> |  |
| ![](img/icon-shared-copy-button.png ':class=icon :no-zoom') | コピー | <span data-k="edit-copy"></span> |  |
| ![](img/icon-shared-paste-independent-button.png ':class=icon :no-zoom') | 独立して貼り付け | <span data-k="edit-paste-independent"></span> | 新しい絵として貼り付ける |
| ![](img/icon-shared-paste-linked-button.png ':class=icon :no-zoom') | リンクして貼り付け | <span data-k="edit-paste-linked"></span> | 同じ絵として貼り付ける(片方を直すと両方変わる) |
| ![](img/icon-shared-unlink-button.png ':class=icon :no-zoom') | リンクから独立 | <span data-k="edit-unlink"></span> | リンクされた絵やキーを別々に切り離す |
| ![](img/icon-shared-duplicate-button.png ':class=icon :no-zoom') | 複製 | <span data-k="edit-duplicate"></span> | 選んだレイヤー(コンテパネルではカット)を複製 |
| ![](img/icon-shared-merge-button.png ':class=icon :no-zoom') | 結合 | <span data-k="edit-merge"></span> | 下 |
| ![](img/icon-shared-delete-button.png ':class=icon :no-zoom') | 削除 | <span data-k="edit-delete"></span> | 選んだものを消す(カット > レイヤー > コマの順に大きいもの) |
| ![](img/icon-shared-colour-edit-button.png ':class=icon :no-zoom') | 色編集 |  | 選んだ絵の色を変える・消す → [色](/ja/color) |

**結合** — 選んだレイヤー(二つ以上、またはフォルダー一つ)を一枚に — 見えていたとおりに焼き込んで、いちばん上のレイヤーになります(取り消し一回)。見た目が変わるかもしれないときは先に知らせます。アタッチの付いたレイヤーを結合すると、選ばなかったアタッチは結果のレイヤーに付いたまま残ります。兼用カットのレイヤーはつながったカットでも一緒に結合され、参照の画像レイヤーと本体なしで選んだアタッチも、見えていたとおりに焼き込まれます。絵コンテレイヤーとそのアタッチは、それらどうしでだけ結合されます。指示の載ったブロックがあるレイヤーと、兼用カットでアタッチが付いているかアタッチであるレイヤーは、まだ飛ばします。

フレームの選択範囲が一つの行のブロックを二つ以上含んでいると、**結合** は行ごとにそのブロックを **ブロック一つ** にします — いちばん左のブロックの位置から最後のブロックの終わりまで(間の空きコマも覆う)、名前はいちばん左のブロックのもの、重なるところは左のブロックの絵が上(取り消し一回)。

## 編集

ブロックを選んで **編集**<span data-k="edit-instance" data-k-paren></span>を押すか、ブロックをダブルクリックすると、選んだものに合った画面が開きます。

![](img/se-edit.png)

| 選んだもの | 画面で決めること |
|---|---|
| 絵のブロック(アニメーション・絵コンテ・画像) | 絵の名前 |
| SE のブロック | 名前(話者)・タイプ(ON・OFF・MONO)・セリフ・リンクされた音声 → [サウンド(SE)レイヤー](/ja/sound-layers) |
| ディレクションのブロック | 指示(PAN など)・名前・始点・終点 → [カメラ・ディレクション・トランジション](/ja/camera-section) |
| トランジションのブロック | 転換の種類(FI・FO など) |
| レーンのキー | キーの名前・速さ・パス・ロービング → [エフェクトとトランスフォーム](/ja/effects) |
| レイヤー | レイヤー名(複数をまとめて) |
| コンテパネルのカット | カット名 |

## Xシート

右端の **⇄**(Xシートで表示)を押すと、タイムラインが紙のタイムシートのように **縦** に変わります(上から下が時間、左から ACTION・SE・CAM の列)。することはタイムラインと同じで、矢印キーの向きがシートに沿います。→ [ショートカット](/ja/shortcuts)

## ズーム

- 右のズームの数値を左右にドラッグして、コマの幅を変えます。**タイムラインを全体表示** は、カット全体がパネルに収まるようにします。
- Alt を押したままホイールを回すと、カーソルの位置を基準にズームします(Xシート・[コンテパネル](/ja/storyboard)も同じ)。フレームの領域を2本指で広げたり狭めたりしても、指のあいだを基準にズームします([タッチとペン](/ja/touch-pen)の **2本指ドラッグ** が **画面（移動・ズーム・回転）** のとき)。
- [環境設定](/ja/preferences) → **表示** → **ブロック内のフレーム線** をオンにすると、ブロックの中にもフレームごとに縦線が引かれます。
