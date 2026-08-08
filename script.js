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

    /* ── CUSTOM CURSOR ── */
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');

    window.addEventListener('mousemove', (e) => {
      const posX = e.clientX;
      const posY = e.clientY;

      cursorDot.style.left = `${posX}px`;
      cursorDot.style.top = `${posY}px`;

      cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
      }, { duration: 500, fill: "forwards" });
    });

    document.querySelectorAll('a, button, .project-card, .skill-tag').forEach(el => {
      el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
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