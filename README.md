# AI 지휘자 · 무료 3AI

제미나이(Gemini) · Groq · OpenRouter 세 AI에 같은 질문을 동시에 보내고,
지휘자 AI가 공통점·차이점을 비교해 **최종 결론 하나**로 정리해 주는 무료 AI 비교 앱입니다.

- 🌐 **홈 화면 앱(PWA)**: https://khslks-spec.github.io/ai-conductor/
- 📱 **Android APK**: GitHub Releases의 `v1.0.0` → `ai-conductor-v1.0.0.apk`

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
| `.github/workflows/pages.yml` | GitHub Pages 배포 |
| `.github/workflows/build-apk.yml` | Android APK 빌드 → Artifact + Release `v1.0.0` |

## Android 앱

- `MainActivity.java`: `file:///android_asset/index.html` 로드, JavaScript·DOM storage·file 액세스 허용,
  외부 링크는 시스템 브라우저로 열기, 뒤로가기(두 번 누르면 종료), 클립보드 복사 브리지.
- `compileSdk 34` / `targetSdk 34` / `minSdk 24`, `INTERNET` 권한, `usesCleartextTraffic="false"`.
- 빌드는 GitHub Actions가 `gradle assembleDebug`로 수행합니다(로컬 Android SDK 불필요).
