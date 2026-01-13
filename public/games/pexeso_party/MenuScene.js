import Phaser from 'phaser';
import { CONFIG, DIFFICULTY } from './config.js';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create() {
    // Add gradient background
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x87ceeb, 0x87ceeb, 0x98d8c8, 0x98d8c8, 1);
    bg.fillRect(0, 0, CONFIG.width, CONFIG.height);

    // Add floating clouds
    this.addClouds();

    // Title
    const title = this.add.text(CONFIG.width / 2, 250, '✨ PEXESO ✨', {
      fontFamily: 'Arial Black, sans-serif',
      fontSize: '120px',
      fontStyle: 'bold',
      color: '#ffffff',
      stroke: '#9b59b6',
      strokeThickness: 15,
      shadow: {
        offsetX: 6,
        offsetY: 6,
        color: '#000000',
        blur: 15,
        fill: true,
      },
    });
    title.setOrigin(0.5);

    // Subtitle
    const subtitle = this.add.text(
      CONFIG.width / 2,
      380,
      'Match the Magical Creatures!',
      {
        fontFamily: 'Arial, sans-serif',
        fontSize: '42px',
        color: '#ffffff',
        stroke: '#4a4a4a',
        strokeThickness: 5,
      }
    );
    subtitle.setOrigin(0.5);

    // Difficulty selection text
    const selectText = this.add.text(
      CONFIG.width / 2,
      500,
      'Choose Your Difficulty:',
      {
        fontFamily: 'Arial Black, sans-serif',
        fontSize: '38px',
        color: '#ffffff',
        stroke: '#4a4a4a',
        strokeThickness: 4,
      }
    );
    selectText.setOrigin(0.5);

    // Create difficulty buttons
    this.createDifficultyButton(
      DIFFICULTY.EASY,
      CONFIG.width / 2 - 400,
      650,
      '#4caf50'
    );
    this.createDifficultyButton(
      DIFFICULTY.MEDIUM,
      CONFIG.width / 2,
      650,
      '#ff9800'
    );
    this.createDifficultyButton(
      DIFFICULTY.HARD,
      CONFIG.width / 2 + 400,
      650,
      '#f44336'
    );

    // Add bouncing animation to title
    this.tweens.add({
      targets: title,
      y: 260,
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  createDifficultyButton(difficulty, x, y, color) {
    const buttonWidth = 320;
    const buttonHeight = 180;

    // Button background
    const button = this.add.graphics();
    button.fillStyle(Phaser.Display.Color.HexStringToColor(color).color, 1);
    button.fillRoundedRect(
      x - buttonWidth / 2,
      y - buttonHeight / 2,
      buttonWidth,
      buttonHeight,
      20
    );

    // Button border
    const borderColor = Phaser.Display.Color.ValueToColor(
      Phaser.Display.Color.HexStringToColor(color).color
    ).darken(30).color;
    button.lineStyle(6, borderColor, 1);
    button.strokeRoundedRect(
      x - buttonWidth / 2,
      y - buttonHeight / 2,
      buttonWidth,
      buttonHeight,
      20
    );

    // Difficulty name
    const nameText = this.add.text(x, y - 30, difficulty.name, {
      fontFamily: 'Arial Black, sans-serif',
      fontSize: '48px',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 6,
    });
    nameText.setOrigin(0.5);

    // Grid info
    const gridText = this.add.text(
      x,
      y + 30,
      `${difficulty.gridRows} × ${difficulty.gridCols}`,
      {
        fontFamily: 'Arial, sans-serif',
        fontSize: '32px',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4,
      }
    );
    gridText.setOrigin(0.5);

    // Pairs info
    const pairsText = this.add.text(x, y + 65, `${difficulty.pairs} pairs`, {
      fontFamily: 'Arial, sans-serif',
      fontSize: '24px',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 3,
    });
    pairsText.setOrigin(0.5);

    // Make interactive
    button.setInteractive(
      new Phaser.Geom.Rectangle(
        x - buttonWidth / 2,
        y - buttonHeight / 2,
        buttonWidth,
        buttonHeight
      ),
      Phaser.Geom.Rectangle.Contains
    );

    // Set cursor to pointer
    button.on('pointerover', () => {
      this.input.setDefaultCursor('pointer');
    });

    button.on('pointerout', () => {
      this.input.setDefaultCursor('default');
    });

    // Click to start game
    button.on('pointerdown', () => {
      // Flash effect
      this.tweens.add({
        targets: [button, nameText, gridText, pairsText],
        alpha: 0.5,
        duration: 100,
        yoyo: true,
        onComplete: () => {
          this.scene.start('GameScene', { difficulty: difficulty });
        },
      });
    });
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
}
