const TIMER_MINUTES_KEY = "pomodoroTimerMinutes";
const DEFAULT_TIMER_MINUTES = 25;

const timerTimeInput = document.getElementById("timer-time");
const saveButton = document.getElementById("save-button");

function getSavedTimerMinutes() {
  const savedMinutes = Number(localStorage.getItem(TIMER_MINUTES_KEY));

  if (Number.isInteger(savedMinutes) && savedMinutes >= 1 && savedMinutes <= 60) {
    return savedMinutes;
  }

  return DEFAULT_TIMER_MINUTES;
}

function isValidTimerMinutes(value) {
  if (value === "") {
    return false;
  }

  const minutes = Number(value);
  return Number.isInteger(minutes) && minutes >= 1 && minutes <= 60;
}

function updateSaveButtonState() {
  saveButton.disabled = !isValidTimerMinutes(timerTimeInput.value);
}

function saveTimerMinutes() {
  if (!isValidTimerMinutes(timerTimeInput.value)) {
    return;
  }

  localStorage.setItem(TIMER_MINUTES_KEY, timerTimeInput.value);
}

timerTimeInput.value = getSavedTimerMinutes();
updateSaveButtonState();

timerTimeInput.addEventListener("input", updateSaveButtonState);
saveButton.addEventListener("click", saveTimerMinutes);
