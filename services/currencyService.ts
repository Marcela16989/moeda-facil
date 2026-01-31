
import { ExchangeRates } from '../types';

/**
 * Fetches latest exchange rates for a specific base currency.
 */
export async function fetchLatestRates(base: string = 'USD'): Promise<ExchangeRates | null> {
  try {
    const response = await fetch(`https://open.er-api.com/v6/latest/${base}`);
    if (!response.ok) throw new Error('Failed to fetch rates');
    const data = await response.json();
    return data.rates;
  } catch (error) {
    console.error('Error fetching rates:', error);
    return null;
  }
}

/**
 * Calculates conversion.
 * Logic is simple: amount * rate. 
 * (Assuming 'toRate' is the value of 1 base in the target currency)
 */
export function convert(amount: number, toRate: number): number {
  if (!toRate) return 0;
  return amount * toRate;
}
