import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Download, Home, FileCheck, ThumbsUp, AlertTriangle } from 'lucide-react';

const Report: React.FC = () => {
  const navigate = useNavigate();
  const { candidate, report, reset } = useStore();

  if (!report || !candidate) {
    return <div className="p-8">暂无报告数据，请先完成面试。</div>;
  }

  const radarDataMap = [
    { subject: '技术能力', A: report.radarData.tech || 0, fullMark: 5 },
    { subject: '沟通能力', A: report.radarData.communication || 0, fullMark: 5 },
    { subject: '逻辑思维', A: report.radarData.logic || 0, fullMark: 5 },
    { subject: '项目经验', A: report.radarData.experience || 0, fullMark: 5 },
    { subject: '学习能力', A: report.radarData.learning || 0, fullMark: 5 },
    { subject: '业务理解', A: report.radarData.business || 0, fullMark: 5 },
    { subject: '团队协作', A: report.radarData.teamwork || 0, fullMark: 5 },
    { subject: '稳定性', A: report.radarData.stability || 0, fullMark: 5 },
  ];

  const handlePrint = () => {
    window.print();
  };

  const handleGoHome = () => {
    reset();
    navigate('/');
  };

  return (
    <div className="min-h-screen p-8 bg-[#fdf8f5] print:p-0 print:bg-white">
      <div className="max-w-5xl mx-auto neo-box p-8 bg-white relative print:border-none print:shadow-none print:max-w-none print:w-full">
        {/* Header */}
        <div className="flex justify-between items-start border-b-4 border-neo-black pb-6 mb-8 print:break-inside-avoid">
          <div>
            <h1 className="text-4xl font-black uppercase mb-2">面试报告</h1>
            <div className="flex gap-4">
              <span className="neo-badge bg-neo-yellow text-base">候选人: {candidate.name}</span>
              <span className="neo-badge bg-neo-black text-white text-base print:text-neo-black print:bg-gray-100">日期: {new Date().toLocaleDateString()}</span>
            </div>
          </div>
          <div className="flex gap-4 print:hidden">
            <button onClick={handlePrint} className="neo-btn bg-neo-blue flex items-center gap-2">
              <Download className="w-4 h-4" /> 导出 PDF
            </button>
            <button onClick={handleGoHome} className="neo-btn bg-neo-pink flex items-center gap-2">
              <Home className="w-4 h-4" /> 新的面试
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 print:block print:space-y-8">
          {/* Left: Summary & Recommendation */}
          <div className="space-y-6 print:break-inside-avoid">
            <div className="neo-box bg-neo-pink/20 p-6 border-2 print:border-neo-black print:shadow-none">
              <h2 className="text-xl font-bold font-mono mb-4 flex items-center gap-2">
                <FileCheck className="w-6 h-6" />
                最终录用建议
              </h2>
              <div className="text-4xl font-black uppercase tracking-wider text-neo-pink print:text-black">
                {report.recommendation}
              </div>
            </div>

            <div className="print:break-inside-avoid">
              <h2 className="text-xl font-bold font-mono mb-3 border-b-2 border-neo-black inline-block">
                面试总结
              </h2>
              <p className="font-mono text-sm leading-relaxed bg-gray-100 p-4 border-2 border-neo-black">
                {report.summary}
              </p>
            </div>
          </div>

          {/* Right: Radar Chart */}
          <div className="neo-box bg-white p-4 flex flex-col items-center justify-center print:break-inside-avoid print:border-neo-black print:shadow-none print:mt-8">
             <h2 className="text-xl font-bold font-mono mb-4 w-full text-center">
                8 维度能力雷达图
             </h2>
             <div className="w-full h-64 print:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarDataMap}>
                  <PolarGrid stroke="#111" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#111', fontSize: 12, fontFamily: 'monospace', fontWeight: 'bold' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 5]} tick={{ fill: '#111' }} />
                  <Radar name="Score" dataKey="A" stroke="#ff66a3" fill="#ff66a3" fillOpacity={0.6} strokeWidth={3} />
                </RadarChart>
              </ResponsiveContainer>
             </div>
          </div>
        </div>

        {/* Bottom: Strengths & Weaknesses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 print:block print:space-y-8">
          <div className="neo-box bg-neo-green/10 p-6 border-2 print:break-inside-avoid print:border-neo-black print:shadow-none print:mt-8">
             <h2 className="text-xl font-bold font-mono mb-4 flex items-center gap-2 text-green-700">
                <ThumbsUp className="w-6 h-6" />
                核心优势
              </h2>
              <ul className="list-disc pl-5 space-y-2 font-mono text-sm">
                {report.strengths.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
          </div>
          <div className="neo-box bg-red-100 p-6 border-2 print:break-inside-avoid print:border-neo-black print:shadow-none print:mt-8">
             <h2 className="text-xl font-bold font-mono mb-4 flex items-center gap-2 text-red-600">
                <AlertTriangle className="w-6 h-6" />
                风险与不足
              </h2>
              <ul className="list-disc pl-5 space-y-2 font-mono text-sm text-red-700">
                {report.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
              </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
