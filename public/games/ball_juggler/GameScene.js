import Phaser from 'phaser';
import { CONFIG } from './config.js';
import { Ball } from './Ball.js';

export class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }
    
    preload() {
        this.load.image('ball', 'https://rosebud.ai/assets/ball.webp?xPa6');
        this.load.image('background', 'https://rosebud.ai/assets/kids-background.webp?k06a');
    }
    
    init(data) {
        this.currentLevel = data.level || 1;
    }
    
    create() {
        // Background
        this.add.image(CONFIG.SCREEN.WIDTH / 2, CONFIG.SCREEN.HEIGHT / 2, 'background')
            .setDisplaySize(CONFIG.SCREEN.WIDTH, CONFIG.SCREEN.HEIGHT);
        
        // Ground line (visual indicator)
        this.groundLine = this.add.rectangle(
            CONFIG.SCREEN.WIDTH / 2,
            CONFIG.GAME.GROUND_Y,
            CONFIG.SCREEN.WIDTH,
            4,
            CONFIG.COLORS.GROUND
        ).setDepth(100);
        
        // UI Text
        this.levelText = this.add.text(60, 40, `Level ${this.currentLevel}`, {
            fontFamily: '"Press Start 2P"',
            fontSize: '36px',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 6
        });
        
        this.timerText = this.add.text(CONFIG.SCREEN.WIDTH / 2, 40, '', {
            fontFamily: '"Press Start 2P"',
            fontSize: '48px',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 6
        }).setOrigin(0.5, 0);
        
        this.instructionText = this.add.text(CONFIG.SCREEN.WIDTH / 2, 140, 'Click the balloons to fill them with air!', {
            fontFamily: '"Press Start 2P"',
            fontSize: '24px',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4,
            align: 'center'
        }).setOrigin(0.5, 0);
        
        // Hide instruction after a few seconds
        this.time.delayedCall(5000, () => {
            this.tweens.add({
                targets: this.instructionText,
                alpha: 0,
                duration: 1000,
                onComplete: () => this.instructionText.destroy()
            });
        });
        
        // Initialize game state
        this.balls = [];
        this.levelTimer = CONFIG.GAME.LEVEL_TIME;
        this.gameOver = false;
        
        // Create balls for this level
        this.spawnBalls();
        
        // Start level timer
        this.timerEvent = this.time.addEvent({
            delay: 1000,
            callback: this.updateTimer,
            callbackScope: this,
            loop: true
        });
    }
    
    spawnBalls() {
        const numBalls = CONFIG.GAME.INITIAL_BALLS + (this.currentLevel - 1) * CONFIG.GAME.BALLS_PER_LEVEL;
        
        for (let i = 0; i < numBalls; i++) {
            // Spawn balls at different horizontal positions
            const x = (CONFIG.SCREEN.WIDTH / (numBalls + 1)) * (i + 1);
            const y = 200 + Math.random() * 200;
            
            const ball = new Ball(this, x, y);
            this.balls.push(ball);
        }
    }
    
    updateTimer() {
        if (this.gameOver) return;
        
        this.levelTimer--;
        
        // Update timer display
        const minutes = Math.floor(this.levelTimer / 60);
        const seconds = this.levelTimer % 60;
        this.timerText.setText(`${minutes}:${seconds.toString().padStart(2, '0')}`);
        
        // Change color when time is low
        if (this.levelTimer <= 10) {
            this.timerText.setColor('#ff0000');
        }
        
        // Level complete!
        if (this.levelTimer <= 0) {
            this.levelComplete();
        }
    }
    
    levelComplete() {
        this.gameOver = true;
        this.timerEvent.remove();
        
        // Show level complete message
        const completeText = this.add.text(
            CONFIG.SCREEN.WIDTH / 2,
            CONFIG.SCREEN.HEIGHT / 2,
            `Level ${this.currentLevel} Complete!`,
            {
                fontFamily: '"Press Start 2P"',
                fontSize: '64px',
                color: '#ffff00',
                stroke: '#000000',
                strokeThickness: 8,
                align: 'center'
            }
        ).setOrigin(0.5);
        
        // Animate
        completeText.setScale(0);
        this.tweens.add({
            targets: completeText,
            scale: 1,
            duration: 500,
            ease: 'Back.easeOut'
        });
        
        // Move to next level
        this.time.delayedCall(2000, () => {
            this.scene.restart({ level: this.currentLevel + 1 });
        });
    }
    
    gameOverSequence() {
        if (this.gameOver) return;
        
        this.gameOver = true;
        this.timerEvent.remove();
        
        // Flash ground line
        this.tweens.add({
            targets: this.groundLine,
            alpha: 0,
            duration: 100,
            yoyo: true,
            repeat: 5
        });
        
        // Show game over message
        this.time.delayedCall(600, () => {
            const gameOverText = this.add.text(
                CONFIG.SCREEN.WIDTH / 2,
                CONFIG.SCREEN.HEIGHT / 2 - 100,
                'Game Over!',
                {
                    fontFamily: '"Press Start 2P"',
                    fontSize: '72px',
                    color: '#ff0000',
                    stroke: '#000000',
                    strokeThickness: 8,
                    align: 'center'
                }
            ).setOrigin(0.5);
            
            const levelReachedText = this.add.text(
                CONFIG.SCREEN.WIDTH / 2,
                CONFIG.SCREEN.HEIGHT / 2 + 40,
                `Level Reached: ${this.currentLevel}`,
                {
                    fontFamily: '"Press Start 2P"',
                    fontSize: '36px',
                    color: '#ffffff',
                    stroke: '#000000',
                    strokeThickness: 6,
                    align: 'center'
                }
            ).setOrigin(0.5);
            
            const restartText = this.add.text(
                CONFIG.SCREEN.WIDTH / 2,
                CONFIG.SCREEN.HEIGHT / 2 + 140,
                'Click to Restart',
                {
                    fontFamily: '"Press Start 2P"',
                    fontSize: '28px',
                    color: '#ffff00',
                    stroke: '#000000',
                    strokeThickness: 4,
                    align: 'center'
                }
            ).setOrigin(0.5);
            
            // Blinking restart text
            this.tweens.add({
                targets: restartText,
                alpha: 0.3,
                duration: 500,
                yoyo: true,
                repeat: -1
            });
            
            // Restart on click
            this.input.once('pointerdown', () => {
                this.scene.restart({ level: 1 });
            });
        });
    }
    
    update() {
        if (this.gameOver) return;
        
        // Update all balls and check for game over
        for (let i = 0; i < this.balls.length; i++) {
            const ball = this.balls[i];
            if (ball.update()) {
                // Ball hit the ground!
                this.gameOverSequence();
                return;
            }
        }
    }
}
