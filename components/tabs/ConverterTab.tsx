
import React, { useState, useEffect } from 'react';
import { ExchangeRates, HistoryItem } from '../../types';
import { SUPPORTED_CURRENCIES } from '../../constants';
import { convert } from '../../services/currencyService';

interface ConverterTabProps {
  rates: ExchangeRates;
  baseCurrency: string;
  onBaseChange: (base: string) => void;
  onConvert: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
  history: HistoryItem[];
}

const ConverterTab: React.FC<ConverterTabProps> = ({ rates, baseCurrency, onBaseChange, onConvert, history }) => {
  const [toCurrency, setToCurrency] = useState('BRL');
  // Initialize with '1' to avoid confusion, and manage as string for easier typing
  const [amountInput, setAmountInput] = useState<string>('1');
  const [result, setResult] = useState<number>(0);

  // When rates or input change, update the result
  useEffect(() => {
    const rawValue = amountInput.replace(',', '.');
    const amount = parseFloat(rawValue) || 0;
    const toRate = rates[toCurrency] || 0;
    const calculated = convert(amount, toRate);
    setResult(calculated);
  }, [amountInput, toCurrency, rates]);

  // Handle swapping currencies
  const handleSwap = () => {
    const oldTo = toCurrency;
    setToCurrency(baseCurrency);
    onBaseChange(oldTo);
  };

  const handleAction = () => {
    const rawValue = amountInput.replace(',', '.');
    const amount = parseFloat(rawValue) || 0;
    onConvert({
      from: baseCurrency,
      to: toCurrency,
      amount,
      result
    });
  };

  const formatCurrencyDisplay = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(val);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    
    // Allow empty, numbers, one dot or one comma
    if (val === '' || /^[0-9]*[.,]?[0-9]*$/.test(val)) {
      // Remove leading zero ONLY if the next character is not a separator
      // This allows typing ".5" or "0.5" but prevents "05"
      if (val.length > 1 && val[0] === '0' && val[1] !== '.' && val[1] !== ',') {
        val = val.substring(1);
      }
      setAmountInput(val);
    }
  };

  const getFlag = (code: string) => SUPPORTED_CURRENCIES.find(c => c.code === code)?.flag || '';

  return (
    <div className="p-8 space-y-10 animate-in fade-in duration-700 bg-white min-h-full">
      {/* Title - Bold Lowercase as requested */}
      <div className="mt-6 mb-10">
        <h1 className="text-[48px] font-[900] leading-[1.1] text-slate-900 tracking-tight">
          converta seu <br />
          dinheiro
        </h1>
      </div>

      <div className="space-y-6">
        {/* Input Box: Quantia */}
        <div className="space-y-2">
          <label className="text-lg font-semibold text-slate-800 ml-1">Quantia</label>
          <div className="relative flex items-center border-2 border-slate-900 rounded-xl px-5 py-4 shadow-sm bg-white overflow-hidden focus-within:ring-4 ring-emerald-50 transition-all">
            <input 
              type="text" 
              inputMode="decimal"
              value={amountInput}
              onChange={handleInputChange}
              className="bg-transparent w-full text-3xl font-bold text-slate-800 outline-none"
              placeholder="0"
            />
            <div className="flex items-center gap-2 pl-4">
              <div className="flex items-center gap-2 cursor-pointer group relative">
                <span className="text-2xl">{getFlag(baseCurrency)}</span>
                <select 
                  value={baseCurrency} 
                  onChange={(e) => onBaseChange(e.target.value)}
                  className="appearance-none bg-transparent font-bold text-lg text-slate-800 outline-none cursor-pointer pr-6 z-10"
                >
                  {SUPPORTED_CURRENCIES.map(c => (
                    <option key={c.code} value={c.code}>{c.code}</option>
                  ))}
                </select>
                <div className="absolute right-0 pointer-events-none text-slate-400">
                   <svg width="12" height="8" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Swap Button - Green with vertical arrows */}
        <div className="flex justify-center -my-2 relative z-10">
          <button 
            onClick={handleSwap}
            className="bg-[#5CB85C] text-slate-900 p-4 rounded-full shadow-md hover:bg-[#4ea74e] transition-all transform hover:rotate-180 active:scale-90"
            aria-label="Inverter moedas"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 4V20M17 20L21 16M17 20L13 16M7 20V4M7 4L3 8M7 4L11 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Output Box: Converter para */}
        <div className="space-y-2">
          <label className="text-lg font-semibold text-slate-800 ml-1">Converter para</label>
          <div className="relative flex items-center border-2 border-slate-900 rounded-xl px-5 py-4 shadow-sm bg-white overflow-hidden">
            <div className="bg-transparent w-full text-3xl font-bold text-slate-800 truncate">
              {formatCurrencyDisplay(result)}
            </div>
            <div className="flex items-center gap-2 pl-4">
              <div className="flex items-center gap-2 cursor-pointer group relative">
                <span className="text-2xl">{getFlag(toCurrency)}</span>
                <select 
                  value={toCurrency} 
                  onChange={(e) => setToCurrency(e.target.value)}
                  className="appearance-none bg-transparent font-bold text-lg text-slate-800 outline-none cursor-pointer pr-6 z-10"
                >
                  {SUPPORTED_CURRENCIES.map(c => (
                    <option key={c.code} value={c.code}>{c.code}</option>
                  ))}
                </select>
                <div className="absolute right-0 pointer-events-none text-slate-400">
                   <svg width="12" height="8" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Action Button - Large Green */}
        <button 
          onClick={handleAction}
          className="w-full bg-[#5CB85C] text-slate-900 py-5 rounded-[20px] text-2xl font-black shadow-md hover:bg-[#4ea74e] transition-all active:scale-[0.97] mt-6"
        >
          Converter
        </button>
      </div>

      {/* History Preview */}
      {history.length > 0 && (
        <div className="pt-6 space-y-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Histórico Recente</h3>
          </div>
          <div className="space-y-3">
            {history.slice(0, 2).map(item => (
              <div key={item.id} className="bg-slate-50 p-4 rounded-2xl flex items-center justify-between border border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="text-xl bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-sm">{getFlag(item.from)}</span>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 leading-none mb-1">{item.from} para {item.to}</p>
                    <p className="text-sm font-bold text-slate-800">{item.amount.toLocaleString('pt-BR')} {item.from}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-emerald-600">
                    {formatCurrencyDisplay(item.result)} {item.to}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ConverterTab;
