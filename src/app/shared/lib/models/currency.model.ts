export interface Currency {
  qorpo_key?:
    | 'credit'
    | 'ioi'
    | 'matic'
    | 'ccash'
    | 'usdt'
    | 'bnb'
    | 'eth'
    | 'qorpo'
    | 'busd'
    | 'usdc';
  name?: string;
  symbol?: string;
  blockchain_id?: number;
  blockchain_symbol?: 'bnb' | 'eth' | 'matic';
  contract_address?: string;
  contract_id?: number;
  symbol_formatted?: string;
  token_id?: number;
  currency?: string;
}

export enum CurrencyEnum {
  Usdc = "usdc",
  Usdt = "usdt",
  Busd = "busd",
  Bnb = "bnb",
  Matic = "matic",
  Ioi = "ioi",
  Qorpo = "qorpo",
}

export enum ChainSymbolEnum {
  Eth = "eth",
  Bnb = "bnb",
  Matic = "matic",
  Toy = "toy"
}

export enum ChainEnum {
  Eth = "1",
  Bnb = "3",
  Matic = "2",
  Toy = "4"
}
