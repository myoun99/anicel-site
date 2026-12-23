# Making FX plugins

You can write effects of your own and add them to Anicel. A plugin is one compute shader in WGSL (`plugin.wgsl`) and what it says of itself (`plugin.json`), packed into an `.anifx`. Anicel runs it on the GPU of every device, in integers alone, so Windows, Mac, Linux, Android, iPad and iPhone draw the same picture.

## The SDK

| | |
|---|---|
| Source | [github.com/myoun99/anicel-fx-sdk](https://github.com/myoun99/anicel-fx-sdk) (MIT) |
| Download | [anicel-fx-sdk-2.4.0.zip](https://github.com/myoun99/anicel-fx-sdk/archive/refs/tags/v2.4.0.zip) — the one today's Anicel reads |

- The **`anicel-fx`** command (`check`, `pack`). It checks a shader with the same source Anicel checks with, so it refuses what Anicel refuses, in the same words.
- Seven examples — Invert, Shadow, Box blur, Fill from a layer, Iris, Blink and Shared box blur. Between them they call every function Anicel gives and read every kind of value. Copy an example's folder to start your own.
- How to write one (the functions Anicel gives, the shape of the values, the rules) is in the SDK's README; the spec in full is `fx_wgsl`'s documentation.

## Steps

1. Install Rust 1.88 or later ([rustup](https://rustup.rs)).
2. In the folder you unzipped, install the command.

```sh
cargo install --path anicel_fx
```

3. Check and pack.

```sh
anicel-fx check anicel_fx/examples/shadow
anicel-fx pack anicel_fx/examples/shadow
```

That writes `shadow.anifx`.

4. Open it in Anicel and the **Install FX plugin** window appears — [Effects and transform](/en/effects).

## Spec version

This SDK is spec 2. A plugin that calls `anicel_spends` is read from Anicel 1.0.1 on, one that does not from 1.0.0 on. `anicel-fx check` tells you the first Anicel that reads yours.
