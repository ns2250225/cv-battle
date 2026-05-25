import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { aiService } from '../services/ai';
import { ChevronLeft, ChevronRight, Flag, Star, Target, MessageSquare, Save, Zap } from 'lucide-react';

const BattleRoom: React.FC = () => {
  const navigate = useNavigate();
  const { 
    questions, 
    currentQuestionIndex, 
    setCurrentQuestion, 
    scores, 
    updateQuestionScore,
    notes,
    updateQuestionNotes,
    setReport
  } = useStore();

  const [aiLoading, setAiLoading] = useState(false);
  const [candidateAnswer, setCandidateAnswer] = useState('');
  const [aiFeedback, setAiFeedback] = useState('');
  const [generatingReport, setGeneratingReport] = useState(false);

  const currentQ = questions[currentQuestionIndex];

  if (!currentQ) {
    return <div className="p-8">No questions loaded.</div>;
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestion(currentQuestionIndex + 1);
      setCandidateAnswer('');
      setAiFeedback('');
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestion(currentQuestionIndex - 1);
      setCandidateAnswer('');
      setAiFeedback('');
    }
  };

  const handleScore = (score: number) => {
    updateQuestionScore(currentQ.id, score);
  };

  const handleAskAI = async () => {
    if (!candidateAnswer) return;
    setAiLoading(true);
    try {
      const feedback = await aiService.generateAIResponse(currentQ.question, candidateAnswer);
      setAiFeedback(feedback);
    } catch (e) {
      setAiFeedback("AI 追问生成失败。");
    } finally {
      setAiLoading(false);
    }
  };

  const handleEndMatch = async () => {
    if (window.confirm("确认结束面试并生成报告？")) {
      setGeneratingReport(true);
      try {
        const report = await aiService.generateReport(questions, notes, scores);
        setReport(report);
        navigate('/report');
      } catch (e) {
        alert("报告生成失败");
      } finally {
        setGeneratingReport(false);
      }
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#fdf8f5]">
      {/* Top Bar */}
      <header className="border-b-3 border-neo-black bg-white px-6 py-3 flex justify-between items-center z-10 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="neo-badge bg-neo-pink text-white flex items-center gap-1">
            <Flag className="w-3 h-3" /> 战斗房间
          </div>
          <span className="font-mono text-sm font-bold">
            问题 {String(currentQuestionIndex + 1).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}
          </span>
          <div className="flex gap-1">
            {questions.map((_, i) => (
              <div 
                key={i} 
                className={`w-3 h-3 rounded-full border-2 border-neo-black ${i === currentQuestionIndex ? 'bg-neo-pink' : i < currentQuestionIndex ? 'bg-neo-green' : 'bg-white'}`}
              />
            ))}
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button onClick={handlePrev} disabled={currentQuestionIndex === 0} className="neo-btn bg-white disabled:opacity-50">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={handleNext} disabled={currentQuestionIndex === questions.length - 1} className="neo-btn bg-white disabled:opacity-50">
            <ChevronRight className="w-5 h-5" />
          </button>
          <button 
            onClick={handleEndMatch}
            disabled={generatingReport}
            className="neo-btn bg-neo-black text-white ml-4 flex items-center gap-2"
          >
            {generatingReport ? "生成报告中..." : "结束面试"}
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden p-6 gap-6">
        {/* Left Column: Question Card */}
        <div className="w-1/2 flex flex-col gap-4">
          <div className="neo-box bg-neo-yellow flex-1 p-8 flex flex-col relative">
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="neo-badge bg-white">考察意图: {currentQ.intent}</span>
              <span className="neo-badge bg-white">难度: {currentQ.difficulty}/5</span>
            </div>
            
            <div className="mt-12 flex-1 flex flex-col justify-center">
              <h2 className="text-3xl font-black mb-8 leading-tight">
                {currentQ.question}
              </h2>
              
              <div className="mt-8 border-t-2 border-neo-black pt-4">
                <div className="text-sm font-bold font-mono mb-2 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-neo-pink" /> 
                  AI 助手 - 实时追问
                </div>
                <textarea 
                  className="neo-input w-full h-24 text-sm mb-2"
                  placeholder="记录候选人的关键回答，点击下方按钮生成追问..."
                  value={candidateAnswer}
                  onChange={(e) => setCandidateAnswer(e.target.value)}
                />
                <button 
                  onClick={handleAskAI}
                  disabled={aiLoading || !candidateAnswer}
                  className="neo-btn bg-neo-pink text-white text-sm py-1 disabled:opacity-50"
                >
                  {aiLoading ? "思考中..." : "生成追问建议"}
                </button>
                
                {aiFeedback && (
                  <div className="mt-4 p-4 bg-white border-2 border-neo-black font-mono text-sm shadow-brutal-sm">
                    {aiFeedback}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Scoring and Notes */}
        <div className="w-1/2 flex flex-col gap-6">
          <div className="neo-box bg-white p-6 h-1/2 overflow-y-auto">
            <h3 className="font-bold font-mono flex items-center gap-2 mb-4 border-b-2 border-neo-black pb-2 text-neo-green">
              <Target className="w-5 h-5" /> 期望回答与追问
            </h3>
            
            <div className="mb-6">
              <h4 className="font-bold text-sm mb-2 bg-neo-green/20 inline-block px-2 py-1">得分点</h4>
              <ul className="list-disc pl-5 space-y-1 text-sm font-mono">
                {currentQ.score_points.map((pt, i) => <li key={i}>{pt}</li>)}
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-sm mb-2 bg-neo-pink/20 inline-block px-2 py-1 text-neo-pink">推荐追问</h4>
              <ul className="list-disc pl-5 space-y-1 text-sm font-mono">
                {currentQ.follow_up.map((fu, i) => <li key={i}>{fu}</li>)}
              </ul>
            </div>
          </div>

          <div className="neo-box bg-white p-6 flex-1 flex flex-col">
            <div className="flex justify-between items-center mb-4 border-b-2 border-neo-black pb-2">
              <h3 className="font-bold font-mono flex items-center gap-2">
                <Star className="w-5 h-5 text-neo-yellow fill-neo-yellow" /> 
                打分与笔记
              </h3>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    onClick={() => handleScore(num)}
                    className={`w-10 h-10 border-2 border-neo-black font-bold font-mono transition-all
                      ${scores[currentQ.id] === num 
                        ? 'bg-neo-black text-white shadow-none translate-y-1' 
                        : 'bg-white shadow-brutal-sm hover:bg-gray-100'
                      }
                    `}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
            
            <textarea 
              className="neo-input flex-1 resize-none bg-[#fffbcc]"
              placeholder="私密笔记 - 停止输入后将自动保存..."
              value={notes[currentQ.id] || ''}
              onChange={(e) => updateQuestionNotes(currentQ.id, e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BattleRoom;
