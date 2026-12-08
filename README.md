# ai-model-designer

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI Model Designer — enterprise modeling desktop app (Electron + React + TypeScript)

**Latest release:** [v1.4.0](https://github.com/gatesenman/ai-model-designer/releases/tag/v1.4.0)

AI Model Designer — enterprise modeling desktop app (Electron + React + TypeScript)

## Screenshots

![Workbench with an entity-relationship model](docs/screenshots/01-workbench.png)

*Workbench with an entity-relationship model*

![AI assistant panel beside the entity-relationship canvas](docs/screenshots/03-ai-assistant.png)

*AI assistant panel beside the entity-relationship canvas*

![Export panel with batch export success](docs/screenshots/04-export-panel.png)

*Export panel (JSON / SQL / Markdown / images) after a batch export*

## Requirements

- Node.js ≥ 18 (20.x is used in development)
- npm ≥ 9
- Windows

## Installation

```bash
npm install

## Usage

npm install --legacy-peer-deps
```

## Configuration

On first launch the default provider is “built-in simulation,” so you can **generate models and other artifacts without any key**.

Click **Settings** in the upper right to choose a real provider and fill in:
- **OpenAI / DeepSeek / Tongyi Qianwen / Ollama**: enter an API key (not needed for Ollama); a custom base URL and model name are optional
- **Azure OpenAI**: enter the API key, resource endpoint (base URL), deployment name, and API version
- **Anthropic**: enter the API key and model name

API keys are encrypted with `electron-store` and kept in this machine’s user-data directory; they are not uploaded. AI requests are issued from the main process to avoid browser CORS limits.

---

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/ai-model-designer/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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

