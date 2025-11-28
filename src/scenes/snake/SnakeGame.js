import Phaser from 'phaser';

export default class SnakeGame extends Phaser.Scene {
    constructor() {
        super('SnakeGame');
    }

    create() {
        this.score = 0;
        this.gridSize = 32;
        this.speed = 150; // ms per move
        this.lastMoveTime = 0;

        // Setup Grid boundaries
        // 1024 / 32 = 32 cols
        // 768 / 32 = 24 rows
        // Let's use a safe area, maybe margin of 2 cells
        this.cols = Math.floor(this.scale.width / this.gridSize);
        this.rows = Math.floor(this.scale.height / this.gridSize);

        // Background - Bright cheerful grass color
        this.add.rectangle(this.scale.width/2, this.scale.height/2, this.scale.width, this.scale.height, 0x90EE90);

        // Snake State
        // Start in middle
        const startX = Math.floor(this.cols / 2);
        const startY = Math.floor(this.rows / 2);

        this.snake = [
            { x: startX, y: startY },
            { x: startX - 1, y: startY }, // Tail
            { x: startX - 2, y: startY }
        ];

        this.direction = { x: 1, y: 0 }; // Moving Right
        this.nextDirection = { x: 1, y: 0 }; // Input buffer

        // Graphics Group for Snake
        this.snakeGroup = this.add.group();

        // Food
        this.food = { x: 0, y: 0 };
        this.foodSprite = this.add.sprite(0, 0, 'snake_food').setOrigin(0);
        this.placeFood();

        // Controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D
        });

        // UI
        this.scoreText = this.add.text(20, 20, 'Score: 0', {
            font: '32px Arial',
            fill: '#006400' // Dark Green text for contrast
        });

        // Tutorial Text (fades out)
        this.tutorialText = this.add.text(this.scale.width/2, this.scale.height/2 + 100, 'Use Arrow Keys to Eat Food!', {
            font: '24px Arial',
            fill: '#FFFFFF',
            backgroundColor: '#00000055', // Semi-transparent black for readability
            padding: { x: 10, y: 5 }
        }).setOrigin(0.5);

        this.time.delayedCall(4000, () => {
            this.tweens.add({
                targets: this.tutorialText,
                alpha: 0,
                duration: 1000
            });
        });

        this.updateSnakeView();
    }

    update(time, delta) {
        // Handle Input
        this.handleInput();

        // Move Loop
        if (time >= this.lastMoveTime + this.speed) {
            this.lastMoveTime = time;
            this.move();
        }
    }

    handleInput() {
        const left = this.cursors.left.isDown || this.wasd.left.isDown;
        const right = this.cursors.right.isDown || this.wasd.right.isDown;
        const up = this.cursors.up.isDown || this.wasd.up.isDown;
        const down = this.cursors.down.isDown || this.wasd.down.isDown;

        // Prevent reversing direction
        if (left && this.direction.x !== 1) {
            this.nextDirection = { x: -1, y: 0 };
        } else if (right && this.direction.x !== -1) {
            this.nextDirection = { x: 1, y: 0 };
        } else if (up && this.direction.y !== 1) {
            this.nextDirection = { x: 0, y: -1 };
        } else if (down && this.direction.y !== -1) {
            this.nextDirection = { x: 0, y: 1 };
        }
    }

    move() {
        this.direction = this.nextDirection;

        // Calculate new head position
        const head = this.snake[0];
        const newHead = {
            x: head.x + this.direction.x,
            y: head.y + this.direction.y
        };

        // Check Collisions
        if (this.checkCollision(newHead)) {
            this.gameOver();
            return;
        }

        // Move Logic
        this.snake.unshift(newHead); // Add new head

        // Check Food
        if (newHead.x === this.food.x && newHead.y === this.food.y) {
            this.score += 10;
            this.scoreText.setText(`Score: ${this.score}`);
            this.speed = Math.max(50, this.speed - 2); // Increase speed slightly
            this.placeFood();
            // Don't pop the tail, so we grow
        } else {
            this.snake.pop(); // Remove tail
        }

        this.updateSnakeView();
    }

    checkCollision(pos) {
        // Wall Collision
        if (pos.x < 0 || pos.x >= this.cols || pos.y < 0 || pos.y >= this.rows) {
            return true;
        }

        // Self Collision
        for (let i = 0; i < this.snake.length; i++) {
            if (pos.x === this.snake[i].x && pos.y === this.snake[i].y) {
                return true;
            }
        }

        return false;
    }

    placeFood() {
        let valid = false;
        let x, y;

        while (!valid) {
            x = Phaser.Math.Between(1, this.cols - 2);
            y = Phaser.Math.Between(1, this.rows - 2);

            valid = true;
            // Ensure food doesn't spawn on snake
            for (let part of this.snake) {
                if (part.x === x && part.y === y) {
                    valid = false;
                    break;
                }
            }
        }

        this.food = { x, y };
        this.foodSprite.setPosition(x * this.gridSize, y * this.gridSize);
    }

    updateSnakeView() {
        this.snakeGroup.clear(true, true); // Clear old sprites

        this.snake.forEach((part, index) => {
            const texture = index === 0 ? 'snake_head' : 'snake_body';
            const sprite = this.add.sprite(part.x * this.gridSize, part.y * this.gridSize, texture);
            sprite.setOrigin(0);
            this.snakeGroup.add(sprite);
        });
    }

    gameOver() {
        this.scene.start('SnakeGameOver', { score: this.score });
    }
}
