import React, { useState } from 'react';
import { QuestLife } from './components/QuestLife';
import { DittoPick } from './components/DittoPick';
import { SnackSkill } from './components/SnackSkill';
import { AppMode } from './types';
import { Gamepad2, Zap, Coins, LogIn, LayoutGrid } from 'lucide-react';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.LOGIN);

  const NavButton = ({ targetMode, icon: Icon, label, colorClass }: any) => (
    <button
      onClick={() => setMode(targetMode)}
      className={`flex flex-col items-center justify-center w-full py-3 transition-all duration-300
        ${mode === targetMode ? 'text-white -translate-y-2' : 'text-slate-500 hover:text-slate-300'}
      `}
    >
      <div className={`p-2 rounded-full mb-1 transition-colors duration-300 ${mode === targetMode ? `bg-${colorClass} shadow-lg shadow-${colorClass}/30` : ''}`}>
        <Icon className={`w-6 h-6 ${mode === targetMode ? 'text-white' : ''}`} />
      </div>
      <span className={`text-[10px] font-bold ${mode === targetMode ? `text-${colorClass}` : ''}`}>{label}</span>
    </button>
  );

  if (mode === AppMode.LOGIN) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
         {/* Background Decoration */}
        <div className="absolute top-[-20%] left-[-20%] w-[500px] h-[500px] bg-quest/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[500px] h-[500px] bg-ditto/20 rounded-full blur-[128px]" />

        <div className="max-w-md w-full z-10 text-center space-y-8">
          <div>
             <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-quest via-ditto to-snack mb-4 tracking-tight">
                갓생 유니버스
             </h1>
             <p className="text-slate-400 text-lg">
                완벽한 하루를 위한<br/>3-in-1 라이프스타일 플랫폼
             </p>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-900/50 backdrop-blur border border-slate-800 p-4 rounded-2xl flex items-center gap-4 text-left hover:border-quest/50 transition-colors">
                <div className="bg-quest/20 p-3 rounded-full text-quest"><Gamepad2 /></div>
                <div>
                    <h3 className="font-bold text-white">퀘스트 라이프</h3>
                    <p className="text-sm text-slate-400">하루 루틴을 RPG 게임처럼</p>
                </div>
            </div>
            <div className="bg-slate-900/50 backdrop-blur border border-slate-800 p-4 rounded-2xl flex items-center gap-4 text-left hover:border-ditto/50 transition-colors">
                <div className="bg-ditto/20 p-3 rounded-full text-ditto"><Zap /></div>
                <div>
                    <h3 className="font-bold text-white">디토 픽</h3>
                    <p className="text-sm text-slate-400">결정 장애 해결, 1초 컷</p>
                </div>
            </div>
            <div className="bg-slate-900/50 backdrop-blur border border-slate-800 p-4 rounded-2xl flex items-center gap-4 text-left hover:border-snack/50 transition-colors">
                <div className="bg-snack/20 p-3 rounded-full text-snack"><Coins /></div>
                <div>
                    <h3 className="font-bold text-white">스낵 스킬</h3>
                    <p className="text-sm text-slate-400">10분 재능으로 수익 창출</p>
                </div>
            </div>
          </div>

          <button 
            onClick={() => setMode(AppMode.QUEST_LIFE)}
            className="w-full bg-white text-black font-black py-4 rounded-xl text-lg hover:bg-slate-200 transition-colors shadow-xl flex items-center justify-center gap-2"
          >
            <LogIn className="w-5 h-5" /> 입장하기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-950 min-h-screen max-w-md mx-auto relative shadow-2xl overflow-hidden">
        <div className="h-full overflow-y-auto pb-20 scrollbar-hide">
            {mode === AppMode.QUEST_LIFE && <QuestLife />}
            {mode === AppMode.DITTO_PICK && <DittoPick />}
            {mode === AppMode.SNACK_SKILL && <SnackSkill />}
        </div>

        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur border-t border-slate-800 h-20 flex items-end pb-1 px-4 z-50">
            <NavButton targetMode={AppMode.QUEST_LIFE} icon={Gamepad2} label="퀘스트" colorClass="quest" />
            <NavButton targetMode={AppMode.DITTO_PICK} icon={Zap} label="디토픽" colorClass="ditto" />
            <NavButton targetMode={AppMode.SNACK_SKILL} icon={Coins} label="스낵스킬" colorClass="snack" />
        </nav>
    </div>
  );
};

export default App;