///imports
import Platform from "./platform.js";
import BreakingPlatform from "./breakingplatform.js";
import MovingPlatform from "./movingplatform.js";
import cat from "./trying.js";
import startingScreen from "./start.js";
import GameOverScreen from "./gameOver.js";


/// variables
let catImg;
let smollCatImg;

let nightSkyImg;
let controlImg;
let overCatImg;
let gameSkyImg;

let startScreen;
let player;
let gameOverScreen;

let gameStarted = false;
let gameOver = false;
let cameraY = 0;
let cameraSpeed = 4;
let cameraAcceleration = 0.005;
let maxCameraSpeed = 10;

let platforms = [ /// platforms 
  new Platform(10, 220, 100, 25),
  new BreakingPlatform(220, 300, 100, 25),
  new MovingPlatform(220, 350, 100, 25),
  new Platform(100, 400, 100, 25),
];

 ///load all images 
function preload() {
  catImg = loadImage("cat.png");
  smollCatImg = loadImage("smollCat.png");

  nightSkyImg = loadImage("nightSky.jpeg");
  controlImg = loadImage("control.png");

  overCatImg = loadImage("deadCat.png");

  gameSkyImg = loadImage("gameSky.jpeg");

  controlImg = loadImage ("controls.png");
}

///cat and player
function setup() { 
  createCanvas(500, 500);

  startScreen = new startingScreen (nightSkyImg, controlImg);

  player = new cat(25, 50, catImg, smollCatImg);

  gameOverScreen = new GameOverScreen (overCatImg);

}  


function generatePlatforms() {

  let highestPlatform = Math.min(
    ...platforms.map(p => p.yPos)
  );

  if (highestPlatform > cameraY - 500) {

    let x = random(0, width - 100);
    let y = highestPlatform - 100;

    let type = random(3);

    if (type < 1) {
      platforms.push(new Platform(x, y, 100, 25));

    } else if (type < 2) {
      platforms.push(new MovingPlatform(x, y, 100, 25));

    } else {
      platforms.push(new BreakingPlatform(x, y, 100, 25));
    }
  }
}     


function draw() {

  if (!gameStarted) {
    startScreen.draw();

  } else if (gameOver) {
    gameOverScreen.draw();

  } else {

    background(gameSkyImg);

    // Camera moves upwards
    cameraY -= cameraSpeed;

   if (cameraSpeed < maxCameraSpeed) {
    cameraSpeed += cameraAcceleration;
    } 

    push();

    translate(0, -cameraY);

    for (const platform of platforms) {

      platform.draw();
      platform.checkCollision(player);

      if (platform.bounce) {
        platform.bounce();
      }
    }

    generatePlatforms();

    platforms = platforms.filter(
      p => p.yPos < cameraY + height + 100
    );

    player.draw();

    pop();

    fill(255);
    noStroke();
    textFont("Minecraft");
    textSize(25);
    textAlign(LEFT, TOP);
    text("Score: " + player.score, 15, 15);

    // Check if cat falls below the screen
    if (player.y > cameraY + height) {
      gameOver = true;
    }
  }
}

function keyPressed() { /// starting screen
    if (keyCode === 32 && !gameStarted) {
        gameStarted = true;
    }
} 
 
function mousePressed() {

  if (gameOver &&
      mouseX > 50 &&
      mouseX < 450 &&
      mouseY > 210 &&
      mouseY < 280) {

    // Restart the game
    gameOver = false;
    gameStarted = true;
    score = 0;

    cameraY = 0;
    cameraSpeed = 4;

    // Create a new cat
    player = new cat(25, 50, catImg, smollCatImg);  

    // Reset the platforms
    platforms = [
      new Platform(10, 220, 100, 25),
      new BreakingPlatform(220, 300, 100, 25),
      new MovingPlatform(220, 350, 100, 25),
      new Platform(100, 400, 100, 25),
    ];
  }
}
  