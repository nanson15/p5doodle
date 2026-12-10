
export default class startingScreen {

     constructor(nightSkyImg, controlImg) {
     this.nightSkyImg = nightSkyImg;
     this.controlImg = controlImg;


     }

     draw() {

        background(0);

        image(this.nightSkyImg, 0, 0, 500, 900);

        strokeWeight(5);
        stroke(0);
        fill(255);

        rect(75, 215, 350, 50);

        fill(0);
        noStroke();
        textSize(30);
        textFont("Minecraft");
        textAlign(CENTER);
        text("Press 'SPACE' to start!", 250, 250);

        fill(255, 165, 50);
        textSize(70);
        strokeWeight(10);
        stroke(240, 100, 10);
        text("Midnight Cat", 250, 150);

        image(this.controlImg, 350, 400, 100, 100);

        fill (0,0,0);
        noStroke ();
        rect (25,435,310,60);

        textSize(20);
        textFont("Minecraft");
        textAlign(CENTER);
        fill(255);
        noStroke();
        text("Controls", 80, 460);

        textSize (20);
        textFont ("Minecraft");
        textAlign (CENTER);
        fill ("white");
        noStroke();
        text ("Gather points by jumping on the platforms!", 250, 300);
        

        textSize(15);
        fill (255,255,255);
        text("Use the arrow keys to move and jump!", 180, 480);
    


 }

}

    

