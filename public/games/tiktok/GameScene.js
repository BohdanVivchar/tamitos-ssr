import Phaser from 'phaser';
import { CONFIG } from './config.js';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    // Game state
    this.board = Array(9).fill(null);
    this.currentPlayer = 'X'; // Player is X, Computer is O
    this.gameOver = false;
    this.cells = [];
    this.marks = [];
    
    // Background
    const bg = this.add.rectangle(960, 540, 1920, 1080, CONFIG.colors.background);
    
    // Title
    const title = this.add.text(960, 120, 'Tic-Tac-Toe', {
      fontFamily: 'Quicksand',
      fontSize: '72px',
      fontStyle: 'bold',
      color: '#2d3748'
    });
    title.setOrigin(0.5);
    
    // Subtitle
    const subtitle = this.add.text(960, 200, 'You are X • Computer is O', {
      fontFamily: 'Quicksand',
      fontSize: '32px',
      color: '#718096'
    });
    subtitle.setOrigin(0.5);
    
    // Status text
    this.statusText = this.add.text(960, 280, 'Your turn!', {
      fontFamily: 'Quicksand',
      fontSize: '36px',
      fontStyle: '600',
      color: '#667eea'
    });
    this.statusText.setOrigin(0.5);
    
    // Create the game board
    this.createBoard();
    
    // Restart button
    this.createRestartButton();
  }

  createBoard() {
    const gridSize = CONFIG.grid.size;
    const cellSize = CONFIG.grid.cellSize;
    const spacing = CONFIG.grid.spacing;
    const totalSize = gridSize * cellSize + (gridSize - 1) * spacing;
    const startX = 960 - totalSize / 2 + cellSize / 2;
    const startY = 540 - totalSize / 2 + cellSize / 2 + 100;

    // Create cells
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        const index = row * gridSize + col;
        const x = startX + col * (cellSize + spacing);
        const y = startY + row * (cellSize + spacing);
        
        // Cell background
        const cell = this.add.rectangle(x, y, cellSize, cellSize, CONFIG.colors.white);
        cell.setStrokeStyle(4, CONFIG.colors.gridLine);
        cell.setInteractive({ useHandCursor: true });
        cell.setData('index', index);
        
        // Hover effect
        cell.on('pointerover', () => {
          if (!this.gameOver && this.board[index] === null && this.currentPlayer === 'X') {
            cell.setFillStyle(CONFIG.colors.cellHover);
          }
        });
        
        cell.on('pointerout', () => {
          if (!this.gameOver && this.board[index] === null) {
            cell.setFillStyle(CONFIG.colors.white);
          }
        });
        
        // Click handler
        cell.on('pointerdown', () => {
          if (!this.gameOver && this.board[index] === null && this.currentPlayer === 'X') {
            this.makeMove(index, x, y);
          }
        });
        
        this.cells.push(cell);
      }
    }
  }

  makeMove(index, x, y) {
    this.board[index] = this.currentPlayer;
    
    // Draw mark
    this.drawMark(x, y, this.currentPlayer);
    
    // Check for winner
    const winner = this.checkWinner();
    if (winner) {
      this.endGame(winner);
      return;
    }
    
    // Check for draw
    if (this.board.every(cell => cell !== null)) {
      this.endGame('draw');
      return;
    }
    
    // Switch player
    this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    
    // Computer's turn
    if (this.currentPlayer === 'O' && !this.gameOver) {
      this.statusText.setText('Computer thinking...');
      this.statusText.setColor('#764ba2');
      
      this.time.delayedCall(500, () => {
        this.computerMove();
      });
    } else {
      this.statusText.setText('Your turn!');
      this.statusText.setColor('#667eea');
    }
  }

  computerMove() {
    // Simple AI: try to win, block player, or take random
    let move = this.findWinningMove('O');
    if (move === -1) {
      move = this.findWinningMove('X'); // Block player
    }
    if (move === -1) {
      // Take center if available
      if (this.board[4] === null) {
        move = 4;
      }
    }
    if (move === -1) {
      // Take random available cell
      const available = this.board.map((cell, idx) => cell === null ? idx : null).filter(idx => idx !== null);
      move = available[Math.floor(Math.random() * available.length)];
    }
    
    // Calculate position
    const gridSize = CONFIG.grid.size;
    const cellSize = CONFIG.grid.cellSize;
    const spacing = CONFIG.grid.spacing;
    const totalSize = gridSize * cellSize + (gridSize - 1) * spacing;
    const startX = 960 - totalSize / 2 + cellSize / 2;
    const startY = 540 - totalSize / 2 + cellSize / 2 + 100;
    
    const row = Math.floor(move / gridSize);
    const col = move % gridSize;
    const x = startX + col * (cellSize + spacing);
    const y = startY + row * (cellSize + spacing);
    
    this.makeMove(move, x, y);
  }

  findWinningMove(player) {
    const winPatterns = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
      [0, 4, 8], [2, 4, 6]             // Diagonals
    ];
    
    for (const pattern of winPatterns) {
      const values = pattern.map(i => this.board[i]);
      const playerCount = values.filter(v => v === player).length;
      const emptyCount = values.filter(v => v === null).length;
      
      if (playerCount === 2 && emptyCount === 1) {
        return pattern[values.indexOf(null)];
      }
    }
    
    return -1;
  }

  drawMark(x, y, player) {
    const size = CONFIG.grid.cellSize * 0.5;
    const color = player === 'X' ? CONFIG.colors.playerX : CONFIG.colors.playerO;
    
    if (player === 'X') {
      // Draw X
      const line1 = this.add.line(x, y, -size * 0.5, -size * 0.5, size * 0.5, size * 0.5, color);
      const line2 = this.add.line(x, y, size * 0.5, -size * 0.5, -size * 0.5, size * 0.5, color);
      line1.setLineWidth(12);
      line2.setLineWidth(12);
      line1.setOrigin(0, 0);
      line2.setOrigin(0, 0);
      
      // Animate
      line1.setScale(0);
      line2.setScale(0);
      this.tweens.add({
        targets: [line1, line2],
        scale: 1,
        duration: CONFIG.animation.duration,
        ease: CONFIG.animation.ease
      });
      
      this.marks.push(line1, line2);
    } else {
      // Draw O
      const circle = this.add.circle(x, y, size * 0.5, color, 0);
      circle.setStrokeStyle(12, color);
      
      // Animate
      circle.setScale(0);
      this.tweens.add({
        targets: circle,
        scale: 1,
        duration: CONFIG.animation.duration,
        ease: CONFIG.animation.ease
      });
      
      this.marks.push(circle);
    }
  }

  checkWinner() {
    const winPatterns = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
      [0, 4, 8], [2, 4, 6]             // Diagonals
    ];
    
    for (const pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
        this.drawWinLine(pattern);
        return this.board[a];
      }
    }
    
    return null;
  }

  drawWinLine(pattern) {
    const gridSize = CONFIG.grid.size;
    const cellSize = CONFIG.grid.cellSize;
    const spacing = CONFIG.grid.spacing;
    const totalSize = gridSize * cellSize + (gridSize - 1) * spacing;
    const startX = 960 - totalSize / 2 + cellSize / 2;
    const startY = 540 - totalSize / 2 + cellSize / 2 + 100;
    
    const positions = pattern.map(index => {
      const row = Math.floor(index / gridSize);
      const col = index % gridSize;
      return {
        x: startX + col * (cellSize + spacing),
        y: startY + row * (cellSize + spacing)
      };
    });
    
    const line = this.add.line(
      0, 0,
      positions[0].x, positions[0].y,
      positions[2].x, positions[2].y,
      CONFIG.colors.winLine
    );
    line.setLineWidth(16);
    line.setOrigin(0, 0);
    line.setAlpha(0);
    
    this.tweens.add({
      targets: line,
      alpha: 1,
      duration: 400,
      ease: 'Power2'
    });
  }

  endGame(result) {
    this.gameOver = true;
    
    if (result === 'X') {
      this.statusText.setText('You Win! 🎉');
      this.statusText.setColor('#4ecca3');
    } else if (result === 'O') {
      this.statusText.setText('Computer Wins!');
      this.statusText.setColor('#ff6b9d');
    } else {
      this.statusText.setText("It's a Draw!");
      this.statusText.setColor('#718096');
    }
    
    // Show restart button
    this.restartButton.setVisible(true);
    this.tweens.add({
      targets: this.restartButton,
      scale: 1,
      duration: 300,
      ease: 'Back.easeOut'
    });
  }

  createRestartButton() {
    const buttonWidth = 240;
    const buttonHeight = 70;
    const buttonY = 950;
    
    this.restartButton = this.add.container(960, buttonY);
    this.restartButton.setVisible(false);
    this.restartButton.setScale(0);
    
    const bg = this.add.rectangle(0, 0, buttonWidth, buttonHeight, CONFIG.colors.primary);
    bg.setStrokeStyle(0);
    const radius = 35;
    bg.setInteractive({ useHandCursor: true });
    
    const text = this.add.text(0, 0, 'Play Again', {
      fontFamily: 'Quicksand',
      fontSize: '28px',
      fontStyle: 'bold',
      color: '#ffffff'
    });
    text.setOrigin(0.5);
    
    this.restartButton.add([bg, text]);
    
    // Hover effect
    bg.on('pointerover', () => {
      bg.setFillStyle(CONFIG.colors.secondary);
    });
    
    bg.on('pointerout', () => {
      bg.setFillStyle(CONFIG.colors.primary);
    });
    
    bg.on('pointerdown', () => {
      this.scene.restart();
    });
  }
}
