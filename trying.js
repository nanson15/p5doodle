let img;

function preload () {
    img = loadImage ("cat.png");
}

function draw () {
    image (this.img, this.x,this.y, 100,100);
}

export default class cat {
    constructor (p1x,p1y, img) {
        this.x = p1x;
        this.y = p1y;
        this.img = img;

        this.velocity = 0;
        this.gravity = 1.5;
        this.jumpPower = -15;
        
        this.width = 100;
        this.height = 100;

    }
    
    draw () {
        this.velocity += this.gravity; // gravity
        this.y += this.velocity;

       if (this.y + this.height > height) {
      this.y = height - this.height;
      this.velocity = this.jumpPower;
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

        image (this.img, this.x,this.y,this.width,this.height);
    }
}