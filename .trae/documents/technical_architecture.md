## 1. 架构设计
```mermaid
graph TD
    subgraph Frontend ["前端 (React + Vite)"]
        UI["UI 组件库 (Tailwind CSS + Lucide)"]
        State["状态管理 (Zustand)"]
        Pages["页面视图 (上传, 匹配, 战斗房间, 报告)"]
        AI_Service["AI 服务封装"]
    end
    
    subgraph External ["外部服务"]
        OpenAI["OpenAI 兼容 API (api.laozhang.ai)"]
    end

    Pages --> UI
    Pages --> State
    Pages --> AI_Service
    AI_Service --> OpenAI
```

## 2. 技术栈描述
- **前端框架**: React 18 + TypeScript + Vite
- **样式与设计**: Tailwind CSS 3 (用于实现 Neo-brutalism 粗黑边框、硬阴影等定制样式)
- **图标**: Lucide React
- **状态管理**: Zustand (用于跨页面传递候选人信息、生成的面试题目、评分和笔记)
- **路由**: React Router v6
- **AI 集成**: OpenAI 官方 Node/Browser SDK，配置自定义 `base_url` (`https://api.laozhang.ai/v1`) 和指定 `api_key` 进行调用。
- **图表**: Recharts 或 Chart.js (用于实现 8 维度雷达图)
- **连线图**: React Flow 或基于 SVG 自定义的连线组件 (用于实现 Mission Map)

## 3. 路由定义
| 路由 | 页面组件 | 作用 |
|-------|---------|---------|
| `/` | `Home` | 欢迎页与上传简历、JD 表单 |
| `/map` | `MissionMap` | AI 分析匹配页，展示简历与 JD 连线以及生成的题目节点 |
| `/battle` | `BattleRoom` | 战斗房间面试台，卡片式问题推进，打分与记录 |
| `/report` | `Report` | 结构化面试报告，展示雷达图、AI 总结与录用建议 |

## 4. API 定义 (AI 接口)
前端封装专门的 AI Service 直接调用 `api.laozhang.ai`。
主要包含以下 Prompt 封装函数：
1. `parseCandidate(resumeText, jdText)`: 返回结构化的匹配度、亮点、风险点。
2. `generateQuestions(resumeText, jdText)`: 返回 JSON 格式的问题卡组 (包含 id, type, question, intent, difficulty, follow_up, score_points)。
3. `generateAIResponse(currentAnswer)`: 在战斗房间内，根据面试者回答实时生成追问建议。
4. `generateReport(questions, notes, scores)`: 综合生成最终的 8 维度评分与文字总结。

## 5. 数据模型
### 面试状态 Store (Zustand)
```typescript
interface Candidate {
  name: string;
  resumeContent: string;
  jdContent: string;
}

interface Question {
  id: string;
  type: string;
  question: string;
  intent: string;
  difficulty: number;
  follow_up: string[];
  score_points: string[];
  // 用户填写的评分和笔记
  score?: number;
  notes?: string;
}

interface InterviewState {
  candidate: Candidate | null;
  questions: Question[];
  currentQuestionIndex: number;
  
  setCandidate: (data: Candidate) => void;
  setQuestions: (questions: Question[]) => void;
  setCurrentQuestion: (index: number) => void;
  updateQuestionScore: (id: string, score: number) => void;
  updateQuestionNotes: (id: string, notes: string) => void;
}
```
