import React, { useState, useEffect, useCallback } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { Shield, Zap, Brain, RefreshCw, CheckCircle2, Share2 } from 'lucide-react';
import { UserStats, Quest } from '../types';
import * as GeminiService from '../services/geminiService';

const INITIAL_STATS: UserStats = {
  level: 1,
  xp: 0,
  maxXp: 100,
  attributes: {
    physical: 20,
    intellect: 15,
    social: 10,
    wealth: 5,
    mental: 10,
    creativity: 20,
  },
};

const INITIAL_QUESTS: Quest[] = [
  { id: '1', title: '미라클 모닝', description: '아침 7시 기상 & 물 한 잔 마시기', category: 'physical', xpReward: 20, completed: false, isDaily: true },
  { id: '2', title: '독서 3페이지', description: '자기계발을 위한 독서', category: 'intellect', xpReward: 15, completed: false, isDaily: true },
  { id: '3', title: '커피값 아끼기', description: '카페 대신 텀블러 사용, 5천원 절약', category: 'wealth', xpReward: 25, completed: false, isDaily: true },
];

// Mapping for display names
const ATTRIBUTE_LABELS: Record<string, string> = {
    physical: '체력',
    intellect: '지능',
    social: '사교',
    wealth: '재력',
    mental: '멘탈',
    creativity: '창의',
};

export const QuestLife: React.FC = () => {
  const [stats, setStats] = useState<UserStats>(INITIAL_STATS);
  const [quests, setQuests] = useState<Quest[]>(INITIAL_QUESTS);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const chartData = Object.keys(stats.attributes).map((key) => ({
    subject: ATTRIBUTE_LABELS[key] || key,
    A: stats.attributes[key as keyof typeof stats.attributes],
    fullMark: 100,
  }));

  const handleGenerateQuests = async () => {
    setLoading(true);
    const newQuestsData = await GeminiService.generateDailyQuests("운동, 재테크, 코딩");
    const formattedQuests: Quest[] = newQuestsData.map((q, i) => ({
      id: `gen-${Date.now()}-${i}`,
      title: q.title || '새로운 퀘스트',
      description: q.description || '멋진 하루를 보내세요.',
      category: (q.category as any) || 'physical',
      xpReward: q.xpReward || 10,
      completed: false,
      isDaily: true,
    }));
    setQuests((prev) => [...prev, ...formattedQuests]);
    setLoading(false);
  };

  const completeQuest = useCallback(async (quest: Quest) => {
    if (quest.completed) return;

    // Optimistic update
    setQuests((prev) =>
      prev.map((q) => (q.id === quest.id ? { ...q, completed: true } : q))
    );

    // Calculate new stats
    setStats((prev) => {
      let newXp = prev.xp + quest.xpReward;
      let newLevel = prev.level;
      const newAttributes = { ...prev.attributes };
      
      // Boost attribute
      if (newAttributes[quest.category] !== undefined) {
        newAttributes[quest.category] += 2; 
      }

      if (newXp >= prev.maxXp) {
        newLevel += 1;
        newXp = newXp - prev.maxXp;
        // Trigger level up effect (omitted for brevity, just visual)
      }

      return {
        ...prev,
        level: newLevel,
        xp: newXp,
        attributes: newAttributes,
      };
    });

    // AI Cheer
    const cheer = await GeminiService.cheerUserUp(quest.title);
    setNotification(cheer);
    setTimeout(() => setNotification(null), 3000);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 pb-24">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-quest flex items-center gap-2">
            <Shield className="w-8 h-8" /> 퀘스트 라이프
          </h1>
          <p className="text-slate-400 text-sm">Lv.{stats.level} 육각형 인간</p>
        </div>
        <div className="text-right">
            <div className="text-xs text-slate-400 mb-1">경험치</div>
            <div className="w-32 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div 
                    className="h-full bg-quest transition-all duration-500" 
                    style={{ width: `${(stats.xp / stats.maxXp) * 100}%` }}
                />
            </div>
        </div>
      </div>

      {/* Stats Chart */}
      <div className="bg-slate-900/50 rounded-2xl p-4 mb-6 border border-slate-800 relative overflow-hidden">
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Radar
                name="My Stats"
                dataKey="A"
                stroke="#10B981"
                strokeWidth={2}
                fill="#10B981"
                fillOpacity={0.3}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="absolute top-4 right-4 bg-quest/20 text-quest text-xs px-2 py-1 rounded font-bold border border-quest/50">
          등급: 실버
        </div>
      </div>

      {/* Quest List */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-400" /> 오늘의 퀘스트
          </h2>
          <button 
            onClick={handleGenerateQuests}
            disabled={loading}
            className="text-xs bg-slate-800 hover:bg-slate-700 px-3 py-1 rounded flex items-center gap-1 transition-colors"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
            {loading ? '생성 중...' : 'AI 퀘스트 받기'}
          </button>
        </div>

        <div className="space-y-3">
          {quests.map((quest) => (
            <div 
              key={quest.id} 
              className={`
                group relative p-4 rounded-xl border transition-all duration-300
                ${quest.completed 
                  ? 'bg-slate-900/50 border-slate-800 opacity-60' 
                  : 'bg-slate-900 border-slate-700 hover:border-quest/50'
                }
              `}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs px-1.5 py-0.5 rounded uppercase font-bold tracking-wider ${
                            quest.category === 'physical' ? 'bg-red-900/50 text-red-400' :
                            quest.category === 'intellect' ? 'bg-blue-900/50 text-blue-400' :
                            'bg-slate-800 text-slate-400'
                        }`}>
                            {ATTRIBUTE_LABELS[quest.category] || quest.category}
                        </span>
                        <h3 className={`font-semibold ${quest.completed ? 'line-through text-slate-500' : 'text-white'}`}>
                            {quest.title}
                        </h3>
                    </div>
                  <p className="text-sm text-slate-400">{quest.description}</p>
                </div>
                <button 
                  onClick={() => completeQuest(quest)}
                  disabled={quest.completed}
                  className={`
                    ml-4 p-2 rounded-full transition-all
                    ${quest.completed ? 'text-quest' : 'text-slate-600 hover:text-quest hover:bg-quest/10'}
                  `}
                >
                  <CheckCircle2 className="w-8 h-8" />
                </button>
              </div>
              
              {quest.completed && (
                  <div className="mt-3 pt-3 border-t border-slate-800 flex justify-between items-center">
                      <span className="text-xs text-quest font-mono">+{quest.xpReward} 경험치 획득</span>
                      <button className="text-xs flex items-center gap-1 text-slate-400 hover:text-white">
                          <Share2 className="w-3 h-3" /> 인증하기
                      </button>
                  </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      {notification && (
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-quest text-white px-6 py-3 rounded-full shadow-lg shadow-quest/20 font-bold animate-bounce z-50 text-center w-max max-w-[90%]">
            {notification}
        </div>
      )}
    </div>
  );
};