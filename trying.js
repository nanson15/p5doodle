export default class cat {
  constructor(p1x, p1y, img, downImg) {
    this.x = p1x;
    this.y = p1y;
    this.img = img;
    this.downImg = downImg;

    this.velocity = 0;
    this.gravity = 0.6;
    this.jumpPower = -17;
    this.onGround = false;
    this.direction = 1; // 1 for right, -1 for left
    this.score = 0;


    this.width = 60;
    this.height = 50;
  }

  draw() {

    if (this.onGround) {
    this.velocity = this.jumpPower;
    this.onGround = false;
   }

    if (keyIsDown(DOWN_ARROW)) {
      this.width = 60;
      this.height = 35; 
    } else {
      this.width = 60;
      this.height = 50;
    }

    this.onGround = false;

    this.velocity += this.gravity;
    this.y += this.velocity;

 
    if (this.y + this.height > height) {
      this.y = height - this.height;
      this.velocity = 0;
      this.onGround = true;
    }

    if (keyIsDown(RIGHT_ARROW)) {
      this.x += 5;
      this.direction = 1;

    }
    if (keyIsDown(LEFT_ARROW)) {
      this.x -= 5;
      this.direction = -1;
    }
    
   push();

   if (this.direction === 1) {
   translate(this.x + this.width, this.y);
   scale(-1, 1);
   }  else {
   translate(this.x, this.y);
   }

   if (keyIsDown(DOWN_ARROW)) {
    image(this.downImg, 0, 0, this.width, this.height);
   } else {
     image(this.img, 0, 0, this.width, this.height);
   }

   pop();
 } 
}