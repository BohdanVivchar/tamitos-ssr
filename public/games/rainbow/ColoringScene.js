import Phaser from 'phaser';
import { CONFIG } from './config.js';

export default class ColoringScene extends Phaser.Scene {
    constructor() {
        super({ key: 'ColoringScene' });
    }

    preload() {
        CONFIG.sections.forEach(section => {
            section.pages.forEach(page => {
                this.load.image(page.key, page.url);
            });
        });
    }

    init(data) {
        this.currentSectionIndex = data.sectionIndex ?? 0;
        this.currentPageIndex = data.pageIndex ?? 0;
    }

    create() {
        this.selectedColor = CONFIG.colors[0].hex;

        // Background
        const bg = this.add.graphics();
        bg.fillGradientStyle(0xFFF4E6, 0xFFF4E6, 0xFFE8D6, 0xFFE8D6, 1);
        bg.fillRect(0, 0, CONFIG.width, CONFIG.height);

        this.createDecorativeShapes();

        // Canvas container
        this.canvasContainer = this.add.container(CONFIG.width / 2, CONFIG.height / 2);

        // Coloring image
        const currentPage = this.getCurrentPage();
        this.coloringImage = this.add.image(0, 0, currentPage.key).setOrigin(0.5);

        const scale = Math.min(900 / this.coloringImage.width, 900 / this.coloringImage.height);
        this.coloringImage.setScale(scale);

        this.actualWidth = Math.floor(this.coloringImage.width * scale);
        this.actualHeight = Math.floor(this.coloringImage.height * scale);

        // Card & shadows
        const cardW = this.actualWidth + 40;
        const cardH = this.actualHeight + 40;
        const shadow1 = this.add.rectangle(0, 15, cardW, cardH, 0x000000, 0.03);
        const shadow2 = this.add.rectangle(0, 8, cardW, cardH, 0x000000, 0.05);
        const card = this.add.rectangle(0, 0, cardW, cardH, 0xffffff);

        this.canvasContainer.add([shadow1, shadow2, card, this.coloringImage]);

        // Render texture for drawing
        this.drawingTexture = this.add.renderTexture(
            -this.actualWidth / 2,
            -this.actualHeight / 2,
            this.actualWidth,
            this.actualHeight
        );
        this.drawingTexture.setOrigin(0, 0);
        this.canvasContainer.add(this.drawingTexture);

        // Pixel data for flood fill
        this.createPixelData();

        // UI
        this.createHeader();
        this.createColorPalettes(); // both sides
        this.createToolButtons();
        this.createNavigationButtons();

        // Input for flood fill
        this.setupDrawing();
    }

    /* -------------------------
       Decorative shapes
    ------------------------- */
    createDecorativeShapes() {
        this.createSoftCircle(150, 150, 80, 0xFFD4E5, 0.3);
        this.createSoftCircle(1780, 200, 100, 0xC7CEEA, 0.3);
        this.createSoftCircle(100, 900, 70, 0xB5EAD7, 0.3);
        this.createSoftCircle(1820, 920, 90, 0xFFE4B3, 0.3);
    }

