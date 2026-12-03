import Platform from "./platform.js";
import BreakingPlatform from "./breakingplatform.js";
import cat from "./trying.js";

let player;
let catImg;

let platforms = [
  new Platform(100, 220, 100, 25),
  new BreakingPlatform(220, 300, 100, 25),
  new Platform(340, 270, 100, 25),
];

function preload() {
  catImg = loadImage("cat.png");
}

function setup() {
  createCanvas(500, 500);
  player = new cat(200, 50, catImg); 
  
}


function draw() {
  background(90, 150, 200);

  for (const platform of platforms) {
    platform.draw();
    platform.checkCollision(player); 
    
  }

  player.draw(); 
  
}


