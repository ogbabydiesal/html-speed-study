let x;
let fr;
let b;

//checks to see if the audio player is playing or not :)
function isPlaying(audelem) { 
  return !audelem.paused; 
}

function setup() {
  noCanvas();
  frameRate(1);
  x = document.getElementById("myAudio");
  b = document.getElementById("colorBlock");
  fr = random(1, 10);
}

function draw () {
  if (isPlaying(x)) {
    let rando = random(0, 99);
    x.playbackRate = Math.pow(2, map(rando, 0, 99, -3, 3));
    console.log(x.playbackRate);
    b.style.backgroundColor = "rgb(255," + (255 - map(rando, 0, 99, 0, 255)) +", 255)";    
  }
}