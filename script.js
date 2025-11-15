// your code goes here
// 🎧 Elements
const audio = document.getElementById('audio');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const stopBtn = document.getElementById('stopBtn');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const progressHandle = document.getElementById('progressHandle');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');

// 🕒 Format time helper
function formatTime(seconds) {
  if (isNaN(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return m + ':' + (s < 10 ? '0' + s : s);
}

// 📏 Load duration
audio.addEventListener('loadedmetadata', () => {
  durationEl.textContent = formatTime(audio.duration);
});

// 📈 Update progress bar
function updateProgress() {
  const percent = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width = percent + '%';
  progressHandle.style.left = percent + '%';
  currentTimeEl.textContent = formatTime(audio.currentTime);
}

// ▶️ Play
playBtn.addEventListener('click', () => {
  audio.play();
});

// ⏸️ Pause
pauseBtn.addEventListener('click', () => {
  audio.pause();
});

// ⏹️ Stop
stopBtn.addEventListener('click', () => {
  audio.pause();
  audio.currentTime = 0; // Reset to start
  updateProgress();
});

// ⏰ Update progress in real-time
audio.addEventListener('timeupdate', updateProgress);

// 🔚 When song ends
audio.addEventListener('ended', () => {
  audio.currentTime = 0;
  updateProgress();
});

// 🖱️ Click to seek
progressBar.addEventListener('click', (e) => {
  const rect = progressBar.getBoundingClientRect();
  const percent = (e.clientX - rect.left) / rect.width;
  audio.currentTime = percent * audio.duration;
});
