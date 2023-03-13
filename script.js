let x;
let fr;
let b;

//checks to see if the audio player is playing or not :)
function isPlaying(audelem) { 
  return !audelem.paused; 
}

function setup() {
  frameRate(1);
  let cnv = createCanvas(1, 1);
  background(200);
  cnv.parent('colorBlock');
  x = document.getElementById("myAudio");
  b = document.getElementById("colorBlock");
  fr = random(1, 10);
}

function draw () {
  if (isPlaying(x)) {
    let rando = random(0, 99);
    x.playbackRate = map(rando, 0, 99, .1, 4);
    b.style.backgroundColor = "rgb(255," + (255 - map(rando, 0, 99, 0, 255)) +", 255)";    
  }
}