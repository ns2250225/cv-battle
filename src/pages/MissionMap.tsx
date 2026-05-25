import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { Play, CheckSquare, AlertTriangle, User, FileText } from 'lucide-react';

const MissionMap: React.FC = () => {
  const navigate = useNavigate();
  const { candidate, questions } = useStore();

  if (!candidate) {
    return <div className="p-8">Please go back to Home and upload data.</div>;
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <header className="border-b-3 border-neo-black bg-white p-4 flex justify-between items-center shadow-sm z-10">
        <div className="flex items-center gap-4">
          <div className="neo-badge bg-neo-black text-white">匹配视图</div>
          <span className="font-bold uppercase tracking-wider">{candidate.name}</span>
        </div>
        <button 
          onClick={() => navigate('/battle')}
          className="neo-btn bg-neo-pink flex items-center gap-2"
        >
          <span>进入战斗房间</span>
          <Play className="w-4 h-4 fill-current" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto flex bg-[#f5efe6] relative">
        {/* Left: Resume Details */}
        <div className="w-1/3 p-6 border-r-2 border-dashed border-neo-black/30 overflow-y-auto">
          <div className="neo-box bg-white p-6 sticky top-0">
            <h2 className="text-xl font-bold font-mono mb-4 border-b-2 border-neo-black pb-2 flex items-center gap-2">
              <User className="w-5 h-5" />
              候选人
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-sm text-gray-500">匹配度</h3>
                <div className="text-4xl font-black font-mono text-neo-green">
                  {candidate.analysis?.matchScore || 0}%
                </div>
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-500 flex items-center gap-1">
                  <CheckSquare className="w-4 h-4" /> 优势亮点
                </h3>
                <ul className="list-disc pl-5 mt-1 text-sm font-mono space-y-1">
                  {candidate.analysis?.highlights.map((h, i) => <li key={i}>{h}</li>) || <li>无</li>}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-500 flex items-center gap-1 text-red-500">
                  <AlertTriangle className="w-4 h-4" /> 风险点
                </h3>
                <ul className="list-disc pl-5 mt-1 text-sm font-mono space-y-1 text-red-600">
                  {candidate.analysis?.risks.map((r, i) => <li key={i}>{r}</li>) || <li>无</li>}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-500">核心技能</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {candidate.analysis?.coreSkills.map((s, i) => (
                    <span key={i} className="neo-badge bg-neo-blue/20">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Mission Nodes */}
        <div className="w-1/3 p-6 flex flex-col items-center justify-center relative overflow-y-auto">
          <div className="absolute top-0 bottom-0 w-1 bg-neo-black/20 border-l-2 border-dashed border-neo-black/40 z-0"></div>
          
          <div className="z-10 space-y-12 py-12">
            {questions.map((q, idx) => {
              const colors = ['bg-neo-pink', 'bg-neo-yellow', 'bg-neo-blue', 'bg-neo-green'];
              const color = colors[idx % colors.length];
              const align = idx % 2 === 0 ? '-translate-x-12' : 'translate-x-12';
              
              return (
                <div key={q.id} className={`neo-box ${color} w-48 p-4 ${align} relative group cursor-pointer hover:scale-105`}>
                  <div className="neo-badge bg-white mb-2 text-[10px]">Q.{idx + 1}</div>
                  <div className="font-bold font-mono text-sm line-clamp-2" title={q.intent}>{q.intent}</div>
                  <div className="text-xs mt-2 opacity-80 uppercase">{q.type === 'technical' ? '技术' : q.type === 'behavioral' ? '行为' : q.type === 'project' ? '项目' : q.type}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: JD Reference */}
        <div className="w-1/3 p-6 border-l-2 border-dashed border-neo-black/30 overflow-y-auto">
          <div className="neo-box bg-white p-6 sticky top-0">
             <h2 className="text-xl font-bold font-mono mb-4 border-b-2 border-neo-black pb-2 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              职位描述 (JD)
            </h2>
            <div className="text-sm font-mono whitespace-pre-wrap text-gray-700">
              {candidate.jdContent.length > 500 
                ? candidate.jdContent.substring(0, 500) + '...' 
                : candidate.jdContent}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionMap;
