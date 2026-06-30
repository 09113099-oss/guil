
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { MessageCircle, BrainCircuit, X, Loader2 } from 'lucide-react';
import { GameType } from '../types';

interface GeminiGuideProps {
  gameType: 'home' | GameType;
}

const GeminiGuide: React.FC<GeminiGuideProps> = ({ gameType }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);

  const getHint = async () => {
    setLoading(true);
    setIsOpen(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Você é um guia divertido e inteligente de um jogo de "clique e arraste". 
      O usuário está jogando: ${gameType}.
      Dê uma dica curta, amigável e encorajadora em português sobre como jogar ou um fato curioso sobre interação humano-computador relacionada a arrastar itens.
      Mantenha abaixo de 150 caracteres.`;

      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      
      setResponse(result.text || "Continue tentando! Você é incrível.");
    } catch (error) {
      console.error(error);
      setResponse("Estou processando novos segredos para você. Tente novamente em breve!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
      // Clear response when game changes
      setResponse(null);
  }, [gameType]);

  return (
    <div className="relative">
      <button 
        onClick={getHint}
        className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl font-bold hover:bg-indigo-100 transition-colors"
      >
        <BrainCircuit size={18} />
        <span className="hidden sm:inline">Dica da IA</span>
      </button>

      {isOpen && (
        <div className="absolute top-14 right-0 w-80 bg-white shadow-2xl rounded-2xl border border-slate-100 p-6 z-[100] animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2 text-indigo-600">
              <MessageCircle size={18} />
              <span className="text-xs font-bold uppercase tracking-wider">Gemini Guide</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600">
              <X size={18} />
            </button>
          </div>

          <div className="text-slate-700 leading-relaxed text-sm">
            {loading ? (
              <div className="flex flex-col items-center gap-3 py-4">
                <Loader2 size={24} className="animate-spin text-indigo-500" />
                <p className="animate-pulse">Pensando na dica perfeita...</p>
              </div>
            ) : (
              <p>{response || "Clique no botão acima para uma dica especial!"}</p>
            )}
          </div>
          
          {!loading && (
             <div className="mt-4 pt-4 border-top border-slate-50 flex justify-end">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-xs font-bold text-indigo-600 hover:underline"
                >
                  Entendido!
                </button>
             </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GeminiGuide;
