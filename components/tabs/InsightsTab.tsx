
import React, { useState } from 'react';
import { getMarketInsight } from '../../services/geminiService';

const InsightsTab: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState<string | null>(null);
  const [selectedPair, setSelectedPair] = useState('USD/BRL');

  const fetchInsight = async () => {
    setLoading(true);
    const text = await getMarketInsight(selectedPair);
    setInsight(text || "Não foi possível gerar insights agora.");
    setLoading(false);
  };

  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">IA Insights</h2>
        <p className="text-slate-500 text-sm">Análise inteligente de mercado</p>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase">Selecione o par para análise</label>
          <select 
            value={selectedPair}
            onChange={(e) => setSelectedPair(e.target.value)}
            className="w-full bg-slate-50 p-3 rounded-2xl border border-slate-100 font-bold text-slate-700 focus:outline-none focus:border-blue-400"
          >
            <option value="USD/BRL">🇺🇸 USD / 🇧🇷 BRL</option>
            <option value="EUR/BRL">🇪🇺 EUR / 🇧🇷 BRL</option>
            <option value="BTC/USD">₿ BTC / 🇺🇸 USD</option>
            <option value="EUR/USD">🇪🇺 EUR / 🇺🇸 USD</option>
          </select>
        </div>

        <button 
          onClick={fetchInsight}
          disabled={loading}
          className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
            loading ? 'bg-slate-200 text-slate-500' : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-slate-500"></div>
              <span>Analisando...</span>
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
              <span>Gerar Insight com IA</span>
            </>
          )}
        </button>
      </div>

      {insight ? (
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm animate-in slide-in-from-top-4 duration-500">
          <div className="flex items-center gap-2 mb-4 text-blue-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <h3 className="font-bold">Análise Gemini</h3>
          </div>
          <div className="prose prose-slate prose-sm max-w-none text-slate-600 leading-relaxed whitespace-pre-wrap">
            {insight}
          </div>
          <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            <span>Powered by Gemini 3</span>
            <span>Ref: {selectedPair}</span>
          </div>
        </div>
      ) : !loading && (
        <div className="text-center py-10 opacity-40 grayscale flex flex-col items-center gap-4">
           <img src="https://picsum.photos/seed/ai-insights/200/120" className="rounded-2xl opacity-50" alt="placeholder" />
           <p className="text-sm italic">"Obtenha clareza sobre o mercado financeiro com um toque."</p>
        </div>
      )}
    </div>
  );
};

export default InsightsTab;
