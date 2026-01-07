
import React, { useState } from 'react';
import { SessionReport } from '../types';
import { FileText, ClipboardList, BookOpen, BarChart2, Check, Download } from 'lucide-react';

interface Props {
  report: SessionReport;
  topic: string;
}

export const PostSessionReport: React.FC<Props> = ({ report, topic }) => {
  const [activeTab, setActiveTab] = useState<'notes' | 'quiz' | 'teacher'>('notes');

  const tabs = [
    { id: 'notes', label: 'Study Hub', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'quiz', label: 'Knowledge Check', icon: <ClipboardList className="w-4 h-4" /> },
    { id: 'teacher', label: 'Teacher Insights', icon: <BarChart2 className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-[1000px] mx-auto py-8 px-4">
      <header className="mb-10 text-center">
        <div className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold inline-block mb-3">SESSION COMPLETE</div>
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{topic}</h1>
        <p className="text-slate-500 italic">"Teaching is the highest form of understanding."</p>
      </header>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        <div className="flex border-b border-slate-100 bg-slate-50/50">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 font-semibold transition-all ${
                activeTab === tab.id 
                ? 'bg-white text-indigo-600 border-b-2 border-indigo-600' 
                : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-8">
          {activeTab === 'notes' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <section>
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <div className="w-1 h-6 bg-indigo-500 rounded-full"></div>
                  Executive Summary
                </h3>
                <div className="bg-indigo-50 rounded-xl p-5 text-indigo-900 leading-relaxed">
                  {report.summary}
                </div>
              </section>

              <section>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <div className="w-1 h-6 bg-emerald-500 rounded-full"></div>
                    Combined Learning Notes
                  </h3>
                  <button className="text-indigo-600 text-sm font-bold flex items-center gap-1 hover:underline">
                    <Download className="w-4 h-4" /> PDF
                  </button>
                </div>
                <div className="prose prose-slate max-w-none bg-slate-50 rounded-xl p-8 border border-slate-100 text-slate-700 whitespace-pre-wrap font-serif">
                  {report.combinedNotes}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="space-y-6 animate-in fade-in duration-500">
              <p className="text-slate-500 text-center mb-8">Test your knowledge with these AI-generated questions from today's session.</p>
              {report.quiz.map((q, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl p-6 hover:border-indigo-200 transition-all">
                  <div className="font-bold text-slate-800 mb-4">{idx + 1}. {q.question}</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {q.options.map((opt, i) => (
                      <button key={i} className="text-left p-3 rounded-lg border border-slate-100 hover:bg-indigo-50 hover:border-indigo-100 transition-all text-sm text-slate-600">
                        {opt}
                      </button>
                    ))}
                  </div>
                  <details className="mt-4">
                    <summary className="text-xs font-bold text-indigo-600 cursor-pointer uppercase tracking-widest hover:opacity-70">View Correct Answer</summary>
                    <div className="mt-3 bg-emerald-50 border border-emerald-100 p-4 rounded-lg">
                      <div className="font-bold text-emerald-800 text-sm mb-1">Answer: {q.correctAnswer}</div>
                      <p className="text-xs text-emerald-700 leading-relaxed">{q.explanation}</p>
                    </div>
                  </details>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'teacher' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-indigo-50 p-6 rounded-2xl text-center">
                  <div className="text-3xl font-bold text-indigo-600 mb-1">82%</div>
                  <div className="text-xs font-bold text-indigo-400 uppercase">Avg Engagement</div>
                </div>
                <div className="bg-amber-50 p-6 rounded-2xl text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-1">4</div>
                  <div className="text-xs font-bold text-amber-400 uppercase">AI Interventions</div>
                </div>
                <div className="bg-emerald-50 p-6 rounded-2xl text-center">
                  <div className="text-3xl font-bold text-emerald-600 mb-1">12 min</div>
                  <div className="text-xs font-bold text-emerald-400 uppercase">Peak Focus Time</div>
                </div>
              </div>

              <section>
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <div className="w-1 h-6 bg-slate-800 rounded-full"></div>
                  Teaching Reflection
                </h3>
                <div className="bg-slate-900 text-slate-100 p-6 rounded-xl leading-relaxed shadow-lg">
                  <p className="mb-4">"{report.engagementSummary}"</p>
                  <div className="pt-4 border-t border-slate-800">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Key Feedback Loop</div>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-emerald-500 mt-1 flex-shrink-0" />
                        <span>The "Simpler Explanation" intervention in the 15th minute successfully boosted participation by 40%.</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-emerald-500 mt-1 flex-shrink-0" />
                        <span>Visual aid correlation was high during the Quantum intro.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-4">
        <button 
          onClick={() => window.location.reload()}
          className="bg-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold hover:bg-slate-300 transition-all"
        >
          New Session
        </button>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
          Share Materials
        </button>
      </div>
    </div>
  );
};
