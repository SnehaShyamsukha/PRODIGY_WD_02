let startTime, updatedTime, difference, tInterval;
let running = false;
let lapCount = 0;

const display = document.getElementById('display');
const startStop = document.getElementById('startStop');
const lap = document.getElementById('lap');
const reset = document.getElementById('reset');
const laps = document.getElementById('laps');

function startStopwatch() {
  startTime = new Date().getTime();
  tInterval = setInterval(getShowTime, 1000);
  running = true;
  startStop.textContent = "Pause";
}

function pauseStopwatch() {
  clearInterval(tInterval);
  running = false;
  startStop.textContent = "Start";
}

function resetStopwatch() {
  clearInterval(tInterval);
  running = false;
  display.textContent = "00:00:00";
  startStop.textContent = "Start";
  laps.innerHTML = "";
  lapCount = 0;
}

function getShowTime() {
  updatedTime = new Date().getTime();
  difference = updatedTime - startTime;
  
  let hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  let minutes = Math.floor((difference / (1000 * 60)) % 60);
  let seconds = Math.floor((difference / 1000) % 60);

  display.textContent = 
    (hours < 10 ? "0" + hours : hours) + ":" +
    (minutes < 10 ? "0" + minutes : minutes) + ":" +
    (seconds < 10 ? "0" + seconds : seconds);
}

function recordLap() {
  if (running) {
    lapCount++;
    const lapTime = document.createElement("li");
    lapTime.textContent = `Lap ${lapCount}: ${display.textContent}`;
    laps.appendChild(lapTime);
  }
}

startStop.addEventListener('click', () => {
  running ? pauseStopwatch() : startStopwatch();
});
lap.addEventListener('click', recordLap);
reset.addEventListener('click', resetStopwatch);