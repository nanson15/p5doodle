import Platform from "./platform.js";

export default class MovingPlatform extends Platform {
  constructor(x, y, width, height) {
    super(x, y, width, height);
    this.direction = 2; 
  }

  draw() {
    strokeWeight(2);
    fill("purple");
    rect(this.xPos, this.yPos, this.width, this.height);
  }

  bounce() {
    this.xPos += this.direction;

    
    if (this.xPos <= 0 || this.xPos + this.width >= width) {
      this.direction *= -1;
    }
  }
}