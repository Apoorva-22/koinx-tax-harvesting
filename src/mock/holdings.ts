import { Holding } from "../types/holding";

export const holdings: Holding[] = [
  {
    id: "btc",

    name: "Bitcoin",

    symbol: "BTC",

    logo:
      "https://cryptologos.cc/logos/bitcoin-btc-logo.png",

    totalHolding: 1.2,

    averageBuyPrice: 1800000,

    currentPrice: 2500000,

    shortTermGain: 25000,

    longTermGain: -10000,
  },

  {
    id: "eth",

    name: "Ethereum",

    symbol: "ETH",

    logo:
      "https://cryptologos.cc/logos/ethereum-eth-logo.png",

    totalHolding: 4,

    averageBuyPrice: 120000,

    currentPrice: 135000,

    shortTermGain: -18000,

    longTermGain: 12000,
  },

  {
    id: "sol",

    name: "Solana",

    symbol: "SOL",

    logo:
      "https://cryptologos.cc/logos/solana-sol-logo.png",

    totalHolding: 12,

    averageBuyPrice: 9000,

    currentPrice: 10000,

    shortTermGain: -9000,

    longTermGain: -4000,
  },
];