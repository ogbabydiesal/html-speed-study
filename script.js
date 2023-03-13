let mySound;
let counter = 0;
let x;
let playing = false;


//checks to see if the audio player is playing or not :)
function isPlaying(audelem) { 
  return !audelem.paused; 
}

function setup() {
  frameRate(10);
  let cnv = createCanvas(200, 100);
  cnv.parent('p5');
  x = document.getElementById("myAudio");
  
}

function draw () {
  //counter += 2;
  //console.log(counter);
  if (isPlaying(myAudio)) {
    console.log('ye')
    x.playbackRate = random(.1, 4) ;
  }
}
function playAudio() {
  x.play();
  playing = true;
}