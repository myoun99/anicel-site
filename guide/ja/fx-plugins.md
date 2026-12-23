# FX プラグインを作る

エフェクトは自分で作って Anicel に足せます。プラグインは WGSL のコンピュートシェーダーひとつ(`plugin.wgsl`)と、その説明(`plugin.json`)を `.anifx` にまとめたものです。Anicel はどの端末でも GPU で、整数だけで動かすので、Windows・Mac・Linux・Android・iPad・iPhone で同じ絵になります。

## SDK

| | |
|---|---|
| ソース | [github.com/myoun99/anicel-fx-sdk](https://github.com/myoun99/anicel-fx-sdk)(MIT) |
| ダウンロード | [anicel-fx-sdk-2.4.0.zip](https://github.com/myoun99/anicel-fx-sdk/archive/refs/tags/v2.4.0.zip) — 今の Anicel が読む版 |

- **`anicel-fx`** コマンド(`check`・`pack`)。Anicel 自身と同じソースでシェーダーをチェックするので、Anicel が受け付けないものを同じ言葉で知らせます。
- 例が七つ — Invert・Shadow・Box blur・Fill from a layer・Iris・Blink・Shared box blur。七つで Anicel が渡す関数をすべて呼び、値の種類をすべて読みます。例のフォルダーをコピーして始めます。
- 書き方(Anicel が用意する関数・値の形・決まりごと)は SDK の README に、仕様の全文は `fx_wgsl` のドキュメントにあります。

## 作り方

1. Rust 1.88 以上を入れます([rustup](https://rustup.rs))。
2. zip を展開したフォルダーで、コマンドを入れます。

```sh
cargo install --path anicel_fx
```

3. チェックして、まとめます。

```sh
anicel-fx check anicel_fx/examples/shadow
anicel-fx pack anicel_fx/examples/shadow
```

`shadow.anifx` ができます。

4. Anicel で開くと **FXプラグインをインストール** の画面が出ます — [エフェクトとトランスフォーム](/ja/effects)。

## 仕様の版

この SDK は仕様 2 です。`anicel_spends` を呼ぶプラグインは Anicel 1.0.1 から、呼ばないプラグインは 1.0.0 から読めます。どの Anicel から読めるかは `anicel-fx check` が教えます。
