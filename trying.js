export default class cat {
  constructor(p1x, p1y, img) {
    this.x = p1x;
    this.y = p1y;
    this.img = img;

    this.velocity = 0;
    this.gravity = 0.6;
    this.jumpPower = -15;
    this.onGround = false;

    this.width = 80;
    this.height = 80;
  }

  draw() {

    if (keyIsDown(UP_ARROW) && this.onGround) {
      this.velocity = this.jumpPower;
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
    }
    if (keyIsDown(LEFT_ARROW)) {
      this.x -= 5;
    }

    image(this.img, this.x, this.y, this.width, this.height);
  }
}