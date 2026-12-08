# AI Model Designer

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI Model Designer — 企业建模设计器桌面应用（Electron + React + TypeScript） / Enterprise modeling desktop app

**最新发行版:** [v1.4.0](https://github.com/gatesenman/ai-model-designer/releases/tag/v1.4.0)

企业建模设计器桌面应用（Electron + React + TypeScript），当前版本 1.2.0。

基于 AI 的**概念 / 逻辑 / 物理 / UML / 架构**模型设计桌面软件。以「项目」为中心组织多个模型，支持用自然语言生成模型、在画布上手动二次微调、AI 局部微调、模型校验、基于模型生成 **AI 可理解的 Markdown 规格** 与多语言代码 / 数据 / 文档，并一键批量导出全部产物。

> 技术栈：Electron + React + TypeScript + Vite + D3 + Zustand + Ant Design。

- **概念模型**：实体 + 关系
- **逻辑模型**：实体 + 属性 + 主键 / 外键 + 关系
- **物理模型**：数据表 + 具体 SQL 类型 + 主外键 / 唯一 / 非空 / 自增 / 默认值约束
- **UML 类图**：类 + 属性（可见性）+ 方法 + 关联 / 继承 / 组合等
- **架构图**：组件 / 服务 + 依赖关系

- **项目（Project）**：一个项目可包含多个模型，左侧「项目」资源管理器可新建 / 切换 / 重命名 / 复制 / 删除模型
- **项目文件 `.amdproj`**：保存 / 打开整个项目；兼容导入单模型 JSON
- **自动保存**：可配置间隔（秒）自动保存到本机，重启后自动恢复上次项目

- **对话式交互**：左侧 AI 面板为聊天界面（消息气泡历史 + 底部输入框，回车发送、Shift+Enter 换行）
- **自动判定生成/微调**：画布为空时自动「生成新模型」，已有模型时自动「微调现有模型」；也可手动切换「自动 / 生成 / 微调」
- **AI 生成新模型**：用自然语言描述业务需求，一键生成完整模型并自动布局
- **AI 局部微调**：对整个模型或选中节点下达自然语言指令做增量调整（作用范围可选）
- **本体语义建模（Palantir 风格）**：概念模型按 Object Type / Property / Link Type(带基数) / Action Type / Value Type 等本体范式生成
- **多供应商支持**：OpenAI、Anthropic(Claude)、Azure OpenAI、DeepSeek、通义千问(Qwen)、Ollama(本地)
- **内置模拟模式（无需任何 API Key）**：内置 9 大行业模板（电商 / 博客 / 教务 / CRM / HR / 物流 / 金融 / IoT / 医疗），关键词匹配离线生成，开箱即用

## 界面截图

![工作台：实体关系模型画布](docs/screenshots/01-workbench.png)

*工作台：实体关系模型画布*

![实体关系画布旁的 AI 助手面板](docs/screenshots/03-ai-assistant.png)

*实体关系画布旁的 AI 助手面板*

![导出面板与批量导出成功提示](docs/screenshots/04-export-panel.png)

*导出面板（JSON / SQL / Markdown / 图片等）及批量导出成功提示*

## 运行环境

macOS / Linux（打包脚本默认产出 Windows 安装包）

## 安装

```bash
npm install

## 使用说明

npm install --legacy-peer-deps
```

## 配置

首次启动默认使用「内置模拟」供应商，**无需任何 Key 即可生成模型与各类产物**。

点击右上角 **设置** 选择真实供应商并填写：
- **OpenAI / DeepSeek / 通义千问 / Ollama**：填写 API Key（Ollama 无需），可选自定义 Base URL 与模型名
- **Azure OpenAI**：填写 API Key、资源端点(Base URL)、部署名(Deployment)、API Version
- **Anthropic**：填写 API Key 与模型名

API Key 通过 `electron-store` 加密存储在本机用户数据目录，不会上传。AI 请求统一在主进程发起以规避浏览器 CORS 限制。

---

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/ai-model-designer/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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

