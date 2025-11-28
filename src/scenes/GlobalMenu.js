import Phaser from 'phaser';

export default class GlobalMenu extends Phaser.Scene {
    constructor() {
        super('GlobalMenu');
    }

    create() {
        const { width, height } = this.scale;

        // Title
        this.add.text(width / 2, height / 4, 'Sohansh Games', {
            fontFamily: 'Arial',
            fontSize: '64px',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 6,
            align: 'center'
        }).setOrigin(0.5);

        // Granny Chase Button
        const grannyButton = this.add.text(width / 2, height * 0.5, 'Play Granny Chase', {
            fontFamily: 'Arial',
            fontSize: '40px',
            color: '#ffffff',
            backgroundColor: '#0000AA',
            padding: { x: 30, y: 15 },
            align: 'center'
        }).setOrigin(0.5).setInteractive();

        grannyButton.on('pointerdown', () => {
            this.scene.start('GrannyMenu');
        });

        grannyButton.on('pointerover', () => grannyButton.setStyle({ fill: '#AAAAFF' }));
        grannyButton.on('pointerout', () => grannyButton.setStyle({ fill: '#ffffff' }));


        // Snake Game Button
        const snakeButton = this.add.text(width / 2, height * 0.7, 'Play Snake Game', {
            fontFamily: 'Arial',
            fontSize: '40px',
            color: '#ffffff',
            backgroundColor: '#00AA00',
            padding: { x: 30, y: 15 },
            align: 'center'
        }).setOrigin(0.5).setInteractive();

        snakeButton.on('pointerdown', () => {
            this.scene.start('SnakeGame');
        });

        snakeButton.on('pointerover', () => snakeButton.setStyle({ fill: '#AAFFAA' }));
        snakeButton.on('pointerout', () => snakeButton.setStyle({ fill: '#ffffff' }));
    }
}
