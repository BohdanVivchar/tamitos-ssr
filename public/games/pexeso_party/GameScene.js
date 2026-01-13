import Phaser from 'phaser';
import { CONFIG, CARD_IMAGES, DIFFICULTY } from './config.js';
import { Card } from './Card.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  init(data) {
    // Set difficulty (default to HARD if not specified)
    this.difficulty = data.difficulty || DIFFICULTY.HARD;
  }

  preload() {
    // Load all card images
    CARD_IMAGES.forEach((card) => {
      this.load.image(card.key, card.url);
    });
  }

  create() {
    // Add gradient background
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x87ceeb, 0x87ceeb, 0x98d8c8, 0x98d8c8, 1);
    bg.fillRect(0, 0, CONFIG.width, CONFIG.height);

    // Add floating clouds
    this.addClouds();

    // Title with difficulty
    const title = this.add.text(
      CONFIG.width / 2,
      80,
      `${this.difficulty.name} Mode`,
      {
        fontFamily: 'Arial Black, sans-serif',
        fontSize: '72px',
        fontStyle: 'bold',
        color: '#ffffff',
        stroke: '#9b59b6',
        strokeThickness: 10,
        shadow: {
          offsetX: 5,
          offsetY: 5,
          color: '#000000',
          blur: 10,
          fill: true,
        },
      }
    );
    title.setOrigin(0.5);

    // Game state
    this.cards = [];
    this.flippedCards = [];
    this.matchedPairs = 0;
    this.canFlip = true;
    this.moves = 0;

    // Moves counter
    this.movesText = this.add.text(CONFIG.width / 2, 160, 'Moves: 0', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '32px',
      fontStyle: 'bold',
      color: '#ffffff',
      stroke: '#4a4a4a',
      strokeThickness: 4,
    });
    this.movesText.setOrigin(0.5);

    // Create card grid
    this.createCardGrid();

    // Restart button
    this.createRestartButton();
  }

  addClouds() {
    const cloudPositions = [
      { x: 200, y: 150 },
      { x: 1600, y: 100 },
      { x: 800, y: 900 },
      { x: 1400, y: 950 },
    ];

    cloudPositions.forEach((pos) => {
      const cloud = this.add.graphics();
      cloud.fillStyle(0xffffff, 0.7);
      cloud.fillCircle(0, 0, 60);
      cloud.fillCircle(50, -10, 50);
      cloud.fillCircle(90, 0, 55);
      cloud.fillCircle(45, 20, 45);
      cloud.setPosition(pos.x, pos.y);

      // Gentle floating animation
      this.tweens.add({
        targets: cloud,
        x: pos.x + 30,
        y: pos.y + 10,
        duration: 3000 + Math.random() * 2000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    });
  }

  createCardGrid() {
    // Create pairs of cards based on difficulty
    const cardData = [];
    const selectedImages = CARD_IMAGES.slice(0, this.difficulty.pairs);
    selectedImages.forEach((card) => {
      cardData.push({ key: card.key, texture: card.key });
      cardData.push({ key: card.key, texture: card.key });
    });

    // Shuffle cards
    Phaser.Utils.Array.Shuffle(cardData);

    // Calculate grid positioning using difficulty settings
    const totalWidth =
      this.difficulty.gridCols * this.difficulty.cardSize +
      (this.difficulty.gridCols - 1) * this.difficulty.cardSpacing;
    const totalHeight =
      this.difficulty.gridRows * this.difficulty.cardSize +
      (this.difficulty.gridRows - 1) * this.difficulty.cardSpacing;
    const startX =
      (CONFIG.width - totalWidth) / 2 + this.difficulty.cardSize / 2;
    const startY =
      (CONFIG.height - totalHeight) / 2 + this.difficulty.cardSize / 2 + 50;

    // Create cards
    let index = 0;
    for (let row = 0; row < this.difficulty.gridRows; row++) {
      for (let col = 0; col < this.difficulty.gridCols; col++) {
        const x =
          startX +
          col * (this.difficulty.cardSize + this.difficulty.cardSpacing);
        const y =
          startY +
          row * (this.difficulty.cardSize + this.difficulty.cardSpacing);

        const data = cardData[index];
        const card = new Card(
          this,
          x,
          y,
          data.key,
          data.texture,
          this.difficulty.cardSize
        );

        // Add entrance animation
        card.setScale(0);
        card.setAlpha(0);
        this.tweens.add({
          targets: card,
          scale: 1,
          alpha: 1,
          duration: 300,
          delay: index * 30,
          ease: 'Back.easeOut',
        });

        card.on('pointerdown', () => this.onCardClicked(card));

        this.cards.push(card);
        index++;
      }
    }
  }

  onCardClicked(card) {
    if (!this.canFlip || card.isFlipped || card.isMatched) return;

    // Flip the card
    card.flip();
    this.flippedCards.push(card);

    // Play sound effect (using Tone.js)
    this.playFlipSound();

    if (this.flippedCards.length === 2) {
      this.canFlip = false;
      this.moves++;
      this.movesText.setText(`Moves: ${this.moves}`);

      this.time.delayedCall(CONFIG.matchDelay, () => {
        this.checkMatch();
      });
    }
  }

  checkMatch() {
    const [card1, card2] = this.flippedCards;

    if (card1.imageKey === card2.imageKey) {
      // Match found!
      card1.setMatched();
      card2.setMatched();
      this.matchedPairs++;

      this.playMatchSound();

      // Add celebratory particles
      this.createCelebrationEffect(card1.x, card1.y);
      this.createCelebrationEffect(card2.x, card2.y);

      this.flippedCards = [];
      this.canFlip = true;

      // Check if game is won
      if (this.matchedPairs === this.difficulty.pairs) {
        this.time.delayedCall(500, () => {
          this.showVictoryScreen();
        });
      }
    } else {
      // No match
      this.playWrongSound();

      this.time.delayedCall(CONFIG.wrongMatchDelay, () => {
        card1.flipBack();
        card2.flipBack();
        this.flippedCards = [];
        this.canFlip = true;
      });
    }
  }

  createCelebrationEffect(x, y) {
    const colors = [0xff69b4, 0xffd700, 0x00ffff, 0xff6347, 0x7fff00];

    for (let i = 0; i < 8; i++) {
      const star = this.add.star(x, y, 5, 15, 30, colors[i % colors.length]);
      const angle = (Math.PI * 2 * i) / 8;
      const distance = 150;

      this.tweens.add({
        targets: star,
        x: x + Math.cos(angle) * distance,
        y: y + Math.sin(angle) * distance,
        alpha: 0,
        scale: 0,
        duration: 600,
        ease: 'Cubic.easeOut',
        onComplete: () => star.destroy(),
      });
    }
  }

  showVictoryScreen() {
    // Darken background
    const overlay = this.add.graphics();
    overlay.fillStyle(0x000000, 0.7);
    overlay.fillRect(0, 0, CONFIG.width, CONFIG.height);
    overlay.setAlpha(0);

    this.tweens.add({
      targets: overlay,
      alpha: 1,
      duration: 300,
    });

    // Victory panel
    const panel = this.add.graphics();
    panel.fillStyle(0xffffff, 1);
    panel.fillRoundedRect(
      CONFIG.width / 2 - 400,
      CONFIG.height / 2 - 300,
      800,
      600,
      30
    );
    panel.lineStyle(10, 0xffcc00, 1);
    panel.strokeRoundedRect(
      CONFIG.width / 2 - 400,
      CONFIG.height / 2 - 300,
      800,
      600,
      30
    );
    panel.setScale(0);

    this.tweens.add({
      targets: panel,
      scale: 1,
      duration: 500,
      ease: 'Back.easeOut',
    });

    // Victory text
    const victoryText = this.add.text(
      CONFIG.width / 2,
      CONFIG.height / 2 - 150,
      '🎉 YOU WON! 🎉',
      {
        fontFamily: 'Arial Black, sans-serif',
        fontSize: '72px',
        fontStyle: 'bold',
        color: '#ff69b4',
        stroke: '#ffffff',
        strokeThickness: 8,
        align: 'center',
      }
    );
    victoryText.setOrigin(0.5);
    victoryText.setAlpha(0);

    this.tweens.add({
      targets: victoryText,
      alpha: 1,
      duration: 300,
      delay: 300,
    });

    // Moves text
    const movesResult = this.add.text(
      CONFIG.width / 2,
      CONFIG.height / 2,
      `You completed the game in ${this.moves} moves!`,
      {
        fontFamily: 'Arial, sans-serif',
        fontSize: '36px',
        color: '#4a4a4a',
        align: 'center',
      }
    );
    movesResult.setOrigin(0.5);
    movesResult.setAlpha(0);

    this.tweens.add({
      targets: movesResult,
      alpha: 1,
      duration: 300,
      delay: 500,
    });

    // Play again button
    const playAgainBtn = this.add.graphics();
    playAgainBtn.fillStyle(0x4caf50, 1);
    playAgainBtn.fillRoundedRect(
      CONFIG.width / 2 - 150,
      CONFIG.height / 2 + 100,
      300,
      80,
      15
    );
    playAgainBtn.lineStyle(5, 0x388e3c, 1);
    playAgainBtn.strokeRoundedRect(
      CONFIG.width / 2 - 150,
      CONFIG.height / 2 + 100,
      300,
      80,
      15
    );
    playAgainBtn.setInteractive(
      new Phaser.Geom.Rectangle(
        CONFIG.width / 2 - 150,
        CONFIG.height / 2 + 100,
        300,
        80
      ),
      Phaser.Geom.Rectangle.Contains
    );
    playAgainBtn.setAlpha(0);

    const playAgainText = this.add.text(
      CONFIG.width / 2,
      CONFIG.height / 2 + 140,
      'PLAY AGAIN',
      {
        fontFamily: 'Arial Black, sans-serif',
        fontSize: '32px',
        color: '#ffffff',
      }
    );
    playAgainText.setOrigin(0.5);
    playAgainText.setAlpha(0);

    this.tweens.add({
      targets: [playAgainBtn, playAgainText],
      alpha: 1,
      duration: 300,
      delay: 700,
    });

    playAgainBtn.on('pointerdown', () => {
      this.scene.restart({ difficulty: this.difficulty });
    });

    // Back to menu button
    const menuBtn = this.add.graphics();
    menuBtn.fillStyle(0x2196f3, 1);
    menuBtn.fillRoundedRect(
      CONFIG.width / 2 - 150,
      CONFIG.height / 2 + 200,
      300,
      80,
      15
    );
    menuBtn.lineStyle(5, 0x1976d2, 1);
    menuBtn.strokeRoundedRect(
      CONFIG.width / 2 - 150,
      CONFIG.height / 2 + 200,
      300,
      80,
      15
    );
    menuBtn.setInteractive(
      new Phaser.Geom.Rectangle(
        CONFIG.width / 2 - 150,
        CONFIG.height / 2 + 200,
        300,
        80
      ),
      Phaser.Geom.Rectangle.Contains
    );
    menuBtn.setAlpha(0);

    const menuText = this.add.text(
      CONFIG.width / 2,
      CONFIG.height / 2 + 240,
      'MAIN MENU',
      {
        fontFamily: 'Arial Black, sans-serif',
        fontSize: '32px',
        color: '#ffffff',
      }
    );
    menuText.setOrigin(0.5);
    menuText.setAlpha(0);

    this.tweens.add({
      targets: [menuBtn, menuText],
      alpha: 1,
      duration: 300,
      delay: 900,
    });

    menuBtn.on('pointerdown', () => {
      this.scene.start('MenuScene');
    });
  }

  createRestartButton() {
    const btnX = CONFIG.width - 200;
    const btnY = 100;

    const button = this.add.graphics();
    button.fillStyle(0x2196f3, 1);
    button.fillRoundedRect(btnX - 80, btnY - 35, 160, 70, 15);
    button.lineStyle(4, 0x1976d2, 1);
    button.strokeRoundedRect(btnX - 80, btnY - 35, 160, 70, 15);
    button.setInteractive(
      new Phaser.Geom.Rectangle(btnX - 80, btnY - 35, 160, 70),
      Phaser.Geom.Rectangle.Contains
    );

    const buttonText = this.add.text(btnX, btnY, '← MENU', {
      fontFamily: 'Arial Black, sans-serif',
      fontSize: '24px',
      color: '#ffffff',
    });
    buttonText.setOrigin(0.5);

    button.on('pointerdown', () => {
      this.scene.start('MenuScene');
    });
  }

  playFlipSound() {
    // Simple beep using Web Audio API
    if (this.sound.context) {
      const oscillator = this.sound.context.createOscillator();
      const gainNode = this.sound.context.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.sound.context.destination);

      oscillator.frequency.value = 600;
      gainNode.gain.value = 0.1;

      oscillator.start(this.sound.context.currentTime);
      oscillator.stop(this.sound.context.currentTime + 0.1);
    }
  }

  playMatchSound() {
    if (this.sound.context) {
      const oscillator = this.sound.context.createOscillator();
      const gainNode = this.sound.context.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.sound.context.destination);

      oscillator.frequency.value = 800;
      gainNode.gain.value = 0.1;

      oscillator.start(this.sound.context.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        1200,
        this.sound.context.currentTime + 0.2
      );
      oscillator.stop(this.sound.context.currentTime + 0.2);
    }
  }

  playWrongSound() {
    if (this.sound.context) {
      const oscillator = this.sound.context.createOscillator();
      const gainNode = this.sound.context.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.sound.context.destination);

      oscillator.frequency.value = 300;
      gainNode.gain.value = 0.1;

      oscillator.start(this.sound.context.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        150,
        this.sound.context.currentTime + 0.3
      );
      oscillator.stop(this.sound.context.currentTime + 0.3);
    }
  }
}
