
import React, { useEffect, useRef } from 'react';
import { ClassroomEvent } from '../types';
import { Activity, Zap, AlertTriangle, CheckCircle } from 'lucide-react';

interface Props {
  events: ClassroomEvent[];
}

export const Timeline: React.FC<Props> = ({ events }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [events]);

  const getIcon = (type: ClassroomEvent['type']) => {
    switch (type) {
      case 'engagement_drop': return <AlertTriangle className="w-4 h-4 text-amber-500" />;
      case 'ai_suggestion': return <Zap className="w-4 h-4 text-indigo-500" />;
      case 'engagement_rise': return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      default: return <Activity className="w-4 h-4 text-slate-400" />;
    }
  };

  const getBg = (type: ClassroomEvent['type']) => {
    switch (type) {
      case 'engagement_drop': return 'bg-amber-50 border-amber-100';
      case 'ai_suggestion': return 'bg-indigo-50 border-indigo-100';
      case 'engagement_rise': return 'bg-emerald-50 border-emerald-100';
      default: return 'bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-slate-100 font-semibold text-slate-700">Classroom Timeline</div>
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {events.length === 0 && (
          <div className="text-slate-400 text-center py-8 italic">Waiting for class to begin...</div>
        )}
        {events.map((event) => (
          <div key={event.id} className={`flex gap-3 p-3 rounded-lg border ${getBg(event.type)} transition-all duration-300`}>
            <div className="mt-1">{getIcon(event.type)}</div>
            <div className="flex-1">
              <div className="text-xs text-slate-400 mb-1">{new Date(event.time).toLocaleTimeString()}</div>
              <p className="text-sm text-slate-700 leading-snug">{event.message}</p>
              {event.type === 'ai_suggestion' && (
                <div className="mt-2 text-xs font-semibold text-indigo-600 uppercase tracking-wider">AISTA Intervention</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
