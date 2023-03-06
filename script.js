let mySound;
let elt = document.querySelector('content_1');


function preload() {
  soundFormats('mp3');
  mySound = loadSound('https://cdn.glitch.global/504eb520-6acd-4824-8b80-5dfcd2da2dd3/elJefe.mp3?v=1678139208124');
}

function setup() {
  let cnv = createCanvas(100, 100);
  cnv.parent('content_1');
  cnv.mousePressed(canvasPressed);
  background(220);
  
  text('tap here to play', 10, 20);
  
}

function canvasPressed() {
  // playing a sound file on a user gesture
  // is equivalent to `userStartAudio()`
  mySound.play();
}