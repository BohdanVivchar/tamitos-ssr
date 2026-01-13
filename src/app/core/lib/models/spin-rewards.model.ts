import { PaymentOption } from "./payment-option";


export interface Sponsor {
  id: string;
  name: string;
  description: string;
  image_url: string;
  logo_url: string;
  link: string;
  count: number;
  visible: boolean;
}

export interface SpinReward {
  id: string;
  name: string;
  description: string;
  category: string;
  image_url: string;
  animation_url: string;
  showcase_rarity: string;
  sponsor_id: string;
  asset_id: string;
}

export interface JackpotWinner {
  id: string;
  nick: string;
  timestamp: string;
  tx_hash: string;
}

export interface Jackpot {
  id: string;
  name: string;
  description: string;
  jackpot_type: string;
  jackpot_status: string;
  amount: number;
  timestamp: string;
  sponsor: Sponsor;
  user_spins: number;
  total_spins: number;
  last_winner: JackpotWinner;
}

export interface Spin {
  id: string;
  count: number;
  valid_until: string;
  created_at: string;
}

export interface SpinPrice {
  id: string;
  blockchain: string;
  currency: string;
  price: number;
  action: string;
}

export interface BurningAddress {
  address: string;
  blockchain: string;
  contract_address: string;
}


export interface SpinRewardsMegaData {
  rewards: SpinReward[];
  sponsors: Sponsor[];
  jackpot: Jackpot[];
  game_drop: number;
  my_spins: Spin[];
  spin_prices: PaymentOption[];
  burned_qorpo_balance: number;
  to_be_burned_qorpo_balance: number;
  taix_voucher_count: number;
  diamond_points: number;
  game_score?: {
    game: string;
    score: number;
    score_goal: number;
    spins_earned: number;
  }[];
  burning_wallets: BurningAddress[];
  free_spin_status?: {
    status: string;
    available_at: string;
  };
}

export interface SpinRouletteOptionsItem {
  id?: string;
  image_url: string;
  name: string;
  showcase_rarity?: string;
}

export interface SpinRouletteItem {
  options: SpinRouletteOptionsItem[];
  result: SpinRouletteOptionsItem;
}

export interface SpinRewardUseSpinRequest {
  job: any;
  jackpot: Jackpot[];
  my_spins: Spin[];
  rewards: SpinRewardUseSpinResult[];
  taix_voucher_count: number;
}

export interface SpinRewardUseSpinResult {
  options: SpinRouletteOptionsItem[];
  result: SpinReward;
  roulette: SpinRouletteItem[];
}
