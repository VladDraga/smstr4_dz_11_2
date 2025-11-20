const timeEl = document.querySelector(".time");
const startBtn = document.querySelector(".start");

let time = 30000;
let timerId = null;

function startTimer() {
  time = 30000;
  timeEl.textContent = time;

  startBtn.disabled = true;

  timerId = setInterval(() => {
    time--;
    timeEl.textContent = time;

    if (time === 10000) {
      timeEl.classList.add("lower");
    }

    if (time === 0) {
      clearInterval(timerId);
      startBtn.disabled = false;
      timeEl.classList.remove("lower")
    }
  }, 1);
}

startBtn.addEventListener("click", startTimer);