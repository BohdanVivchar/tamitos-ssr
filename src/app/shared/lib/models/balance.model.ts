
export interface BalanceCustodyFormatted {
  custodyTotalUsdt: number;
  qorpoTokensTotal: number;
  qorpoTokensUsd: number;
}

export interface BalanceWeb3Formatted {
  web3NativeTotal: number;
  chainSymbol: string;
}

export interface BalanceUser {
  instant: number;
  reward: number;
  instant_usdt?: number;
  reward_usdt?: number;
  currency?: string;
  blockchain_id?: number;
  blockchain_symbol?: string;
  name?: string;
  symbol?: string;
}

export interface BalanceWeb3 {
  name: string;
  balance: string;
  decimals?: number;
  possible_spam?: boolean;
  logo?: string;
  symbol?: string;
  thumbnail?: string;
  token_address?: string;
}
