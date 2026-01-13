import Phaser from 'phaser';
import MenuScene from './MenuScene.js';
import ColoringScene from './ColoringScene.js';
import { CONFIG } from './config.js';

const config = {
    type: Phaser.AUTO,
    width: CONFIG.width,
    height: CONFIG.height,
    parent: 'game-container',
    backgroundColor: '#FFF4E6',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: CONFIG.width,
        height: CONFIG.height
    },
    scene: [MenuScene, ColoringScene],
    render: {
        antialias: true,
        pixelArt: false,
        roundPixels: false
    }
};

const game = new Phaser.Game(config);
