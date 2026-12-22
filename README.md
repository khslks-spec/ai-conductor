# AI 지휘자 · 무료 3AI

제미나이(Gemini) · Groq · OpenRouter 세 AI에 같은 질문을 동시에 보내고,
지휘자 AI가 공통점·차이점을 비교해 **최종 결론 하나**로 정리해 주는 무료 AI 비교 앱입니다.

- 🌐 **홈 화면 앱(PWA)**: https://khslks-spec.github.io/ai-conductor/
- 📱 **Android APK (Release v1.0.0)**: https://github.com/khslks-spec/ai-conductor/releases/download/v1.0.0/ai-conductor-v1.0.0.apk

## 사용법

1. 앱(또는 PWA)을 엽니다.
2. 상단 **⚙️ API 설정**에서 무료 API 키를 1개 이상 입력합니다.
   - Gemini: https://aistudio.google.com/apikey
   - Groq: https://console.groq.com/keys
   - OpenRouter: https://openrouter.ai/keys
3. 질문을 입력하고 **지휘 실행**을 누릅니다.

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
  `compileSdk 34` / `targetSdk 34` / `minSdk 24`, `INTERNET` 권한, `usesCleartextTraffic="false"`.
  `MainActivity.java`: `file:///android_asset/index.html` 로드, JavaScript·DOM storage·file 액세스 허용,
  외부 링크는 시스템 브라우저로 열기, 뒤로가기(두 번 누르면 종료), 클립보드 복사 브리지.
- `deploy/*.yml` 은 GitHub Actions 자동 빌드용 워크플로입니다. Pickle GitHub 연결 앱에
  `workflows` 권한이 없어 `.github/workflows/`로 직접 푸시하지 못했습니다.
  GitHub 웹에서 `.github/workflows/build-apk.yml`, `.github/workflows/pages.yml` 파일을
  만들어 `deploy/` 사본 내용을 붙여 넣으면 자동 빌드·Pages 배포가 켜집니다.
