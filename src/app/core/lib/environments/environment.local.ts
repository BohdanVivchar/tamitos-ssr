// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

import { GameIds } from '../enums';
console.log('This is the local environment configuration');
export const environment = {
  production: false,
  api_url: 'https://qarketdevapi.qorpo.world',
  api_url_new: 'https://devidapi.qorpo.world',
  api_url_data: 'https://devapi.qorpo.world',
  twitter_callback_url:
    'https://devplatform.qorpo.world/authentification/twitter-callback',
  twitter_client_id: 'TDhoaUxRdUFNVFFua3V3YllQS1E6MTpjaQ',
  blog_url: 'https://blog.qorpo.world',
  blog_product: 'qid',
  discordSettings: {
    discordCallback:
      'https://devplatform.qorpo.world/authentification/discord-callback',
    discordClientId: '1200029741445558372',
    discordClientSecret:
      'e1e487cf0a85dd7680c3ba3857dedb63c94af963c46ca699511d92067c75ed50',
  },
  firebaseConfig: {
    apiKey: 'AIzaSyDLGTpRQQp48gxCcNdX5y0UhXZfwTaQ5Ts',
    authDomain: 'ioi-market.firebaseapp.com',
    projectId: 'ioi-market',
    storageBucket: 'ioi-market.appspot.com',
    messagingSenderId: '699888896058',
    appId: '1:699888896058:web:cc841ebc2e6c5887550d03',
    measurementId: 'G-0VGQ3YRLDT',
    vapidKey:
      'BEvyWFWrmxe2M7Jyc6WKfVh0nmrIUxp2cQBegI4zJxOuRzmI5En2VgIvGp8Fx8gBJvXIzQhXcJ8T2Ym6Vo6jZlI',
  },
  pusher: {
    key: '301a0bde6e8844e8a9c3',
    cluster: 'eu',
  },
  oldPlatformOrigin: 'https://qarket.qorpo.world/',
  lockingContractBnb: '0x9743a873D5aF280feb8d971718C41D6Ee9984E08',
  lockingContractMatic: '0xadaDbD50B3EBCdb7c99026619AeFA7B23Faae29F',
  q_games: [
    {
      id: 'be8d7ed3-e279-4566-bfe0-3c313f0d67ea',
      key: GameIds.CITIZEN_CONFLICT,
    },
  ],
  stakingClaim: {
    STAKING_CLAIM_CONTRACT_ADDRESS:
      '0x2C0284CaaC1938629DA223444eaEdAE235e75970',
    STAKING_CLAIM_CONTRACT_CHAIN_ID: 80002,
  },
  activeRemotes: ['dashboard', 'authFlow', 'games', 'rewards'],
  remoteUrls: {
    dashboard: 'http://localhost:4204/remoteEntry.mjs',
    authFlow: 'http://localhost:4205/remoteEntry.mjs',
    games: 'http://localhost:4207/remoteEntry.mjs',
    rewards: 'http://KURVA:4206/remoteEntry.mjs',
  },
  sequence: {
    project_access_key: 'AQAAAAAAAJgWti7MZhF2c8xuktYSR4G-6O4',
    waas_config_key:
      'eyJwcm9qZWN0SWQiOjM4OTM0LCJycGNTZXJ2ZXIiOiJodHRwczovL3dhYXMuc2VxdWVuY2UuYXBwIn0=',
    project_id: 38934,
    appleRedirectURI:
      window.location.origin + '/authentification/appleid-callback',
  },
  cms: 'https://devcms.qorpo.world/api/v1',
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
