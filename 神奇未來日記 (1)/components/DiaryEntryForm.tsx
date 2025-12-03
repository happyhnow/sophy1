import React, { useState } from 'react';
import { Sparkles, Save, Heart, ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { generateDiaryReflection } from '../services/geminiService';
import { DiaryEntry, MOOD_EMOJIS } from '../types';

interface DiaryEntryFormProps {
  onSave: (entry: Omit<DiaryEntry, 'id' | 'date'>) => Promise<void>;
}

export const DiaryEntryForm: React.FC<DiaryEntryFormProps> = ({ onSave }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [gratitude, setGratitude] = useState('');
  const [manifestation, setManifestation] = useState('');
  const [mood, setMood] = useState<number>(4);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // 1. Generate AI Reflection first
      const reflection = await generateDiaryReflection(gratitude, manifestation);
      
      // 2. Save everything including the reflection
      await onSave({
        gratitudeText: gratitude,
        manifestationText: manifestation,
        mood: mood,
        aiReflection: reflection
      });
      
      // 3. Show Result
      setAiResponse(reflection);
      setStep(2);
    } catch (e) {
      console.error(e);
      alert("保存日記時發生了錯誤。");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setGratitude('');
    setManifestation('');
    setMood(4);
    setAiResponse(null);
    setStep(1);
  };

  if (step === 2 && aiResponse) {
    return (
      <div className="animate-fade-in space-y-8">
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-magic-200 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-magic-300 via-purple-500 to-magic-300"></div>
          
          <div className="inline-block p-4 rounded-full bg-magic-100 text-magic-600 mb-6 animate-bounce">
            <Sparkles size={32} />
          </div>
          
          <h2 className="text-2xl font-serif font-bold text-gray-800 mb-4">宇宙的回應</h2>
          
          <div className="text-lg text-gray-700 leading-relaxed italic mb-8 font-serif">
            "{aiResponse}"
          </div>

          <Button onClick={handleReset} variant="primary" className="mx-auto w-full md:w-auto">
            闔上今天的日記
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-xl border border-white">
        <div className="space-y-8">
          
          {/* Section 1: Mood */}
          <div className="space-y-3">
            <label className="block text-sm font-bold text-gray-500 uppercase tracking-wider">
              當前能量頻率
            </label>
            <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl">
              {[1, 2, 3, 4, 5].map((level) => (
                <button
                  key={level}
                  onClick={() => setMood(level)}
                  className={`text-3xl transition-transform hover:scale-125 focus:outline-none ${mood === level ? 'scale-125 drop-shadow-md grayscale-0' : 'grayscale opacity-50'}`}
                  title={`心情指數 ${level}`}
                >
                  {MOOD_EMOJIS[level]}
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Gratitude */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-bold text-magic-700 uppercase tracking-wider">
              <Heart size={16} className="text-magic-500" />
              感恩 (過去與現在)
            </label>
            <p className="text-sm text-gray-500">列出 3-5 件你現在真心感謝的人、事、物。</p>
            <textarea
              className="w-full h-32 p-4 rounded-2xl border border-gray-200 bg-white/50 focus:bg-white focus:ring-2 focus:ring-magic-300 focus:border-transparent outline-none transition-all resize-none text-gray-700"
              placeholder="我真心感謝..."
              value={gratitude}
              onChange={(e) => setGratitude(e.target.value)}
            />
          </div>

          {/* Section 3: Manifestation */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-bold text-indigo-700 uppercase tracking-wider">
              <Sparkles size={16} className="text-indigo-500" />
              顯化 (未來)
            </label>
            <p className="text-sm text-gray-500">具體描述一個願望，彷彿它已經實現了。</p>
            <textarea
              className="w-full h-32 p-4 rounded-2xl border border-gray-200 bg-white/50 focus:bg-white focus:ring-2 focus:ring-indigo-300 focus:border-transparent outline-none transition-all resize-none text-gray-700"
              placeholder="感謝宇宙，讓我實現了..."
              value={manifestation}
              onChange={(e) => setManifestation(e.target.value)}
            />
          </div>

          <div className="pt-4">
            <Button 
              onClick={handleSubmit} 
              isLoading={isSubmitting} 
              disabled={!gratitude.trim() || !manifestation.trim()}
              className="w-full shadow-magic-400/30"
            >
              <Save size={18} />
              保存並接收宇宙指引
            </Button>
          </div>

        </div>
      </div>
    </div>
  );
};