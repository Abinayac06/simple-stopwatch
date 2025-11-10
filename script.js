let [minutes, seconds, milliseconds] = [0, 0, 0];
let timerRef = document.getElementById("time");
let interval = null;
let isRunning = false;

const resetBtn = document.getElementById("reset");
const playBtn = document.getElementById("play");
const lapBtn = document.getElementById("lap");
const clearAllBtn = document.getElementById("clearAll");
const lapsContainer = document.getElementById("laps");

function displayTimer() {
  milliseconds += 1;
  if (milliseconds == 100) {
    milliseconds = 0;
    seconds++;
  }
  if (seconds == 60) {
    seconds = 0;
    minutes++;
  }

  let m = minutes < 10 ? minutes : minutes;
  let s = seconds < 10 ? seconds : seconds;
  let ms = milliseconds < 10 ? "0" + milliseconds : milliseconds;

  timerRef.textContent = `${m} : ${s} : ${ms}`;
}

playBtn.addEventListener("click", () => {
  if (!isRunning) {
    interval = setInterval(displayTimer, 10);
    isRunning = true;
    playBtn.textContent = "Pause";
  } else {
    clearInterval(interval);
    isRunning = false;
    playBtn.textContent = "Play";
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  [minutes, seconds, milliseconds] = [0, 0, 0];
  timerRef.textContent = "0 : 0 : 00";
  isRunning = false;
  playBtn.textContent = "Play";
});

lapBtn.addEventListener("click", () => {
  if (isRunning) {
    const lapTime = document.createElement("div");
    lapTime.classList.add("lap");
    lapTime.textContent = `${minutes} : ${seconds} : ${milliseconds}`;
    lapsContainer.prepend(lapTime);
  }
});

clearAllBtn.addEventListener("click", () => {
  lapsContainer.innerHTML = "";
});
