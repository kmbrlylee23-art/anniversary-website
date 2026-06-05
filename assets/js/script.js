const loadingScreen = document.getElementById('loadingScreen');
const pageShell = document.getElementById('pageShell');
const enterButton = document.getElementById('enterButton');
const typewriterText = document.getElementById('typewriterText');
const openStoryBtn = document.getElementById('openStoryBtn');
const replayBtn = document.getElementById('replayBtn');
const letters = 'I do, love you.';
const loveAudio = document.getElementById('loveAudio');
const playPauseBtn = document.getElementById('playPauseBtn');
const muteBtn = document.getElementById('muteBtn');
const trackStatus = document.getElementById('trackStatus');
const vinylDisc = document.getElementById('vinylDisc');
const envelopeCard = document.getElementById('envelopeCard');
const letterSheet = document.getElementById('letterSheet');

const counterYears = document.getElementById('counterYears');
const counterMonths = document.getElementById('counterMonths');
const counterDays = document.getElementById('counterDays');

const startDate = new Date('2021-05-14T00:00:00'); // EDIT: set your anniversary start date here

const cursorGlow = document.createElement('div');
cursorGlow.className = 'cursor-glow';
document.body.appendChild(cursorGlow);

document.addEventListener('mousemove', (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const typeText = (text, target, speed = 90) => {
  let index = 0;
  const interval = setInterval(() => {
    target.textContent += text[index];
    index += 1;
    if (index >= text.length) {
      clearInterval(interval);
    }
  }, speed);
};

typeText(letters, typewriterText, 120);

const showPage = () => {
  loadingScreen.classList.add('hidden');
  pageShell.classList.add('visible');
  gsap.from('.hero-content', { opacity: 0, y: 50, duration: 1.2, ease: 'power3.out' });
};

const initAOS = () => {
  AOS.init({ duration: 950, easing: 'ease-out-cubic', once: true, offset: 120 });
};

const updateRelationshipCounter = () => {
  const now = new Date();
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  let days = now.getDate() - startDate.getDate();

  if (days < 0) {
    const previousMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += previousMonth.getDate();
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  counterYears.textContent = years;
  counterMonths.textContent = months;
  counterDays.textContent = days;
};

const handleSectionScroll = () => {
  const storySection = document.getElementById('timeline');
  storySection.scrollIntoView({ behavior: 'smooth' });
};

enterButton.addEventListener('click', () => showPage());
openStoryBtn.addEventListener('click', () => handleSectionScroll());

playPauseBtn.addEventListener('click', () => {
  if (loveAudio.paused) {
    loveAudio.play();
    playPauseBtn.textContent = 'Pause';
    trackStatus.textContent = 'Playing';
    vinylDisc.classList.add('playing');
  } else {
    loveAudio.pause();
    playPauseBtn.textContent = 'Play';
    trackStatus.textContent = 'Paused';
    vinylDisc.classList.remove('playing');
  }
});

muteBtn.addEventListener('click', () => {
  loveAudio.muted = !loveAudio.muted;
  muteBtn.textContent = loveAudio.muted ? 'Unmute' : 'Mute';
});

loveAudio.addEventListener('ended', () => {
  playPauseBtn.textContent = 'Play';
  trackStatus.textContent = 'Paused';
  vinylDisc.classList.remove('playing');
});

envelopeCard.addEventListener('click', () => {
  letterSheet.classList.toggle('open');
});

replayBtn.addEventListener('click', () => {
  pageShell.classList.remove('visible');
  setTimeout(() => {
    loadingScreen.classList.remove('hidden');
    typewriterText.textContent = '';
    typeText(letters, typewriterText, 120);
  }, 200);
  setTimeout(() => showPage(), 600);
});

const polaroids = document.querySelectorAll('.polaroid');
polaroids.forEach((card) => {
  card.addEventListener('click', () => {
    card.classList.toggle('expanded');
  });
});

window.addEventListener('load', () => {
  updateRelationshipCounter();
  setInterval(updateRelationshipCounter, 1000 * 60 * 5);
  setTimeout(initAOS, 400);
  gsap.from('.section-header', { y: 40, opacity: 0, duration: 1, stagger: 0.16 });
  gsap.from('.polaroid', { opacity: 0, y: 30, duration: 1.1, stagger: 0.14, ease: 'power3.out' });
  gsap.from('.reason-card', { opacity: 0, y: 24, duration: 1.1, stagger: 0.12, ease: 'power3.out' });
});
