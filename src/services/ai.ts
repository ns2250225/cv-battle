import OpenAI from 'openai';
import { Question } from '../store';

const client = new OpenAI({
  apiKey: "sk-0RyLgIBj5K4gylmu339a643f720146BfBdD2DfC0320a255f",
  baseURL: "https://api.laozhang.ai/v1",
  dangerouslyAllowBrowser: true // This is for local prototype only
});

const MODEL = "gpt-4.1"; // As specified in ai.py

export const aiService = {
  async parseCandidate(resumeText: string, jdText: string) {
    const prompt = `
      请作为资深HR和技术专家，根据以下简历和JD进行匹配分析。
      JD内容：
      ${jdText}
      
      简历内容：
      ${resumeText}
      
      请以JSON格式返回：
      {
        "matchScore": 85,
        "highlights": ["亮点1", "亮点2"],
        "risks": ["风险1", "风险2"],
        "coreSkills": ["技能1", "技能2"]
      }
    `;

    const response = await client.chat.completions.create({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" }
    });

    return JSON.parse(response.choices[0].message.content || "{}");
  },

  async generateQuestions(resumeText: string, jdText: string, count: number = 8): Promise<Question[]> {
    const prompt = `
      请作为资深技术面试官，根据以下简历和JD生成 ${count} 道结构化面试问题。
      JD内容：
      ${jdText}
      
      简历内容：
      ${resumeText}
      
      请结合候选人项目经历进行深挖，并生成行为问题和技术问题。
      请以JSON格式返回，结构如下：
      {
        "questions": [
          {
            "id": "q_001",
            "type": "technical", // technical/behavioral/project
            "question": "面试问题",
            "intent": "考察意图",
            "difficulty": 4, // 1-5
            "follow_up": ["追问1", "追问2"],
            "score_points": ["得分点1", "得分点2"]
          }
        ]
      }
    `;

    const response = await client.chat.completions.create({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(response.choices[0].message.content || '{"questions": []}');
    return result.questions;
  },

  async generateAIResponse(question: string, currentAnswer: string) {
    const prompt = `
      在面试中，我问了候选人：
      "${question}"
      
      候选人的回答或部分回答是：
      "${currentAnswer}"
      
      请作为辅助AI，简短地给出追问建议或指出回答漏洞（最多3点，每点一句话）。
    `;

    const response = await client.chat.completions.create({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
    });

    return response.choices[0].message.content || "";
  },

  async generateReport(questions: Question[], notes: Record<string, string>, scores: Record<string, number>) {
    const interviewData = questions.map(q => ({
      question: q.question,
      score: scores[q.id] || 0,
      notes: notes[q.id] || "无"
    }));

    const prompt = `
      请根据以下面试记录生成一份结构化面试报告。
      面试记录（包含问题、打分(1-5)和面试官笔记）：
      ${JSON.stringify(interviewData, null, 2)}
      
      请综合评价，并以JSON格式返回：
      {
        "summary": "综合评价...",
        "strengths": ["优势1", "优势2"],
        "weaknesses": ["不足1", "不足2"],
        "radarData": {
          "tech": 4.5,
          "communication": 4.0,
          "logic": 3.5,
          "experience": 4.0,
          "learning": 4.5,
          "business": 3.0,
          "teamwork": 4.0,
          "stability": 4.0
        },
        "recommendation": "Hire" // Strong Hire, Hire, Lean Hire, No Hire
      }
    `;

    const response = await client.chat.completions.create({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" }
    });

    return JSON.parse(response.choices[0].message.content || "{}");
  }
};
