
let player;

function setup() {
  createCanvas(500, 500);
  player = new ninja(100, 100);
}

export default class ninja {
  constructor (p1x,p1y) {
    // posistion
    this.x = p1x;
    this.y = p1y;
    
    //movement
    this.velocity = 0;
    this.gravity = 1.5;
    this.jumpPower = -15;
    // dimensions
    this.width = 50;
    this.height = 50;
  }

  draw() { //draws the ninja and handles movement 
    this.velocity += this.gravity; // gravity 
    this.y += this.velocity;
    if (this.y > 100) {
      this.y = 100;
      this.velocity = 0; 
    }

    if (keyIsDown (UP_ARROW) && this.y == 100) { // jump
      this.velocity = this.jumpPower;
    }

    if (keyIsDown (RIGHT_ARROW)) { // right movement 
      this.x += 5;
    }

   if (keyIsDown (LEFT_ARROW)) { // left movement
    this.x -=5;
    }

   drawBody(this.x + 100, this.y + 100);
   drawBandana(this.x, this.y);
   drawEyes(this.x, this.y);
   drawArms(this.x, this.y);

  }

  


 draw() {
 player.draw();
 }



 drawBody(x,y) { //ninja
  fill(36,36,36); //body black
  rect(this.x,y,50,50);
  rect(this.x+5,y+50,40,10);
  rect(this.x,y+60,50,70);
  rect(this.x,y+130,10,40);
  rect(this.x+40,y+130,10,40);

 }


 drawArms (x,y) {
  fill(36,36,36);
  rect(this.x+90,y+160,10,10);
  rect(this.x+80,y+160,10,50);
  rect(this.x+150,y+160,10,10);
  rect(this.x+160,y+160,10,50);
 }


 drawBandana (x,y) {
  fill(180,37,37); //bandana red
  rect(this.x+100,y+110,50,10);
  rect(this.x+90,y+110,10,10);
  rect(this.x+80,y+90,10,20);
  rect(this.x+70,y+120,20,10);
  rect(this.x+70,y+80,10,10);
  rect(this.x+60,y+110,10,10);
 }


 drawEyes (x,y) {
  fill(255,255,255); // eyes white 
  rect(this.x+120,y+120,10,10);
  rect(this.x+140,y+120,10,10);
 }

}
