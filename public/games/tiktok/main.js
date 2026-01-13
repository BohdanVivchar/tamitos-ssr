import Phaser from 'phaser';
import GameScene from './GameScene.js';
import { CONFIG } from './config.js';

const config = {
  type: Phaser.AUTO,
  width: CONFIG.width,
  height: CONFIG.height,
  backgroundColor: '#f8f9fa',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: CONFIG.width,
    height: CONFIG.height
  },
  scene: [GameScene]
};

const game = new Phaser.Game(config);
