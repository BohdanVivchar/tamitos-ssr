import Phaser from 'phaser';
import { CONFIG, STYLE } from '../config.js';

export class DifficultyScene extends Phaser.Scene {
    constructor() {
        super({ key: 'DifficultyScene' });
    }

    init(data) {
        this.selectedCharacter = data.character;
    }

    create() {
        // Background (Reuse)
        const bg = this.add.image(CONFIG.width / 2, CONFIG.height / 2, 'background');
        const scaleX = CONFIG.width / bg.width;
        const scaleY = CONFIG.height / bg.height;
        const scale = Math.max(scaleX, scaleY);
        bg.setScale(scale).setScrollFactor(0);
        // Dim background slightly to make UI pop
        this.add.rectangle(CONFIG.width/2, CONFIG.height/2, CONFIG.width, CONFIG.height, 0x000000, 0.3);

        // Title
        this.add.text(CONFIG.width / 2, 200, 'Select Difficulty', STYLE.title).setOrigin(0.5);

        // Back Button
        const backBtn = this.add.text(100, 80, '← Back', STYLE.button)
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => this.scene.start('MenuScene'));

        // Difficulty Options
        const difficulties = [
            { label: 'Easy (3x3)', grid: 3, color: 0x8BC34A }, // Light Green
            { label: 'Medium (5x5)', grid: 5, color: 0xFFCA28 }, // Amber
            { label: 'Hard (9x9)', grid: 9, color: 0xFF7043 }  // Deep Orange
        ];

        const startY = 450;
        const spacing = 150;

        difficulties.forEach((diff, index) => {
            this.createDifficultyButton(CONFIG.width / 2, startY + (index * spacing), diff);
        });
    }

    createDifficultyButton(x, y, diff) {
        const container = this.add.container(x, y);

        const width = 500;
        const height = 100;

        const bg = this.add.rectangle(0, 0, width, height, diff.color, 1)
            .setStrokeStyle(6, 0xFFFFFF);
        
        const text = this.add.text(0, 0, diff.label, STYLE.button).setOrigin(0.5);

        container.add([bg, text]);
        container.setSize(width, height);

        bg.setInteractive({ useHandCursor: true })
            .on('pointerover', () => container.setScale(1.05))
            .on('pointerout', () => container.setScale(1.0))
            .on('pointerdown', () => {
                this.scene.start('GameScene', { 
                    character: this.selectedCharacter,
                    gridSize: diff.grid 
                });
            });
    }
}
