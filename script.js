let x;
let fr;

//checks to see if the audio player is playing or not :)
function isPlaying(audelem) { 
  return !audelem.paused; 
}

function setup() {
  frameRate(1);
  let cnv = createCanvas(200, 200);
  background(200);
  cnv.parent('colorBlock');
  x = document.getElementById("myAudio");
  fr = random(1, 10);
}

function draw () {
  if (isPlaying(x)) {
    x.playbackRate = random(.1, 4) ;
  }
}

//not using
function playAudio() {
  x.play();
  playing = true;
}