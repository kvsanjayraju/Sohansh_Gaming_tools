import Phaser from 'phaser';

export default class GrannyGameOver extends Phaser.Scene {
    constructor() {
        super('GrannyGameOver');
    }

    init(data) {
        this.result = data.result || 'lost'; // 'won' or 'lost'
        this.score = data.score || 0;
    }

    create() {
        const { width, height } = this.scale;

        const message = this.result === 'won' ? 'You Escaped!' : 'Granny Caught You!';
        const color = this.result === 'won' ? '#00ff00' : '#ff0000';

        this.add.text(width / 2, height / 3, message, {
            fontFamily: 'Arial',
            fontSize: '64px',
            color: color,
            stroke: '#000000',
            strokeThickness: 6,
            align: 'center'
        }).setOrigin(0.5);

        this.add.text(width / 2, height / 2, `Pranks Completed: ${this.score}`, {
            fontFamily: 'Arial',
            fontSize: '32px',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4,
            align: 'center'
        }).setOrigin(0.5);

        const restartButton = this.add.text(width / 2, height * 0.7, 'Play Again', {
            fontFamily: 'Arial',
            fontSize: '48px',
            color: '#ffffff',
            backgroundColor: '#000000',
            padding: { x: 20, y: 10 },
            align: 'center'
        }).setOrigin(0.5).setInteractive();

        restartButton.on('pointerdown', () => {
            this.scene.start('GrannyGame');
        });

        const menuButton = this.add.text(width / 2, height * 0.85, 'Main Menu', {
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
    }
}
