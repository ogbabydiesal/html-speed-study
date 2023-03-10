let mySound;
let counter = 0;
var x = document.getElementById("myAudio");
function preload() {
  soundFormats('mp3');
  mySound = loadSound('https://cdn.glitch.global/504eb520-6acd-4824-8b80-5dfcd2da2dd3/elJefe.mp3?v=1678139208124');
}

function setup() {
  frameRate(1);
  let cnv = createCanvas(100, 100);
  cnv.parent('p5');
  cnv.mousePressed(canvasPressed);
  background(220);
  
  text('tap here to play', 10, 20);
  
}

function draw () {
  counter += 1;
  console.log(counter);
}
function canvasPressed() {
  // playing a sound file on a user gesture
  // is equivalent to `userStartAudio()`
  //mySound.play();
  console.log('haha')
}