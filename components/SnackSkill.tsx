import React, { useState } from 'react';
import { SkillItem } from '../types';
import { Coins, Clock, Plus, Search, Sparkles, X } from 'lucide-react';
import * as GeminiService from '../services/geminiService';

const DUMMY_SKILLS: SkillItem[] = [
  {
    id: '1',
    title: '엑셀 수식 해결사',
    description: 'VLOOKUP이나 피벗 테이블 오류, 10분 안에 해결해 드립니다.',
    price: 5000,
    timeRequired: 10,
    sellerName: '엑셀장인',
    tags: ['업무효율', '엑셀'],
    rating: 4.9
  },
  {
    id: '2',
    title: 'PPT 표지 디자인',
    description: '제목만 보내주시면 감각적인 표지 1장 바로 보내드려요.',
    price: 8000,
    timeRequired: 15,
    sellerName: '디자인스낵',
    tags: ['디자인', 'PPT'],
    rating: 4.7
  },
  {
    id: '3',
    title: '영어 이메일 검수',
    description: '비즈니스 메일 톤앤매너 교정해 드립니다.',
    price: 3000,
    timeRequired: 5,
    sellerName: '글로벌김',
    tags: ['외국어', '비즈니스'],
    rating: 5.0
  }
];

export const SnackSkill: React.FC = () => {
  const [skills, setSkills] = useState<SkillItem[]>(DUMMY_SKILLS);
  const [showPostModal, setShowPostModal] = useState(false);
  const [newSkillInput, setNewSkillInput] = useState('');
  const [generatedSkill, setGeneratedSkill] = useState<Partial<SkillItem> | null>(null);
  const [generating, setGenerating] = useState(false);

  const handleAISuggestion = async () => {
    if (!newSkillInput) return;
    setGenerating(true);
    const suggestion = await GeminiService.optimizeSkillListing(newSkillInput);
    setGeneratedSkill(suggestion);
    setGenerating(false);
  };

  const handlePostSkill = () => {
    if (!generatedSkill || !generatedSkill.title) return;
    const newSkill: SkillItem = {
        id: Date.now().toString(),
        title: generatedSkill.title,
        description: generatedSkill.description || '',
        tags: generatedSkill.tags || [],
        price: 5000,
        timeRequired: 10,
        sellerName: '나',
        rating: 0
    };
    setSkills([newSkill, ...skills]);
    setShowPostModal(false);
    setNewSkillInput('');
    setGeneratedSkill(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 pb-24">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-snack flex items-center gap-2">
          <Coins className="w-8 h-8" /> 스낵 스킬
        </h1>
        <button 
            onClick={() => setShowPostModal(true)}
            className="bg-snack hover:bg-snack-dark text-white px-4 py-2 rounded-full font-bold text-sm flex items-center gap-1 transition-colors shadow-lg shadow-snack/20"
        >
            <Plus className="w-4 h-4" /> 재능 판매
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="10분 안에 해결할 일을 검색하세요..." 
            className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-snack transition-colors"
          />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-4">
        {skills.map((skill) => (
            <div key={skill.id} className="bg-slate-900 rounded-xl p-4 border border-slate-800 hover:border-snack/50 transition-all group">
                <div className="flex justify-between items-start mb-2">
                    <div className="flex flex-wrap gap-2 mb-2">
                        {skill.tags.map(tag => (
                            <span key={tag} className="text-[10px] uppercase tracking-wider font-bold text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <div className="flex items-center gap-1 text-yellow-400 text-xs font-bold">
                        ★ {skill.rating > 0 ? skill.rating : 'New'}
                    </div>
                </div>
                <h3 className="font-bold text-lg leading-tight mb-1 group-hover:text-snack transition-colors">{skill.title}</h3>
                <p className="text-sm text-slate-400 mb-4 line-clamp-2">{skill.description}</p>
                
                <div className="flex justify-between items-center border-t border-slate-800 pt-3">
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                        <Clock className="w-3 h-3" /> {skill.timeRequired}분
                    </div>
                    <div className="font-bold text-snack">
                        {skill.price.toLocaleString()}원
                    </div>
                </div>
            </div>
        ))}
      </div>

      {/* Post Modal */}
      {showPostModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 w-full max-w-md rounded-2xl p-6 border border-slate-700 relative">
                <button onClick={() => setShowPostModal(false)} className="absolute top-4 right-4 text-slate-500 hover:text-white">
                    <X className="w-6 h-6" />
                </button>
                
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Sparkles className="text-snack" /> 10분 재능 판매하기
                </h2>

                {!generatedSkill ? (
                    <>
                        <p className="text-sm text-slate-400 mb-4">
                            글솜씨는 걱정 마세요. 어떤 일을 빨리 해줄 수 있는지 대충 적어주세요.
                        </p>
                        <textarea 
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm h-32 mb-4 focus:border-snack outline-none resize-none"
                            placeholder="예) 영어 이메일 번역을 10분 안에 완벽하게 해드릴 수 있습니다."
                            value={newSkillInput}
                            onChange={(e) => setNewSkillInput(e.target.value)}
                        />
                        <button 
                            onClick={handleAISuggestion}
                            disabled={generating || !newSkillInput}
                            className="w-full bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-lg font-bold transition-colors flex justify-center items-center gap-2"
                        >
                            {generating ? 'AI가 작성 중...' : 'AI로 멋지게 다듬기'}
                        </button>
                    </>
                ) : (
                    <div className="space-y-4">
                         <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
                            <div className="text-xs text-snack font-bold mb-1">제목</div>
                            <div className="font-bold mb-3">{generatedSkill.title}</div>
                            <div className="text-xs text-snack font-bold mb-1">설명</div>
                            <div className="text-sm text-slate-400 mb-3">{generatedSkill.description}</div>
                            <div className="flex gap-2">
                                {generatedSkill.tags?.map(t => (
                                    <span key={t} className="text-xs bg-slate-800 px-2 py-1 rounded">{t}</span>
                                ))}
                            </div>
                         </div>
                         <div className="flex gap-2">
                             <button onClick={() => setGeneratedSkill(null)} className="flex-1 py-3 bg-slate-800 rounded-lg font-bold text-sm">
                                 뒤로
                             </button>
                             <button onClick={handlePostSkill} className="flex-1 py-3 bg-snack hover:bg-snack-dark rounded-lg font-bold text-sm text-white shadow-lg shadow-snack/20">
                                 등록하기
                             </button>
                         </div>
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};