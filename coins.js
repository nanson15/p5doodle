export default class Coin {
    constructor (x,y, value) {
        this.x = x;
        this.y = y;
        this.value = value;
        this.size = 25;
        this collected = false;
    }

    draw () {
        if (!this.colected) {
            fill ("gold");
            ellipse (this.x, this.y, this.size, this.size);
        }
    }

    checkCollision (player) {
        if (!this.collected &&
            dist (this.x, this.y, player.x, player.y) < 30); {
                this collected = true;
                return this.value;
            }
        return 0;
    }

}