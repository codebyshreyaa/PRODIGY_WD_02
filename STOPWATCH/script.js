let timer;
let seconds = 0;
let minutes = 0;
let hours = 0;
let isRunning = false;

const timeDisplay = document.getElementById("time");
const lapsContainer = document.getElementById("laps");

document.getElementById("start").addEventListener("click", startTimer);
document.getElementById("pause").addEventListener("click", pauseTimer);
document.getElementById("reset").addEventListener("click", resetTimer);
document.getElementById("lap").addEventListener("click", addLap);

function updateDisplay() {
  let hrs = hours < 10 ? "0" + hours : hours;
  let mins = minutes < 10 ? "0" + minutes : minutes;
  let secs = seconds < 10 ? "0" + seconds : seconds;
  timeDisplay.textContent = `${hrs}:${mins}:${secs}`;
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      seconds++;
      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 1000);
  }
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  seconds = 0;
  minutes = 0;
  hours = 0;
  updateDisplay();
  lapsContainer.innerHTML = "";
}

function addLap() {
  if (isRunning || seconds !== 0 || minutes !== 0 || hours !== 0) {
    let lapTime = document.createElement("li");
    lapTime.textContent = timeDisplay.textContent;
    lapsContainer.appendChild(lapTime);
  }
}
