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
    x.playbackRate = random(.1, 4);
    console.log("rgb(" + random(0,255) + ", 191, 255)");
    b.style.backgroundColor = "rgb(255," + random(0,255) +", 255)";
    
  }
}

//not using
function playAudio() {
  x.play();
  playing = true;
}