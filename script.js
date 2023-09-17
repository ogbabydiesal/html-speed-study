let x;
let b;


//checks to see if the audio player is playing or not :)
//works for a video or audio player
function isPlaying(audelem) { 
  return !audelem.paused; 
}

function setup() {
  noCanvas();
  frameRate(1);
  x = document.querySelector(".myAudio");
  b = document.querySelector(".colorBlock");
  
}

function draw () {
  if (isPlaying(x)) {
    let rando = random(0, 99);
    x.playbackRate = map(rando, 0, 99, .1, 4);
    if (x.playbackRate )
  }
}