export interface UserToken {
  blockchain_id?: number;
  blockchain_symbol?: string;
  currency: string;
  instant?: number;
  instant_usdt?: number;
  name: string;
  reward?: number;
  reward_usdt?: number;
  symbol: string;
}

export interface WithdrawUserToken extends UserToken {
  jobId?: string;
}

export const USER_TOKEN_ATTRIBUTES = {
  BLOCKCHAIN_ID: "blockchain_id",
  BLOCKCHAIN_SYMBOL: "blockchain_symbol",
  CURRENCY: "currency",
  INSTANT: "instant",
  INSTANT_USDT: "instant_usdt",
  NAME: "name",
  REWARD: "reward",
  REWARD_USDT: "reward_usdt",
  SYMBOL: "symbol",
};
