# ai-model-designer

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

AI Model Designer — Desktop-App für Unternehmensmodellierung (Electron + React + TypeScript)

**Aktuelle Version:** [v1.4.0](https://github.com/gatesenman/ai-model-designer/releases/tag/v1.4.0)

AI Model Designer — Desktop-App für Unternehmensmodellierung (Electron + React + TypeScript)

## Screenshots

![Arbeitsbereich mit einem Entity-Relationship-Modell](docs/screenshots/01-workbench.png)

*Arbeitsbereich mit einem Entity-Relationship-Modell*

![KI-Assistentenpanel neben der Entity-Relationship-Leinwand](docs/screenshots/03-ai-assistant.png)

*KI-Assistentenpanel neben der Entity-Relationship-Leinwand*

![Exportbereich mit erfolgreichem Batch-Export](docs/screenshots/04-export-panel.png)

*Exportbereich (JSON / SQL / Markdown / Bilder) nach einem Batch-Export*

## Voraussetzungen

- Node.js ≥ 18 (in der Entwicklung 20.x)
- npm ≥ 9
- Windows

## Installation

```bash
npm install

## Verwendung

npm install --legacy-peer-deps
```

## Konfiguration

Beim ersten Start ist der Standardanbieter „eingebaute Simulation“, sodass Sie **Modelle und andere Artefakte ohne jeden Schlüssel erzeugen können**.

Klicken Sie oben rechts auf **Einstellungen**, wählen Sie einen echten Anbieter und tragen Sie ein:
- **OpenAI / DeepSeek / Tongyi Qianwen / Ollama**: API-Schlüssel eingeben (bei Ollama nicht nötig); eine eigene Basis-URL und ein Modellname sind optional
- **Azure OpenAI**: API-Schlüssel, Ressourcenendpunkt (Basis-URL), Bereitstellungsname und API-Version eingeben
- **Anthropic**: API-Schlüssel und Modellname eingeben

API-Schlüssel werden mit `electron-store` verschlüsselt und im Benutzerdatenverzeichnis dieses Rechners gehalten; sie werden nicht hochgeladen. KI-Anfragen gehen vom Hauptprozess aus, um CORS-Beschränkungen des Browsers zu umgehen.

---

## Mitwirken

Issues und Pull Requests sind willkommen. Wenn das Repository CONTRIBUTING.md, SECURITY.md oder CODE_OF_CONDUCT.md enthält, folgen Sie bitte diesen Dateien.

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.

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

