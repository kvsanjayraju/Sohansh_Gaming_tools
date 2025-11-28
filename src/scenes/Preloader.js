import Phaser from 'phaser';

export default class Preloader extends Phaser.Scene {
    constructor() {
        super('Preloader');
    }

    preload() {
        // Create a simple loading bar
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        const loadingText = this.make.text({
            x: width / 2,
            y: height / 2 - 50,
            text: 'Loading...',
            style: {
                font: '20px monospace',
                fill: '#ffffff'
            }
        });
        loadingText.setOrigin(0.5, 0.5);

        const progressBar = this.add.graphics();
        const progressBox = this.add.graphics();
        progressBox.fillStyle(0x222222, 0.8);
        progressBox.fillRect(width / 2 - 160, height / 2, 320, 50);

        this.load.on('progress', (value) => {
            progressBar.clear();
            progressBar.fillStyle(0xffffff, 1);
            progressBar.fillRect(width / 2 - 150, height / 2 + 10, 300 * value, 30);
        });

        this.load.on('complete', () => {
            progressBar.destroy();
            progressBox.destroy();
            loadingText.destroy();
        });

        // Load Assets (Placeholders for now)
        // We will generate textures programmatically in this scene to act as assets

        // Kid (Player) - Circle, Blue
        const playerGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        playerGraphics.fillStyle(0x0000FF, 1); // Blue
        playerGraphics.fillCircle(16, 16, 16); // 32x32 size
        playerGraphics.generateTexture('kid', 32, 32);

        // Granny - Circle, Grey/Purple
        const grannyGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        grannyGraphics.fillStyle(0x800080, 1); // Purple
        grannyGraphics.fillCircle(20, 20, 20); // 40x40 size (slightly bigger)
        grannyGraphics.generateTexture('granny', 40, 40);

        // Prank Object - Square, Yellow
        const prankGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        prankGraphics.fillStyle(0xFFFF00, 1); // Yellow
        prankGraphics.fillRect(0, 0, 32, 32);
        prankGraphics.generateTexture('prank', 32, 32);

        // Wall - Rectangle, Brown
        const wallGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        wallGraphics.fillStyle(0x8B4513, 1); // Brown
        wallGraphics.fillRect(0, 0, 32, 32);
        wallGraphics.generateTexture('wall', 32, 32);

        // Floor - Light Wood Color
        const floorGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        floorGraphics.fillStyle(0xDEB887, 1);
        floorGraphics.fillRect(0, 0, 32, 32);
        floorGraphics.generateTexture('floor', 32, 32);


        // --- Snake Game Assets ---

        // Snake Head - Rounded Square, Green
        const snakeHeadGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        snakeHeadGraphics.fillStyle(0x00AA00, 1);
        snakeHeadGraphics.fillRoundedRect(0, 0, 32, 32, 8);
        snakeHeadGraphics.generateTexture('snake_head', 32, 32);

        // Snake Body - Rounded Square, Light Green
        const snakeBodyGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        snakeBodyGraphics.fillStyle(0x32CD32, 1);
        snakeBodyGraphics.fillRoundedRect(2, 2, 28, 28, 6);
        snakeBodyGraphics.generateTexture('snake_body', 32, 32);

        // Food - Apple (Circle), Red
        const foodGraphics = this.make.graphics({ x: 0, y: 0, add: false });
        foodGraphics.fillStyle(0xFF0000, 1);
        foodGraphics.fillCircle(16, 16, 14);
        foodGraphics.generateTexture('snake_food', 32, 32);
    }

    create() {
        this.scene.start('GlobalMenu');
    }
}
