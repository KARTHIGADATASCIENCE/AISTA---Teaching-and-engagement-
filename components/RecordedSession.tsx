
import React, { useState, useEffect } from 'react';
import { SessionData, SessionMode, SessionReport } from '../types';
import { generateFinalReport } from '../services/geminiService';
import { Loader2, FileVideo, CheckCircle, FileText } from 'lucide-react';
import { PostSessionReport } from './PostSessionReport';

interface Props {
  data: SessionData;
}

export const RecordedSession: React.FC<Props> = ({ data }) => {
  const [step, setStep] = useState<'uploading' | 'processing' | 'done'>('uploading');
  const [progress, setProgress] = useState(0);
  const [report, setReport] = useState<SessionReport | null>(null);

  useEffect(() => {
    // Simulated Processing Flow
    let timer: any;
    if (step === 'uploading') {
      timer = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            clearInterval(timer);
            setStep('processing');
            return 100;
          }
          return p + 5;
        });
      }, 100);
    } else if (step === 'processing') {
      setProgress(0);
      timer = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            clearInterval(timer);
            // Finalize with real AI generation
            (async () => {
              const res = await generateFinalReport(data.topic, [], SessionMode.RECORDED);
              setReport(res);
              setStep('done');
            })();
            return 100;
          }
          return p + 1;
        });
      }, 50);
    }

    return () => clearInterval(timer);
  }, [step, data.topic]);

  if (step === 'done' && report) {
    return <PostSessionReport report={report} topic={data.topic} />;
  }

  return (
    <div className="max-w-xl mx-auto py-24 px-4 text-center">
      <div className="bg-white rounded-3xl shadow-xl p-12 border border-slate-100 flex flex-col items-center">
        {step === 'uploading' ? (
          <>
            <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
              <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Uploading Session Data</h2>
            <p className="text-slate-500 mb-8">Preparing video and transcript for AI analysis...</p>
          </>
        ) : (
          <>
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-6">
              <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Analyzing Material</h2>
            <p className="text-slate-500 mb-8">Our AI is generating notes, summaries, and quizzes based on the recorded session.</p>
          </>
        )}

        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden mb-4">
          <div 
            className={`h-full transition-all duration-300 ${step === 'uploading' ? 'bg-indigo-600' : 'bg-emerald-600'}`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{progress}% Complete</div>

        <div className="mt-12 w-full space-y-3">
          {[
            { label: 'Video Frame Analysis', done: progress > 30 || step === 'processing' },
            { label: 'Audio Transcription', done: progress > 60 || step === 'processing' },
            { label: 'Material Correlation', done: progress > 90 || step === 'processing' },
            { label: 'Study Note Synthesis', done: step === 'done' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-slate-50 bg-slate-50/50">
              <span className={`text-sm ${item.done ? 'text-slate-800 font-medium' : 'text-slate-400'}`}>{item.label}</span>
              {item.done ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <div className="w-4 h-4 rounded-full border-2 border-slate-200 border-t-indigo-500 animate-spin" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
