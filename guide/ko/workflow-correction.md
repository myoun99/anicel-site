# 수정 작업

받은 컷을 불러와 타임라인에 놓고, 수정을 그려 돌려주기까지입니다.

## 1. 캔버스 크기

받은 그림과 같은 크기로 맞춥니다.

<!-- step:cut-size -->
![](img/icon-cut-menu-button.png ':class=icon :no-zoom') **컷** › **캔버스 크기** → [컷별 캔버스 크기](/ko/canvas-size)
<!-- /step -->

## 2. 소재 불러오기

### 컷 폴더로 받았을 때

<!-- step:material-folder -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **프로젝트** › **폴더 열기** → [미디어 패널과 임포트](/ko/media-pool)
<!-- /step -->

### 그림 여러 장으로 받았을 때

<!-- step:material-files -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **프로젝트** › **파일 열기** › **파일** → [미디어 패널과 임포트](/ko/media-pool)
<!-- /step -->

### .clip · .tvpp 파일로 받았을 때

프로젝트로 열립니다. 레이어와 타이밍이 들어 있으니 **6. 재생** 부터 이어 갑니다.

<!-- step:material-document -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **프로젝트** › **파일 열기** › **파일** → [TVPaint · CLIP STUDIO 파일](/ko/files?id=other-apps)
<!-- /step -->

### 시트를 사진 · PDF 로 받았을 때

<!-- step:material-sheet -->
![](img/icon-rail-group-rail-R5.png ':class=icon :no-zoom') **서브 뷰어** › **파일 열기** → [미디어 패널과 임포트](/ko/media-pool)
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

![](img/material-timed.png)

줄 전체의 길이를 한 번에 맞추고, 길이가 다른 그림은 블록 끝을 끌어 시트대로 맞춥니다.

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

라벨을 수정으로 고르면 수정한 그림만 셀로 나갑니다. 타임시트도 함께 나갑니다. **A3e** 처럼 이름 끝에 글자를 붙이려면 **이름 규칙** 의 **접미사** 에 적습니다.

<!-- step:correction-export -->
![](img/icon-top-strip-project-button.png ':class=icon :no-zoom') **프로젝트** › **내보내기** › **셀** · **라벨** › **레이아웃** › **연출** → [출력](/ko/export)
<!-- /step -->
