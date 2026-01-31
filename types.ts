
export interface Currency {
  code: string;
  name: string;
  flag: string;
}

export interface ExchangeRates {
  [key: string]: number;
}

export interface HistoryItem {
  id: string;
  from: string;
  to: string;
  amount: number;
  result: number;
  timestamp: number;
}

export enum AppTab {
  CONVERTER = 'converter',
  QUOTES = 'quotes',
  FAVORITES = 'favorites'
}
