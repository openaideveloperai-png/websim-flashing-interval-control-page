/*
  Spammer for toggling the 'dark' class on documentElement.
  Safety: Minimum interval is clamped to 50ms to avoid runaway extremes.
  Contains Start/Stop controls and disables controls while running.
  Do not use if you are susceptible to photosensitive seizures.
*/

(function () {
  const startBtn = document.getElementById('start');
  const stopBtn = document.getElementById('stop');
  const intervalInput = document.getElementById('interval');

  let timerId = null;

  function clampInterval(n) {
    const min = 50; // ms
    return Math.max(min, Math.floor(n));
  }

  function setRunning(running) {
    startBtn.disabled = running;
    stopBtn.disabled = !running;
    intervalInput.disabled = running;
  }

  function start() {
    if (timerId !== null) return;
    let ms = clampInterval(Number(intervalInput.value) || 100);
    // defensive: if user tries to set 0 or negative or non-number
    ms = clampInterval(ms);

    // Use setInterval to toggle very fast. Using requestAnimationFrame would sync to display refresh,
    // but setInterval allows user-specified frequency. Keep it simple and efficient.
    timerId = setInterval(() => {
      document.documentElement.classList.toggle('dark');
    }, ms);

    setRunning(true);
  }

  function stop() {
    if (timerId === null) return;
    clearInterval(timerId);
    timerId = null;
    setRunning(false);
  }

  startBtn.addEventListener('click', start);
  stopBtn.addEventListener('click', stop);

  // allow pressing Enter in input to start
  intervalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') start();
  });

  // Stop on page hide to avoid background spamming
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });

  // Start immediately if user set a very small value and wants immediate behavior:
  // (Not auto-started by default to avoid accidental flashing; user must press Start.)
})();