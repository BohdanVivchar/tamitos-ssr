import Phaser from 'phaser';
import { CONFIG } from './config.js';

export class Card extends Phaser.GameObjects.Container {
  constructor(scene, x, y, imageKey, imageTexture, cardSize) {
    super(scene, x, y);
    
    this.scene = scene;
    this.imageKey = imageKey;
    this.isFlipped = false;
    this.isMatched = false;
    this.cardSize = cardSize;
    
    // Create card background (face down)
    this.cardBack = scene.add.graphics();
    this.cardBack.fillStyle(0xffffff, 1);
    this.cardBack.fillRoundedRect(-this.cardSize / 2, -this.cardSize / 2, this.cardSize, this.cardSize, 20);
    this.cardBack.lineStyle(8, 0xe0e0e0, 1);
    this.cardBack.strokeRoundedRect(-this.cardSize / 2, -this.cardSize / 2, this.cardSize, this.cardSize, 20);
    
    // Add pattern to card back
    this.cardBack.fillStyle(0xf0f0f0, 1);
    const patternSize = 4;
    const spacing = this.cardSize / (patternSize + 1);
    const circleRadius = this.cardSize * 0.04;
    for (let i = 0; i < patternSize; i++) {
      for (let j = 0; j < patternSize; j++) {
        this.cardBack.fillCircle(
          -this.cardSize / 2 + spacing * (i + 1), 
          -this.cardSize / 2 + spacing * (j + 1), 
          circleRadius
        );
      }
    }
    
    this.add(this.cardBack);
    
    // Create card front (with image)
    this.cardFront = scene.add.graphics();
    this.cardFront.fillStyle(0xffffff, 1);
    this.cardFront.fillRoundedRect(-this.cardSize / 2, -this.cardSize / 2, this.cardSize, this.cardSize, 20);
    this.cardFront.lineStyle(8, 0xffcc00, 1);
    this.cardFront.strokeRoundedRect(-this.cardSize / 2, -this.cardSize / 2, this.cardSize, this.cardSize, 20);
    this.cardFront.setVisible(false);
    this.add(this.cardFront);
    
    // Add the cute image
    this.image = scene.add.image(0, 0, imageTexture);
    // Scale to fit the card nicely
    const scale = Math.min(
      (this.cardSize * 0.85) / this.image.width,
      (this.cardSize * 0.85) / this.image.height
    );
    this.image.setScale(scale);
    this.image.setVisible(false);
    this.add(this.image);
    
    // Add shadow
    this.shadow = scene.add.graphics();
    this.shadow.fillStyle(0x000000, 0.2);
    this.shadow.fillRoundedRect(-this.cardSize / 2 + 8, -this.cardSize / 2 + 8, this.cardSize, this.cardSize, 20);
    this.addAt(this.shadow, 0);
    
    // Make interactive
    this.setSize(this.cardSize, this.cardSize);
    this.setInteractive({ useHandCursor: true });
    
    scene.add.existing(this);
  }
  
  flip(callback) {
    if (this.isFlipped || this.isMatched) return;
    
    this.isFlipped = true;
    this.disableInteractive();
    
    // Flip animation
    this.scene.tweens.add({
      targets: this,
      scaleX: 0,
      duration: CONFIG.flipDuration / 2,
      ease: 'Cubic.easeIn',
      onComplete: () => {
        // Show front
        this.cardBack.setVisible(false);
        this.cardFront.setVisible(true);
        this.image.setVisible(true);
        
        this.scene.tweens.add({
          targets: this,
          scaleX: 1,
          duration: CONFIG.flipDuration / 2,
          ease: 'Cubic.easeOut',
          onComplete: () => {
            if (callback) callback();
          }
        });
      }
    });
  }
  
  flipBack(callback) {
    if (!this.isFlipped || this.isMatched) return;
    
    this.isFlipped = false;
    
    // Flip back animation
    this.scene.tweens.add({
      targets: this,
      scaleX: 0,
      duration: CONFIG.flipDuration / 2,
      ease: 'Cubic.easeIn',
      onComplete: () => {
        // Show back
        this.cardBack.setVisible(true);
        this.cardFront.setVisible(false);
        this.image.setVisible(false);
        
        this.scene.tweens.add({
          targets: this,
          scaleX: 1,
          duration: CONFIG.flipDuration / 2,
          ease: 'Cubic.easeOut',
          onComplete: () => {
            this.setInteractive({ useHandCursor: true });
            if (callback) callback();
          }
        });
      }
    });
  }
  
  setMatched() {
    this.isMatched = true;
    
    // Celebration animation
    this.scene.tweens.add({
      targets: this,
      scale: 1.15,
      duration: 200,
      yoyo: true,
      ease: 'Cubic.easeOut'
    });
    
    // Add sparkle effect
    this.scene.tweens.add({
      targets: this,
      angle: 5,
      duration: 100,
      yoyo: true,
      repeat: 2
    });
  }
  
  reset() {
    this.isFlipped = false;
    this.isMatched = false;
    this.cardBack.setVisible(true);
    this.cardFront.setVisible(false);
    this.image.setVisible(false);
    this.setScale(1);
    this.setAngle(0);
    this.setInteractive({ useHandCursor: true });
  }
}
