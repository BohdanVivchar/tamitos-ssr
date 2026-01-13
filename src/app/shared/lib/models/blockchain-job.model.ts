interface JobData {
  delta: number;
  asset_id: string;
  offer_id: string;
  seller_id: string;
  asset_name: string;
  blockchain: string;
  asset_image: string;
  asset_token_id: string;
  // Payment options key is dynamic, so we can use an index signature to handle it.
  [key: string]: string | number;
  blockchain_offer_id: number;
  seller_wallet_address: string;
  asset_contract_address: string;
}

interface Progress {
  step0_failed_at: null | string;
  step1_failed_at: null | string;
  step2_failed_at: null | string;
  step0_finished_at: string;
  step1_finished_at: string;
  step2_finished_at: string;
  step0_triggered_at: string;
  step1_triggered_at: string;
  step2_triggered_at: string;
}

export interface TransactionList {
  data: string;
  to: string;
  value: string;
}

export interface BlockChainJob {
  id: string;
  job_name: string;
  user_id: string;
  user_wallet: string;
  status: string;
  progress: Progress;
  job_data: JobData;
  steps_count: number;
  transactions: string[];
  tx_link: string;
  created_at: string;
  finished_at: string;
  next_step_replaceable: boolean;
  user_action_required: boolean;
  transaction_list: TransactionList[];
}

export interface AssetData {
  delta: number;
  name: string;
  id: string;
  asset_id: string;
  image_url: string;
  offer_id: string;
  seller_id: string;
  asset_name: string;
  blockchain: string;
  asset_image: string;
  asset_token_id: string;
  payment_options: { [key: string]: string };
  blockchain_offer_id: string | null;
  seller_wallet_address: string;
  animation_url: string;
  asset_contract_address: string;
  rarity: string;
  asset_description: string;
  client_identifier: string;
  showcase_rarity?: string;
  description: string;
  qbj_id: string;
  status: string;
  tx_hash: string;
  tx_link: string;
  job_name: string;
  created_at: string;
  updated_at: string;
  finished_at: string;
  step: string;
  steps_count: number;
  reward_image: string;
  reward_name: string;
  reward_video: string;
  reward_description: string;
  reward_id: string;
  reward_contract_address: string;
  reward_token_id: string;
}

export interface BlockChainJobPusherData {
  group_name: string;
  tx_hash: string;
  failed?: string;
  data: AssetData;
}
