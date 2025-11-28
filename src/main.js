import Phaser from 'phaser';
import Boot from './scenes/Boot.js';
import Preloader from './scenes/Preloader.js';
import GlobalMenu from './scenes/GlobalMenu.js';

// Granny Chase Scenes
import GrannyMenu from './scenes/granny/GrannyMenu.js';
import GrannyGame from './scenes/granny/GrannyGame.js';
import GrannyGameOver from './scenes/granny/GrannyGameOver.js';

// Snake Game Scenes
import SnakeGame from './scenes/snake/SnakeGame.js';
import SnakeGameOver from './scenes/snake/SnakeGameOver.js';

const config = {
    type: Phaser.AUTO,
    width: 1024,
    height: 768,
    parent: 'game-container',
    backgroundColor: '#87CEEB',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: {
        default: 'arcade',
        arcade: {
            debug: false,
            gravity: { y: 0 }
        }
    },
    scene: [
        Boot,
        Preloader,
        GlobalMenu,
        GrannyMenu,
        GrannyGame,
        GrannyGameOver,
        SnakeGame,
        SnakeGameOver
    ]
};

const game = new Phaser.Game(config);

export default game;
