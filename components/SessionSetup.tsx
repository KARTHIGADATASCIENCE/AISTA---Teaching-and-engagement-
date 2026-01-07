
import React, { useState } from 'react';
import { SessionMode } from '../types';
import { Camera, CameraOff, Mic, PlayCircle, Upload, BookOpen } from 'lucide-react';

interface Props {
  onStart: (topic: string, mode: SessionMode, files: File[]) => void;
}

export const SessionSetup: React.FC<Props> = ({ onStart }) => {
  const [topic, setTopic] = useState('');
  const [mode, setMode] = useState<SessionMode>(SessionMode.LIVE_CAMERA);
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">AISTA</h1>
        <p className="text-lg text-slate-600">AI Teaching & Student Engagement Assistant</p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        <div className="space-y-8">
          {/* Topic Section */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Class Topic</label>
            <input
              type="text"
              placeholder="e.g., Introduction to Quantum Physics"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          {/* Mode Selection */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-4">Choose Class Mode</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { id: SessionMode.LIVE_CAMERA, label: 'Live with Camera', desc: 'Real-time engagement analysis with webcam', icon: <Camera /> },
                { id: SessionMode.LIVE_NO_CAMERA, label: 'Live (No Camera)', desc: 'Focus on teacher audio and student responses', icon: <CameraOff /> },
                { id: SessionMode.TEACHER_ONLY, label: 'Teacher Stream', desc: 'React to teaching transcript only', icon: <Mic /> },
                { id: SessionMode.RECORDED, label: 'Process Recording', desc: 'Upload previous class to generate notes', icon: <PlayCircle /> },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`flex items-start gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                    mode === m.id ? 'border-indigo-500 bg-indigo-50' : 'border-slate-100 hover:border-slate-200'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${mode === m.id ? 'text-indigo-600 bg-white' : 'text-slate-400 bg-slate-50'}`}>
                    {m.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{m.label}</div>
                    <div className="text-xs text-slate-500 mt-1">{m.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Materials */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Teaching Materials (PDF/PPT)</label>
            <div className="relative group">
              <input
                type="file"
                multiple
                accept=".pdf,.ppt,.pptx"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={handleFileChange}
              />
              <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-200 rounded-xl group-hover:border-indigo-300 group-hover:bg-slate-50 transition-all">
                <Upload className="w-8 h-8 text-slate-300 mb-2" />
                <span className="text-slate-500 text-sm">
                  {files.length > 0 ? `${files.length} file(s) selected` : 'Click or drag to upload class materials'}
                </span>
                {files.length > 0 && (
                  <ul className="mt-4 w-full divide-y divide-slate-100">
                    {files.map((f, i) => (
                      <li key={i} className="py-2 text-xs text-slate-600 flex items-center gap-2">
                        <BookOpen className="w-3 h-3" /> {f.name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={() => onStart(topic, mode, files)}
            disabled={!topic || (mode === SessionMode.RECORDED && files.length === 0)}
            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-200"
          >
            {mode === SessionMode.RECORDED ? 'Begin Processing Recording' : 'Start Live Classroom'}
          </button>
        </div>
      </div>
    </div>
  );
};
