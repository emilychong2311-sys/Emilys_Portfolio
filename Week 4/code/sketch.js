/*
For this exercise, I tried using stochastic techiniques to create small animations to a graphic design. I decided to use this technique as I found the grainy quality to be very reminiscent of risograph or screen printing. I wanted to hence achieve a similar effect by playing with overlap, density, and fading. 

I used random distributions for the wavy lines, and a Gaussian distribution for the background for contrast. 

As for the circle, I found that a random distribution through -1 and 1 already had a natural bias towards the more central values around 0, causing an uneven spot in the centre. However, I wanted a more even grain, hence I applied a biased distribution away from the centre (closer to the value of 1) to calibrate it. 

For the square, I applied a random distribution to the base shape, but added a bottom left corner bias shadow over it to create an illusion of the tilt caused by the weight of the shadow. 

Finally, for the blue rectangle. I applied a bottom bias distribution to create a fade effect. 

Moving on, I could improve in making the sketch more dynamic, in which one distribution could transition into another.

Overall, I was very surprised at the effectiveness of stochastic techiniques to create visual texture and interest and I would definitely use this method for graphic design projects and many other things in the future. 
*/
function drawVerticalSunsetGradient() {
  for (let y = 0; y < height; y++) {
    let inter = map(y, 0, height, 0, 1);
    let c = lerpColor(
      color(255, 200, 210), // pastel pink (top)
      color(200, 220, 255), // soft pastel blue (bottom)
      inter
    );
    stroke(c);
    line(0, y, width, y);
  }
}

function setup() {
  createCanvas(512, 512);
  frameRate(20);
  noFill();
  drawVerticalSunsetGradient(); // background
}

function draw() {
  // Soft background noise
  stroke(230, 230, 255, 50); // very light pastel purple
  for (let i = 0; i < 150; i++) {
    let backX = randomGaussian(width/2, 150);
    let backY = randomGaussian(height/2, 150);
    point(backX, backY);
  }

  // Circle 
  stroke(255, 182, 193, 120); // pastel pink
  translate(width / 2, height / 3);
  for (let i = 0; i < 2000; i++) {
    let r = max(random(0, 1), random(0, 1)) * 80;
    let angle = random(TWO_PI);
    let x = cos(angle) * r;
    let y = sin(angle) * r;
    point(x, y);
  }
  resetMatrix();

  // Top line
  stroke(255, 230, 140, 80); // pastel yellow
  for (let i = 0; i < 300; i++) {
    let x = random(50, 460);
    let y = random(20, 50);
    point(x, y);
  }

  // Bottom line
  stroke(255, 200, 140, 80); // soft orange
  for (let i = 0; i < 1000; i++) {
    let x = random(50, 460);
    let y = random(380, 420);
    point(x, y);
  }

  // Left & right lines
  stroke(200, 160, 220, 70); // pastel purple
  for (let i = 0; i < 500; i++) {
    let leftX = random(40, 70);
    let leftY = random(50, 450);
    point(leftX, leftY);

    let rightX = random(440, 470);
    let rightY = random(50, 450);
    point(rightX, rightY);
  }

  // Square cluster
  stroke(173, 216, 230, 100); // pastel blue
  for (let i = 0; i < 2000; i++) {
    let x = random(180, 320);
    let y = random(180, 320);
    push();
    translate(width/2, height/2);
    rotate(-PI / 10);
    point(x - width/2, y - height/2);
    pop();
  }

  // Wave shapes
  push();
  stroke(255, 213, 0, 60); // pastel yellow
  translate(0, height / 2 + 10);
  let amp = 15;
  for (let i = 0; i < 2000; i++) {
    let x = random(0, width);
    let y = cos((x / width) * PI * 4) * amp + random(-5, 5);
    point(x, y);
  }
  pop();

  push();
  stroke(255, 182, 193, 50); // pastel pink
  translate(0, height / 2);
  for (let i = 0; i < 3000; i++) {
    let x = random(0, width);
    let y = cos((x / width) * PI * 4) * amp + random(-5, 5);
    point(x, y);
  }
  pop();
}

