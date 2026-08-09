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
          setTimeout(() => e.target.classList.add('visible'), i * 80);
          revealObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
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
    }, { threshold: 0.3 });
    document.querySelectorAll('.skill-category').forEach(el => barObs.observe(el));

    /* ── ACTIVE NAV LINK ── */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
      });
      navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + current
          ? 'var(--cyan)' : '';
      });
    }, { passive: true });

    /* ── ACTIVE NAV LINK ON SCROLL ── */
    const navSections = ['hero','about','skills','projects','experience','education','certifications','contact'];
    const navAs = document.querySelectorAll('.nav-links a');
    window.addEventListener('scroll', () => {
      document.body.style.setProperty('--scroll-y', `${window.scrollY}px`);
      let current = 'hero';
      navSections.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 80) current = id;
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

    /* ── WEB AUDIO API SOUNDS ── */
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    let audioCtx;
    
    function initAudio() {
      if (!audioCtx) {
        audioCtx = new AudioContext();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
    }

    function playHoverSound() {
      if (!audioCtx || audioCtx.state === 'suspended') return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(300, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.1);
      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      // Increased hover volume from 0.03 to 0.4
      gain.gain.linearRampToValueAtTime(0.4, audioCtx.currentTime + 0.05);
      gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.1);
    }

    function playClickSound() {
      if (!audioCtx || audioCtx.state === 'suspended') return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(800, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.1);
      // Increased click volume from 0.05 to 0.7
      gain.gain.setValueAtTime(0.7, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.1);
    }
    
    // Initialize audio on first click/interaction anywhere to bypass browser autoplay policy
    window.addEventListener('click', initAudio, { once: true });
    window.addEventListener('keydown', initAudio, { once: true });

    /* ── SPACESHIP CURSOR ── */
    const cursor = document.getElementById('spaceship-cursor');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    let angle = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      const dx = mouseX - cursorX;
      const dy = mouseY - cursorY;
      cursorX += dx * 0.2;
      cursorY += dy * 0.2;
      
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      }
      
      if (cursor) {
        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) rotate(${angle}deg)`;
      }
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll('a, button, .project-card, .skill-tag').forEach(el => {
      el.addEventListener('mouseenter', playHoverSound);
      el.addEventListener('click', playClickSound);
    });

    /* ── 3D PARALLAX SCROLLING ── */
    const moon = document.querySelector('.moon');
    const gasGiant = document.querySelector('.gas-giant');
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (moon) moon.style.transform = `translateY(${scrollY * -0.2}px) rotate(${scrollY * 0.05}deg)`;
      if (gasGiant) gasGiant.style.transform = `translateY(${scrollY * -0.1}px) rotate(${scrollY * -0.02}deg)`;
    });

    /* ── TYPING ANIMATION ── */
    const phrases = ["BACKEND DEVELOPER", "DATA ENTHUSIAST", "AI ENGINEER"];
    let i = 0;
    let j = 0;
    let currentPhrase = [];
    let isDeleting = false;
    let isEnd = false;
    const typewriter = document.getElementById('typewriter');

    function loop() {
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

        if (j == phrases[i].length) {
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
      const spedUp = Math.random() * (80 - 50) + 50;
      const normalSpeed = Math.random() * (200 - 100) + 100;
      const time = isEnd ? 2000 : isDeleting ? spedUp : normalSpeed;
      setTimeout(loop, time);
    }
    
    if (typewriter) loop();

    /* ── GLOW & TILT EFFECT ON CARDS ── */
    const cards = document.querySelectorAll('.project-card, .skill-category, .cert-card');
    cards.forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      });
    });

    /* ── DEEP SPACE CANVAS ENGINE ── */
    const canvas = document.getElementById('space-canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      let width = canvas.width = window.innerWidth;
      let height = canvas.height = window.innerHeight;

      // Arrays for particles
      const stars = [];
      const stardust = []; // Snowfall effect
      let meteors = [];

      // Resize listener
      window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      });

      // Star class (static twinkling)
      class Star {
        constructor() {
          this.x = Math.random() * width;
          this.y = Math.random() * height;
          this.radius = Math.random() * 1.5;
          this.alpha = Math.random();
          this.alphaChange = (Math.random() * 0.02) - 0.01;
        }
        draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
          ctx.fill();
        }
        update() {
          this.alpha += this.alphaChange;
          if (this.alpha <= 0.1 || this.alpha >= 0.9) {
            this.alphaChange = -this.alphaChange;
          }
          this.draw();
        }
      }

      // Stardust class (snowfall drift)
      class Stardust {
        constructor() {
          this.x = Math.random() * width;
          this.y = Math.random() * height;
          this.radius = Math.random() * 2 + 0.5;
          this.speedY = Math.random() * 0.5 + 0.1;
          this.speedX = (Math.random() - 0.5) * 0.3;
          this.alpha = Math.random() * 0.6 + 0.2;
          this.color = Math.random() > 0.5 ? '200, 240, 255' : '255, 255, 255';
        }
        draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = `rgba(${this.color}, 0.8)`;
          ctx.fill();
          ctx.shadowBlur = 0; // Reset
        }
        update() {
          this.y += this.speedY;
          this.x += this.speedX;
          // Wrap around
          if (this.y > height) this.y = 0;
          if (this.x > width) this.x = 0;
          else if (this.x < 0) this.x = width;
          this.draw();
        }
      }

      // Meteor class
      class Meteor {
        constructor() {
          this.x = Math.random() * width * 1.5;
          this.y = -50;
          this.length = Math.random() * 100 + 50;
          this.speed = Math.random() * 5 + 10;
          this.thickness = Math.random() * 2 + 1;
          this.angle = (Math.PI / 4) + (Math.random() * 0.2); // diagonal
          this.active = true;
        }
        draw() {
          ctx.beginPath();
          ctx.moveTo(this.x, this.y);
          ctx.lineTo(this.x - Math.cos(this.angle) * this.length, this.y - Math.sin(this.angle) * this.length);
          ctx.strokeStyle = `rgba(0, 240, 255, 0.8)`;
          ctx.lineWidth = this.thickness;
          ctx.stroke();
        }
        update() {
          this.x += Math.cos(this.angle) * this.speed;
          this.y += Math.sin(this.angle) * this.speed;
          if (this.x > width + 200 || this.y > height + 200) {
            this.active = false;
          } else {
            this.draw();
          }
        }
      }

      // Initialize
      for (let i = 0; i < 150; i++) stars.push(new Star());
      for (let i = 0; i < 75; i++) stardust.push(new Stardust()); // snowfall

      // Animation loop
      function animateCanvas() {
        ctx.clearRect(0, 0, width, height);

        stars.forEach(s => s.update());
        
        // Draw constellation lines between stars and mouse
        ctx.lineWidth = 0.5;
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          const dx = mouseX - s.x;
          const dy = mouseY - s.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 150) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 240, 255, ${1 - distance / 150})`;
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.stroke();
            
            // Draw lines between nearby stars
            for (let j = i + 1; j < stars.length; j++) {
              const s2 = stars[j];
              const dx2 = s.x - s2.x;
              const dy2 = s.y - s2.y;
              const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
              if (dist2 < 50) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(255, 255, 255, ${0.5 - dist2 / 100})`;
                ctx.moveTo(s.x, s.y);
                ctx.lineTo(s2.x, s2.y);
                ctx.stroke();
              }
            }
          }
        }

        stardust.forEach(sd => sd.update());

        // Randomly spawn meteors
        if (Math.random() < 0.005) meteors.push(new Meteor());

        meteors.forEach((m, index) => {
          m.update();
          if (!m.active) meteors.splice(index, 1);
        });

        requestAnimationFrame(animateCanvas);
      }

      animateCanvas();
    }