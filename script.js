let soundy1,soundy2,soundy3,soundy4, backy;

let soundfileplayers = [];
let playIndex = 0;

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
  soundfileplayers.push(soundy1);
  soundfileplayers.push(soundy2);
  soundfileplayers.push(soundy3);
  soundfileplayers.push(soundy4);
  
  //soundy.preservesPitch = false;
  backy = document.querySelector(".colorBlock");
  //executes the function called "update" every 1000 milliseconds
  setInterval(update, 1000);
};

function playSound() {
  soundfileplayers[playIndex].play();
  playIndex++;
  if (playIndex > soundfileplayers.length()) {
    playIndex = 0;
  }
}



