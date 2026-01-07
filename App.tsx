
import React, { useState } from 'react';
import { SessionSetup } from './components/SessionSetup';
import { LiveSession } from './components/LiveSession';
import { RecordedSession } from './components/RecordedSession';
import { PostSessionReport } from './components/PostSessionReport';
import { SessionData, SessionMode, SessionReport } from './types';
import { generateFinalReport } from './services/geminiService';
import { GraduationCap, Github } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'setup' | 'active' | 'recorded' | 'report'>('setup');
  const [sessionData, setSessionData] = useState<SessionData | null>(null);
  const [finalReport, setFinalReport] = useState<SessionReport | null>(null);
  const [loading, setLoading] = useState(false);

  const startSession = (topic: string, mode: SessionMode, files: File[]) => {
    const data: SessionData = {
      topic,
      mode,
      startTime: Date.now(),
      events: [],
      engagementHistory: [],
      materials: files.map(f => f.name)
    };
    setSessionData(data);
    setView(mode === SessionMode.RECORDED ? 'recorded' : 'active');
  };

  const endSession = async (finalData: SessionData) => {
    setLoading(true);
    setSessionData(finalData);
    
    // Generate Final Report using AI
    try {
      const report = await generateFinalReport(finalData.topic, finalData.events, finalData.mode);
      setFinalReport(report);
      setView('report');
    } catch (error) {
      console.error("End session failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Universal Header */}
      <nav className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('setup')}>
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="text-xl font-black text-slate-900 tracking-tighter">AISTA</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-500">
            <a href="#" className="hover:text-indigo-600">Dashboard</a>
            <a href="#" className="hover:text-indigo-600">My Classes</a>
            <a href="#" className="hover:text-indigo-600">Student Hub</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-slate-400 hover:text-slate-600">
              <Github className="w-5 h-5" />
            </button>
            <div className="h-8 w-8 rounded-full bg-slate-200 border border-slate-300"></div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 bg-slate-50">
        {loading && (
          <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-[100] flex flex-col items-center justify-center">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-slate-100 rounded-full"></div>
              <div className="w-20 h-20 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin absolute top-0"></div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-slate-800">AISTA is thinking...</h3>
            <p className="text-slate-500 mt-2">Synthesizing classroom insights and creating study notes.</p>
          </div>
        )}

        {view === 'setup' && <SessionSetup onStart={startSession} />}
        
        {view === 'active' && sessionData && (
          <LiveSession data={sessionData} onEnd={endSession} />
        )}

        {view === 'recorded' && sessionData && (
          <RecordedSession data={sessionData} />
        )}

        {view === 'report' && finalReport && sessionData && (
          <PostSessionReport report={finalReport} topic={sessionData.topic} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 px-6">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs">
          <div>© 2024 AISTA - AI Teaching Assistant MVP. Built for Education Innovation.</div>
          <div className="flex gap-6 uppercase font-bold tracking-widest">
            <a href="#" className="hover:text-slate-600">Privacy</a>
            <a href="#" className="hover:text-slate-600">Terms</a>
            <a href="#" className="hover:text-slate-600">Accessibility</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
