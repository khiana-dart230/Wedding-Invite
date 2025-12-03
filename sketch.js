
let x = 30;
let speed = 5;
function setup() {
  let canvas = createCanvas(400, 50);
  canvas.parent ('myDrawing');
}

function draw() {
  background(255, 192, 203);
  
  fill(252, 255, 79);
  ellipse (x, 25, 30);
  fill (255, 192, 203);
  ellipse ( x, 25, 15);
  fill (86, 177, 252);
  ellipse (x, 10, 15);
  x = x + speed;
  if (x > 375)
    {
      speed = -speed;
    }
  if (x < 30)
    {
      speed = -speed;
    }
}

