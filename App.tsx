
import React, { useState, useEffect, useCallback } from 'react';
import { AppTab, ExchangeRates, HistoryItem } from './types';
import { fetchLatestRates } from './services/currencyService';
import Navbar from './components/Navbar';
import ConverterTab from './components/tabs/ConverterTab';
import QuotesTab from './components/tabs/QuotesTab';
import FavoritesTab from './components/tabs/FavoritesTab';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.CONVERTER);
  const [rates, setRates] = useState<ExchangeRates | null>(null);
  const [loading, setLoading] = useState(true);
  const [baseCurrency, setBaseCurrency] = useState('USD');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>(['USD/BRL', 'EUR/BRL']);

  // Fetch rates based on selected base currency
  const loadRates = useCallback(async (base: string) => {
    setLoading(true);
    const data = await fetchLatestRates(base);
    if (data) {
      setRates(data);
      setBaseCurrency(base);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    // Initial load
    loadRates('USD');
    
    const storedHistory = localStorage.getItem('moeda_history');
    if (storedHistory) setHistory(JSON.parse(storedHistory));
    
    const storedFavs = localStorage.getItem('moeda_favorites');
    if (storedFavs) setFavorites(JSON.parse(storedFavs));
  }, [loadRates]);

  const addToHistory = (item: Omit<HistoryItem, 'id' | 'timestamp'>) => {
    const newItem: HistoryItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now()
    };
    const updated = [newItem, ...history].slice(0, 20);
    setHistory(updated);
    localStorage.setItem('moeda_history', JSON.stringify(updated));
  };

  const toggleFavorite = (pair: string) => {
    let updated: string[];
    if (favorites.includes(pair)) {
      updated = favorites.filter(p => p !== pair);
    } else {
      updated = [...favorites, pair];
    }
    setFavorites(updated);
    localStorage.setItem('moeda_favorites', JSON.stringify(updated));
  };

  const renderTab = () => {
    if (loading && !rates) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] bg-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
          <p className="mt-4 text-slate-500 font-medium">Carregando cotações...</p>
        </div>
      );
    }

    switch (activeTab) {
      case AppTab.CONVERTER:
        return (
          <ConverterTab 
            rates={rates!} 
            onConvert={addToHistory} 
            history={history} 
            baseCurrency={baseCurrency}
            onBaseChange={loadRates}
          />
        );
      case AppTab.QUOTES:
        return <QuotesTab rates={rates!} onToggleFavorite={toggleFavorite} favorites={favorites} />;
      case AppTab.FAVORITES:
        return <FavoritesTab rates={rates!} favorites={favorites} onToggleFavorite={toggleFavorite} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white flex flex-col shadow-xl border-x overflow-hidden">
      <main className="flex-1 overflow-y-auto pb-24">
        {renderTab()}
      </main>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
