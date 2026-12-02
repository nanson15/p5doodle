
export default class Platform {
   constructor(x, y, width, height) {
    this.xPos = x;
    this.yPos = y;
    this.width = width;
    this.height = height;
  }

  draw() {
    strokeWeight(2);
    fill("blue");
    rect(this.xPos, this.yPos, this.width, this.height);
  }

  move(){
    this.xPos -= 1;
  }
}

