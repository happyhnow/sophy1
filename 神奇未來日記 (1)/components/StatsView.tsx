import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DiaryEntry, UserStats, MOOD_EMOJIS } from '../types';
import { Flame, Calendar, Star } from 'lucide-react';

interface StatsViewProps {
  entries: DiaryEntry[];
  stats: UserStats;
}

export const StatsView: React.FC<StatsViewProps> = ({ entries, stats }) => {
  // Prepare data for the chart - take last 7 entries
  const chartData = entries
    .slice(0, 7)
    .reverse()
    .map(entry => ({
      date: new Date(entry.date).toLocaleDateString('zh-TW', { weekday: 'short' }),
      mood: entry.mood
    }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-magic-100 flex flex-col items-center justify-center text-center">
          <div className="bg-orange-100 p-3 rounded-full mb-2 text-orange-500">
            <Flame size={24} />
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.currentStreak}</p>
          <p className="text-xs text-gray-500 uppercase tracking-wide">連續天數</p>
        </div>

        <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-magic-100 flex flex-col items-center justify-center text-center">
          <div className="bg-purple-100 p-3 rounded-full mb-2 text-magic-600">
            <Calendar size={24} />
          </div>
          <p className="text-2xl font-bold text-gray-800">{stats.totalEntries}</p>
          <p className="text-xs text-gray-500 uppercase tracking-wide">日記篇數</p>
        </div>

        <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-magic-100 flex flex-col items-center justify-center text-center">
          <div className="bg-yellow-100 p-3 rounded-full mb-2 text-yellow-600">
            <Star size={24} />
          </div>
          <p className="text-2xl font-bold text-gray-800">
            {entries.length > 0 ? MOOD_EMOJIS[entries[0].mood] : '-'}
          </p>
          <p className="text-xs text-gray-500 uppercase tracking-wide">最近心情</p>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-magic-100">
        <h3 className="text-lg font-serif font-bold text-gray-800 mb-6">能量流動趨勢</h3>
        <div className="h-64 w-full">
          {entries.length > 1 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d946ef" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#d946ef" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6b7280', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis hide domain={[0, 6]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  labelStyle={{ color: '#6b7280' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="mood" 
                  stroke="#c026d3" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorMood)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full flex items-center justify-center text-gray-400 italic font-serif">
              數據累積中，請繼續書寫你的神奇日記！
            </div>
          )}
        </div>
      </div>
    </div>
  );
};