
export interface PaymentOption {
  currency: string;
  id?: string;
  price: number;
  fee?: number;
  price_usdt?: number;
  blockchain?: string;
  recomended? : boolean;
  balance?: number;
  web3Balance?: string;
}
