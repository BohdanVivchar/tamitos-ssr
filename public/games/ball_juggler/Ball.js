import Phaser from 'phaser';
import { CONFIG } from './config.js';

export class Ball {
    constructor(scene, x, y) {
        this.scene = scene;
        
        // Create the ball sprite with physics
        this.sprite = scene.physics.add.sprite(x, y, 'ball');
        this.sprite.setScale(CONFIG.BALL.SIZE / this.sprite.width);
        this.sprite.setCircle(this.sprite.width / 2);
        this.sprite.setBounce(CONFIG.BALL.BOUNCE);
        this.sprite.setCollideWorldBounds(true);
        
        // Enable gravity
        this.sprite.body.setGravityY(CONFIG.BALL.GRAVITY);
        
        // Give initial random horizontal velocity
        const randomDirection = Math.random() < 0.5 ? -1 : 1;
        const randomSpeed = Math.random() * CONFIG.BALL.HORIZONTAL_SPEED;
        this.sprite.setVelocityX(randomDirection * randomSpeed);
        
        // Track if being dragged
        this.isDragging = false;
        this.dragStartPos = null;
        
        // Make interactive - just click, no dragging
        this.sprite.setInteractive();
        
        // Click to fill balloon with air and make it float up
        this.sprite.on('pointerdown', () => {
            this.fillUp();
        });
        
        // Visual feedback on hover
        this.sprite.on('pointerover', () => {
            this.sprite.setScale((CONFIG.BALL.SIZE / this.sprite.width) * 1.1);
        });
        this.sprite.on('pointerout', () => {
            this.sprite.setScale(CONFIG.BALL.SIZE / this.sprite.width);
        });
    }
    
    fillUp() {
        // Give the balloon a gentle upward float and add random sideways push
        const currentVelocityX = this.sprite.body.velocity.x;
        const randomPush = (Math.random() - 0.5) * CONFIG.BALL.HORIZONTAL_SPEED;
        this.sprite.setVelocity(currentVelocityX + randomPush, CONFIG.BALL.FLOAT_SPEED);
        
        // Simple scale pulse animation for kids
        const originalScale = CONFIG.BALL.SIZE / this.sprite.width;
        this.scene.tweens.add({
            targets: this.sprite,
            scaleX: originalScale * 1.15,
            scaleY: originalScale * 1.15,
            duration: 200,
            ease: 'Sine.easeOut',
            yoyo: true
        });
    }
    
    update() {
        // Apply slight air resistance for more natural movement
        this.sprite.setVelocityX(this.sprite.body.velocity.x * CONFIG.BALL.AIR_RESISTANCE);
        
        // Check if ball has fallen below ground
        if (this.sprite.y > CONFIG.GAME.GROUND_Y) {
            return true; // Signal game over
        }
        return false;
    }
    
    destroy() {
        this.sprite.destroy();
    }
}
