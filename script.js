const tracks = Array.from(document.querySelectorAll('[data-audio]'));
const player = new Audio();

const bottomPlayer = document.getElementById('bottom-player');
const playPauseBtn = document.getElementById('play-pause-btn');
const closePlayerBtn = document.getElementById('close-player-btn');
const playerTitle = document.getElementById('player-title');
const seekBar = document.getElementById('seek-bar');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('duration-time');

const pauseIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect></svg>`;
const playIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="margin-left: 2px;"><polygon points="6,4 20,12 6,20"></polygon></svg>`;

let currentIndex = -1;

function formatTime(sec) {
  if (isNaN(sec)) return '0:00';
  const minutes = Math.floor(sec / 60);
  const seconds = Math.floor(sec % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function playTrack(index) {
  if (index < 0 || index >= tracks.length) return;
  
  const track = tracks[index];
  const audioSrc = track.getAttribute('data-audio');
  if (!audioSrc) return;

  tracks.forEach(t => t.classList.remove('playing'));
  
  player.src = audioSrc;
  player.play();
  
  track.classList.add('playing');
  currentIndex = index;
  
  const titleEl = track.querySelector('.track-title');
  const rawTitle = titleEl ? titleEl.textContent : track.textContent;
  playerTitle.textContent = rawTitle.replace(/^\d+\s+/, '').trim();
  
  bottomPlayer.classList.add('active');
  playPauseBtn.innerHTML = pauseIcon;
}

tracks.forEach((track, index) => {
  track.addEventListener('click', () => {
    if (currentIndex === index && !player.paused) {
      player.pause();
      playPauseBtn.innerHTML = playIcon;
    } else if (currentIndex === index && player.paused) {
      player.play();
      playPauseBtn.innerHTML = pauseIcon;
    } else {
      playTrack(index);
    }
  });
});

playPauseBtn.addEventListener('click', () => {
  if (player.paused) {
    player.play();
    playPauseBtn.innerHTML = pauseIcon;
  } else {
    player.pause();
    playPauseBtn.innerHTML = playIcon;
  }
});

closePlayerBtn.addEventListener('click', () => {
  player.pause();
  bottomPlayer.classList.remove('active');
  tracks.forEach(t => t.classList.remove('playing'));
  currentIndex = -1;
});

function updateProgress() {
  if (!player.paused && player.duration) {
    seekBar.value = (player.currentTime / player.duration) * 100;
    currentTimeEl.textContent = formatTime(player.currentTime);
    durationTimeEl.textContent = formatTime(player.duration);
  }
  requestAnimationFrame(updateProgress);
}

requestAnimationFrame(updateProgress);

seekBar.addEventListener('input', () => {
  if (player.duration) {
    player.currentTime = (seekBar.value / 100) * player.duration;
    currentTimeEl.textContent = formatTime(player.currentTime);
  }
});

player.addEventListener('ended', () => {
  playTrack(currentIndex + 1);
});
const revealSelectors = [
  '.latest_release_name',
  '.release_row',
  '.tracks p',
];

const elementsToReveal = document.querySelectorAll(revealSelectors.join(', '));

elementsToReveal.forEach((el, index) => {
  el.classList.add('reveal');
  
  if (el.tagName === 'P') {
    el.style.transitionDelay = `${(index % 10) * 0.04}s`;
  }
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12 
});

elementsToReveal.forEach(el => revealObserver.observe(el));
const tiltImages = document.querySelectorAll('.latest_photo_fludd img, .latest_photo_pharaoh img');

tiltImages.forEach(img => {
  img.addEventListener('mousemove', (e) => {
    const rect = img.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    const rotateX = -y * 14; 
    const rotateY = x * 14;
    
    img.style.transition = 'transform 0.05s ease-out';
    img.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
  });

  img.addEventListener('mouseleave', () => {
    img.style.transition = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
    img.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)';
  });
});
