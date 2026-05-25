import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { aiService } from '../services/ai';
import { FileText, Briefcase, Play, Loader2 } from 'lucide-react';

const Home: React.FC = () => {
  const [name, setName] = useState('');
  const [resume, setResume] = useState('');
  const [jd, setJd] = useState('');
  const [loading, setLoading] = useState(false);
  const [fileLoading, setFileLoading] = useState(false);
  const navigate = useNavigate();
  const setCandidate = useStore((state) => state.setCandidate);
  const setCandidateAnalysis = useStore((state) => state.setCandidateAnalysis);
  const setQuestions = useStore((state) => state.setQuestions);

  const handleStart = async () => {
    if (!name || !resume || !jd) {
      alert("请填写完整信息！");
      return;
    }

    setLoading(true);
    try {
      setCandidate({ name, resumeContent: resume, jdContent: jd });
      
      // 并行请求解析简历和生成问题
      const [analysis, questions] = await Promise.all([
        aiService.parseCandidate(resume, jd),
        aiService.generateQuestions(resume, jd)
      ]);

      setCandidateAnalysis(analysis);
      setQuestions(questions);
      
      navigate('/map');
    } catch (error) {
      console.error("AI 分析失败:", error);
      alert("分析失败，请检查网络或 API Key 配置。");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase();
    
    setFileLoading(true);
    try {
      if (ext === 'txt') {
        const text = await file.text();
        setResume(text);
      } else if (ext === 'pdf') {
        const pdfjsLib = await import('pdfjs-dist');
        // 使用本地 Worker，彻底解决网络环境和 Vite 缓存问题
        const workerUrl = await import('pdfjs-dist/build/pdf.worker.min.js?url');
        pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl.default;
        
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          fullText += textContent.items.map((item: any) => item.str).join(' ') + '\n';
        }
        setResume(fullText);
      } else if (ext === 'docx') {
        // Mammoth 在浏览器端需要使用特定的导出或直接引入
        const mammoth = await import('mammoth/mammoth.browser.min.js');
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        setResume(result.value);
      } else {
        alert("不支持的文件格式，请上传 TXT, PDF 或 DOCX 文件");
      }
    } catch (error: any) {
      console.error("文件解析详细错误:", error);
      alert(`文件解析失败: ${error?.message || '未知错误'}，请尝试手动粘贴内容`);
    } finally {
      setFileLoading(false);
      // 重置 input 以便重复上传同一文件
      e.target.value = '';
    }
  };

  return (
    <div className="container mx-auto py-12 max-w-5xl">
      <header className="mb-12 text-center flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-6xl font-black tracking-wider mb-3 border-b-8 border-neo-black inline-block pb-2 px-4">
          面试小助手
        </h1>
        <div className="text-xl font-bold bg-neo-yellow inline-block px-6 py-2 border-3 border-neo-black shadow-brutal-sm -mt-2 -rotate-2 transform hover:rotate-0 transition-transform duration-300">
          AI 面试战斗房间
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="neo-box p-6 bg-neo-pink">
          <div className="flex items-center gap-2 mb-4 border-b-2 border-neo-black pb-2">
            <FileText className="w-6 h-6" />
            <h2 className="text-2xl font-bold font-mono">候选人信息</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block font-bold mb-1">候选人姓名</label>
              <input 
                className="neo-input w-full" 
                placeholder="例如：张三"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block font-bold">简历内容 (文本)</label>
                <label className={`cursor-pointer text-xs font-mono bg-neo-black text-white px-2 py-1 transition-colors flex items-center gap-1 ${fileLoading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-800'}`}>
                  {fileLoading ? (
                    <>
                      <Loader2 className="w-3 h-3 animate-spin" />
                      解析中...
                    </>
                  ) : (
                    "上传文件 (TXT/PDF/DOCX)"
                  )}
                  <input 
                    type="file" 
                    accept=".txt,.pdf,.docx" 
                    className="hidden" 
                    onChange={handleFileUpload}
                    disabled={fileLoading}
                  />
                </label>
              </div>
              <textarea 
                className="neo-input w-full h-64 resize-none" 
                placeholder="粘贴简历纯文本内容，或使用上方按钮上传文件..."
                value={resume}
                onChange={(e) => setResume(e.target.value)}
                disabled={fileLoading}
              />
            </div>
          </div>
        </div>

        <div className="neo-box p-6 bg-neo-blue">
          <div className="flex items-center gap-2 mb-4 border-b-2 border-neo-black pb-2">
            <Briefcase className="w-6 h-6" />
            <h2 className="text-2xl font-bold font-mono">职位描述 (JD)</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block font-bold mb-1">岗位JD内容</label>
              <textarea 
                className="neo-input w-full h-80 resize-none" 
                placeholder="粘贴岗位JD描述..."
                value={jd}
                onChange={(e) => setJd(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <button 
          onClick={handleStart}
          disabled={loading}
          className="neo-btn bg-neo-green text-xl py-4 px-12 flex items-center gap-3 mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              <span>AI 扫描与装载卡组中...</span>
            </>
          ) : (
            <>
              <Play className="w-6 h-6" />
              <span>启动分析</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Home;
