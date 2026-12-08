# ai-model-designer

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI Model Designer — application de bureau de modélisation d'entreprise (Electron + React + TypeScript)

**Dernière version:** [v1.4.0](https://github.com/gatesenman/ai-model-designer/releases/tag/v1.4.0)

AI Model Designer — application de bureau de modélisation d'entreprise (Electron + React + TypeScript)

## Captures d'écran

![Espace de travail avec un modèle entité-association](docs/screenshots/01-workbench.png)

*Espace de travail avec un modèle entité-association*

![Panneau de l’assistant IA à côté du canevas entité-association](docs/screenshots/03-ai-assistant.png)

*Panneau de l’assistant IA à côté du canevas entité-association*

![Panneau d’export avec succès du lot](docs/screenshots/04-export-panel.png)

*Panneau d’export (JSON / SQL / Markdown / images) après un export par lot*

## Prérequis

- Node.js ≥ 18 (en développement on utilise 20.x)
- npm ≥ 9
- Windows

## Installation

```bash
npm install

## Utilisation

npm install --legacy-peer-deps
```

## Configuration

Au premier lancement, le fournisseur par défaut est « simulation intégrée », donc vous pouvez **générer des modèles et d'autres artefacts sans aucune clé**.

Cliquez **Paramètres** en haut à droite pour choisir un vrai fournisseur et renseigner :
- **OpenAI / DeepSeek / Tongyi Qianwen / Ollama** : saisissez une clé API (inutile pour Ollama) ; une URL de base et un nom de modèle personnalisés sont facultatifs
- **Azure OpenAI** : saisissez la clé API, le point de terminaison de la ressource (URL de base), le nom de déploiement et la version d'API
- **Anthropic** : saisissez la clé API et le nom du modèle

Les clés API sont chiffrées avec `electron-store` et conservées dans le répertoire de données utilisateur de cet ordinateur ; elles ne sont pas téléversées. Les requêtes IA sont émises depuis le processus principal pour éviter les limites CORS du navigateur.

---

## Contribution

Les issues et les pull requests sont les bienvenues. Si le dépôt contient CONTRIBUTING.md, SECURITY.md ou CODE_OF_CONDUCT.md, merci de les suivre.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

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

