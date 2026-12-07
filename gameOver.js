
export default class GameOverScreen {

    constructor(overCatImg, gameOverSkyImg) {
        this.overCatImg = overCatImg;
        this.gameOverSkyImg = gameOverSkyImg;
    }

    draw() {
        background(this.gameOverSkyImg);

        textAlign (CENTER, CENTER);

        fill("white");
        strokeWeight(5);
        stroke("black");
        rect(50, 210, 400, 70);

       // Game Over text
     fill(199, 10, 10);
     textSize(70);
     textFont("Minecraft");
     strokeWeight(10);
     stroke(110, 10, 10);
     textAlign(CENTER, CENTER);
     text("Game Over", width / 2, 150);

       // Try again text
     textSize(40);
     textFont("Minecraft");
     fill("black");
     noStroke();
     textAlign(CENTER, CENTER);
     text("Click to try again", width / 2, 245);

        image(this.overCatImg, 150, 300, 170, 170);
    }
}
