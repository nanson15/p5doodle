import Platform from "./platform.js";
import BreakingPlatform from "./breakingplatform.js";
import MovingPlatform from "./movingplatform.js";
import cat from "./trying.js";
import StartScreen from "./strartScreen.js";

/// variables
let player;
let catImg;
let smollCatImg;
let nightSkyImg;
let startScreen;
let gameState = "start";


let platforms = [ /// platforms 
  new Platform(10, 220, 100, 25),
  new BreakingPlatform(220, 300, 100, 25),
  new MovingPlatform(220, 350, 100, 25),
  new Platform(100, 400, 100, 25),
];

 
function preload() {   /// preload images 
  catImg = loadImage("cat.png"); 
  smollCatImg = loadImage ("smollCat.png");
  nightSkyImg = loadImage ("nightSky.jpeg");
  controlImg = loadImage ("controls.png");
}

function setup() { /// cat and player
  createCanvas(500, 500);
  player = new cat(25, 50, catImg, smollCatImg);

  startScreen = new startScreen (nightSkyImg, controlImg);

} 



function draw() {
  
  if (gameState === "start") {
    startScreen.draw ();
  }
  else if (gameState === "game") {

  



  background (nightSkyImg);

  for (const platform of platforms) {
  platform.draw();
  platform.checkCollision(player);

  if (platform.bounce) {
    platform.bounce();
  }
}

  player.draw();
}
}

function mousePressed() {

  if (gameState === "start" && startScreen.clicked()) {
    gameState = "game";
  }

}
