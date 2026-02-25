const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 600 },
      debug: false,
    },
  },
  scene: {
    preload: preload,
    create: create,
    update: update,
  },
};

const game = new Phaser.Game(config);

let player;
let platforms;
let cursors;
let isDead = false;

function preload() {
  this.load.image("sky", "draw.jpeg");
  this.load.image("left", "birdleft.png");
  this.load.image("right", "birdright.png");
  this.load.image(
    "ground",
    "https://labs.phaser.io/assets/sprites/platform.png",
  );
  this.load.audio("deadSound", "lose.mp3");
}

function create() {
  isDead = false;

  let bg = this.add.image(400, 300, "sky");
  bg.setDisplaySize(800, 600);

  platforms = this.physics.add.staticGroup();

  addPlatform(20, 138, 586, platforms);
  addPlatform(118, 196, 476, platforms);
  addPlatform(47, 92, 383, platforms);
  addPlatform(183, 210, 305, platforms);
  addPlatform(95, 181, 221, platforms);
  addPlatform(173, 235, 138, platforms);
  addPlatform(62, 102, 59, platforms);
  addPlatform(285, 374, 182, platforms);
  addPlatform(428, 541, 185, platforms);
  addPlatform(565, 703, 165, platforms);

  player = this.physics.add.sprite(80, 500, "right");
  player.setBounce(0.1);
  player.setCollideWorldBounds(true);

  this.physics.world.setBoundsCollision(true, true, true, false);

  this.physics.add.collider(player, platforms);
  cursors = this.input.keyboard.createCursorKeys();

  this.input.on("pointerdown", resumeAudio, this);
  this.input.keyboard.on("keydown", resumeAudio, this);
}

function resumeAudio() {
  if (this.sound.context.state === "suspended") {
    this.sound.context.resume();
  }
}

function addPlatform(startX, endX, y, group) {
  let width = endX - startX;
  let centerX = startX + width / 2;
  group
    .create(centerX, y, "ground")
    .setScale(width / 400, 0.3)
    .refreshBody()
    .setVisible(false);
}

function update() {
  if (this.input.activePointer.isDown) {
    console.log(
      `Clicked at -> X: ${Math.floor(this.input.activePointer.x)}, Y: ${Math.floor(this.input.activePointer.y)}`,
    );
  }

  if (isDead) return;

  if (cursors.left.isDown) {
    player.setVelocityX(-200);
    player.setTexture("left");
  } else if (cursors.right.isDown) {
    player.setVelocityX(200);
    player.setTexture("right");
  } else {
    player.setVelocityX(0);
  }

  if (cursors.up.isDown && player.body.touching.down) {
    player.setVelocityY(-400);
  }

  if (player.y > 600 && !isDead) {
    isDead = true;
    this.sound.play("deadSound");

    this.time.delayedCall(1000, () => {
      this.scene.restart();
    });
  }
}
