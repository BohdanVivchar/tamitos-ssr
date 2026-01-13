import { GameIds } from '../enums';
console.log('This is the PROD environment configuration');
export const environment = {
  production: true,
  api_url: 'https://qapi.qorpo.world',
  api_url_new: 'https://api.qorpo.world',
  api_url_data: 'https://betaapi.qorpo.world',

  api_url_cms: 'https://cms.qorpo.world',
  twitter_callback_url: 'https://qorpo.world/authentification/twitter-callback',
  twitter_client_id: 'TDhoaUxRdUFNVFFua3V3YllQS1E6MTpjaQ',
  discordSettings: {
    discordCallback: 'https://qorpo.world/authentification/discord-callback',
    discordClientId: '1196427370668757102',
  },
  twitchSettings: {
    clientId: '7oherz70mu0hwe4jh2o8snc9jfpt28',
    callback: 'https://taix.ai/twitch-callback',
  },
  // prod config
  blog_url: 'https://blog.qorpo.world',
  blog_product: 'mkt',
  firebaseConfig: {
    apiKey: 'AIzaSyCbqDPcLBV8fzlVRnngc6iqvHPjxWtR1lo',
    authDomain: 'qorpo-market-prod.firebaseapp.com',
    projectId: 'qorpo-market-prod',
    storageBucket: 'qorpo-market-prod.appspot.com',
    messagingSenderId: '873969245586',
    appId: '1:873969245586:web:0657b37e4bcbd6ff8f754b',
    vapidKey:
      'BJkY3Ip_wj1FMnrl7M8_-RUq8SCEL2pv8NHW_GNXu0euZb7cuAJSXl7k_7233drBEWtaxheTZ-wthqctSE3KjSk',
  },
  pusher: {
    key: '56862752b9e0345d523f',
    cluster: 'eu',
  },
  lockingContractBnb: '0x12EBe6cB4CB3a3Af25e973bb4247e7f8Daf5874e',
  lockingContractMatic: '0xb5a5e16d02Ed7250C52D42e5B7F59f8581C4BFa0',
  oldPlatformOrigin: 'https://qorpo.world/',
  q_games: [
    {
      id: 'ebea97a8-81cd-4b74-b701-86e0f005ad44',
      key: GameIds.CITIZEN_CONFLICT,
    },
  ],
  stakingClaim: {
    STAKING_CLAIM_CONTRACT_ADDRESS:
      '0x1dF80ADeD316a53Ef62172C8f1D7bB9111eC38F1',
    STAKING_CLAIM_CONTRACT_CHAIN_ID: 1,
  },
  remoteUrls: {
    dashboard: 'blach',
    authFlow: 'blach',
    games: 'blach',
    rewards: 'blach',
  },
  sequence: {
    project_access_key: 'AQAAAAAAAKCQNKLkeh-H0gdo04gMyZyGcuE',
    waas_config_key:
      'eyJwcm9qZWN0SWQiOjQxMTA0LCJycGNTZXJ2ZXIiOiJodHRwczovL3dhYXMuc2VxdWVuY2UuYXBwIn0=',
    project_id: 41104,
    appleRedirectURI: 'https://qorpo.world/authentification/appleid-callback',
    chainIds: [421614, 21000000, 1, 56, 137, 8453],
  },
  cms: 'https://cms.qorpo.world/api/v1',
};
