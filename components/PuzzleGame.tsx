
import React, { useState, useEffect } from 'react';
import { motion, Reorder } from 'framer-motion';
import { ArrowLeft, RefreshCw, Trophy } from 'lucide-react';

interface Piece {
  id: number;
  content: string;
  color: string;
}

const INITIAL_PIECES: Piece[] = [
  { id: 1, content: 'P', color: '#3b82f6' },
  { id: 2, content: 'U', color: '#8b5cf6' },
  { id: 3, content: 'Z', color: '#ec4899' },
  { id: 4, content: 'Z', color: '#ef4444' },
  { id: 5, content: 'L', color: '#f59e0b' },
  { id: 6, content: 'E', color: '#10b981' },
];

const shuffle = (array: Piece[]) => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

const PuzzleGame: React.FC<{ onBack: () => void; onWin: () => void }> = ({ onBack, onWin }) => {
  const [items, setItems] = useState<Piece[]>([]);
  const [hasWon, setHasWon] = useState(false);

  useEffect(() => {
    setItems(shuffle(INITIAL_PIECES));
  }, []);

  useEffect(() => {
    if (items.length === 0) return;
    const isCorrect = items.every((item, index) => item.id === INITIAL_PIECES[index].id);
    if (isCorrect && !hasWon) {
      setHasWon(true);
      onWin();
    }
  }, [items]);

  const reset = () => {
    setItems(shuffle(INITIAL_PIECES));
    setHasWon(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 font-semibold transition-colors">
          <ArrowLeft size={20} /> Voltar ao Menu
        </button>
        <button onClick={reset} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500">
          <RefreshCw size={24} />
        </button>
      </div>

      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Reorganize as letras</h2>
        <p className="text-slate-500">Arraste verticalmente para formar a palavra correta.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
        <Reorder.Group axis="y" values={items} onReorder={setItems} className="space-y-3">
          {items.map((item) => (
            <Reorder.Item 
              key={item.id} 
              value={item}
              className="group cursor-grab active:cursor-grabbing"
            >
              <div 
                className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border-2 border-transparent group-hover:border-emerald-200 group-active:shadow-lg transition-all"
              >
                <div className="flex items-center gap-6">
                  <div className="w-4 h-8 flex flex-col gap-1.5 opacity-20">
                    <div className="w-full h-1 bg-slate-900 rounded-full" />
                    <div className="w-full h-1 bg-slate-900 rounded-full" />
                    <div className="w-full h-1 bg-slate-900 rounded-full" />
                  </div>
                  <span className="text-3xl font-black" style={{ color: item.color }}>{item.content}</span>
                </div>
                <div className="text-slate-300 font-mono text-sm">Posição: {items.indexOf(item) + 1}</div>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>

        {hasWon && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-12 p-8 bg-emerald-50 rounded-3xl border-2 border-emerald-100 flex flex-col items-center text-center"
          >
            <div className="bg-white text-emerald-500 p-4 rounded-2xl shadow-sm mb-4">
              <Trophy size={40} />
            </div>
            <h3 className="text-2xl font-bold text-emerald-900 mb-1">Palavra Formada!</h3>
            <p className="text-emerald-700 opacity-80 mb-6">Você dominou o quebra-cabeça.</p>
            <button onClick={reset} className="bg-emerald-600 text-white px-10 py-3 rounded-2xl font-bold hover:bg-emerald-700 transition-all">
              Próximo Nível
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default PuzzleGame;
