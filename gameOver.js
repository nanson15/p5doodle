
let overCatImg;
let gameOverSkyImg;

function preload () {
    overCatImg = loadImage ("deadCat.png");
    gameOverSkyImg = loadImage ("gameOverSky.jpeg");
}

function setup () {
    
createCanvas(500, 500);
}

function draw () {
    background (gameOverSkyImg);

    fill ("white");
    strokeWeight (5);
    stroke ("black");
    rect (50,210,400,70);
    

    fill (199,10,10);
    textSize (70);
    textFont ("Minecraft");
    strokeWeight (10);
    stroke (110,10,10);
    text("Game Over", 60, 150);

    textSize (40);
    textFont ("Minecraft");
    fill ("black");
    noStroke ();
    text ("Click to try again", 90,260);

    image (overCatImg,150,300,170,170);

}
