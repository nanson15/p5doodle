///imports
import Platform from "./platform.js";
import BreakingPlatform from "./breakingplatform.js";
import MovingPlatform from "./movingplatform.js";
import cat from "./trying.js";
import startingScreen from "./start.js";

/// variables
let player;
let catImg;
let smollCatImg;
let nightSkyImg;
let gameSkyImg;


let platforms = [ /// platforms 
  new Platform(10, 220, 100, 25),
  new BreakingPlatform(220, 300, 100, 25),
  new MovingPlatform(220, 350, 100, 25),
  new Platform(100, 400, 100, 25),
];

 ///load all images 
function preload() {   
  catImg = loadImage("cat.png"); 
  smollCatImg = loadImage ("smollCat.png");
  nightSkyImg = loadImage ("nightSky.jpeg");
  controlImg = loadImage ("controls.png");
  gameSkyImg = loadImage ("gameSky.jpeg");
}


///cat and player
function setup() { 
  createCanvas(500, 500);

  startScreen = new startingScreen (nightSkyImg, controlImg);

  player = new cat(25, 50, catImg, smollCatImg);

} 

function draw() {

  background (gameSkyImg);

  for (const platform of platforms) {
  platform.draw();
  platform.checkCollision(player);

  if (platform.bounce) {
    platform.bounce();
  }
 }
 

  player.draw();

  startScreen.draw ();
  if (keyIsPressed && key === " ") {
  }

 }
