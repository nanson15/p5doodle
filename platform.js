export default class Platform {
  constructor(x, y, width, height) {
    this.xPos = x;
    this.yPos = y;
    this.width = width;
    this.height = height;
    this.scored = false;
  }

  draw() {
    strokeWeight(2);
    fill("black");
    rect(this.xPos, this.yPos, this.width, this.height);
  }

  move() {
    this.xPos -= 1;
  }

  checkCollision(player) {
  if (
    player.x + player.width > this.xPos &&
    player.x < this.xPos + this.width &&
    player.y + player.height >= this.yPos &&
    player.y + player.height <= this.yPos + this.height &&
    player.velocity > 0
  ) {
    player.y = this.yPos - player.height;
    player.velocity = 0;      
    player.onGround = true;   

    if (!this.scored){
      player.score += 1;
      this.scored = true;
    }
    }
  }
}