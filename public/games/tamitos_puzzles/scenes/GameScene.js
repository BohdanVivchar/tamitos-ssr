import Phaser from 'phaser';
import { CONFIG, STYLE } from '../config.js';
import * as Tone from 'tone';

export class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    init(data) {
        this.characterKey = data.character || 'puzzle-bear';
        this.gridSize = data.gridSize || 3;
    }

    create() {
        // Initialize Audio
        this.setupAudio();

        // Background
        const bg = this.add.image(CONFIG.width / 2, CONFIG.height / 2, 'background');
        const scaleX = CONFIG.width / bg.width;
        const scaleY = CONFIG.height / bg.height;
        const scale = Math.max(scaleX, scaleY);
        bg.setScale(scale).setScrollFactor(0);
        // Darken background to focus on puzzle
        this.add.rectangle(CONFIG.width/2, CONFIG.height/2, CONFIG.width, CONFIG.height, 0x000000, 0.5);

        // Setup Puzzle Dimensions
        const puzzleSize = 800; // Target size in pixels
        const cx = CONFIG.width / 2;
        const cy = CONFIG.height / 2;

        // Separate Background for the Silhouette Board (Solid Color)
        this.add.rectangle(cx, cy, puzzleSize, puzzleSize, 0xF8F9FA, 1) // Light off-white
            .setStrokeStyle(8, CONFIG.colors.primary, 1);

        // Add "Ghost" Image (Faint Color Guide)
        const ghost = this.add.image(cx, cy, this.characterKey);
        ghost.setDisplaySize(puzzleSize, puzzleSize);
        ghost.setAlpha(0.2); // Faint color on solid background

        // Calculate piece dimensions based on the ACTUAL image size
        const texture = this.textures.get(this.characterKey);
        const imgWidth = texture.source[0].width;
        const imgHeight = texture.source[0].height;
        
        const pieceWidthSource = imgWidth / this.gridSize;
        const pieceHeightSource = imgHeight / this.gridSize;

        // Visual size of pieces on screen
        const pieceWidthDisplay = puzzleSize / this.gridSize;
        const pieceHeightDisplay = puzzleSize / this.gridSize;

        this.pieces = [];
        this.correctCount = 0;
        this.totalPieces = this.gridSize * this.gridSize;
        this.isGameOver = false;
        this.startTime = Date.now();
        this.elapsedTime = 0;

        // Create Pieces
        for (let row = 0; row < this.gridSize; row++) {
            for (let col = 0; col < this.gridSize; col++) {
                // Create the piece
                const piece = this.add.image(0, 0, this.characterKey);
                
                // Set the crop rect (relative to source image)
                const cropX = col * pieceWidthSource;
                const cropY = row * pieceHeightSource;
                piece.setCrop(cropX, cropY, pieceWidthSource, pieceHeightSource);
                
                // IMPORTANT: Set display origin to the center of the cropped area
                // This makes the (x,y) position of the object match the center of the visible piece
                piece.setDisplayOrigin(cropX + pieceWidthSource / 2, cropY + pieceHeightSource / 2);
                
                // Scale it to match the target puzzle size
                // We scale based on the ratio of display size to source size
                const scaleFactor = puzzleSize / imgWidth;
                piece.setScale(scaleFactor);

                // Calculate Correct Position (World Space)
                // Start at Top-Left of puzzle area, add offset for column/row
                const startX = cx - (puzzleSize / 2) + (pieceWidthDisplay / 2);
                const startY = cy - (puzzleSize / 2) + (pieceHeightDisplay / 2);
                
                const targetX = startX + (col * pieceWidthDisplay);
                const targetY = startY + (row * pieceHeightDisplay);

                piece.setData('targetX', targetX);
                piece.setData('targetY', targetY);
                piece.setData('placed', false);

                // Spawn Randomly on Sides
                this.randomizePiecePosition(piece, pieceWidthDisplay);

                // Interaction
                piece.setInteractive({
                    hitArea: new Phaser.Geom.Rectangle(cropX, cropY, pieceWidthSource, pieceHeightSource),
                    hitAreaCallback: Phaser.Geom.Rectangle.Contains,
                    draggable: true
                });

                this.input.setDraggable(piece);
                this.pieces.push(piece);
            }
        }

        // Drag Events
        this.input.on('dragstart', (pointer, gameObject) => {
            if (gameObject.getData('placed')) return;
            this.children.bringToTop(gameObject);
            gameObject.setAlpha(0.9);
            gameObject.setScale(puzzleSize / imgWidth * 1.1); // Slight pop effect
        });

        this.input.on('drag', (pointer, gameObject, dragX, dragY) => {
            if (gameObject.getData('placed')) return;
            gameObject.x = dragX;
            gameObject.y = dragY;
        });

        this.input.on('dragend', (pointer, gameObject) => {
            if (gameObject.getData('placed')) return;
            
            gameObject.setAlpha(1);
            gameObject.setScale(puzzleSize / imgWidth); // Reset scale

            const targetX = gameObject.getData('targetX');
            const targetY = gameObject.getData('targetY');
            const dist = Phaser.Math.Distance.Between(gameObject.x, gameObject.y, targetX, targetY);

            if (dist < CONFIG.puzzle.snapThreshold) {
                // Snap!
                gameObject.x = targetX;
                gameObject.y = targetY;
                gameObject.disableInteractive();
                gameObject.setData('placed', true);
                
                this.playSnapSound();

                // Visual feedback
                this.tweens.add({
                    targets: gameObject,
                    alpha: { from: 1.5, to: 1 },
                    duration: 200,
                    yoyo: true
                });
                
                this.checkWin();
            }
        });

        // UI
        this.createUI();
    }

    setupAudio() {
        // Synth for snapping pieces
        this.snapSynth = new Tone.MembraneSynth({
            pitchDecay: 0.05,
            octaves: 4,
            oscillator: { type: 'sine' },
            envelope: {
                attack: 0.001,
                decay: 0.2,
                sustain: 0,
                release: 0.1
            }
        }).toDestination();

        // PolySynth for victory
        this.victorySynth = new Tone.PolySynth(Tone.Synth).toDestination();
        this.victorySynth.set({
            oscillator: { type: 'triangle' },
            envelope: {
                attack: 0.1,
                decay: 0.3,
                sustain: 0.4,
                release: 0.8
            }
        });
    }

    playSnapSound() {
        if (Tone.context.state !== 'running') Tone.start();
        this.snapSynth.triggerAttackRelease('C4', '8n');
    }

    playVictorySound() {
        if (Tone.context.state !== 'running') Tone.start();
        const now = Tone.now();
        this.victorySynth.triggerAttackRelease(['C4', 'E4', 'G4', 'C5'], '2n', now);
        this.victorySynth.triggerAttackRelease(['F4', 'A4', 'C5', 'F5'], '2n', now + 0.5);
        this.victorySynth.triggerAttackRelease(['G4', 'B4', 'D5', 'G5'], '2n', now + 1.0);
        this.victorySynth.triggerAttackRelease(['C4', 'E4', 'G4', 'C5'], '1n', now + 1.5);
    }

    update() {
        if (!this.isGameOver) {
            this.elapsedTime = Math.floor((Date.now() - this.startTime) / 1000);
            if (this.timerText) {
                this.timerText.setText(`Time: ${this.elapsedTime}s`);
            }
        }
    }

    randomizePiecePosition(piece, size) {
        // Zones: Left of puzzle (0 to 400), Right of puzzle (1520 to 1920)
        // Avoiding the center 800px + padding
        const isLeft = Math.random() > 0.5;
        const buffer = size / 2 + 20;
        
        let randX;
        if (isLeft) {
            randX = Phaser.Math.Between(buffer, 500 - buffer);
        } else {
            randX = Phaser.Math.Between(1420 + buffer, 1920 - buffer);
        }
        
        const randY = Phaser.Math.Between(buffer, 1080 - buffer);
        
        piece.x = randX;
        piece.y = randY;
    }

    checkWin() {
        this.correctCount++;
        if (this.correctCount >= this.totalPieces) {
            this.handleWin();
        }
    }

    handleWin() {
        this.isGameOver = true;
        this.playVictorySound();
        
        // Calculate Stars
        let stars = 1;
        const timePerPiece = this.elapsedTime / this.totalPieces;
        
        if (timePerPiece < 3) stars = 3;
        else if (timePerPiece < 6) stars = 2;
        
        // Win effect
        const particles = this.add.particles(0, 0, this.characterKey, { 
             speed: 100,
             scale: { start: 0.1, end: 0 },
             blendMode: 'ADD',
             emitting: false
        });
        
        // Playful Win Text
        const winContainer = this.add.container(CONFIG.width/2, CONFIG.height/2).setDepth(100);
        
        const winText = this.add.text(0, -100, 'Puzzle Complete!', STYLE.title).setOrigin(0.5);
        const timeText = this.add.text(0, 0, `Time: ${this.elapsedTime}s`, { ...STYLE.title, fontSize: '48px' }).setOrigin(0.5);
        
        winContainer.add([winText, timeText]);

        // Star Display
        for (let i = 0; i < 3; i++) {
            const starColor = i < stars ? 0xFFD700 : 0x555555;
            const star = this.add.text(-120 + (i * 120), 100, '⭐', { fontSize: '80px' })
                .setOrigin(0.5)
                .setTint(starColor)
                .setScale(0);
            
            winContainer.add(star);
            
            this.tweens.add({
                targets: star,
                scale: 1.2,
                duration: 500,
                delay: 1200 + (i * 200),
                ease: 'Back.out',
                yoyo: true,
                hold: 10000 // stay large
            });
        }

        winContainer.setScale(0);
        this.tweens.add({
            targets: winContainer,
            scale: 1,
            duration: 1000,
            ease: 'Bounce.out'
        });

        // Confetti effect (simple squares)
        for(let i=0; i<50; i++) {
            const x = Phaser.Math.Between(0, CONFIG.width);
            const y = Phaser.Math.Between(-100, 0);
            const rect = this.add.rectangle(x, y, 15, 15, Phaser.Math.Between(0, 0xFFFFFF));
            this.tweens.add({
                targets: rect,
                y: CONFIG.height + 100,
                x: x + Phaser.Math.Between(-100, 100),
                angle: 360,
                duration: Phaser.Math.Between(2000, 4000),
                ease: 'Sine.inOut'
            });
        }

        // Back to menu after delay
        this.time.delayedCall(4000, () => {
            this.scene.start('MenuScene');
        });
    }

    createUI() {
        // Timer
        this.timerText = this.add.text(CONFIG.width - 250, 50, 'Time: 0s', { ...STYLE.title, fontSize: '40px' })
            .setOrigin(1, 0);

        // Back Button
        const backBtn = this.add.text(50, 50, '← Menu', STYLE.button)
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => this.scene.start('MenuScene'));
    }
}
