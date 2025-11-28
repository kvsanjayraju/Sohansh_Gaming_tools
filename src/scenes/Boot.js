import Phaser from 'phaser';

export default class Boot extends Phaser.Scene {
    constructor() {
        super('Boot');
    }

    preload() {
        // Load any initial assets required for the Preloader (e.g., loading bar)
    }

    create() {
        this.scene.start('Preloader');
    }
}
