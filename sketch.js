// The Pokémon Center Healing Room
// MMP 100 Programming Assignment
// This sketch uses p5.js shapes, color, text, mouse interaction,
// key interaction, and custom variables.

// Custom variables
let healingPower = 20;
let orbSize = 75;
let message = "Move the mouse. Click to heal. Press any key to reset.";

function setup() {
  createCanvas(900, 550);
}

function draw() {
  // Soft nighttime clinic background
  background(185, 205, 235);

  drawRoom();
  drawHealingMachine();
  drawPokemonPatient();
  drawHealingLight(mouseX, mouseY);
  drawSparkles();
  drawTextInfo();

  // limit healing power
  if (healingPower > 180) {
    healingPower = 180;
  }
}

function drawRoom() {
  noStroke();

  // upper wall
  fill(210, 225, 245);
  rect(0, 0, width, 350);

  // red accent stripe near ceiling
  fill(220, 70, 85);
  rect(0, 0, width, 32);

  // lower wall trim
  fill(190, 205, 230);
  rect(0, 320, width, 30);

  // floor
  fill(225, 230, 240);
  rect(0, 350, width, 200);

  // floor tile lines
  stroke(205, 210, 220);
  strokeWeight(1);
  for (let x = 0; x < width; x += 60) {
    line(x, 350, x, height);
  }
  for (let y = 350; y < height; y += 40) {
    line(0, y, width, y);
  }

  // left window
  noStroke();
  fill(155, 180, 215);
  rect(40, 70, 180, 110, 12);
  fill(35, 55, 95);
  rect(55, 85, 150, 80, 8);

  // moon
  fill(245, 240, 210);
  ellipse(170, 110, 32, 32);

  // stars
  fill(255);
  ellipse(90, 105, 3, 3);
  ellipse(125, 130, 2, 2);
  ellipse(150, 95, 2, 2);

  // Poké Ball wall emblem
  drawPokeballEmblem(735, 125, 95);

  // healing room sign
  fill(255);
  stroke(170, 180, 200);
  strokeWeight(2);
  rect(315, 55, 270, 55, 12);
  noStroke();
  fill(220, 70, 85);
  textAlign(CENTER, CENTER);
  textSize(26);
  text("POKÉMON CENTER", 450, 82);

  // side counter on right
  fill(240, 243, 248);
  rect(680, 230, 170, 80, 12);
  fill(160, 190, 220);
  rect(700, 250, 55, 18, 5);
  rect(770, 250, 55, 18, 5);

  // little plant for decoration
  fill(120, 180, 130);
  ellipse(820, 210, 24, 24);
  ellipse(835, 198, 24, 24);
  fill(180, 140, 100);
  rect(818, 214, 18, 20, 4);
}

function drawPokeballEmblem(x, y, size) {
  stroke(60);
  strokeWeight(2);

  // top half
  fill(220, 70, 85);
  arc(x, y, size, size, PI, 0);

  // bottom half
  fill(255);
  arc(x, y, size, size, 0, PI);

  // center line
  line(x - size / 2, y, x + size / 2, y);

  // center circle
  fill(255);
  ellipse(x, y, 24, 24);
  fill(80);
  ellipse(x, y, 10, 10);
}

function drawHealingMachine() {
  noStroke();

  // machine glow behind orb
  fill(100, 210, 255, 35);
  ellipse(450, 210, orbSize + healingPower + 130, orbSize + healingPower + 130);

  fill(100, 210, 255, 60);
  ellipse(450, 210, orbSize + healingPower + 70, orbSize + healingPower + 70);

  // machine base
  fill(235, 240, 248);
  rect(330, 230, 240, 120, 22);

  // machine top screen
  fill(70, 100, 145);
  rect(375, 250, 150, 50, 10);

  // screen text
  fill(140, 255, 210);
  textAlign(CENTER, CENTER);
  textSize(16);
  text("REST MODE", 450, 275);

  // healing orb
  fill(210, 245, 255);
  ellipse(450, 195, orbSize, orbSize);

  fill(175, 235, 255, 110);
  ellipse(450, 195, orbSize + 25, orbSize + 25);

  // buttons
  fill(255, 80, 100);
  ellipse(380, 320, 26, 26);

  fill(90, 220, 120);
  ellipse(425, 320, 26, 26);

  fill(90, 145, 255);
  ellipse(470, 320, 26, 26);

  fill(255, 210, 80);
  ellipse(515, 320, 26, 26);

  // platform
  fill(210, 218, 230);
  rect(310, 350, 280, 20, 8);
}

