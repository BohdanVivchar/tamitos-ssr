import Phaser from 'phaser';
import { CONFIG, STYLE } from '../config.js';

export class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        // Background
        const bg = this.add.image(CONFIG.width / 2, CONFIG.height / 2, 'background');
        const scaleX = CONFIG.width / bg.width;
        const scaleY = CONFIG.height / bg.height;
        const scale = Math.max(scaleX, scaleY);
        bg.setScale(scale).setScrollFactor(0);

        // Title
        this.add.text(CONFIG.width / 2, 80, 'Animal Puzzles', STYLE.title).setOrigin(0.5);
        this.add.text(CONFIG.width / 2, 160, 'Select a Character', { ...STYLE.title, fontSize: '40px', strokeThickness: 4 }).setOrigin(0.5);

        // Character Selection
        const characters = [
            { key: 'puzzle-passive', name: 'Passive' },
            { key: 'puzzle-surprised', name: 'Surprised' },
            { key: 'puzzle-angry', name: 'Angry' },
            { key: 'puzzle-red', name: 'Red' },
            { key: 'puzzle-pensive', name: 'Pensive' },
            { key: 'puzzle-miracle', name: 'Miracle' },
            { key: 'puzzle-inspired', name: 'Inspired' },
            { key: 'puzzle-sad', name: 'Sad' },
            { key: 'puzzle-cute', name: 'Cute' },
            { key: 'puzzle-friends', name: 'Friends' },
            { key: 'puzzle-frog', name: 'Frog' },
            { key: 'puzzle-lovely', name: 'Lovely' }
        ];

        const cols = 6;
        const spacingX = 300;
        const spacingY = 320;
        const startX = CONFIG.width / 2 - ((cols - 1) * spacingX) / 2;
        const startY = 380;

        characters.forEach((char, index) => {
            const row = Math.floor(index / cols);
            const col = index % cols;
            this.createCharacterButton(startX + (col * spacingX), startY + (row * spacingY), char);
        });
    }

    createCharacterButton(x, y, char) {
        const container = this.add.container(x, y);

        // Frame
        const size = 250;
        const frame = this.add.rectangle(0, 0, size, size, 0xFFFFFF).setStrokeStyle(6, CONFIG.colors.primary);
        
        // Image thumbnail
        const img = this.add.image(0, 0, char.key).setDisplaySize(size - 20, size - 20);
        
        // Label
        const labelBg = this.add.rectangle(0, size/2 + 20, 160, 45, CONFIG.colors.accent).setStrokeStyle(3, 0xFFFFFF);
        const label = this.add.text(0, size/2 + 20, char.name, { ...STYLE.button, fontSize: '28px' }).setOrigin(0.5);

        container.add([frame, img, labelBg, label]);

        // Interactive
        img.setInteractive({ useHandCursor: true })
            .on('pointerover', () => {
                container.setScale(1.1);
                frame.setStrokeStyle(6, CONFIG.colors.accent);
            })
            .on('pointerout', () => {
                container.setScale(1.0);
                frame.setStrokeStyle(6, CONFIG.colors.primary);
            })
            .on('pointerdown', () => {
                this.scene.start('DifficultyScene', { character: char.key });
            });
    }
}
