
import React, { useState } from 'react';
import { ExchangeRates } from '../../types';
import { SUPPORTED_CURRENCIES } from '../../constants';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface QuotesTabProps {
  rates: ExchangeRates;
  onToggleFavorite: (pair: string) => void;
  favorites: string[];
}

// Generate some mock history data for the chart
const generateChartData = (currentValue: number) => {
  return Array.from({ length: 7 }).map((_, i) => ({
    name: `Day ${i + 1}`,
    value: currentValue * (0.95 + Math.random() * 0.1)
  }));
};

const QuotesTab: React.FC<QuotesTabProps> = ({ rates, onToggleFavorite, favorites }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const baseCurrency = 'USD';
  const displayCurrencies = SUPPORTED_CURRENCIES.filter(c => 
    c.code !== baseCurrency && 
    (c.code.toLowerCase().includes(searchTerm.toLowerCase()) || 
     c.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Cotações</h2>
        <p className="text-slate-500 text-sm">Base: 1 {baseCurrency}</p>
      </div>

      {/* Search */}
      <div className="relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </div>
        <input 
          type="text" 
          placeholder="Buscar moeda..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white pl-10 pr-4 py-3 rounded-2xl border border-slate-100 focus:outline-none focus:border-blue-400 shadow-sm"
        />
      </div>

      {/* Quotes List */}
      <div className="space-y-4">
        {displayCurrencies.map(currency => {
          const pair = `${baseCurrency}/${currency.code}`;
          const isFav = favorites.includes(pair);
          const rateValue = rates[currency.code];
          const chartData = generateChartData(rateValue);

          return (
            <div key={currency.code} className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm transition-all hover:shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl">
                    {currency.flag}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{currency.code}</h3>
                    <p className="text-xs text-slate-400 font-medium">{currency.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-lg font-bold text-slate-800">
                      {rateValue.toFixed(4)}
                    </p>
                    <p className={`text-xs font-bold ${Math.random() > 0.5 ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {Math.random() > 0.5 ? '+' : '-'}{(Math.random() * 2).toFixed(2)}%
                    </p>
                  </div>
                  <button 
                    onClick={() => onToggleFavorite(pair)}
                    className={`p-2 rounded-xl transition-colors ${isFav ? 'bg-amber-50 text-amber-500' : 'bg-slate-50 text-slate-300'}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={isFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                  </button>
                </div>
              </div>

              {/* Mini Chart */}
              <div className="h-16 w-full opacity-60">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id={`grad-${currency.code}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#3b82f6" 
                      fillOpacity={1} 
                      fill={`url(#grad-${currency.code})`} 
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuotesTab;
