# ai-model-designer

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI Model Designer — aplicación de escritorio de modelado empresarial (Electron + React + TypeScript)

**Última versión:** [v1.4.0](https://github.com/gatesenman/ai-model-designer/releases/tag/v1.4.0)

AI Model Designer — aplicación de escritorio de modelado empresarial (Electron + React + TypeScript)

## Capturas de pantalla

![Área de trabajo con un modelo entidad-relación](docs/screenshots/01-workbench.png)

*Área de trabajo con un modelo entidad-relación*

![Panel del asistente de IA junto al lienzo entidad-relación](docs/screenshots/03-ai-assistant.png)

*Panel del asistente de IA junto al lienzo entidad-relación*

![Panel de exportación con éxito de lote](docs/screenshots/04-export-panel.png)

*Panel de exportación (JSON / SQL / Markdown / imágenes) tras una exportación por lotes*

## Requisitos

- Node.js ≥ 18 (en desarrollo se usa 20.x)
- npm ≥ 9
- Windows

## Instalación

```bash
npm install

## Uso

npm install --legacy-peer-deps
```

## Configuración

En el primer arranque el proveedor predeterminado es «simulación integrada», así que puede **generar modelos y otros artefactos sin ninguna clave**.

Pulse **Ajustes** arriba a la derecha para elegir un proveedor real y completar:
- **OpenAI / DeepSeek / Tongyi Qianwen / Ollama**: indique una clave de API (no hace falta en Ollama); una URL base y un nombre de modelo personalizados son opcionales
- **Azure OpenAI**: indique la clave de API, el punto de conexión del recurso (URL base), el nombre de implementación y la versión de la API
- **Anthropic**: indique la clave de API y el nombre del modelo

Las claves de API se cifran con `electron-store` y se guardan en el directorio de datos de usuario de este equipo; no se suben. Las solicitudes de IA se emiten desde el proceso principal para evitar los límites CORS del navegador.

---

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Si el repositorio incluye CONTRIBUTING.md, SECURITY.md o CODE_OF_CONDUCT.md, sígalos.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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

