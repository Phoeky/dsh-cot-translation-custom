# dsh-cot-translation-custom

[![npm version](https://img.shields.io/npm/v/dsh-cot-translation-custom.svg?style=flat-square)](https://www.npmjs.com/package/dsh-cot-translation-custom)
[![license](https://img.shields.io/npm/l/dsh-cot-translation-custom.svg?style=flat-square)](./LICENSE)
[![DeepSeek Harness Plugin](https://img.shields.io/badge/DeepSeek%20Harness-Plugin-3B49DF?style=flat-square)](https://github.com/Phoeky/dsh-cot-translation-custom)

一个面向 [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) 的**思考过程翻译插件**，支持直接复用你在 DSH 中已配置的任意 LLM 供应商与模型来实时翻译展开的思考（CoT / Reasoning）内容，并保留 **Bing** 与 **Google** 免费机器翻译作为备选来源。

---

## ✨ 特性

- **复用 DSH 已配置模型**：自动读取 DSH 当前已接入的全部 LLM 供应商和模型列表（支持下拉选择或手动填写模型 ID），无需重复配置 API Key 或 Base URL。
- **保留免费翻译备选**：可随时切换至 **Bing 翻译** 或 **Google 翻译**。
- **独立设置入口与一键开关**：设置页集成在 **设置 → 思考过程翻译** 中，顶部提供功能总开关：
  - **默认开启**。保存翻译来源后即可使用。如果官方插件「思考过程机器翻译」（`@deepseek-ai/dsh-experimental-cot-translation-bundle`）仍在运行，可在设置页点击「重试接管」，尝试停用官方插件。冲突解决前会保留现有展示。
  - **关闭**时动态释放思考过程插槽。
- **原生对话体验**：
  - 按段落顺序翻译，顶层 Markdown 围栏代码块原样保留；
  - 自动对支持 `reasoningEffort: "off"` 的模型关闭思考模式，并过滤非正文流，提升翻译速度与稳定性；
  - 支持 **查看原文 / 查看译文** 一键切换、加载指示、失败重试、内存 LRU 缓存与并发去重；
  - 完整适配 DSH 浅色 / 深色主题与中英文界面。
- **自定义翻译指令与在线测试**：支持自定义系统提示词（可通过 `{{targetLanguage}}` 注入目标语言），并提供「测试翻译」按钮即时验证模型可用性与耗时。

---

## 📦 安装

插件 **v1.1.1** 要求 DSH **0.3.0 或以上正式版**，也支持 **0.3.0-rc.1** 起的 0.3.0 候选版。仍使用 DSH 0.2.x 的用户请保留插件 v1.1.0。

### 方式一：通过 DSH 插件面板安装（推荐）

打开 DeepSeek Harness → 左侧 **插件** → **添加插件**，输入包名即可安装：

```text
dsh-cot-translation-custom
```

或使用 GitHub 仓库地址安装：

```text
https://github.com/Phoeky/dsh-cot-translation-custom.git
```

### 方式二：本地开发 / 源码安装

```bash
git clone https://github.com/Phoeky/dsh-cot-translation-custom.git
```

在 DSH **插件 → 添加插件** 中选择该本地目录绝对路径完成安装。

---

## ⚙️ 配置与使用

安装完成后，打开左侧 **设置 → 思考过程翻译**：

| 配置项 | 说明 | 默认值 |
| --- | --- | --- |
| **启用思考过程翻译** | 保存翻译来源后生效。如与官方翻译冲突，可点击「重试接管」。 | `开启` |
| **翻译来源** | 可选 `自定义 LLM（复用 DSH 已配置模型）`、`Bing 翻译（免费）`、`Google 翻译（免费）`。 | `custom-llm` |
| **LLM 供应商** | 从 DSH 已注册的 LLM 供应商中选择，支持点击「刷新列表」重新扫描。 | — |
| **模型** | 选择该供应商下的模型，或在下方输入框手动填写模型 ID。 | — |
| **自定义翻译指令** | 可选系统提示词；留空使用内置翻译指令，可用 `{{targetLanguage}}` 表示目标语言。 | `""` |
| **目标语言** | 支持 `auto`（跟随 DSH 界面语言）或任意 BCP-47 语言标签（如 `zh-CN`、`zh-TW`、`en`、`ja`、`ko`）。 | `auto` |

点击 **保存配置** 立即生效，点击 **测试翻译** 可在不打开会话的情况下直接测试当前所选模型或翻译源的返回结果与延迟。

---

## 🔒 隐私与数据说明

- 仅在展开思考过程时，按段落将思考文本发送到你所选择的翻译来源（你自己的 DSH LLM 供应商，或 Bing / Google）。
- 插件不会修改原始会话记录（Session Log），随时可点击「查看原文」切回未翻译文本。
- 本插件不单独存储任何 API Key，直接通过 DSH Host 层的 `ctx.llm` 服务发起调用。

---

## 🛠️ 项目结构

```text
dsh-cot-translation-custom/
├── index.js          # Host 端插件：Config、ctx.llm / Bing / Google 翻译、LRU 缓存、官方插件互斥、HTTP 路由
├── client.js         # Web 端插件：设置页（settings.section）、动态思考过程插槽（conversation.chat.reasoning.body）
├── cordis.patch.yml  # Bundle 补丁声明与默认配置
├── icon.svg          # 插件图标
├── locale/
│   ├── zh.json       # 中文元信息
│   └── en.json       # 英文元信息
├── package.json      # DSH Bundle 清单与 npm 包配置
├── LICENSE           # MIT 许可证
└── README.md
```

---

## 📄 License

[MIT](./LICENSE) © 2026 Phoeky
