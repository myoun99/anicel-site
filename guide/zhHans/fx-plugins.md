# 制作 FX 插件

你可以自己编写效果并添加到 Anicel。插件是一个 WGSL 计算着色器（`plugin.wgsl`）加上它的说明（`plugin.json`），打包成 `.anifx`。Anicel 在每台设备上都用 GPU、只用整数运行它，所以 Windows、Mac、Linux、Android、iPad 和 iPhone 画出的是同一张图。

## SDK

| | |
|---|---|
| 源代码 | [github.com/myoun99/anicel-fx-sdk](https://github.com/myoun99/anicel-fx-sdk)（MIT） |
| 下载 | [anicel-fx-sdk-2.4.0.zip](https://github.com/myoun99/anicel-fx-sdk/archive/refs/tags/v2.4.0.zip) — 当前 Anicel 读取的版本 |

- **`anicel-fx`** 命令（`check`、`pack`）。它用与 Anicel 相同的源代码检查着色器，所以 Anicel 不接受的，它会用同样的话告诉你。
- 七个示例 — Invert、Shadow、Box blur、Fill from a layer、Iris、Blink、Shared box blur。七个示例合起来调用了 Anicel 提供的所有函数，读取了所有种类的值。复制一个示例的文件夹开始编写。
- 写法（Anicel 提供的函数、数值的形式、规则）在 SDK 的 README 里；完整规范是 `fx_wgsl` 的文档。

## 步骤

1. 安装 Rust 1.88 或更高版本（[rustup](https://rustup.rs)）。
2. 在解压后的文件夹里安装命令。

```sh
cargo install --path anicel_fx
```

3. 检查并打包。

```sh
anicel-fx check anicel_fx/examples/shadow
anicel-fx pack anicel_fx/examples/shadow
```

会生成 `shadow.anifx`。

4. 在 Anicel 中打开它，会出现 **安装 FX 插件** 窗口 — [效果与变换](/zhHans/effects)。

## 规范版本

这个 SDK 是规范 2。调用 `anicel_spends` 的插件从 Anicel 1.0.1 起可以读取，不调用的从 1.0.0 起就可以。`anicel-fx check` 会告诉您从哪个 Anicel 起可以读取。
