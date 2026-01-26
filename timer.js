let seconds = 0;
let intervalId = null;

const timerEl = document.getElementById("timer");

const formatTime = (secs) => {
  const m = String(Math.floor(secs / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  return `${m}:${s}`;
};

export const startTimer = () => {
  stopTimer();
  intervalId = setInterval(() => {
    seconds++;
    if (timerEl) timerEl.textContent = formatTime(seconds);
  }, 1000);
};

export const stopTimer = () => {
  if (intervalId) clearInterval(intervalId);
  intervalId = null;
};

export const resetTimer = () => {
  stopTimer();
  seconds = 0;
  if (timerEl) timerEl.textContent = "00:00";
};
