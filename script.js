/* ── NAV MOBILE ── */
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

/* ── SCROLL REVEAL ── */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 60);
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ── SKILL BARS ── */
const barObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      barObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.skill-category').forEach(el => barObs.observe(el));

/* ── ACTIVE NAV LINK ON SCROLL ── */
const navSections = ['hero','about','skills','projects','experience','education','certifications','contact'];
const navAs = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = 'hero';
  navSections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 100) current = id;
  });
  navAs.forEach(a => {
    a.classList.remove('active');
    const href = a.getAttribute('href').replace('#','');
    if (href === current) a.classList.add('active');
  });
}, { passive: true });

/* ── TERMINAL CONTACT FORM ── */
async function submitForm(e) {
  e.preventDefault();
  const btn = document.getElementById('termBtn');
  const form = document.getElementById('contactForm');
  btn.textContent = '⏳ Sending...';
  btn.disabled = true;
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    });
    if (res.ok) {
      btn.textContent = '✔ Message Sent — Talk Soon!';
      btn.classList.add('sent');
      form.reset();
      setTimeout(() => {
        btn.textContent = '➤ Send Message';
        btn.classList.remove('sent');
        btn.disabled = false;
      }, 3000);
    } else {
      btn.textContent = '⚠ Failed — Try emailing directly';
      btn.disabled = false;
    }
  } catch (err) {
    btn.textContent = '⚠ Error — check your connection';
    btn.disabled = false;
  }
}

/* ── TYPING ANIMATION ── */
const phrases = ["FULL STACK DEVELOPER", "WEB APPLICATIONS DEV", "BACKEND ENGINEER", "FRONTEND ARCHITECT"];
let i = 0;
let j = 0;
let currentPhrase = [];
let isDeleting = false;
let isEnd = false;
const typewriter = document.getElementById('typewriter');

function loop() {
  if (!typewriter) return;
  isEnd = false;
  typewriter.innerHTML = currentPhrase.join('');

  if (i < phrases.length) {
    if (!isDeleting && j <= phrases[i].length) {
      currentPhrase.push(phrases[i][j]);
      j++;
      typewriter.innerHTML = currentPhrase.join('');
    }

    if (isDeleting && j <= phrases[i].length) {
      currentPhrase.pop(phrases[i][j]);
      j--;
      typewriter.innerHTML = currentPhrase.join('');
    }

    if (j === phrases[i].length) {
      isEnd = true;
      isDeleting = true;
    }

    if (isDeleting && j === 0) {
      currentPhrase = [];
      isDeleting = false;
      i++;
      if (i === phrases.length) i = 0;
    }
  }
  const time = isEnd ? 2000 : isDeleting ? 40 : 80;
  setTimeout(loop, time);
}

if (typewriter) loop();

/* ── LIGHTWEIGHT CLEAN STARFIELD CANVAS ── */
const canvas = document.getElementById('space-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  const stars = [];
  const count = Math.min(Math.floor((width * height) / 10000), 100);

  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.2 + 0.3,
      alpha: Math.random() * 0.7 + 0.3
    });
  }

  function renderStars() {
    ctx.clearRect(0, 0, width, height);
    stars.forEach(s => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
      ctx.fill();
    });
  }

  renderStars();

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    renderStars();
  }, { passive: true });
}