import Platform from "./platform.js";

export default class BreakingPlatform extends Platform {
  constructor(x, y, width, height) {
    super(x, y, width, height);
    this.isBroken = false;
  }

  draw() {
    if (!this.isBroken) {
      strokeWeight(2);
      fill("blue");
      rect(this.xPos, this.yPos, this.width, this.height);
    }
  }

  checkCollision(player) {
    if (
      !this.isBroken &&
      player.x + player.width > this.xPos &&
      player.x < this.xPos + this.width &&
      player.y + player.height >= this.yPos &&
      player.y + player.height <= this.yPos + this.height &&
      player.velocity > 0
    ) {
      player.y = this.yPos - player.height;
      player.velocity = 0;
      player.onGround = true;
      this.isBroken = true; // Breaks the yellow platform
      player.score += 1;
    }
  }
}