
let skyImg;
let controlImg;
let gameState = "start";

function preload() {
    skyImgmg = loadImage("nightSky.jpeg");
    controlImg = loadImage ("controls.png");
}

    
function setup() {
    createCanvas(500, 500);
}

function startScreen () {

    background(0);
    image(img, 0, 0, 500, 900);
    strokeWeight (5);
    stroke (0,0,0);
    fill (255, 255, 255);
     if (mouseIsPressed && mouseX > 100 && mouseX < 400 && mouseY > 210 && mouseY < 260) {
       fill (0,255,0);
    }
    rect (100,210,300,50);

    fill (0);
    noStroke();
    textSize (40);
    textFont ("Minecraft");
    textAlign (CENTER);
    text ("Click to Start", 250, 250);

    fill (255, 165,50);
    textSize (70);
    strokeWeight (10);
    stroke (240, 100, 10);
    textFont ("Minecraft");
    textAlign (CENTER);
    text ("Midnight Cat", 250, 150);

    image (controlImg, 350, 400, 100, 100);
    textSize (20);
    textFont ("Minecraft");
    textAlign (CENTER);
    fill (255, 255, 255);
    noStroke();
    text ("Controls", 80, 460);

    textSize (15);
    textFont ("Minecraft");
    textAlign (CENTER);
    fill (255, 255, 255);
    noStroke();
    text ("Use the arrow keys to move and jump", 180, 480);
}


function gameScreen() {
    image(nightSkyImg, 0, 0, 500, 500);

    for (const platform of platforms) {
        platform.draw();
        platform.checkCollision(player);

        if (platform.bounce) {
            platform.bounce();
        }
    }

    player.draw();
}

    

