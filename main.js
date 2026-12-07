import Platform from "./platform.js";
import BreakingPlatform from "./breakingplatform.js";
import MovingPlatform from "./movingplatform.js";
import cat from "./trying.js";

let player;
let catImg;
let smollCatImg;


let platforms = [
  new Platform(10, 220, 100, 25),
  new BreakingPlatform(220, 300, 100, 25),
  new MovingPlatform(220, 350, 100, 25),
  new Platform(100, 400, 100, 25),
];

 
function preload() {
  catImg = loadImage("cat.png"); 
  smollCatImg = loadImage ("smollCat.png");

}

function setup() {
  createCanvas(500, 500);
  player = new cat(200, 50, catImg, smollCatImg);

}

function draw() {
  background(90, 150, 200);

  for (const platform of platforms) {
  platform.draw();
  platform.checkCollision(player);

  if (platform.bounce) {
    platform.bounce();
  }
}

  player.draw();
}

