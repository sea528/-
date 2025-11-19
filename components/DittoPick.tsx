import React, { useState } from 'react';
import { DecisionItem } from '../types';
import { ThumbsUp, Sparkles, TrendingUp, UserCheck, ArrowRight } from 'lucide-react';
import * as GeminiService from '../services/geminiService';

const DUMMY_DECISIONS: DecisionItem[] = [
  {
    id: '1',
    title: '오늘 점심 메뉴?',
    category: '음식',
    optionA: { text: '마라탕', image: 'https://picsum.photos/300/200?random=1', votes: 1240 },
    optionB: { text: '신선한 포케', image: 'https://picsum.photos/300/200?random=2', votes: 890 },
    influencerPick: 'A',
    influencerName: '뉴진스 민지'
  },
  {
    id: '2',
    title: '키보드 스위치 추천',
    category: '테크',
    optionA: { text: '리니어 (적축)', image: 'https://picsum.photos/300/200?random=3', votes: 450 },
    optionB: { text: '택타일 (갈축)', image: 'https://picsum.photos/300/200?random=4', votes: 2100 },
    influencerPick: 'B',
    influencerName: '잇섭'
  }
];

export const DittoPick: React.FC = () => {
  const [decisions, setDecisions] = useState<DecisionItem[]>(DUMMY_DECISIONS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [voted, setVoted] = useState<string | null>(null);

  const current = decisions[currentIndex];

  const handleAnalyze = async () => {
    if (!current) return;
    setAnalyzing(true);
    const advice = await GeminiService.analyzeDecision(current.optionA.text, current.optionB.text);
    setAiAdvice(advice);
    setAnalyzing(false);
  };

  const handleVote = (option: 'A' | 'B') => {
    setVoted(option);
    // Simulate next slide after delay
    setTimeout(() => {
        if (currentIndex < decisions.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setVoted(null);
            setAiAdvice(null);
        }
    }, 1500);
  };

  if (!current) return <div className="p-8 text-center text-white">오늘의 픽은 여기까지!</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 pb-24 flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-ditto flex items-center gap-2">
          <Sparkles className="w-8 h-8" /> 디토 픽
        </h1>
        <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-400">
            #{current.category}
        </span>
      </div>

      <div className="flex-1 flex flex-col gap-4 relative">
        <h2 className="text-2xl font-bold text-center mb-2">{current.title}</h2>

        {/* Option A */}
        <button 
            onClick={() => handleVote('A')}
            className={`relative flex-1 rounded-2xl overflow-hidden group transition-all duration-300 border-2 ${voted === 'A' ? 'border-ditto scale-[1.02]' : 'border-transparent'}`}
        >
            <img src={current.optionA.image} alt="A" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-left">
                <div className="text-3xl font-bold text-white mb-1">A</div>
                <div className="text-lg font-semibold text-slate-200">{current.optionA.text}</div>
                {voted && (
                    <div className="mt-2 text-sm text-ditto font-mono animate-pulse">
                        {current.optionA.votes + 1} 명 선택
                    </div>
                )}
            </div>
            {current.influencerPick === 'A' && (
                <div className="absolute top-4 right-4 bg-ditto text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                    <UserCheck className="w-3 h-3" />
                    {current.influencerName} Pick
                </div>
            )}
        </button>

        {/* VS Badge */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 bg-black/80 border border-slate-700 rounded-full p-2">
            <span className="text-white font-black italic text-xl block w-8 h-8 text-center leading-8">VS</span>
        </div>

        {/* Option B */}
        <button 
            onClick={() => handleVote('B')}
            className={`relative flex-1 rounded-2xl overflow-hidden group transition-all duration-300 border-2 ${voted === 'B' ? 'border-ditto scale-[1.02]' : 'border-transparent'}`}
        >
            <img src={current.optionB.image} alt="B" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-left">
                <div className="text-3xl font-bold text-white mb-1">B</div>
                <div className="text-lg font-semibold text-slate-200">{current.optionB.text}</div>
                {voted && (
                    <div className="mt-2 text-sm text-ditto font-mono animate-pulse">
                        {current.optionB.votes + 1} 명 선택
                    </div>
                )}
            </div>
            {current.influencerPick === 'B' && (
                <div className="absolute top-4 right-4 bg-ditto text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                    <UserCheck className="w-3 h-3" />
                    {current.influencerName} Pick
                </div>
            )}
        </button>
      </div>

      {/* AI Analysis */}
      <div className="mt-6 bg-slate-900 rounded-xl p-4 border border-slate-800">
          {!aiAdvice ? (
              <button 
                onClick={handleAnalyze}
                disabled={analyzing}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 rounded-lg flex items-center justify-center gap-2 text-sm font-semibold transition-colors"
              >
                  <TrendingUp className="w-4 h-4" />
                  {analyzing ? "데이터 분석 중..." : "1초만에 결정하기 (AI)"}
              </button>
          ) : (
              <div className="animate-fade-in">
                  <div className="flex items-center gap-2 text-ditto font-bold text-sm mb-1">
                      <Sparkles className="w-4 h-4" /> AI 판결
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                      "{aiAdvice}"
                  </p>
              </div>
          )}
      </div>
    </div>
  );
};