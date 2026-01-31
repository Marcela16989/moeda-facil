
import React from 'react';
import { ExchangeRates } from '../../types';
import { SUPPORTED_CURRENCIES } from '../../constants';

interface FavoritesTabProps {
  rates: ExchangeRates;
  favorites: string[];
  onToggleFavorite: (pair: string) => void;
}

const FavoritesTab: React.FC<FavoritesTabProps> = ({ rates, favorites, onToggleFavorite }) => {
  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Favoritas</h2>
        <p className="text-slate-500 text-sm">Acompanhe seus pares preferidos</p>
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-slate-700">Nada por aqui</h3>
            <p className="text-slate-400 text-sm">Adicione pares em "Cotações" para vê-los aqui.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {favorites.map(pair => {
            const [base, target] = pair.split('/');
            const targetRate = rates[target];
            const baseRate = rates[base] || 1;
            const conversion = targetRate / baseRate;
            
            const targetCurrency = SUPPORTED_CURRENCIES.find(c => c.code === target);
            const baseCurrency = SUPPORTED_CURRENCIES.find(c => c.code === base);

            return (
              <div key={pair} className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 bg-slate-50 border-2 border-white rounded-full flex items-center justify-center text-xl z-10">
                      {baseCurrency?.flag}
                    </div>
                    <div className="w-10 h-10 bg-slate-50 border-2 border-white rounded-full flex items-center justify-center text-xl">
                      {targetCurrency?.flag}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{pair}</h3>
                    <p className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full inline-block">ATIVO</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-600">{conversion.toFixed(3)}</p>
                    <p className="text-xs text-slate-400">Tempo real</p>
                  </div>
                  <button 
                    onClick={() => onToggleFavorite(pair)}
                    className="text-rose-400 hover:text-rose-500 p-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Quick Add suggestions */}
      <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-lg shadow-blue-200">
        <h3 className="font-bold text-lg mb-2">Dica de UX</h3>
        <p className="text-blue-100 text-sm opacity-90 leading-relaxed">
          Pressione e segure qualquer cotação na aba principal para favoritar rapidamente. Simples, rápido e eficiente.
        </p>
      </div>
    </div>
  );
};

export default FavoritesTab;
