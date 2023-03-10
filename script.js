let mySound;
let counter = 0;
let x;

function setup() {
  frameRate(10);
  let cnv = createCanvas(200, 100);
  cnv.parent('p5');
  //cnv.mousePressed(canvasPressed);
  background(220);
  x = document.getElementById("myAudio");
  text('tap here to play', 10, 20);
  
}

function draw () {
  counter += 2;
  console.log(counter);
}
function playAudio() {
  x.play();
  let haha = 
  x.playbackRate = 
  
  console.log(x)
}