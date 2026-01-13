import Phaser from 'phaser';
import { CONFIG } from './config.js';

export default class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    preload() {
        // Load all coloring pages for thumbnails
        CONFIG.sections.forEach(section => {
            section.pages.forEach(page => {
                this.load.image(page.key, page.url);
            });
        });
    }

    create() {
        // Create soft gradient background
        const bg = this.add.graphics();
        bg.fillGradientStyle(0xFFF4E6, 0xFFF4E6, 0xFFE8D6, 0xFFE8D6, 1);
        bg.fillRect(0, 0, 1920, 1080);

        // Add decorative soft shapes in background
        this.createDecorativeShapes();

        // Create header
        this.createHeader();

        // Create scrollable content container
        this.createScrollableContent();
    }

    createDecorativeShapes() {
        // Soft circular decorative shapes like Tamitos
        this.createSoftCircle(150, 150, 80, 0xFFD4E5, 0.3);
        this.createSoftCircle(1780, 200, 100, 0xC7CEEA, 0.3);
        this.createSoftCircle(100, 900, 70, 0xB5EAD7, 0.3);
        this.createSoftCircle(1820, 920, 90, 0xFFE4B3, 0.3);
        this.createSoftCircle(250, 540, 60, 0xD4C5F9, 0.25);
        this.createSoftCircle(1670, 600, 75, 0xFFCBA4, 0.25);
    }

    createSoftCircle(x, y, radius, color, alpha) {
        const circle = this.add.circle(x, y, radius, color, alpha);
        circle.setBlendMode(Phaser.BlendModes.NORMAL);
        
        // Animate gently
        this.tweens.add({
            targets: circle,
            y: y - 20,
            duration: 3000 + Math.random() * 2000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    createHeader() {
        // Main title container
        const titleY = 100;
        
        // Title shadow
        const titleShadow = this.add.rectangle(960, titleY + 5, 700, 110, 0x000000, 0.1);
        titleShadow.setStrokeStyle(0);
        
        // Title background
        const titleBg = this.add.rectangle(960, titleY, 700, 110, 0xFFFFFF);
        titleBg.setStrokeStyle(4, 0xFFB3D9, 1);

        // Main title
        this.add.text(960, titleY - 8, '🎨 Coloring Book', {
            fontSize: '52px',
            fontFamily: 'Fredoka',
            color: '#FF6B9D',
            fontStyle: '700',
            align: 'center'
        }).setOrigin(0.5);

        // Subtitle
        this.add.text(960, titleY + 35, 'Choose a picture to color!', {
            fontSize: '26px',
            fontFamily: 'Fredoka',
            color: '#999999',
            fontStyle: '500',
            align: 'center'
        }).setOrigin(0.5);
    }

    createScrollableContent() {
        // Create container for scrollable content
        this.contentContainer = this.add.container(0, 0);
        
        let currentY = 230;
        
        // Create each section
        CONFIG.sections.forEach((section, sectionIndex) => {
            currentY = this.createSection(section, sectionIndex, currentY);
            currentY += 80; // Space between sections
        });

        // Setup scroll functionality
        this.setupScrolling();
    }

    createSection(section, sectionIndex, startY) {
        const sectionContainer = this.add.container(0, 0);
        
        // Section header
        const headerY = startY;
        
        // Section title background
        const headerShadow = this.add.rectangle(960, headerY + 3, 400, 70, 0x000000, 0.1);
        headerShadow.setStrokeStyle(0);
        
        const headerBg = this.add.rectangle(960, headerY, 400, 70, section.color);
        headerBg.setStrokeStyle(3, 0xFFFFFF, 1);

        const sectionTitle = this.add.text(960, headerY, section.title, {
            fontSize: '38px',
            fontFamily: 'Fredoka',
            color: '#FFFFFF',
            fontStyle: '700',
            align: 'center'
        }).setOrigin(0.5);

        sectionContainer.add([headerShadow, headerBg, sectionTitle]);

        // Calculate grid layout
        const startX = 480;
        const gridStartY = startY + 120;
        const spacingX = 480;
        const spacingY = 440;
        const cardWidth = 360;
        const cardHeight = 380;
        const imgSize = 280;
        const itemsPerRow = 3;

        // Card colors
        const cardColors = [
            0xFFE4F1, 0xE1F5FE, 0xFFF9E6, 0xE8F5E9,
            0xF3E5F5, 0xFFF3E0, 0xFCE4EC, 0xE0F2F1
        ];

        section.pages.forEach((page, index) => {
            const col = index % itemsPerRow;
            const row = Math.floor(index / itemsPerRow);
            const x = startX + col * spacingX;
            const y = gridStartY + row * spacingY;

            // Card shadow (multiple layers for soft shadow)
            const shadow1 = this.add.rectangle(x, y + 12, cardWidth, cardHeight, 0x000000, 0.05);
            shadow1.setStrokeStyle(0);
            const shadow2 = this.add.rectangle(x, y + 6, cardWidth, cardHeight, 0x000000, 0.08);
            shadow2.setStrokeStyle(0);

            // Card background
            const card = this.add.rectangle(x, y, cardWidth, cardHeight, cardColors[index % cardColors.length]);
            card.setStrokeStyle(3, 0xFFFFFF, 1);
            card.setInteractive({ useHandCursor: true });

            // Image container with white background
            const imgBg = this.add.rectangle(x, y - 35, imgSize + 10, imgSize + 10, 0xFFFFFF);
            imgBg.setStrokeStyle(0);

            // Thumbnail image
            const thumbnail = this.add.image(x, y - 35, page.key);
            thumbnail.setDisplaySize(imgSize, imgSize);

            // Title background
            const titleBg = this.add.rectangle(x, y + 135, cardWidth - 20, 60, 0xFFFFFF, 0.9);
            titleBg.setStrokeStyle(0);

            // Image title
            const title = this.add.text(x, y + 135, page.name, {
                fontSize: '26px',
                fontFamily: 'Fredoka',
                color: '#666666',
                fontStyle: '600',
                align: 'center'
            }).setOrigin(0.5);

            sectionContainer.add([shadow1, shadow2, card, imgBg, thumbnail, titleBg, title]);

            // Store references for animations
            card.setData('elements', { card, thumbnail, title, imgBg, titleBg, shadow1, shadow2 });
            card.setData('pageData', { sectionIndex, pageIndex: index });

            // Hover animation
            card.on('pointerover', () => {
                this.tweens.add({
                    targets: [card, thumbnail, title, imgBg, titleBg],
                    y: `-=10`,
                    duration: 300,
                    ease: 'Back.easeOut'
                });
                this.tweens.add({
                    targets: [shadow1, shadow2],
                    y: `+=5`,
                    alpha: shadow1.alpha * 1.5,
                    duration: 300
                });
                card.setStrokeStyle(3, section.color, 1);
            });

            card.on('pointerout', () => {
                this.tweens.add({
                    targets: [card, thumbnail, title, imgBg, titleBg],
                    y: `+=10`,
                    duration: 300,
                    ease: 'Back.easeIn'
                });
                this.tweens.add({
                    targets: [shadow1, shadow2],
                    y: `-=5`,
                    alpha: shadow1.alpha / 1.5,
                    duration: 300
                });
                card.setStrokeStyle(3, 0xFFFFFF, 1);
            });

            // Click to start coloring
            card.on('pointerdown', () => {
                const data = card.getData('pageData');
                // Bounce animation
                this.tweens.add({
                    targets: [card, thumbnail, title, imgBg, titleBg],
                    scale: 0.95,
                    duration: 100,
                    yoyo: true,
                    ease: 'Quad.easeOut',
                    onComplete: () => {
                        // Fade out and transition to coloring scene
                        this.cameras.main.fadeOut(300, 255, 244, 230);
                        this.time.delayedCall(300, () => {
                            this.scene.start('ColoringScene', { 
                                sectionIndex: data.sectionIndex, 
                                pageIndex: data.pageIndex 
                            });
                        });
                    }
                });
            });

            // Stagger animation on load
            const delay = (sectionIndex * section.pages.length + index) * 50;
            card.setAlpha(0);
            thumbnail.setAlpha(0);
            title.setAlpha(0);
            imgBg.setAlpha(0);
            titleBg.setAlpha(0);

            this.tweens.add({
                targets: [card, thumbnail, title, imgBg, titleBg],
                alpha: 1,
                duration: 400,
                delay: delay,
                ease: 'Quad.easeOut'
            });
        });

        this.contentContainer.add(sectionContainer);

        // Return the Y position after this section
        const rows = Math.ceil(section.pages.length / itemsPerRow);
        return startY + 120 + (rows * spacingY);
    }

    setupScrolling() {
        // Enable scrolling with mouse wheel
        this.input.on('wheel', (pointer, gameObjects, deltaX, deltaY, deltaZ) => {
            const scrollSpeed = 30;
            const newY = this.contentContainer.y - deltaY * scrollSpeed;
            
            // Calculate max scroll (negative value)
            const minY = -(this.calculateContentHeight() - 800);
            const maxY = 0;
            
            // Clamp the scroll
            const clampedY = Phaser.Math.Clamp(newY, minY, maxY);
            
            // Smooth scroll
            this.tweens.add({
                targets: this.contentContainer,
                y: clampedY,
                duration: 200,
                ease: 'Quad.easeOut'
            });
        });
    }

    calculateContentHeight() {
        let totalHeight = 230; // Initial offset
        CONFIG.sections.forEach(section => {
            const rows = Math.ceil(section.pages.length / 3);
            totalHeight += 120 + (rows * 440) + 80; // Header + grid + spacing
        });
        return totalHeight;
    }
}
