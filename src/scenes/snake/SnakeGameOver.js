import Phaser from 'phaser';

export default class SnakeGameOver extends Phaser.Scene {
    constructor() {
        super('SnakeGameOver');
    }

    init(data) {
        this.score = data.score || 0;
    }

    create() {
        const { width, height } = this.scale;

        this.add.text(width / 2, height / 3, 'Game Over!', {
            fontFamily: 'Arial',
            fontSize: '64px',
            color: '#ff0000',
            stroke: '#000000',
            strokeThickness: 6,
            align: 'center'
        }).setOrigin(0.5);

        this.add.text(width / 2, height / 2, `Score: ${this.score}`, {
            fontFamily: 'Arial',
            fontSize: '48px',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4,
            align: 'center'
        }).setOrigin(0.5);

        // Play Again Button
        const playAgainBtn = this.add.text(width / 2, height * 0.7, 'Play Again', {
            fontFamily: 'Arial',
            fontSize: '40px',
            color: '#ffffff',
            backgroundColor: '#00AA00',
            padding: { x: 20, y: 10 },
            align: 'center'
        }).setOrigin(0.5).setInteractive();

        playAgainBtn.on('pointerdown', () => {
            this.scene.start('SnakeGame');
        });

        playAgainBtn.on('pointerover', () => playAgainBtn.setStyle({ fill: '#AAFFAA' }));
        playAgainBtn.on('pointerout', () => playAgainBtn.setStyle({ fill: '#ffffff' }));


        // Back to Menu Button
        const menuButton = this.add.text(width / 2, height * 0.85, 'Back to Menu', {
            fontFamily: 'Arial',
            fontSize: '32px',
            color: '#ffffff',
            backgroundColor: '#333333',
            padding: { x: 20, y: 10 },
            align: 'center'
        }).setOrigin(0.5).setInteractive();

        menuButton.on('pointerdown', () => {
            this.scene.start('GlobalMenu');
        });

        menuButton.on('pointerover', () => menuButton.setStyle({ fill: '#AAAAAA' }));
        menuButton.on('pointerout', () => menuButton.setStyle({ fill: '#ffffff' }));
    }
}