    createSoftCircle(x, y, radius, color, alpha) {
        const c = this.add.circle(x, y, radius, color, alpha);
        this.tweens.add({
            targets: c,
            y: y - 20,
            duration: 3000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    /* -------------------------
       Pixel data
    ------------------------- */
    createPixelData() {
        const key = this.getCurrentPage().key;
        const texture = this.textures.get(key);
        const source = texture.getSourceImage();

        const canvas = document.createElement('canvas');
        canvas.width = this.actualWidth;
        canvas.height = this.actualHeight;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(source, 0, 0, this.actualWidth, this.actualHeight);

        this.baseImageData = ctx.getImageData(0, 0, this.actualWidth, this.actualHeight);
        this.fillData = new Uint8ClampedArray(this.baseImageData.data);
    }

    /* -------------------------
       Flood fill (white areas only)
    ------------------------- */
    floodFill(pointer) {
        const local = this.canvasContainer.getLocalPoint(pointer.x, pointer.y);
        const startX = Math.floor(local.x + this.actualWidth / 2);
        const startY = Math.floor(local.y + this.actualHeight / 2);

        if (startX < 0 || startX >= this.actualWidth || startY < 0 || startY >= this.actualHeight) return;

        const data = this.fillData;
        const w = this.actualWidth;
        const h = this.actualHeight;
        const idx0 = (startY * w + startX) * 4;

        const r0 = data[idx0], g0 = data[idx0 + 1], b0 = data[idx0 + 2], a0 = data[idx0 + 3];

        if (a0 === 0 || r0 < 200 || g0 < 200 || b0 < 200) return; // Only white-ish

        const color = typeof this.selectedColor === 'string'
            ? Phaser.Display.Color.HexStringToColor(this.selectedColor)
            : Phaser.Display.Color.IntegerToColor(this.selectedColor);

        const visited = new Uint8Array(w * h);
        const stack = [[startX, startY]];
        const graphics = this.add.graphics();
        graphics.fillStyle(color.color, 1);

        while (stack.length) {
            const [x, y] = stack.pop();
            const idx1d = y * w + x;
            if (visited[idx1d]) continue;
            visited[idx1d] = 1;

            const i = idx1d * 4;
            const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];

            if (a === 0 || r < 200 || g < 200 || b < 200) continue;

            data[i] = color.red;
            data[i + 1] = color.green;
            data[i + 2] = color.blue;
            data[i + 3] = 255;

            graphics.fillRect(x, y, 1, 1);

            if (x > 0) stack.push([x - 1, y]);
            if (x < w - 1) stack.push([x + 1, y]);
            if (y > 0) stack.push([x, y - 1]);
            if (y < h - 1) stack.push([x, y + 1]);
        }

        this.drawingTexture.draw(graphics, 0, 0);
        graphics.destroy();
    }

    /* -------------------------
       Input
    ------------------------- */
    setupDrawing() {
        this.drawingArea = this.add.rectangle(CONFIG.width / 2, CONFIG.height / 2, this.actualWidth, this.actualHeight, 0x000000, 0);
        this.drawingArea.setInteractive();
        this.drawingArea.on('pointerdown', p => this.floodFill(p));
    }

    clearDrawing() {
        this.drawingTexture.clear();
        this.fillData = new Uint8ClampedArray(this.baseImageData.data);
    }

    createHeader() {
        const y = 80;
        const section = CONFIG.sections[this.currentSectionIndex];
        const page = this.getCurrentPage();

        this.add.rectangle(CONFIG.width / 2, y, 500, 90, 0xffffff);
        this.pageTitle = this.add.text(CONFIG.width / 2, y, `${section.title} ${page.name}`, {
            fontSize: '40px',
            fontFamily: 'Fredoka',
            color: '#FF6B9D'
        }).setOrigin(0.5);
    }

    /* -------------------------
       Color palettes (both sides)
    ------------------------- */
    createColorPalettes() {
        this.createSidePalette(150, 100, 26, 'left');  // left side
        this.createSidePalette(CONFIG.width - 150, 100, 26, 'right'); // right side
    }

    createSidePalette(xPos, startY, radius, side) {
        const spacing = 70;

        this.add.rectangle(xPos, startY - 50, 200, 50, 0xffffff, 0.9);
        this.add.text(xPos, startY - 50, '🎨 Colors', {
            fontSize: '24px',
            fontFamily: 'Fredoka',
            color: '#666666',
            fontStyle: '600'
        }).setOrigin(0.5);

        this.colorSelectors = this.colorSelectors || [];

        CONFIG.colors.forEach((color, index) => {
            const y = startY + index * spacing;

            // Shadow
            this.add.circle(xPos + 2, y + 2, radius, 0x000000, 0.15);

            // Selection glow
            const selector = this.add.circle(xPos, y, radius + 10, color.hex, 0.35);
            if (side === 'left') selector.setVisible(index === 0); // default visible only left
            this.colorSelectors.push(selector);

            // Color button
            const btn = this.add.circle(xPos, y, radius, color.hex);
            btn.setInteractive({ useHandCursor: true });

            btn.on('pointerover', () => this.tweens.add({ targets: btn, scale: 1.15, duration: 150, ease: 'Back.easeOut' }));
            btn.on('pointerout', () => this.tweens.add({ targets: btn, scale: 1, duration: 150, ease: 'Back.easeIn' }));

            btn.on('pointerdown', () => {
                this.selectedColor = color.hex;
                this.colorSelectors.forEach(s => s.setVisible(false));
                selector.setVisible(true);
                selector.setScale(0.8);
                this.tweens.add({ targets: selector, scale: 1, duration: 250, ease: 'Elastic.easeOut' });
            });
        });
    }

    /* -------------------------
       Tool buttons
    ------------------------- */
    createToolButtons() {
        const buttonY = 900;
        this.createTamitosButton(640, buttonY, 200, 65, '🏠 Menu', 0xD4C5F9, () => this.scene.start('MenuScene'));
        this.createTamitosButton(1280, buttonY, 200, 65, '🗑️ Clear', 0xFFB3D9, () => this.clearDrawing());
    }

    createNavigationButtons() {
        const buttonY = 970;
        this.createTamitosButton(360, buttonY, 180, 65, '← Prev', 0xC7CEEA, () => this.changePage(-1));
        this.createTamitosButton(1560, buttonY, 180, 65, 'Next →', 0xB5EAD7, () => this.changePage(1));
    }

    createTamitosButton(x, y, w, h, label, color, cb) {
        const r = this.add.rectangle(x, y, w, h, color).setInteractive();
        const t = this.add.text(x, y, label, { fontSize: '24px', fontFamily: 'Fredoka', color: '#ffffff' }).setOrigin(0.5);
        r.on('pointerdown', cb);
    }

    changePage(dir) {
        const section = CONFIG.sections[this.currentSectionIndex];
        this.currentPageIndex = (this.currentPageIndex + dir + section.pages.length) % section.pages.length;

        this.scene.restart({
            sectionIndex: this.currentSectionIndex,
            pageIndex: this.currentPageIndex
        });
    }

    getCurrentPage() {
        return CONFIG.sections[this.currentSectionIndex].pages[this.currentPageIndex];
    }
}
