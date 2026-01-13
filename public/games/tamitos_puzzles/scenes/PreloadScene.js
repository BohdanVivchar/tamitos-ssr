import Phaser from 'phaser';

export class PreloadScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PreloadScene' });
    }

    preload() {
        // Create a simple loading bar
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        const progressBar = this.add.graphics();
        const progressBox = this.add.graphics();
        progressBox.fillStyle(0x222222, 0.8);
        progressBox.fillRect(width / 2 - 320, height / 2 - 50, 640, 50);
        
        const loadingText = this.make.text({
            x: width / 2,
            y: height / 2 - 80,
            text: 'Loading...',
            style: {
                font: '30px Fredoka',
                fill: '#ffffff'
            }
        });
        loadingText.setOrigin(0.5, 0.5);

        this.load.on('progress', (value) => {
            progressBar.clear();
            progressBar.fillStyle(0xffffff, 1);
            progressBar.fillRect(width / 2 - 310, height / 2 - 40, 620 * value, 30);
        });

        this.load.on('complete', () => {
            progressBar.destroy();
            progressBox.destroy();
            loadingText.destroy();
        });

        // Load Background
        this.load.image('background', 'https://rosebud.ai/assets/whimsical-background.webp?J8DS');

        // Load Puzzle Images
        this.load.image('puzzle-passive', 'https://rosebud.ai/assets/pasive-frog.png?ogJ1');
        this.load.image('puzzle-surprised', 'https://rosebud.ai/assets/surprised-frog.png?OiWV');
        this.load.image('puzzle-angry', 'https://rosebud.ai/assets/angry-frog.png?AJdk');
        this.load.image('puzzle-red', 'https://rosebud.ai/assets/red-frog.png?2DQt');
        this.load.image('puzzle-pensive', 'https://rosebud.ai/assets/pensive-girl.png?S5In');
        this.load.image('puzzle-miracle', 'https://rosebud.ai/assets/miracle-frog.png?i77T');
        this.load.image('puzzle-inspired', 'https://rosebud.ai/assets/inspired-frog.png?oGgC');
        this.load.image('puzzle-sad', 'https://rosebud.ai/assets/sad-frog.png?wEG9');
        this.load.image('puzzle-cute', 'https://rosebud.ai/assets/cute-frog.png?bAEm');
        this.load.image('puzzle-friends', 'https://rosebud.ai/assets/friends.png?9U0O');
        this.load.image('puzzle-frog', 'https://rosebud.ai/assets/frog.png?wP4J');
        this.load.image('puzzle-lovely', 'https://rosebud.ai/assets/lovely-frog.png?cGDI');
    }

    create() {
        this.scene.start('MenuScene');
    }
}
