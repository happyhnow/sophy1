import React from 'react';
import { DiaryEntry, MOOD_EMOJIS } from '../types';
import { Calendar, Sparkles } from 'lucide-react';

interface EntryHistoryProps {
  entries: DiaryEntry[];
}

export const EntryHistory: React.FC<EntryHistoryProps> = ({ entries }) => {
  if (entries.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400 animate-fade-in">
        <Sparkles className="mx-auto mb-4 opacity-50" size={48} />
        <p className="text-lg font-serif">千里之行，始於足下。<br/>開始書寫你的第一篇日記吧。</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {entries.map((entry) => (
        <div key={entry.id} className="group bg-white/60 hover:bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-sm hover:shadow-md border border-magic-100 transition-all duration-300">
          <div className="flex justify-between items-start mb-4 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="bg-magic-50 p-2 rounded-lg text-magic-600">
                <Calendar size={20} />
              </div>
              <div>
                <h4 className="font-bold text-gray-800">
                  {new Date(entry.date).toLocaleDateString('zh-TW', { weekday: 'long', month: 'long', day: 'numeric' })}
                </h4>
                <p className="text-xs text-gray-500">
                  {new Date(entry.date).toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
            <div className="text-2xl" title="心情">{MOOD_EMOJIS[entry.mood]}</div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h5 className="text-xs font-bold text-magic-600 uppercase tracking-wider">感恩事項</h5>
              <p className="text-sm text-gray-600 line-clamp-3 group-hover:line-clamp-none transition-all">
                {entry.gratitudeText}
              </p>
            </div>
            <div className="space-y-2">
              <h5 className="text-xs font-bold text-indigo-600 uppercase tracking-wider">顯化願望</h5>
              <p className="text-sm text-gray-600 line-clamp-3 group-hover:line-clamp-none transition-all">
                {entry.manifestationText}
              </p>
            </div>
          </div>

          {entry.aiReflection && (
            <div className="mt-6 bg-gradient-to-r from-purple-50 to-indigo-50 p-4 rounded-xl border border-purple-100">
              <div className="flex items-center gap-2 mb-2 text-purple-700">
                <Sparkles size={14} />
                <span className="text-xs font-bold uppercase">宇宙的訊息</span>
              </div>
              <p className="text-sm text-purple-900 italic font-serif leading-relaxed">
                "{entry.aiReflection}"
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};