# ai-model-designer

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI Model Designer — 企業モデリング向けデスクトップアプリ（Electron + React + TypeScript）

**最新リリース:** [v1.4.0](https://github.com/gatesenman/ai-model-designer/releases/tag/v1.4.0)

AI Model Designer — 企業モデリング向けデスクトップアプリ（Electron + React + TypeScript）

## スクリーンショット

![ワークベンチ（実体関連モデル）](docs/screenshots/01-workbench.png)

*ワークベンチ（実体関連モデル）*

![ER キャンバス横の AI アシスタントパネル](docs/screenshots/03-ai-assistant.png)

*ER キャンバス横の AI アシスタントパネル*

![エクスポートパネルと一括エクスポート成功](docs/screenshots/04-export-panel.png)

*エクスポートパネル（JSON / SQL / Markdown / 画像など）と一括エクスポート成功表示*

## 動作環境

- Node.js ≥ 18（開発では 20.x）
- npm ≥ 9
- Windows

## インストール

```bash
npm install

## 使い方

npm install --legacy-peer-deps
```

## 設定

初回起動の既定プロバイダは「内蔵シミュレーション」です。**キーなしでモデルや各種成果物を生成できます**。

右上の **設定** をクリックし、実際のプロバイダを選んで記入します：
- **OpenAI / DeepSeek / 通義千問 / Ollama**：API キーを記入（Ollama は不要）。カスタム Base URL とモデル名は任意
- **Azure OpenAI**：API キー、リソースエンドポイント（Base URL）、デプロイ名（Deployment）、API Version を記入
- **Anthropic**：API キーとモデル名を記入

API キーは `electron-store` で暗号化され、本機のユーザーデータディレクトリに保存され、アップロードされません。AI 要求はメインプロセスから送り、ブラウザの CORS 制限を避けます。

---

## 貢献

Issue とプルリクエストを歓迎します。リポジトリに CONTRIBUTING.md、SECURITY.md、または CODE_OF_CONDUCT.md がある場合は、それらに従ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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

