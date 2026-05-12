let mic;

function setup() {
  createCanvas(windowWidth, windowHeight  );
  mic = new p5.AudioIn();
  mic.start();
}

function draw() {
  background(220);
  let vol = mic.getLevel() * 100000000;
  let diameter = vol * width;
  console.log(vol);
  fill(255, 0, 0);
  ellipse(width / 2, height / 2, diameter, diameter);
}