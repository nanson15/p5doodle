export default class StartScreen {
    constructor(img, controlImg) {
        this.img = img;
        this.controlImg = controlImg;
    }

    draw() {
        background(0);
        image(this.img, 0, 0, 500, 500);

        strokeWeight(5);
        stroke(0);
        fill(255);

        if (
            mouseIsPressed &&
            mouseX > 100 && mouseX < 400 &&
            mouseY > 210 && mouseY < 260
        ) {
            fill(0, 255, 0);
        }

        rect(100, 210, 300, 50);

        fill(0);
        noStroke();
        textSize(40);
        textFont("Minecraft");
        textAlign(CENTER);
        text("Click to Start", 250, 250);

        fill(255, 165, 50);
        textSize(70);
        strokeWeight(10);
        stroke(240, 100, 10);
        text("Midnight Cat", 250, 150);

        image(this.controlImg, 350, 400, 100, 100);

        textSize(20);
        textFont("Minecraft");
        textAlign(CENTER);
        fill(255);
        noStroke();
        text("Controls", 80, 460);

        textSize(15);
        text("Use the arrow keys to move and jump", 180, 480);
    }

    clicked() {
        return (
            mouseX > 100 && mouseX < 400 &&
            mouseY > 210 && mouseY < 260
        );
    }
}