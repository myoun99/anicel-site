# 수정 작업

받은 컷을 불러와 타임라인에 놓고, 수정을 그려 돌려주기까지입니다.

## 1. 캔버스 크기

받은 그림과 같은 크기로 맞춥니다. 클립스튜디오 · TVPaint 파일로 받았으면 2번부터 시작합니다.

<!-- step:cut-size -->
![](img/icon-cut-menu-button.png ':class=icon :no-zoom') **컷** › **캔버스 크기** → [컷별 캔버스 크기](/ko/canvas-size)
<!-- /step -->

## 2. 소재 불러오기

### 클립스튜디오 · TVPaint 파일이 있으면

`.clip` 이나 `.tvpp` 가 있으면 그 파일을 바로 엽니다. 레이어 · 타이밍 · 캔버스 크기를 그대로 가진 새 프로젝트로 열리므로, 3~5번은 건너뛰고 6번으로 갑니다. 원본 파일은 바뀌지 않습니다.

<!-- step:program-file -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **프로젝트** › **파일 열기** › **파일** → [TVPaint · CLIP STUDIO 파일](/ko/files?id=other-apps)
<!-- /step -->

### 컷 폴더로 열기

컷은 보통 그림이 든 폴더로 옵니다. 디지털 타임시트(**XDTS** · **TDTS**)가 들어 있으면 함께 불러옵니다.

<!-- step:material-folder -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **프로젝트** › **폴더 열기** → [미디어 패널과 임포트](/ko/media-pool)
<!-- /step -->

### 직접 선택해서 열기

<!-- step:material-files -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **프로젝트** › **파일 열기** › **파일** → [미디어 패널과 임포트](/ko/media-pool)
<!-- /step -->

## 3. 임포트 창

![](img/import-folder.png)

- **A1 · A2 · A3** 처럼 번호만 다른 그림은 한 줄로 묶여 **A** 레이어의 1 · 2 · 3 이 됩니다.
- 색 라벨은 폴더 이름의 공정(`_lo` · `_gen` …)을 따릅니다.

<!-- step:import-window -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **넣을 곳** › **새 레이어** · **레이어 마크** · **임포트** → [미디어 패널과 임포트](/ko/media-pool)
<!-- /step -->

## 4. 빈 줄 지우기

처음부터 있던 빈 **A** 줄은 이름을 끌어 고르고 지웁니다.

<!-- step:empty-row -->
![](img/icon-shared-delete-button.png ':class=icon :no-zoom') **삭제** → [레이어 한눈에](/ko/layers)
<!-- /step -->

## 5. 타이밍

### 디지털 타임시트가 있으면

![](img/sheet-timed.png)

그림의 길이 · 컷 길이 · 대사 · 카메라가 이미 시트대로 놓여 있습니다. → [디지털 타임시트](/ko/media-pool?id=digital-sheet)

### 없으면

![](img/material-timed.png)

줄 전체의 길이를 한 번에 맞추고, 길이가 다른 그림은 블록 끝을 끌어 맞춥니다.

<!-- step:timing -->
![](img/icon-set-comma-3-button.png ':class=icon :no-zoom') **프레임** › **행 전체 선택** · **3코마로 설정** → [타임라인](/ko/timeline)
<!-- /step -->

<!-- step:cut-length -->
![](img/icon-cut-menu-button.png ':class=icon :no-zoom') **컷** › **컷 길이** → [타임라인](/ko/timeline)
<!-- /step -->

## 6. 재생

<!-- step:play -->
![](img/icon-playback-play-button.png ':class=icon :no-zoom') **재생 / 일시정지** → [재생과 녹음](/ko/playback)
<!-- /step -->

## 7. 수정

![](img/correction-drawn.png)

고칠 줄을 고르고, 그 위에 수정 레이어를 붙입니다. 작화감독 수정이면 라벨도 작화감독으로 고릅니다.

<!-- step:correction-layer -->
![](img/icon-add-layer-attach-above.png ':class=icon :no-zoom') **새 레이어** › **위에 싱크 어태치 레이어** · **레이어 마크** › **레이아웃** › **연출** → [어태치 레이어](/ko/attach-layers)
<!-- /step -->

<!-- step:correction-draw -->
![](img/icon-tool-brush-button.png ':class=icon :no-zoom') **브러시 도구** → [브러시](/ko/brushes)
<!-- /step -->

## 8. 수정만 출력

![](img/export-correction.png)

라벨을 수정으로 고르면 수정한 그림만 셀로 나갑니다. 타임시트를 고치지 않았으면 **내보낼 종류** 에서 **타임시트** 를 끄고, 필요하면 타임시트도 출력합니다.

<!-- step:correction-export -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **프로젝트** › **내보내기** › **셀 · 타임시트** · **라벨** › **레이아웃** › **연출** · **내보낼 종류** › **타임시트** → [출력](/ko/export)
<!-- /step -->
