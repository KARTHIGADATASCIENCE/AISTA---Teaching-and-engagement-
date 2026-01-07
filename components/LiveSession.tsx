
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SessionData, EngagementPoint, ClassroomEvent, SessionMode } from '../types';
import { EngagementChart } from './EngagementChart';
import { Timeline } from './Timeline';
import { getTeachingSuggestion } from '../services/geminiService';
import { Video, User, Lightbulb, MessageSquare, StopCircle } from 'lucide-react';

interface Props {
  data: SessionData;
  onEnd: (finalData: SessionData) => void;
}

export const LiveSession: React.FC<Props> = ({ data, onEnd }) => {
  const [engagement, setEngagement] = useState<EngagementPoint[]>([]);
  const [events, setEvents] = useState<ClassroomEvent[]>([]);
  const [currentThought, setCurrentThought] = useState<string>('');
  const [suggestion, setSuggestion] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const simulationRef = useRef<number | null>(null);

  // Simulation setup
  useEffect(() => {
    if (data.mode === SessionMode.LIVE_CAMERA) {
      navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      }).catch(e => console.error("Camera access denied"));
    }

    let lastScore = 75;
    const interval = setInterval(async () => {
      // 1. Update Engagement Score (Random walk with bias)
      const change = (Math.random() - 0.5) * 15;
      const newScore = Math.max(10, Math.min(100, lastScore + change));
      lastScore = newScore;
      
      const newPoint = { time: Date.now(), score: newScore };
      setEngagement(prev => [...prev.slice(-20), newPoint]);

      // 2. Automated Event Triggers
      if (newScore < 50 && Math.random() > 0.7) {
        const id = Math.random().toString(36).substr(2, 9);
        const eventMsg = "Attention is dropping. Students look confused.";
        
        const newEvent: ClassroomEvent = {
          id,
          time: Date.now(),
          type: 'engagement_drop',
          message: eventMsg,
          category: 'STUDENT'
        };
        
        setEvents(prev => [...prev, newEvent]);

        // Trigger AI Suggestion
        const aiResponse = await getTeachingSuggestion(data.topic, eventMsg);
        setSuggestion(aiResponse);
        
        setEvents(prev => [...prev, {
          id: id + '_ai',
          time: Date.now(),
          type: 'ai_suggestion',
          message: aiResponse,
          category: 'AI_ASSIST'
        }]);

        // Auto-recovery simulation after a bit
        setTimeout(() => {
          setEvents(prev => [...prev, {
            id: id + '_rec',
            time: Date.now(),
            type: 'engagement_rise',
            message: "Class re-engaged after intervention.",
            category: 'SYSTEM'
          }]);
          lastScore += 20;
        }, 8000);
      }
    }, 4000);

    simulationRef.current = interval as unknown as number;
    return () => clearInterval(interval);
  }, [data.mode, data.topic]);

  const handleStop = () => {
    if (simulationRef.current) clearInterval(simulationRef.current);
    onEnd({ ...data, engagementHistory: engagement, events });
  };

  return (
    <div className="max-w-[1400px] mx-auto p-4 md:p-8 space-y-6">
      <header className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <div className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1">Live Session</div>
          <h2 className="text-xl font-bold text-slate-800">{data.topic}</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-bold animate-pulse">
            <span className="w-2 h-2 rounded-full bg-red-600"></span>
            REC LIVE
          </div>
          <button 
            onClick={handleStop}
            className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg font-semibold hover:bg-slate-800 transition-all"
          >
            <StopCircle className="w-4 h-4" /> End Class
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Visual Monitoring */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Camera View */}
            <div className="bg-slate-900 rounded-xl aspect-video overflow-hidden relative border border-slate-800 shadow-lg">
              {data.mode === SessionMode.LIVE_CAMERA ? (
                <video ref={videoRef} autoPlay muted className="w-full h-full object-cover opacity-80" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-3">
                  <User className="w-16 h-16 opacity-20" />
                  <span className="text-sm font-medium">Camera Disabled</span>
                </div>
              )}
              <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded border border-white/10 uppercase font-bold tracking-widest">
                Student Feed Simulation
              </div>
            </div>

            {/* Engagement Chart */}
            <EngagementChart data={engagement} />
          </div>

          {/* AI Suggestion Alert */}
          {suggestion && (
            <div className="bg-indigo-600 rounded-xl p-6 text-white shadow-xl shadow-indigo-100 flex items-start gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white/20 p-2 rounded-lg">
                <Lightbulb className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold mb-1">AISTA Real-time Suggestion</h4>
                <p className="text-indigo-50 leading-relaxed">{suggestion}</p>
                <div className="mt-4 flex gap-2">
                  <button onClick={() => setSuggestion(null)} className="bg-white/10 hover:bg-white/20 px-3 py-1 rounded text-xs font-medium transition-colors">Dismiss</button>
                  <button className="bg-white text-indigo-600 px-3 py-1 rounded text-xs font-bold transition-colors">Implemented</button>
                </div>
              </div>
            </div>
          )}

          {/* Teacher Input Simulation */}
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <MessageSquare className="w-4 h-4" /> Live Transcript / Teacher Thoughts
            </h3>
            <textarea 
              className="w-full bg-slate-50 border-none rounded-lg p-4 text-sm text-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none h-24 transition-all"
              placeholder="System is listening to your explanation... AI will suggest interventions based on student reactions."
              value={currentThought}
              onChange={(e) => setCurrentThought(e.target.value)}
            />
            <div className="flex justify-between items-center mt-3">
              <span className="text-[10px] text-slate-400 font-mono italic">AISTA is analyzing semantic clarity vs engagement score...</span>
              <button className="text-xs text-indigo-600 font-bold hover:underline">Request Example</button>
            </div>
          </div>
        </div>

        {/* Right Column: Timeline */}
        <div className="lg:col-span-1 h-[600px] lg:h-auto">
          <Timeline events={events} />
        </div>
      </div>
    </div>
  );
};