function drawPokemonPatient() {
  // small bed on the left side
  noStroke();
  fill(220, 228, 240);
  rect(85, 255, 180, 70, 15);

  fill(245);
  rect(90, 262, 50, 28, 10); // pillow

  fill(150, 195, 235);
  rect(120, 278, 130, 35, 10); // blanket

  // Pikachu-like patient body
  fill(245, 215, 70);
  ellipse(175, 270, 65, 50); // head
  ellipse(175, 300, 75, 45); // body

  // ears
  triangle(148, 240, 158, 205, 170, 248);
  triangle(182, 248, 194, 205, 202, 242);

  fill(50);
  triangle(154, 217, 158, 205, 162, 220);
  triangle(188, 220, 194, 205, 197, 218);

  // cheeks get brighter with healing
  fill(255, 90, 90, 120 + healingPower / 2);
  ellipse(153, 273, 12, 12);
  ellipse(197, 273, 12, 12);

  // eyes: tired at low healing, open at high healing
  stroke(40);
  strokeWeight(2);
  if (healingPower < 100) {
    line(160, 265, 168, 265);
    line(182, 265, 190, 265);
  } else {
    fill(40);
    ellipse(164, 265, 6, 6);
    ellipse(186, 265, 6, 6);
  }

  // mouth
  noFill();
  stroke(60);
  arc(175, 282, 15, 10, 0, PI);

  // little tail
  noStroke();
  fill(245, 215, 70);
  quad(210, 300, 228, 288, 222, 309, 240, 300);
  quad(222, 309, 240, 300, 230, 320, 215, 315);

  // floating text bubble
  fill(255);
  stroke(180);
  strokeWeight(1);
  rect(105, 215, 95, 30, 10);
  noStroke();
  fill(70);
  textSize(14);
  textAlign(CENTER, CENTER);
  if (healingPower < 100) {
    text("...so tired...", 152, 230);
  } else {
    text("feeling better!", 152, 230);
  }
}

function drawHealingLight(x, y) {
  // glow follows mouse
  noStroke();
  fill(100, 220, 255, 40);
  ellipse(x, y, healingPower + 70, healingPower + 70);

  fill(150, 240, 255, 95);
  ellipse(x, y, healingPower + 30, healingPower + 30);

  fill(255);
  ellipse(x, y, 16, 16);
}

function drawSparkles() {
  // sparkles become stronger as healing power increases
  if (healingPower > 40) {
    for (let i = 0; i < 6; i++) {
      let angle = frameCount * 0.02 + i;
      let sx = 450 + cos(angle + i) * (60 + i * 10);
      let sy = 195 + sin(angle + i) * (40 + i * 8);

      stroke(255, 255, 255, 200);
      strokeWeight(2);
      line(sx - 4, sy, sx + 4, sy);
      line(sx, sy - 4, sx, sy + 4);
    }
  }
}

function drawTextInfo() {
  noStroke();
  fill(35, 45, 70);
  rect(0, 445, width, 105);

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(28);
  text("The Pokémon Center Healing Room", width / 2, 475);

  textSize(17);
  text(message, width / 2, 505);

  textSize(15);
  text("Healing Power: " + healingPower, width / 2, 530);
}

function mousePressed() {
  // Increase healing power when the mouse is clicked
  healingPower = healingPower + 20;
  orbSize = orbSize + 2;
  message = "Healing energy increased.";
}

function keyPressed() {
  // Reset when any key is pressed
  healingPower = 20;
  orbSize = 75;
  message = "Move the mouse. Click to heal. Press any key to reset.";
}