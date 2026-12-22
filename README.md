# AI 지휘자 · 무료 3AI

제미나이(Gemini) · Groq · OpenRouter 세 AI에 같은 질문을 동시에 보내고,
지휘자 AI가 공통점·차이점을 비교해 **최종 결론 하나**로 정리해 주는 무료 AI 비교 앱입니다.

- 🌐 **홈 화면 앱(PWA)**: https://khslks-spec.github.io/ai-conductor/
- 📱 **Android APK (Release v1.4.0)**: https://github.com/khslks-spec/ai-conductor/releases/download/v1.4.0/ai-conductor-v1.4.0.apk

## 사용법

1. 앱(또는 PWA)을 엽니다.
2. 상단 **⚙️ API 설정**에서 무료 API 키를 1개 이상 입력합니다.
   - 설정 패널 맨 위의 상태 칩 3개(Gemini · Groq · OpenRouter)로 연결 여부를 확인할 수 있습니다.
   - Gemini: https://aistudio.google.com/apikey
   - Groq: https://console.groq.com/keys
   - OpenRouter: https://openrouter.ai/keys
3. 질문을 입력하고 **지휘 실행**을 누릅니다.
   - 입력창 왼쪽 **+** 버튼으로 사진·PDF·문서(txt·md·csv·json·코드 등)를 첨부해 물어볼 수도 있습니다.
   - 메인 화면에는 질문과 **🎼 지휘자 최종 결론** 카드 하나만 표시됩니다. 진행 상황(`세 AI 응답 대기 중… (Gemini · Groq · OpenRouter)` → `지휘자가 최종 결론 정리 중…`)도 이 카드 안에 바로 보입니다.
   - 세 AI의 개별 답변은 헤더의 **3AI** 버튼(⚙️ API 설정 옆)을 누르면 아래에서 올라오는 흰색 창에서 카드 3장으로 볼 수 있고, **전체 결과 복사** 버튼도 그 안에 있습니다. 새 답변이 준비되면 3AI 버튼에 작은 파란 점이 뜹니다.

## 업데이트 내역

### v1.4.0 (2026-12-22)
- 🔍 **글씨를 훨씬 크고 편하게**: 스마트폰 세로 화면(360~412px)에서도 눈을 찡그리지 않아도 되도록 앱 전체 글씨를 키웠습니다.
  - **지휘자 최종 결론(메인 답변)**: `14.5px` → **`18px`**, 줄 간격 `1.72` — 매번 읽는 본문이 카카오톡 큰 글씨처럼 넉넉합니다.
  - **질문 박스** `15px` → **`17.5px`**, **입력창** `15px` → **`17.5px`**, **결론 배지** `12px` → **`14px`**, **카드 제목** `15px` → **`18px`**.
  - **3AI 개별 답변 시트**: 답변 본문 `13.5px` → **`17px`**(줄 간격 `1.68`), AI 이름 `13.5px` → **`16px`**, 모델명 `11px` → **`13px`**, 상태 알약 `11px` → **`13px`**, 참고 안내 `11.5px` → **`13.5px`**, 시트 제목 **`18px`**, 질문 요약 **`15px`**.
  - **설정 패널**: 항목 이름 `13px` → **`15.5px`**, 무료 키 발급 링크 `12px` → **`14px`**, 입력칸·선택칸 `14px` → **`16px`**, 안내 문구 `12px` → **`14px`**, 저장 버튼 `14px` → **`16px`**, 연결 상태 칩 `12px` → **`13.5px`**.
  - **기록·첨부·토스트**: 최근 질문 `13.5px` → **`16px`**, 시간 `11.5px` → **`13px`**, 첨부 칩 `12px` → **`14px`**, 첨부 크기 `10.5px` → **`12.5px`**, 첨부 안내 `12px` → **`14px`**, 토스트 `13px` → **`15px`**, 복사·닫기 버튼 `12px` → **`14px`**(엄지로 누르기 편한 여백).
  - **헤더**: 모바일에서 제목을 12px까지 줄이지 않고 **`AI 지휘자` `16.5px` + `v1.4.0` `11px`**로 크게 표시, 좁은 화면(≤480px)에서는 부제 `· 무료 3AI`를 숨겨 한 줄 유지. `3AI`·`⚙️ API 설정` 버튼은 **`13.5px`·높이 `38px`**, 로고는 `34px×34px`.
