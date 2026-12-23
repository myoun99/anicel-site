# 製作 FX 外掛程式

您可以自己編寫效果並新增到 Anicel。外掛程式是一個 WGSL 計算著色器（`plugin.wgsl`）加上它的說明（`plugin.json`），打包成 `.anifx`。Anicel 在每台裝置上都用 GPU、只用整數執行它，所以 Windows、Mac、Linux、Android、iPad 和 iPhone 畫出的是同一張圖。

## SDK

| | |
|---|---|
| 源代碼 | [github.com/myoun99/anicel-fx-sdk](https://github.com/myoun99/anicel-fx-sdk)（MIT） |
| 下載 | [anicel-fx-sdk-2.4.0.zip](https://github.com/myoun99/anicel-fx-sdk/archive/refs/tags/v2.4.0.zip) — 目前 Anicel 讀取的版本 |

- **`anicel-fx`** 指令（`check`、`pack`）。它用與 Anicel 相同的源代碼檢查著色器，所以 Anicel 不接受的，它會用同樣的話告訴您。
- 七個範例 — Invert、Shadow、Box blur、Fill from a layer、Iris、Blink、Shared box blur。七個範例合起來調用了 Anicel 提供的所有函數，讀取了所有種類的值。複製一個範例的資料夾開始編寫。
- 寫法（Anicel 提供的函數、數值的形式、規則）在 SDK 的 README 裡；完整規範是 `fx_wgsl` 的文件。

## 步驟

1. 安裝 Rust 1.88 或更高版本（[rustup](https://rustup.rs)）。
2. 在解壓後的資料夾裡安裝指令。

```sh
cargo install --path anicel_fx
```

3. 檢查並打包。

```sh
anicel-fx check anicel_fx/examples/shadow
anicel-fx pack anicel_fx/examples/shadow
```

會生成 `shadow.anifx`。

4. 在 Anicel 中開啟它，會出現 **安裝 FX 外掛程式** 視窗 — [效果與變形](/zhHant/effects)。

## 規範版本

這個 SDK 是規範 2。呼叫 `anicel_spends` 的外掛程式從 Anicel 1.0.1 起可以讀取，不呼叫的從 1.0.0 起就可以。`anicel-fx check` 會告訴您從哪個 Anicel 起可以讀取。
