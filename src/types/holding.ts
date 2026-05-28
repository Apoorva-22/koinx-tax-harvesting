export type GainType = "shortTerm" | "longTerm";

export interface Holding {
  id: string;

  name: string;

  symbol: string;

  logo: string;

  totalHolding: number;

  averageBuyPrice: number;

  currentPrice: number;

  shortTermGain: number;

  longTermGain: number;
}