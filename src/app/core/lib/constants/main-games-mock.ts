import { environment } from "../environments";


export const MAIN_GAMES_MOCK = [
  
  {
    platform: 'anmt',
    feature_image_url: 'assets/images/games/anmt_square.jpeg',
    id: environment.production ? '9a1bdfc2-0b75-47b7-98b8-754a5c7bd788' : '9a1bcaa7-ad95-4207-b5de-9db5a63871fd',
    name: 'Aneemate',
    categories: [
      {
        name: 'Adventure'
      },
      {
        name: 'Action RPG'
      },
      {
        name: 'Multiplayer'
      },
      {
        name: 'Open World'
      },
      {
        name: 'Strategy'
      },
      {
        name: 'Survival'
      },
      {
        name: 'Turn-Based'
      }
    ]
  },
  {
    platform: 'cc',
    feature_image_url: 'assets/images/games/cc_square.png',
    id: environment.production ? 'ebea97a8-81cd-4b74-b701-86e0f005ad44' : 'be8d7ed3-e279-4566-bfe0-3c313f0d67ea',
    name: 'Citizen Conflict',
    categories: [
      {
        name: 'Action'
      },
      {
        name: 'Battle Royale'
      },
      {
        name: 'PvP'
      },
      {
        name: 'Shooter'
      }
    ]
  },
  
];
