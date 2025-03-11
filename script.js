let soundy1,soundy2,soundy3,soundy4, backy;

let sounfileplayers = [];

//checks to see if the audio player is playing or not :)
function isPlaying(audelem) { 
  return !audelem.paused; //returns true or false  
}

//wait until page and all html elements load
window.onload = function() {
  soundy1 = document.querySelector(".myAudio1");
  soundy2 = document.querySelector(".myAudio2");
  soundy3 = document.querySelector(".myAudio3");
  soundy4 = document.querySelector(".myAudio4");
  //soundy.preservesPitch = false;
  backy = document.querySelector(".colorBlock");
  //executes the function called "update" every 1000 milliseconds
  setInterval(update, 1000);
};

function update() {
    if (isPlaying(soundy)) {
      soundy.playbackRate = (Math.random() * 3.9) + .1;   //chooses a random number between .1 and 4.0
    }
    if(soundy.playbackRate > 2) {
      backy.style.backgroundColor = "red";
    }
    else {
      backy.style.backgroundColor = "blue"
    } 
}

