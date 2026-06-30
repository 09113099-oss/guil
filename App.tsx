
import React, { useState } from 'react';
import { GameType, GameState } from './types';
import ShapeSorter from './components/ShapeSorter';
import PuzzleGame from './components/PuzzleGame';
import GeminiGuide from './components/GeminiGuide';
import { Home, Sparkles, LayoutGrid, Shapes, ArrowLeft } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<GameState>({
    currentView: 'home',
    score: 0,
    level: 1,
  });

  const navigate = (view: 'home' | GameType) => {
    setState(prev => ({ ...prev, currentView: view }));
  };

  const renderGame = () => {
    switch (state.currentView) {
      case GameType.SHAPE_SORTER:
        return <ShapeSorter onBack={() => navigate('home')} onWin={() => setState(s => ({ ...s, score: s.score + 100 }))} />;
      case GameType.PUZZLE:
        return <PuzzleGame onBack={() => navigate('home')} onWin={() => setState(s => ({ ...s, score: s.score + 250 }))} />;
      default:
        return <HomeMenu onSelect={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('home')}>
          <div className="bg-indigo-600 p-2 rounded-xl text-white">
            <Sparkles size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Drag & Play</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="bg-amber-100 text-amber-700 px-4 py-1.5 rounded-full font-bold text-sm">
            Pontos: {state.score}
          </div>
          <GeminiGuide gameType={state.currentView} />
        </div>
      </header>

      <main className="flex-1 container mx-auto p-6">
        {renderGame()}
      </main>

      <footer className="p-6 text-center text-slate-400 text-xs">
        Desenvolvido com IA & React. Arraste para a diversão!
      </footer>
    </div>
  );
};

interface HomeMenuProps {
  onSelect: (type: GameType) => void;
}

const HomeMenu: React.FC<HomeMenuProps> = ({ onSelect }) => {
  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Bem-vindo ao Lab de Interação!</h2>
        <p className="text-slate-500 text-lg">Escolha um jogo para testar suas habilidades de clicar e arrastar.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <button 
          onClick={() => onSelect(GameType.SHAPE_SORTER)}
          className="group relative bg-white p-8 rounded-3xl shadow-sm border-2 border-slate-100 hover:border-indigo-500 transition-all text-left overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
            <Shapes size={120} />
          </div>
          <div className="bg-indigo-100 text-indigo-600 p-4 rounded-2xl w-fit mb-6">
            <Shapes size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-2">Organizador de Formas</h3>
          <p className="text-slate-500">Arraste as figuras coloridas para seus respectivos contornos.</p>
        </button>

        <button 
          onClick={() => onSelect(GameType.PUZZLE)}
          className="group relative bg-white p-8 rounded-3xl shadow-sm border-2 border-slate-100 hover:border-emerald-500 transition-all text-left overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
            <LayoutGrid size={120} />
          </div>
          <div className="bg-emerald-100 text-emerald-600 p-4 rounded-2xl w-fit mb-6">
            <LayoutGrid size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-2">Quebra-Cabeça Mágico</h3>
          <p className="text-slate-500">Coloque as peças do mosaico nos lugares certos para revelar a imagem.</p>
        </button>
      </div>
    </div>
  );
};

export default App;
