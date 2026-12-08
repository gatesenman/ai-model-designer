# ai-model-designer

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

AI Model Designer — aplicação de ambiente de trabalho de modelação empresarial (Electron + React + TypeScript)

**Última versão:** [v1.4.0](https://github.com/gatesenman/ai-model-designer/releases/tag/v1.4.0)

AI Model Designer — aplicação de ambiente de trabalho de modelação empresarial (Electron + React + TypeScript)

## Capturas de ecrã

![Área de trabalho com um modelo entidade-relacionamento](docs/screenshots/01-workbench.png)

*Área de trabalho com um modelo entidade-relacionamento*

![Painel do assistente de IA ao lado da tela entidade-relacionamento](docs/screenshots/03-ai-assistant.png)

*Painel do assistente de IA ao lado da tela entidade-relacionamento*

![Painel de exportação com sucesso em lote](docs/screenshots/04-export-panel.png)

*Painel de exportação (JSON / SQL / Markdown / imagens) após exportação em lote*

## Requisitos

- Node.js ≥ 18 (no desenvolvimento usa-se 20.x)
- npm ≥ 9
- Windows

## Instalação

```bash
npm install

## Utilização

npm install --legacy-peer-deps
```

## Configuração

No primeiro arranque o fornecedor predefinido é «simulação incluída», pelo que pode **gerar modelos e outros artefactos sem qualquer chave**.

Clique em **Definições** no canto superior direito para escolher um fornecedor real e preencher:
- **OpenAI / DeepSeek / Tongyi Qianwen / Ollama**: indique uma chave de API (não é necessária no Ollama); um URL de base e um nome de modelo personalizados são opcionais
- **Azure OpenAI**: indique a chave de API, o ponto de terminação do recurso (URL de base), o nome da implementação e a versão da API
- **Anthropic**: indique a chave de API e o nome do modelo

As chaves de API são cifradas com `electron-store` e guardadas no diretório de dados do utilizador deste computador; não são enviadas. Os pedidos de IA são emitidos a partir do processo principal para evitar os limites CORS do navegador.

---

## Contribuir

Issues e pull requests são bem-vindos. Se o repositório incluir CONTRIBUTING.md, SECURITY.md ou CODE_OF_CONDUCT.md, siga esses documentos.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