- v1.3.0의 흰 배경(#ffffff)·검정 글씨(#111111), 메인 화면은 질문 + 🎼 지휘자 최종 결론만, 3AI 시트, + 첨부 버튼, 같은 서명 키·`applicationId`(`com.khslks.aiconductor`)·`localStorage` 키를 그대로 유지합니다. `versionCode 5` / `versionName 1.4.0`.

### v1.3.0 (2026-12-22)
- 🧹 **첫 화면 예시 질문 카드 삭제**: 첫 화면 위쪽의 `소방감리 준비 3가지 · 유튜브 조회수 팁 · 허리 편한 이동 팁` 예시 질문 버튼 3개를 완전히 지웠습니다. 앱을 열면 헤더와 입력창(+ 버튼)만 있는 깔끔한 흰 화면입니다.
- 🎼 **메인 화면에는 지휘자 최종 결론만**: 질문 아래에는 **🎼 지휘자 최종 결론** 카드 하나만 보입니다. 실행 중에는 카드 안에 `세 AI 응답 대기 중… (Gemini · Groq · OpenRouter)` → `지휘자가 최종 결론 정리 중…` 진행 문구가 표시되고, 메인 화면의 복사 버튼은 `최종 결론 복사` 하나로 정리했습니다.
- 🤖 **세 AI 개별 답변은 헤더의 3AI 버튼으로**: ⚙️ API 설정 옆의 작은 **3AI** 버튼을 누르면 아래에서 흰색 창이 올라와 Gemini · Groq · OpenRouter 개별 답변 카드(상태·모델명·오류/참고 안내 포함)를 보여 줍니다. `닫기`·`전체 결과 복사` 버튼이 있으며, 아직 질문한 적이 없으면 `아직 질문 결과가 없어요.`라고 나옵니다. 예전 기록을 눌러 열어도 메인 결론과 개별 답변이 함께 복원됩니다.
- v1.2.0의 흰 배경(#ffffff)·검정 글씨(#111111), 설정 안 연결 상태 칩 3개, 동그란 **+** 첨부 버튼, 사진·PDF·문서 첨부, 같은 서명 키·`applicationId`(`com.khslks.aiconductor`)·`localStorage` 키를 그대로 유지합니다. `versionCode 5` / `versionName 1.4.0`.

### v1.2.0 (2026-12-22)
- 🔌 **연결 상태 3개를 설정 안으로**: 메인 화면 상단의 `Gemini / Groq / OpenRouter 연결됨` 칩 3개를 **⚙️ API 설정** 패널 맨 위로 옮겨 메인 화면을 깔끔하게 정리했습니다. 설정을 열면 예전처럼 초록/노랑/회색 점으로 연결 상태를 볼 수 있습니다.
- 🧹 **안내 문구 정리**: 헤더 제목 아래 부제와 첫 화면의 `질문 하나를 세 AI에 동시에 물어보세요` 안내 문구를 뺐습니다(예시 질문 버튼은 유지).
- ⚪ **흰 배경 + 검정 글씨 고정**: 다크 모드 미디어쿼리를 없애고 `#ffffff` 배경 / `#111111` 글씨로 고정했습니다. Android 앱도 상태바·내비게이션 바·WebView 배경을 흰색으로 바꾸고 어두운 아이콘(시계·배터리·뒤로가기)과 WebView 자동 다크 변환 끄기를 적용해, 폰이 다크 모드여도 항상 흰 화면으로 보입니다.
- ➕ **파일 첨부 버튼**: `📎 사진·파일` 글자 버튼을 입력창 왼쪽의 동그란 **+** 아이콘 버튼으로 바꿨습니다. 첨부·미리보기·제거 동작은 그대로입니다.
- v1.1.0과 같은 서명 키·`applicationId`(`com.khslks.aiconductor`)·`localStorage` 키를 써서 기존 앱 위에 덮어 설치하면 API 키와 기록이 그대로 남습니다. `versionCode 3` / `versionName 1.2.0`.

### v1.1.0 (2026-12-22)
- 📎 **사진·파일 첨부**: 사진(JPG·PNG·WebP·GIF, 큰 사진은 최대 1600px·JPEG 0.85로 자동 압축), PDF(최대 10MB), 문서·코드 파일(최대 30,000자)을 첨부해 3개 AI에 동시에 질문.
  - **Gemini**: 사진·PDF를 `inlineData`로 직접 읽음.
  - **OpenRouter**: 사진을 멀티모달 `image_url`로 전송(모델이 이미지를 지원하지 않으면 글 전용으로 자동 재시도하고 카드에 안내).
  - **Groq**: 글 전용 모델이라 사진은 제외(카드에 안내), 문서·코드 내용은 전달.
  - 기록에는 파일 이름·크기만 저장하고 사진 원본(base64)은 저장하지 않아 `localStorage` 용량을 지킵니다.
- 🎼 **최종 결론 위치 변경**: `지휘자 최종 결론` 카드를 세 AI 답변 카드 **맨 아래**로 옮겼습니다.
- Android WebView 파일 선택기(`onShowFileChooser`) 추가 — 앱에서도 사진·파일 첨부 가능, `versionCode 2` / `versionName 1.1.0`.
- API 키 저장 방식(`localStorage` 키 이름·형식)은 v1.0.0과 동일해 그대로 유지되며, v1.0.0 APK 위에 덮어 설치 가능(같은 서명 키).

### v1.0.0 (2026-12-22)
- 최초 공개: 제미나이 · Groq · OpenRouter 무료 3AI 동시 질문 + 지휘자 최종 종합, PWA + Android APK.

> API 키는 이 기기 브라우저의 `localStorage`(안드로이드 앱은 WebView 저장소)에만 저장되며
> 어떤 서버도 거치지 않고 각 AI 공식 서버로만 직접 전송됩니다.
> 이 저장소에는 키·개인정보가 전혀 들어 있지 않습니다.

## 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | PWA 본체 (원본 단일 파일 앱 + 매니페스트·서비스워커·아이콘 링크) |
| `manifest.webmanifest` | 홈 화면 설치용 매니페스트 |
| `sw.js` | 정적 파일 오프라인 캐시 (외부 AI API 요청은 통과) |
| `icon-192.png`, `icon-512.png` | 앱 아이콘 |
| `android/` | Android WebView 앱 (Java, Gradle) |
| `deploy/build-apk.yml`, `deploy/pages.yml` | GitHub Actions 워크플로 사본 (아래 참고) |

## 배포·빌드 메모

- **PWA (GitHub Pages)**: 저장소 Settings → Pages → Build and deployment →
  Source `Deploy from a branch`, Branch `main` / `(root)` → Save 하면
  `https://khslks-spec.github.io/ai-conductor/` 에 배포됩니다.
  (루트의 `index.html`·`manifest.webmanifest`·`sw.js`·아이콘을 그대로 사용)
- **Android APK**: `android/` 프로젝트를 `gradle assembleDebug`로 빌드합니다.
  `compileSdk 34` / `targetSdk 34` / `minSdk 24`, `versionCode 5` / `versionName 1.4.0`, `INTERNET` 권한, `usesCleartextTraffic="false"`.
  `MainActivity.java`: `file:///android_asset/index.html` 로드, JavaScript·DOM storage·file 액세스 허용,
  흰 상태바·내비게이션 바 + 어두운 시스템 아이콘, WebView 자동 다크 변환 끔,
  외부 링크는 시스템 브라우저로 열기, 뒤로가기(두 번 누르면 종료), 클립보드 복사 브리지,
  파일 선택기(`onShowFileChooser` → `ACTION_GET_CONTENT`, 다중 선택).
- `deploy/*.yml` 은 GitHub Actions 자동 빌드용 워크플로입니다. Pickle GitHub 연결 앱에
  `workflows` 권한이 없어 `.github/workflows/`로 직접 푸시하지 못했습니다.
  GitHub 웹에서 `.github/workflows/build-apk.yml`, `.github/workflows/pages.yml` 파일을
  만들어 `deploy/` 사본 내용을 붙여 넣으면 자동 빌드·Pages 배포가 켜집니다.
