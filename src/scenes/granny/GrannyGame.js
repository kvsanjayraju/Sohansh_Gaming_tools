import Phaser from 'phaser';

export default class GrannyGame extends Phaser.Scene {
    constructor() {
        super('GrannyGame');
        this.pranksCompleted = 0;
        this.totalPranks = 5;
        this.isGameOver = false;
        this.grannySpeed = 100;
        this.playerSpeed = 200;
    }

    create() {
        this.isGameOver = false;
        this.pranksCompleted = 0;

        // 1. Create Map (Simple Room Layout)
        this.createMap();

        // 2. Create Player
        this.player = this.physics.add.sprite(100, 100, 'kid');
        this.player.setCollideWorldBounds(true);

        // 3. Create Granny
        this.granny = this.physics.add.sprite(600, 500, 'granny');
        this.granny.setCollideWorldBounds(true);
        this.granny.state = 'IDLE'; // IDLE, CHASE
        this.granny.timeToNextMove = 0;

        // 4. Create Pranks
        this.pranks = this.physics.add.staticGroup();
        this.createPrankLocations();

        // 5. Collisions
        this.physics.add.collider(this.player, this.walls);
        this.physics.add.collider(this.granny, this.walls);

        // Overlap for pranks
        this.physics.add.overlap(this.player, this.pranks, this.handlePrankOverlap, null, this);

        // Overlap/Collider for Granny catching player
        this.physics.add.overlap(this.player, this.granny, this.handleGrannyCatch, null, this);

        // 6. Controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            space: Phaser.Input.Keyboard.KeyCodes.SPACE
        });

        // 7. UI
        this.scoreText = this.add.text(16, 16, `Pranks: 0/${this.totalPranks}`, { fontSize: '32px', fill: '#000' });
        this.statusText = this.add.text(16, 50, 'Granny is knitting...', { fontSize: '24px', fill: '#000' });

        // Camera follow
        this.cameras.main.startFollow(this.player, true, 0.05, 0.05);
        this.cameras.main.setBounds(0, 0, 1600, 1200); // Larger world
        this.physics.world.setBounds(0, 0, 1600, 1200);
    }

    createMap() {
        // Create a simple floor
        this.add.tileSprite(800, 600, 1600, 1200, 'floor');

        // Create Walls
        this.walls = this.physics.add.staticGroup();

        // Outer walls
        this.walls.create(800, 10, 'wall').setScale(50, 1).refreshBody(); // Top
        this.walls.create(800, 1190, 'wall').setScale(50, 1).refreshBody(); // Bottom
        this.walls.create(10, 600, 'wall').setScale(1, 40).refreshBody(); // Left
        this.walls.create(1590, 600, 'wall').setScale(1, 40).refreshBody(); // Right

        // Inner walls (Rooms)
        this.walls.create(400, 400, 'wall').setScale(1, 10).refreshBody();
        this.walls.create(600, 400, 'wall').setScale(10, 1).refreshBody();
        this.walls.create(1200, 800, 'wall').setScale(1, 15).refreshBody();
    }

    createPrankLocations() {
        // Randomly place pranks or fixed locations
        const locations = [
            { x: 300, y: 300 },
            { x: 1400, y: 200 },
            { x: 200, y: 1000 },
            { x: 1300, y: 1000 },
            { x: 800, y: 600 }
        ];

        locations.forEach(loc => {
            this.pranks.create(loc.x, loc.y, 'prank');
        });
    }

    update(time, delta) {
        if (this.isGameOver) return;

        this.handlePlayerMovement();
        this.handleGrannyAI(time);
        this.updateUI();
    }

    handlePlayerMovement() {
        this.player.setVelocity(0);

        let velocityX = 0;
        let velocityY = 0;

        if (this.cursors.left.isDown || this.wasd.left.isDown) {
            velocityX = -this.playerSpeed;
        } else if (this.cursors.right.isDown || this.wasd.right.isDown) {
            velocityX = this.playerSpeed;
        }

        if (this.cursors.up.isDown || this.wasd.up.isDown) {
            velocityY = -this.playerSpeed;
        } else if (this.cursors.down.isDown || this.wasd.down.isDown) {
            velocityY = this.playerSpeed;
        }

        // Normalize velocity for diagonal movement
        if (velocityX !== 0 && velocityY !== 0) {
            velocityX *= 0.707;
            velocityY *= 0.707;
        }

        this.player.setVelocity(velocityX, velocityY);
    }

    handleGrannyAI(time) {
        const dist = Phaser.Math.Distance.Between(this.granny.x, this.granny.y, this.player.x, this.player.y);

        // State Transitions
        if (this.granny.state === 'IDLE') {
            if (dist < 200) {
               // Too close, Granny gets suspicious but maybe doesn't chase immediately unless pranked?
               // For simplicity, if close, she might start following slowly
            }

            // Random Patrol
            if (time > this.granny.timeToNextMove) {
                const tx = Phaser.Math.Between(100, 1500);
                const ty = Phaser.Math.Between(100, 1100);
                this.physics.moveTo(this.granny, tx, ty, 50);
                this.granny.timeToNextMove = time + 4000;
            }

            // Stop if reached destination (simple check)
            if (this.granny.body.speed > 0 && Phaser.Math.Distance.Between(this.granny.x, this.granny.y, this.granny.body.newVelocity.x, this.granny.body.newVelocity.y) < 10) { // Not quite right, but keeps her moving
                // This logic is a bit weak for patrol, let's just let her wander
            }

        } else if (this.granny.state === 'CHASE') {
            this.physics.moveToObject(this.granny, this.player, this.grannySpeed);
            // If player gets far away, Granny gives up?
            if (dist > 500) {
                this.granny.state = 'IDLE';
                this.granny.setVelocity(0);
                this.statusText.setText("Granny lost you...");
                this.granny.timeToNextMove = time + 2000;
            }
        }
    }

    handlePrankOverlap(player, prank) {
        if (Phaser.Input.Keyboard.JustDown(this.wasd.space) || this.cursors.space?.isDown) {
            // Check if we handle space differently (cursors doesn't usually have space by default unless added)
            // But we can just use a generic check
        }

        // Show prompt
        // For prototype, just touching it triggers it if we press space
        // Actually, let's make it automatic for simplicity or require space

        // Let's rely on spacebar to trigger
        if (this.wasd.space.isDown) {
            prank.disableBody(true, true); // Remove the prank object
            this.pranksCompleted++;
            this.scoreText.setText(`Pranks: ${this.pranksCompleted}/${this.totalPranks}`);

            // Trigger Chase
            this.granny.state = 'CHASE';
            this.statusText.setText("Granny is chasing you!");
            this.grannySpeed += 20; // She gets faster!

            if (this.pranksCompleted >= this.totalPranks) {
                this.winGame();
            }
        }
    }

    handleGrannyCatch(player, granny) {
        if (this.isGameOver) return;
        this.isGameOver = true;
        this.physics.pause();
        this.statusText.setText("Caught!");

        this.time.delayedCall(1000, () => {
            this.scene.start('GrannyGameOver', { result: 'lost', score: this.pranksCompleted });
        });
    }

    winGame() {
        this.isGameOver = true;
        this.physics.pause();
        this.statusText.setText("All Pranks Done!");

        this.time.delayedCall(1000, () => {
            this.scene.start('GrannyGameOver', { result: 'won', score: this.pranksCompleted });
        });
    }

    updateUI() {
        // Keep UI relative to camera
        this.scoreText.setPosition(this.cameras.main.worldView.x + 16, this.cameras.main.worldView.y + 16);
        this.statusText.setPosition(this.cameras.main.worldView.x + 16, this.cameras.main.worldView.y + 50);
    }
}
