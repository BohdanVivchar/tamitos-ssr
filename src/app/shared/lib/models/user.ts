import { Country } from "./country";


export interface User {
  bio?: string;
  id?: string;
  country?: Country;
  is_verified_seller?: boolean;
  custody_wallet_address?: string;
  nick?: string;
  followed_by_me?: boolean;
  followers_count?: number;
  following_count?: number;
  assets_count?: number;
  offers_count?: number;
  primary_image_url?: string;
  thumb_image_url?: string;
  title_image_url?: string;
  bonus_rank?: boolean;
  holder_rank?: number;
  holder_discount?: number;
  bonus_rank_progress?: number;
  floor_price?: { price: any; currency: string };
  monthly_volume?: number;
  total_volume?: number;
  offer_fee?: number;
  offer_fee_discount?: number;
  bonus_rank_threshold?: number;
  has_valid_ticket?: boolean;
  mfa_enabled?: boolean;
  registration_provider?: string;
  affiliate_parent_nick?: string;
  affiliate_parent_multiplier?: number;
  password_set?: boolean;
}
