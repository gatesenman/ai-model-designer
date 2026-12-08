# AI Model Designer

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI Model Designer — 企業建模設計器桌面應用（Electron + React + TypeScript） / Enterprise modeling desktop app

**最新發行版:** [v1.4.0](https://github.com/gatesenman/ai-model-designer/releases/tag/v1.4.0)

企業建模設計器桌面應用（Electron + React + TypeScript），當前版本 1.2.0。

基於 AI 的**概念 / 邏輯 / 物理 / UML / 架構**模型設計桌面軟體。以「項目」爲中心組織多個模型，支持用自然語言生成模型、在畫布上手動二次微調、AI 局部微調、模型校驗、基於模型生成 **AI 可理解的 Markdown 規格** 與多語言程式碼 / 資料 / 文檔，並一鍵批量匯出全部產物。

> 技術棧：Electron + React + TypeScript + Vite + D3 + Zustand + Ant Design。

- **概念模型**：實體 + 關係
- **邏輯模型**：實體 + 屬性 + 主鍵 / 外鍵 + 關係
- **物理模型**：資料表 + 具體 SQL 類型 + 主外鍵 / 唯一 / 非空 / 自增 / 預設值約束
- **UML 類圖**：類 + 屬性（可見性）+ 方法 + 關聯 / 繼承 / 組合等
- **架構圖**：元件 / 服務 + 依賴關係

- **項目（Project）**：一個項目可包含多個模型，左側「項目」資源管理器可新建 / 切換 / 重命名 / 複製 / 刪除模型
- **項目文件 `.amdproj`**：保存 / 打開整個項目；相容匯入單模型 JSON
- **自動保存**：可配置間隔（秒）自動保存到本機，重啓後自動還原上次項目

- **對話式互動**：左側 AI 面板爲聊天介面（消息氣泡歷史 + 底部輸入框，回車發送、Shift+Enter 換行）
- **自動判定生成/微調**：畫布爲空時自動「生成新模型」，已有模型時自動「微調現有模型」；也可手動切換「自動 / 生成 / 微調」
- **AI 生成新模型**：用自然語言描述業務需求，一鍵生成完整模型並自動布局
- **AI 局部微調**：對整個模型或選中節點下達自然語言指令做增量調整（作用範圍可選）
- **本體語義建模（Palantir 風格）**：概念模型按 Object Type / Property / Link Type(帶基數) / Action Type / Value Type 等本體範式生成
- **多供應商支持**：OpenAI、Anthropic(Claude)、Azure OpenAI、DeepSeek、通義千問(Qwen)、Ollama(本地)
- **內建模擬模式（無需任何 API Key）**：內建 9 大行業模板（電商 / 部落格 / 教務 / CRM / HR / 物流 / 金融 / IoT / 醫療），關鍵詞匹配離線生成，開箱即用

## 介面截圖

![工作檯：實體關係模型畫布](docs/screenshots/01-workbench.png)

*工作檯：實體關係模型畫布*

![實體關係畫布旁的 AI 助手面板](docs/screenshots/03-ai-assistant.png)

*實體關係畫布旁的 AI 助手面板*

![匯出面板與批次匯出成功提示](docs/screenshots/04-export-panel.png)

*匯出面板（JSON / SQL / Markdown / 圖片等）及批次匯出成功提示*

## 執行環境

macOS / Linux（打包腳本預設產出 Windows 安裝包）

## 安裝

```bash
npm install

## 使用說明

npm install --legacy-peer-deps
```

## 設定

首次啓動預設使用「內建模擬」供應商，**無需任何 Key 即可生成模型與各類產物**。

點擊右上角 **設定** 選擇真實供應商並填寫：
- **OpenAI / DeepSeek / 通義千問 / Ollama**：填寫 API Key（Ollama 無需），可選自定義 Base URL 與模型名
- **Azure OpenAI**：填寫 API Key、資源端點(Base URL)、部署名(Deployment)、API Version
- **Anthropic**：填寫 API Key 與模型名

API Key 通過 `electron-store` 加密存儲在本機使用者資料目錄，不會上傳。AI 請求統一在主處理程序發起以規避瀏覽器 CORS 限制。

---

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/ai-model-designer/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

