const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const surpriseBtn = document.getElementById('surpriseBtn');
const signalOutput = document.getElementById('signalOutput');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const signals = [
  'Signal locked: harmonic echo from sector 7.',
  'Quantum breeze detected — route updated.',
  'Ancient beacon online: coordinates translated.',
  'Nebula current favorable. Boost engaged.',
  'Graviton shimmer aligned with your vector.'
];

surpriseBtn.addEventListener('click', () => {
  const msg = signals[Math.floor(Math.random() * signals.length)];
  signalOutput.textContent = msg;
});

themeToggle.addEventListener('click', () => {
  const isSunset = root.getAttribute('data-theme') === 'sunset';
  root.setAttribute('data-theme', isSunset ? 'midnight' : 'sunset');
});

const orbitPanel = document.querySelector('.orbital-ui');
window.addEventListener('pointermove', (event) => {
  const x = (event.clientX / window.innerWidth - 0.5) * 16;
  const y = (event.clientY / window.innerHeight - 0.5) * 16;
  orbitPanel.style.transform = `rotateX(${-y}deg) rotateY(${x}deg)`;

  document.getElementById('statPointer').textContent = `${Math.round(event.clientX)}, ${Math.round(
    event.clientY
  )}`;
});

const updateStats = () => {
  document.getElementById('statTime').textContent = new Date().toLocaleTimeString();
  document.getElementById('statWidth').textContent = window.innerWidth;
  document.getElementById('statHeight').textContent = window.innerHeight;
};

updateStats();
window.addEventListener('resize', updateStats);
setInterval(updateStats, 1000);

for (const card of document.querySelectorAll('[data-tilt]')) {
  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
    card.style.transform = `rotateX(${-y}deg) rotateY(${x}deg)`;
    card.style.borderColor = 'rgba(116, 240, 255, 0.55)';
  });

  card.addEventListener('pointerleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    card.style.borderColor = 'rgba(255, 255, 255, 0.14)';
  });
}

const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let stars = [];

const buildStars = () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = Array.from({ length: Math.floor((canvas.width * canvas.height) / 10000) }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 1.8 + 0.3,
    speed: Math.random() * 0.35 + 0.05
  }));
};

const animate = () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'white';

  for (const star of stars) {
    star.y += star.speed;
    if (star.y > canvas.height) {
      star.y = -2;
      star.x = Math.random() * canvas.width;
    }

    ctx.globalAlpha = 0.5 + Math.random() * 0.5;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(animate);
};

buildStars();
animate();
window.addEventListener('resize', buildStars);
