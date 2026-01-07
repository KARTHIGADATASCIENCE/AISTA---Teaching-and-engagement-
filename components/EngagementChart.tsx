
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { EngagementPoint } from '../types';

interface Props {
  data: EngagementPoint[];
}

export const EngagementChart: React.FC<Props> = ({ data }) => {
  // Format data for Recharts
  const chartData = data.map(p => ({
    time: new Date(p.time).toLocaleTimeString([], { minute: '2-digit', second: '2-digit' }),
    score: p.score
  }));

  const lastScore = data.length > 0 ? data[data.length - 1].score : 0;
  const color = lastScore > 70 ? '#10b981' : lastScore > 40 ? '#f59e0b' : '#ef4444';

  return (
    <div className="w-full h-64 bg-white rounded-xl p-4 shadow-sm border border-slate-200">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-slate-700 flex items-center gap-2">
          Engagement Pulse
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
        </h3>
        <div className="text-2xl font-bold" style={{ color }}>{Math.round(lastScore)}%</div>
      </div>
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="time" hide />
          <YAxis domain={[0, 100]} hide />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            labelStyle={{ display: 'none' }}
          />
          <Area 
            type="monotone" 
            dataKey="score" 
            stroke={color} 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorScore)" 
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
