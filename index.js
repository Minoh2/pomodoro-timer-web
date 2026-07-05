const DEFAULT_TIMER_MINUTES = 25;
const TIMER_MINUTES_KEY = "pomodoroTimerMinutes";

let initialTime = getSavedInitialTime();
let remainingTime = initialTime;
let timerId = null;

function getSavedInitialTime() {
  const savedMinutes = Number(localStorage.getItem(TIMER_MINUTES_KEY));

  if (Number.isInteger(savedMinutes) && savedMinutes >= 1 && savedMinutes <= 60) {
    return savedMinutes * 60;
  }

  return DEFAULT_TIMER_MINUTES * 60;
}

function updateTimeDisplay() {
  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;
  const timeDisplay = document.getElementById("time-display");

  timeDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(
    seconds
  ).padStart(2, "0")}`;
}

function updateCurrentTime() {
  const currentTime = document.getElementById("current-time");
  const now = new Date();

  currentTime.textContent = now.toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function startTimer() {
  if (timerId !== null) {
    return;
  }

  timerId = setInterval(() => {
    if (remainingTime <= 0) {
      stopTimer();
      return;
    }

    remainingTime -= 1;
    updateTimeDisplay();
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function resetTimer() {
  stopTimer();
  initialTime = getSavedInitialTime();
  remainingTime = initialTime;
  updateTimeDisplay();
}

function applySavedTimerTime() {
  initialTime = getSavedInitialTime();
  remainingTime = initialTime;
  updateTimeDisplay();
}

window.addEventListener("storage", (event) => {
  if (event.key === TIMER_MINUTES_KEY) {
    stopTimer();
    applySavedTimerTime();
  }
});

window.addEventListener("pageshow", applySavedTimerTime);

updateTimeDisplay();
updateCurrentTime();
setInterval(updateCurrentTime, 1000);
