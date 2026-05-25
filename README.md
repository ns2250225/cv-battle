# 面试小助手 (AI Interview Battle Room)

面试小助手是一款面向 HR 和技术面试官的现代化、结构化 AI 面试辅助系统。系统通过 AI 自动解析简历与职位描述 (JD)，为您生成高质量的结构化面试卡组。借助沉浸式的 “战斗房间” 体验，面试官可以获得实时 AI 追问建议，并在面试结束后一键生成多维度的结构化评估报告。

## ✨ 核心特性

- 📄 **智能简历与 JD 解析**：支持直接上传 TXT、PDF、DOCX 格式的简历，系统自动分析候选人技能、提取亮点与风险，并给出匹配度评分。
- 🃏 **自动生成问题卡组**：基于候选人履历与岗位需求，AI 自动量身定制多张具有深度和考察意图的面试卡牌。
- ⚔️ **沉浸式战斗房间 (Battle Room)**：
  - 左侧：题卡展示与 **AI Copilot**（根据候选人回答实时生成追问建议或指出漏洞）。
  - 右侧：得分点提示、预期追问、快捷 1-5 分评价以及私密笔记自动保存功能。
- 📊 **结构化评估报告**：面试结束后，系统自动生成包含 8 维度雷达图、核心优势、风险预警和最终录用建议的详细报告，并支持高清 PDF 导出。
- 🎨 **Neo-brutalism 设计美学**：采用极具辨识度的新粗野主义/复古赛博风格，高对比度色彩、粗黑边框、硬阴影，让枯燥的面试过程如同玩卡牌游戏一样生动。

## 🛠️ 技术栈

- **前端框架**: React 18 + TypeScript + Vite
- **UI & 样式**: Tailwind CSS (定制 Neo-brutalism 主题), Lucide React (图标)
- **状态管理**: Zustand
- **路由**: React Router v6
- **图表**: Recharts (用于 8 维度能力雷达图)
- **AI 交互**: OpenAI 官方 SDK (对接兼容接口生成内容)
- **文件解析**: `pdfjs-dist` (PDF 解析), `mammoth` (DOCX 解析)

## 🚀 本地开发与启动

### 环境要求

- Node.js >= 18.x
- npm / pnpm / yarn

### 安装步骤

1. 克隆或下载本项目源码。
2. 在项目根目录执行依赖安装：

```bash
npm install
```

3. 启动本地开发服务器：

```bash
npm run dev
```

启动后，在浏览器访问控制台输出的地址（通常是 `http://localhost:5173/`）。

### 构建生产版本

执行以下命令将项目打包输出到 `dist` 目录：

```bash
npm run build
```

## ⚙️ AI 接口配置说明

本项目的 AI 解析与生成强依赖于后端的 LLM 服务。默认配置下，项目通过 `src/services/ai.ts` 中封装的 OpenAI SDK 调用指定的 API。

如需修改模型或接入点，请打开 `src/services/ai.ts` 修改以下配置：

```typescript
const client = new OpenAI({
  apiKey: "YOUR_API_KEY",
  baseURL: "YOUR_BASE_URL",
  dangerouslyAllowBrowser: true // 仅限纯前端本地演示时开启
});

const MODEL = "gpt-4.1"; // 填入你使用的模型名
```

## 📝 目录结构简述

```text
cv-battle/
├── src/
│   ├── components/      # 可复用 UI 组件 (如需提取)
│   ├── pages/           # 页面级组件 (Home, MissionMap, BattleRoom, Report)
│   ├── services/        # 外部服务封装 (AI 请求逻辑等)
│   ├── store/           # Zustand 状态库 (候选人数据、得分、笔记)
│   ├── App.tsx          # 路由配置入口
│   └── main.tsx         # 全局入口与 Polyfill 配置
├── .trae/
│   └── documents/       # 需求与架构文档存放区
├── tailwind.config.js   # Tailwind 主题与样式扩展配置
└── package.json         # 项目依赖与运行脚本
```
