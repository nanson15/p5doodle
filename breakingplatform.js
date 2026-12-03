import Platform from "./platform.js";

export default class BreakingPlatform extends Platform {
  constructor(x, y, width, height) {
    super(x, y, width, height);
    this.isBroken = false;
  }

  draw() {
    if(!this.isBroken){
      stroke(2);
    fill("yellow");
    rect(this.xPos, this.yPos, this.width, this.height);
    }
  }
  checkCollision(player){
    if (
      !this.isBroken && player.x + player.width > this.xPos &&
      player.x < this.xPos + this.width && 
      player.y + player.height >= this.yPos &&
      player.y + player.height <= this.yPos + this.height &&
      player.velocty > 0
      
    ) {
      player.y = this.yPos - player.height;
      player.velocity = player.jumpPower;
      this.isBroekn = true;
    }
  }
}
