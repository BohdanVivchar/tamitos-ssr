

export const EP_TOY_LIST = {
  AUTH: {
    REVOKE_TOKEN: '/auth/revoke-token',
    ISSUE_TOKEN: '/auth/issue-token',
    REFRESH_TOKEN: '/auth/refresh-token',
    REGISTER: '/auth/register',
    X_AUTHORIZE: '/twitter/authorize',
    DISCORD_AUTHORIZE: '/discord/authorize',
  },
  MISSONS: {
    LEADERBOARD: '/missions/leaderboard',
    MISSIONS: '/missions',
    MISSIONS_GROUPED: '/missions/grouped',
    CLAIM: '/missions/{id}/claim',
  },
  WEB3_WALLETS:{
    WEB3_WALLETS: '/web3-wallets',
    WEB3_WALLET: '/web3-wallets/{id}',
  },
  ME: {
    ME: '/me',
    TRANSACTIONS: '/me/transactions',
  },
};
