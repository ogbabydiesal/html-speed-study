let mySound;
let counter = 0;
let x = document.getElementById("myAudio");

function setup() {
  frameRate(1);
  let cnv = createCanvas(100, 100);
  cnv.parent('p5');
  //cnv.mousePressed(canvasPressed);
  background(220);
  
  text('tap here to play', 10, 20);
  
}

function draw () {
  counter += 1;
  console.log(counter);
}
function playAudio() {
  // playing a sound file on a user gesture
  // is equivalent to `userStartAudio()`
  //mySound.play();
  x.play();
  console.log('haha')
}