// 1. Scroll Reveal Observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// 2. Live New Year 2027 Countdown
const cdHours = document.getElementById('cdHours');
const cdMins = document.getElementById('cdMins');
const cdSecs = document.getElementById('cdSecs');
const cdLabel = document.getElementById('cdLabel');
const nyHeading = document.getElementById('nyHeading');
const nyEyebrow = document.getElementById('nyEyebrow');

let celebratedMidnight = false;

function updateCountdown() {
  const now = new Date();
  const target = new Date(2027, 0, 1, 0, 0, 0); // Jan 1, 2027 12:00:00 AM local time
  const diff = target - now;

  if (diff <= 0) {
    cdHours.textContent = '20';
    cdMins.textContent = '27';
    cdSecs.textContent = '✨';
    cdLabel.textContent = 'Happy New Year 2027, My Baachwa 🌷🐼';
    nyEyebrow.textContent = '✨ Welcome to 2027, my favorite human ✨';
    nyHeading.innerHTML = 'Happy New Year 2027, <span class="yellow-script">Baachwa</span>';
    if (!celebratedMidnight) {
      celebratedMidnight = true;
      spawnBurst(55);
    }
    return;
  }

  const hrs = Math.floor(diff / (1000 * 60 * 60));
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  cdHours.textContent = String(hrs).padStart(2, '0');
  cdMins.textContent = String(mins).padStart(2, '0');
  cdSecs.textContent = String(secs).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// 3. Interactive Yellow Tulips
const tulipNote = document.getElementById('tulipNote');
document.querySelectorAll('.tulip-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    tulipNote.textContent = btn.dataset.note;
    spawnBurst(16);
  });
});

// 4. Panda Mascot Tap
document.getElementById('pandaMascot').addEventListener('click', () => {
  spawnBurst(22);
});

// 5. Ending Choice Buttons
const responseBox = document.getElementById('responseBox');
document.getElementById('yesBtn').addEventListener('click', () => {
  responseBox.classList.remove('hidden');
  responseBox.innerHTML =
    "Happy New Year 2027, baachwa 🌷🐼✨<br>Thank you for giving us a fresh start — text me whenever you're ready, I'm right here.";
  spawnBurst(45);
});

document.getElementById('laterBtn').addEventListener('click', () => {
  responseBox.classList.remove('hidden');
  responseBox.innerHTML =
    "Happy New Year 2027, baachwa 🤍<br>Take all the time you need — no rush at all, I'll be right here waiting gently.";
});

// 6. Ambient Floating Yellow Petals & Golden Sparks Canvas
const canvas = document.getElementById('petalCanvas');
const ctx = canvas.getContext('2d');
let width, height;
const particles = [];

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

function createParticle(burst = false) {
  return {
    x: burst ? width / 2 + (Math.random() - 0.5) * 200 : Math.random() * width,
    y: burst ? height * 0.65 : -20,
    size: 4 + Math.random() * 6,
    speedY: burst ? -(2.5 + Math.random() * 4.5) : 0.6 + Math.random() * 1.1,
    speedX: (Math.random() - 0.5) * (burst ? 6 : 0.8),
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.04,
    alpha: 0.5 + Math.random() * 0.45,
    isSpark: Math.random() > 0.65,
    burst
  };
}

for (let i = 0; i < 28; i++) {
  const p = createParticle(false);
  p.y = Math.random() * height;
  particles.push(p);
}

function spawnBurst(count) {
  for (let i = 0; i < count; i++) particles.push(createParticle(true));
}

function animate() {
  ctx.clearRect(0, 0, width, height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.speedX;
    p.y += p.speedY;
    p.rot += p.rotSpeed;
    if (p.burst) p.speedY += 0.09;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.isSpark
      ? `rgba(255, 255, 255, ${p.alpha})`
      : `rgba(250, 204, 21, ${p.alpha})`;
    ctx.beginPath();
    if (p.isSpark) {
      ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
    } else {
      ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.restore();

    if (p.y > height + 30) {
      if (p.burst) particles.splice(i, 1);
      else Object.assign(p, createParticle(false));
    }
  }
  requestAnimationFrame(animate);
}
animate();
