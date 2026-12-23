# FX 플러그인 만들기

이펙트는 직접 만들어 Anicel 에 더할 수 있습니다. 플러그인은 WGSL 컴퓨트 셰이더 하나(`plugin.wgsl`)와 그 설명(`plugin.json`)을 `.anifx` 로 묶은 것입니다. Anicel 은 어느 기기에서든 GPU 로, 정수만으로 돌리기 때문에 Windows · Mac · Linux · Android · iPad · iPhone 에서 같은 그림이 나옵니다.

## SDK

| | |
|---|---|
| 소스 | [github.com/myoun99/anicel-fx-sdk](https://github.com/myoun99/anicel-fx-sdk)(MIT) |
| 내려받기 | [anicel-fx-sdk-2.4.0.zip](https://github.com/myoun99/anicel-fx-sdk/archive/refs/tags/v2.4.0.zip) — 지금 Anicel 이 읽는 판 |

- **`anicel-fx`** 명령(`check` · `pack`). Anicel 자신과 같은 소스로 셰이더를 검사하므로, Anicel 이 받지 않는 것을 같은 말로 알려 줍니다.
- 예제 일곱 — Invert · Shadow · Box blur · Fill from a layer · Iris · Blink · Shared box blur. 일곱이 Anicel 이 주는 함수를 모두 부르고 값의 종류를 모두 읽습니다. 예제 폴더를 복사해서 시작합니다.
- 쓰는 법(Anicel 이 내주는 함수 · 값의 꼴 · 지켜야 할 것)은 SDK 의 README 에, 스펙 전문은 `fx_wgsl` 의 문서에 있습니다.

## 만드는 법

1. Rust 1.88 이상을 설치합니다([rustup](https://rustup.rs)).
2. zip 을 푼 폴더에서 명령을 설치합니다.

```sh
cargo install --path anicel_fx
```

3. 검사하고 묶습니다.

```sh
anicel-fx check anicel_fx/examples/shadow
anicel-fx pack anicel_fx/examples/shadow
```

`shadow.anifx` 가 생깁니다.

4. Anicel 에서 열면 **FX 플러그인 설치** 창이 뜹니다 — [이펙트와 변형](/ko/effects).

## 스펙 판

이 SDK 는 스펙 2 입니다. `anicel_spends` 를 부르는 플러그인은 Anicel 1.0.1 부터, 부르지 않는 플러그인은 1.0.0 부터 읽습니다. 어느 Anicel 부터 읽는지는 `anicel-fx check` 가 알려 줍니다.
