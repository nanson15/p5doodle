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
    // 1. Jump ONLY when pressing UP_ARROW while standing on ground or a platform
    if (keyIsDown(UP_ARROW) && this.onGround) {
      this.velocity = this.jumpPower;
    }

    // Reset onGround so walking off a platform lets the cat fall
    this.onGround = false;

    // 2. Gravity
    this.velocity += this.gravity;
    this.y += this.velocity;

    // 3. Stand on the bottom of the canvas instead of bouncing forever
    if (this.y + this.height > height) {
      this.y = height - this.height;
      this.velocity = 0;
      this.onGround = true;
    }

    // 4. Left and right movement
    if (keyIsDown(RIGHT_ARROW)) {
      this.x += 5;

    }
    if (keyIsDown(LEFT_ARROW)) {
      this.x -= 5;
    }

    push();

    if (keyIsDown(RIGHT_ARROW)) {
    translate(this.x + this.width, this.y);
    scale(-1, 1);
    } else {
    translate(this.x, this.y);
    }

   image(this.img, 0, 0, this.width, this.height);

   pop();
 } 
}