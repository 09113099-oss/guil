
import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowLeft, RefreshCw, CheckCircle2 } from 'lucide-react';

interface Shape {
  id: string;
  type: 'circle' | 'square' | 'triangle' | 'star';
  color: string;
  isPlaced: boolean;
}

const INITIAL_SHAPES: Shape[] = [
  { id: '1', type: 'circle', color: '#6366f1', isPlaced: false },
  { id: '2', type: 'square', color: '#f43f5e', isPlaced: false },
  { id: '3', type: 'triangle', color: '#10b981', isPlaced: false },
  { id: '4', type: 'star', color: '#f59e0b', isPlaced: false },
];

const ShapeSorter: React.FC<{ onBack: () => void; onWin: () => void }> = ({ onBack, onWin }) => {
  const [shapes, setShapes] = useState<Shape[]>(INITIAL_SHAPES);
  const [won, setWon] = useState(false);

  const checkCollision = (shapeId: string, point: { x: number; y: number }, targetId: string) => {
    const targetEl = document.getElementById(`target-${targetId}`);
    if (!targetEl) return false;
    
    const rect = targetEl.getBoundingClientRect();
    const buffer = 40;
    
    const isOver = point.x > rect.left - buffer && 
                   point.x < rect.right + buffer && 
                   point.y > rect.top - buffer && 
                   point.y < rect.bottom + buffer;
                   
    return isOver && shapeId === targetId;
  };

  const handleDragEnd = (shape: Shape, info: any) => {
    if (checkCollision(shape.id, info.point, shape.id)) {
      setShapes(prev => prev.map(s => s.id === shape.id ? { ...s, isPlaced: true } : s));
    }
  };

  useEffect(() => {
    if (shapes.every(s => s.isPlaced)) {
      setWon(true);
      onWin();
    }
  }, [shapes]);

  const reset = () => {
    setShapes(INITIAL_SHAPES);
    setWon(false);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 font-semibold transition-colors">
          <ArrowLeft size={20} /> Voltar ao Menu
        </button>
        <button onClick={reset} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500">
          <RefreshCw size={24} />
        </button>
      </div>

      <div className="bg-white p-12 rounded-[2.5rem] shadow-xl border border-slate-100 min-h-[500px] flex flex-col md:flex-row gap-12 items-center justify-around relative">
        
        {/* Targets */}
        <div className="grid grid-cols-2 gap-8 order-2 md:order-1">
          {shapes.map(s => (
            <div 
              key={`target-${s.id}`} 
              id={`target-${s.id}`}
              className="w-32 h-32 rounded-3xl border-4 border-dashed border-slate-200 flex items-center justify-center bg-slate-50/50"
            >
              <div className="opacity-20">
                <ShapeIcon type={s.type} size={64} fill="currentColor" />
              </div>
              {s.isPlaced && (
                 <motion.div 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }} 
                    className="absolute z-10"
                    style={{ color: s.color }}
                 >
                    <ShapeIcon type={s.type} size={80} fill="currentColor" />
                 </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* Draggable Pieces */}
        <div className="flex flex-wrap md:flex-col gap-8 order-1 md:order-2">
          {shapes.filter(s => !s.isPlaced).map(s => (
            <motion.div
              key={`piece-${s.id}`}
              drag
              dragConstraints={{ left: -1000, right: 1000, top: -1000, bottom: 1000 }}
              onDragEnd={(_, info) => handleDragEnd(s, info)}
              whileHover={{ scale: 1.1 }}
              whileDrag={{ scale: 1.2, zIndex: 100 }}
              className="cursor-grab active:cursor-grabbing p-4 rounded-2xl bg-white shadow-lg border border-slate-100"
              style={{ color: s.color }}
            >
              <ShapeIcon type={s.type} size={64} fill="currentColor" />
            </motion.div>
          ))}
        </div>

        {won && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute inset-0 bg-white/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-12 text-center"
          >
            <div className="bg-emerald-100 text-emerald-600 p-6 rounded-full mb-6">
              <CheckCircle2 size={64} />
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-2">Incrível!</h2>
            <p className="text-slate-500 mb-8 text-lg">Você organizou todas as formas perfeitamente.</p>
            <button onClick={reset} className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all">
              Jogar Novamente
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

const ShapeIcon: React.FC<{ type: 'circle' | 'square' | 'triangle' | 'star'; size: number; fill: string }> = ({ type, size, fill }) => {
  switch (type) {
    case 'circle': return <svg width={size} height={size} viewBox="0 0 24 24" fill={fill}><circle cx="12" cy="12" r="10"/></svg>;
    case 'square': return <svg width={size} height={size} viewBox="0 0 24 24" fill={fill}><rect x="3" y="3" width="18" height="18" rx="4"/></svg>;
    case 'triangle': return <svg width={size} height={size} viewBox="0 0 24 24" fill={fill}><path d="M12 2L2 22H22L12 2Z"/></svg>;
    case 'star': return <svg width={size} height={size} viewBox="0 0 24 24" fill={fill}><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>;
  }
};

export default ShapeSorter;
