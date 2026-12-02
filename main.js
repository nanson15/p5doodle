let x = 200;
let y = 100;
let velocity = 0;
let gravity = 0.5;
let jumpPower = -12;
let playerSize = 50;

let platforms = [
  new Platform(100, 220, 100, 50),
  new BreakingPlatform(220, 300, 100, 50),
  new Platform(340, 270, 100, 50),
]; 

import Platform from "./platform.js";
import BreakingPlatform from "./breakingplatform.js";


let platforms = [
  new Platform(100, 220, 100, 50),
  new BreakingPlatform(220, 300, 100, 50),
  new Platform(340, 270, 100, 50),
];

function setup() {
  createCanvas(500, 500);
}

function draw() {
  background(90,150,200);
  drawPlayer (200,350);
  drawGrass (0,400);
   for (const platform of platforms) {
    platform.draw();
  }
}

function drawPlayer (x,y) { // red Square 
  fill (255,25,50);
  rect (x,y,50,50);
}

function drawGrass (x,y) { // grass
  fill (0,200,25);
  rect (x,y, 500,100);
}
