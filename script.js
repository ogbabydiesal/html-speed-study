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
    //let rando = random(0, 99);
    let rando = (Math.random() * 3.9) + .1; //chooses a random number between .1 and 4.0
    x.playbackRate = rando;
    if (x.playbackRate > 2) {
      b.style.backgroundColor = "red";
    }
    else {
      b.style.backgroundColor = "blue"
    }
  }
}