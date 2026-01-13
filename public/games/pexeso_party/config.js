// Game configuration
export const CONFIG = {
  width: 1920,
  height: 1080,
  flipDuration: 300,
  matchDelay: 600,
  wrongMatchDelay: 1000
};

// Difficulty levels
export const DIFFICULTY = {
  EASY: {
    name: 'Easy',
    gridRows: 2,
    gridCols: 4,
    cardSize: 240,
    cardSpacing: 30,
    pairs: 4
  },
  MEDIUM: {
    name: 'Medium',
    gridRows: 3,
    gridCols: 4,
    cardSize: 200,
    cardSpacing: 25,
    pairs: 6
  },
  HARD: {
    name: 'Hard',
    gridRows: 4,
    gridCols: 5,
    cardSize: 180,
    cardSpacing: 20,
    pairs: 10
  }
};

// Card images data - Whimsical fantasy creatures
export const CARD_IMAGES = [
  { key: 'creature1', url: 'https://rosebud.ai/assets/1656152336.png?VFHb' },
  { key: 'creature2', url: 'https://rosebud.ai/assets/1656152334.png?0WiB' },
  { key: 'creature3', url: 'https://rosebud.ai/assets/1656152332.png?lFvK' },
  { key: 'creature4', url: 'https://rosebud.ai/assets/1656152321.png?2Ra6' },
  { key: 'creature5', url: 'https://rosebud.ai/assets/1656152314.png?bJ4w' },
  { key: 'creature6', url: 'https://rosebud.ai/assets/1656152324.png?UGws' },
  { key: 'creature7', url: 'https://rosebud.ai/assets/1656152293.png?aJfU' },
  { key: 'creature8', url: 'https://rosebud.ai/assets/1656152322.png?46IT' },
  { key: 'creature9', url: 'https://rosebud.ai/assets/1656152320.png?q3dz' },
  { key: 'creature10', url: 'https://rosebud.ai/assets/1656152290.png?njMs' }
];
