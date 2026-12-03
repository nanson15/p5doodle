let x = 200;
let y = 100;
let velocity = 0;
let gravity = 0.5;
let jumpPower = -12;
let playerSize= 50;
let player;
let catImg;

let platforms = [
  new Platform(100, 220, 100, 50),
  new BreakingPlatform(220, 300, 100, 50),
  new Platform(340, 270, 100, 50),
]; 

import Platform from "./platform.js";
import BreakingPlatform from "./breakingplatform.js";


function preLoad(){
  img = loadImage("cat.png");
}
function setup() {
  createCanvas(500, 500);
  
}


function draw() {
  background(90,150,200);
  
   for (const platform of platforms) {
    platform.draw();
    platform.checkCollision(player);
  }
  player.update();
  player.move();

  
}

