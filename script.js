let x;
let fr;
let b;
x = document.getElementById("myAudio");
b = document.getElementById("colorBlock");

//checks to see if the audio player is playing or not :)
function isPlaying(audelem) { 
  return !audelem.paused; 
}

function setup() {
  noCanvas();
  frameRate(1);
  
  
}

function draw () {
  if (isPlaying(x)) {
    let rando = random(0, 99);
    x.playbackRate = map(rando, 0, 99, .1, 4);
    b.style.backgroundColor = "rgb(255," + (255 - map(rando, 0, 99, 0, 255)) +", 255)";
    b.style.backgrooundColor = "rgb(" + rando + ", 0, 0)"
  }
}