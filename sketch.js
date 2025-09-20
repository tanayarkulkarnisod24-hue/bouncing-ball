// Create global variables for ball position, ball properties
let x;        // x position of the ball
let y;        // y position of the ball
let xSpeed;   // horizontal velocity
let ySpeed;   // vertical velocity
let ballSize; // size (diameter) of the ball

function setup() {
  // set up everything that doesn't change
  createCanvas(600, 600);
  ballSize = 70;
  x = width / 2;
  y = height / 2;
  xSpeed = 4;
  ySpeed = 3;
}

function draw() {
  background("black");
  fill("#A47CEB")

  // create a ball on a screen
  ellipse(x, y, ballSize, ballSize);

  // move a ball continuously until it reaches the boundary of a screen
  x += xSpeed;
  y += ySpeed;

  if (x > width - ballSize / 2 || x < ballSize / 2) {
    xSpeed = -xSpeed;
  }
  if (y > height - ballSize / 2 || y < ballSize / 2) {
        ySpeed = -ySpeed;
  }
}