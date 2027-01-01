let mili = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let miliDisplay = document.getElementById('mili');
let secondsDisplay = document.getElementById('seconds');
let minutesDisplay = document.getElementById('minutes');
let hoursDisplay = document.getElementById('hours');
let inter;

function start() {
     inter = setInterval(() => {
      mili++;
      miliDisplay.innerHTML = mili;

      if(mili >= 100){
        seconds++;
        secondsDisplay.innerHTML = seconds;
        mili = 0;
      };

      if(seconds >= 60){
        minutes++
        minutesDisplay.innerHTML = minutes;
        seconds = 0;
      };

      if(minutes >= 60){
        hours++;
        hoursDisplay.innerHTML = hours;
        minutes = 0;
      }
    }, 1) 
};

function stop() {
  clearInterval(inter);
};

function reset() {
  clearInterval(inter);
  mili = 0;
  seconds = 0;
  minutes = 0;
  hours = 0;

  miliDisplay.innerHTML = 0;
  secondsDisplay.innerHTML = 0;
  minutesDisplay.innerHTML = 0;
  hoursDisplay.innerHTML = 0;
}


