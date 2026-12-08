# ai-model-designer

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI Model Designer — 기업 모델링 데스크톱 앱(Electron + React + TypeScript)

**최신 릴리스:** [v1.4.0](https://github.com/gatesenman/ai-model-designer/releases/tag/v1.4.0)

AI Model Designer — 기업 모델링 데스크톱 앱(Electron + React + TypeScript)

## 스크린샷

![작업대: 개체-관계 모델](docs/screenshots/01-workbench.png)

*작업대: 개체-관계 모델*

![ER 캔버스 옆의 AI 도우미 패널](docs/screenshots/03-ai-assistant.png)

*ER 캔버스 옆의 AI 도우미 패널*

![내보내기 패널과 일괄 내보내기 성공](docs/screenshots/04-export-panel.png)

*내보내기 패널(JSON / SQL / Markdown / 이미지 등)과 일괄 내보내기 성공 표시*

## 요구 사항

- Node.js ≥ 18(개발에는 20.x)
- npm ≥ 9
- Windows

## 설치

```bash
npm install

## 사용 방법

npm install --legacy-peer-deps
```

## 구성

첫 실행의 기본 공급자는 '내장 시뮬레이션'이며, **키 없이도 모델과 각종 산출물을 생성할 수 있습니다**.

오른쪽 위의 **설정**을 눌러 실제 공급자를 고르고 입력하세요:
- **OpenAI / DeepSeek / 통의 첸원 / Ollama**: API 키를 입력(Ollama는 불필요). 사용자 지정 Base URL과 모델 이름은 선택
- **Azure OpenAI**: API 키, 리소스 엔드포인트(Base URL), 배포 이름(Deployment), API Version을 입력
- **Anthropic**: API 키와 모델 이름을 입력

API 키는 `electron-store`로 암호화되어 이 컴퓨터의 사용자 데이터 디렉터리에 저장되며 업로드되지 않습니다. AI 요청은 메인 프로세스에서 보내 브라우저 CORS 제한을 피합니다.

---

## 기여

이슈와 풀 리퀘스트를 환영합니다. 저장소에 CONTRIBUTING.md, SECURITY.md 또는 CODE_OF_CONDUCT.md가 있으면 해당 문서를 따라 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/ai-model-designer/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/ai-model-designer/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

