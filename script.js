let mySound;
let counter = 0;
let x;
let playing = false;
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
  //counter += 2;
  //console.log(counter);
  if (playing) {
    console.log('ye')
    x.playbackRate = random(.1, 4) ;
  }
}
function playAudio() {
  x.play();
  playing = true;
}