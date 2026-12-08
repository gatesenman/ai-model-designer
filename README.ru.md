# ai-model-designer

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

AI Model Designer — настольное приложение корпоративного моделирования (Electron + React + TypeScript)

**Последний выпуск:** [v1.4.0](https://github.com/gatesenman/ai-model-designer/releases/tag/v1.4.0)

AI Model Designer — настольное приложение корпоративного моделирования (Electron + React + TypeScript)

## Снимки экрана

![Рабочая область с моделью сущность–связь](docs/screenshots/01-workbench.png)

*Рабочая область с моделью сущность–связь*

![Панель ИИ-ассистента рядом с ER-холстом](docs/screenshots/03-ai-assistant.png)

*Панель ИИ-ассистента рядом с ER-холстом*

![Панель экспорта с успешным пакетным экспортом](docs/screenshots/04-export-panel.png)

*Панель экспорта (JSON / SQL / Markdown / изображения) после пакетного экспорта*

## Требования

- Node.js ≥ 18 (в разработке используется 20.x)
- npm ≥ 9
- Windows

## Установка

```bash
npm install

## Использование

npm install --legacy-peer-deps
```

## Конфигурация

При первом запуске поставщик по умолчанию — «встроенная имитация», поэтому **модели и другие артефакты можно генерировать без какого-либо ключа**.

Нажмите **Настройки** справа вверху, выберите настоящего поставщика и укажите:
- **OpenAI / DeepSeek / Tongyi Qianwen / Ollama**: введите ключ API (для Ollama не нужен); свой базовый URL и имя модели необязательны
- **Azure OpenAI**: введите ключ API, конечную точку ресурса (базовый URL), имя развёртывания и версию API
- **Anthropic**: введите ключ API и имя модели

Ключи API шифруются через `electron-store` и хранятся в каталоге пользовательских данных этого компьютера; они не выгружаются. Запросы к ИИ исходят из главного процесса, чтобы обойти ограничения CORS браузера.

---

## Участие

Приветствуются обращения и запросы на слияние. Если в репозитории есть CONTRIBUTING.md, SECURITY.md или CODE_OF_CONDUCT.md, следуйте этим документам.

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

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

