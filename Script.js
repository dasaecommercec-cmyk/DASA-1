/* ==============================
   DASA — script.js (Upgraded)
   ============================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ====================================================
     CUSTOM CURSOR (desktop only)
  ==================================================== */
  const cursor = document.getElementById('cursor');
  const cursorFollower = document.getElementById('cursorFollower');

  if (cursor && cursorFollower && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    }, { passive: true });

    function animateFollower() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      cursorFollower.style.left = followerX + 'px';
      cursorFollower.style.top = followerY + 'px';
      requestAnimationFrame(animateFollower);
    }
    animateFollower();

    document.querySelectorAll('a, button, .pain-card, .feature-card, .testimonial-card, .step-card, .why-floating-card, .method-step').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }


  /* ====================================================
     NAVBAR — scroll + burger
  ==================================================== */
  const navbar = document.getElementById('navbar');
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('navMobile');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });


  /* ====================================================
     SMOOTH ANCHOR SCROLL (with navbar offset)
  ==================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = navbar ? navbar.offsetHeight + 12 : 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ====================================================
     PACKAGE SLIDERS (RTL fixed)
  ==================================================== */
  function initSlider(trackId, dotsId) {
    const track = document.getElementById(trackId);
    const dotsWrap = document.getElementById(dotsId);
    if (!track || !dotsWrap) return;

    const slides = track.querySelectorAll('.pkg-slide');
    const total = slides.length;
    let current = 0;

    // Build dots
    slides.forEach((_, i) => {
      const d = document.createElement('button');
      d.className = 'pkg-dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', `שקופית ${i + 1}`);
      d.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(d);
    });

    function updateDots() {
      dotsWrap.querySelectorAll('.pkg-dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    }

    function goTo(index) {
      current = ((index % total) + total) % total;
      track.style.transform = `translateX(${current * 100}%)`;
      updateDots();
    }

    // RTL: prev (‹) = next index, next (›) = prev index
    document.querySelectorAll(`.pkg-prev[data-target="${trackId}"]`).forEach(btn => {
      btn.addEventListener('click', () => goTo(current - 1));
    });
    document.querySelectorAll(`.pkg-next[data-target="${trackId}"]`).forEach(btn => {
      btn.addEventListener('click', () => goTo(current + 1));
    });

    // Touch swipe
    let startX = 0;
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        goTo(diff > 0 ? current + 1 : current - 1);
      }
    }, { passive: true });

    // Keyboard
    track.setAttribute('tabindex', '0');
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') goTo(current - 1);
      if (e.key === 'ArrowLeft') goTo(current + 1);
    });
  }

  initSlider('web-slider', 'web-dots');
  initSlider('ads-slider', 'ads-dots');


  /* ====================================================
     SCROLL-TRIGGERED FADE-UP
  ==================================================== */
  const fadeSelectors = [
    '.pain-card', '.feature-card', '.step-card',
    '.testimonial-card', '.section-title', '.section-sub',
    '.why-list', '.hero-stats', '.proof-sub',
    '.pkg-section-header', '.pkg-slider-wrap',
    '.free-card', '.contact-card', '.packages-sub',
    '.method-step', '.comp-row', '.faq-item',
    '.problem-cta', '.method-grid'
  ];

  const fadeEls = document.querySelectorAll(fadeSelectors.join(', '));
  fadeEls.forEach(el => el.classList.add('fade-up'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

  fadeEls.forEach(el => observer.observe(el));


  /* ====================================================
     STAGGER CHILDREN
  ==================================================== */
  ['.pain-grid', '.features-grid', '.testimonials-grid', '.contact-grid', '.method-grid'].forEach(sel => {
    const grid = document.querySelector(sel);
    if (!grid) return;
    grid.querySelectorAll(':scope > *').forEach((child, i) => {
      child.style.transitionDelay = `${i * 0.09}s`;
    });
  });

  // Stagger comparison rows
  document.querySelectorAll('.comp-row').forEach((row, i) => {
    row.style.animationDelay = `${i * 0.05}s`;
  });

  // Stagger step cards
  document.querySelectorAll('.step-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.1}s`;
  });

  // Stagger FAQ items
  document.querySelectorAll('.faq-item').forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.06}s`;
  });


  /* ====================================================
     COUNTER ANIMATION
  ==================================================== */
  function animateCounter(el, target, suffix, duration = 1600) {
    const isFloat = target % 1 !== 0;
    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = isFloat ? (eased * target).toFixed(1) : Math.floor(eased * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const statNums = document.querySelectorAll('.stat-num[data-target]');
  let countersStarted = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        statNums.forEach(el => {
          const target = parseFloat(el.getAttribute('data-target'));
          const suffix = el.getAttribute('data-suffix') || '';
          if (!isNaN(target)) animateCounter(el, target, suffix);
        });
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) statsObserver.observe(statsSection);


  /* ====================================================
     BUTTON RIPPLE EFFECT
  ==================================================== */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute; border-radius:50%; pointer-events:none;
        width:${size}px; height:${size}px;
        left:${e.clientX - rect.left - size / 2}px;
        top:${e.clientY - rect.top - size / 2}px;
        background:rgba(255,255,255,0.25);
        transform:scale(0);
        animation:rippleAnim 0.58s ease-out forwards;
      `;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  /* ripple keyframe */
  if (!document.getElementById('ripple-style')) {
    const s = document.createElement('style');
    s.id = 'ripple-style';
    s.textContent = `@keyframes rippleAnim { to { transform: scale(2.8); opacity: 0; } }`;
    document.head.appendChild(s);
  }


  /* ====================================================
     FLOATING CARDS — parallax on mouse move (desktop)
  ==================================================== */
  if (window.matchMedia('(pointer: fine)').matches) {
    const floatingCards = document.querySelectorAll('.why-floating-card');
    document.addEventListener('mousemove', e => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;
      floatingCards.forEach((card, i) => {
        const factor = (i + 1) * 4;
        card.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
      });
    }, { passive: true });
  }


  /* ====================================================
     HERO — animated gradient text shimmer on load
  ==================================================== */
  setTimeout(() => {
    document.querySelectorAll('.gradient-text').forEach(el => {
      el.style.backgroundSize = '200% auto';
      el.style.animation = 'shimmer 3s linear 0s 1 forwards';
    });
  }, 800);


  /* ====================================================
     COMPARISON TABLE — staggered row reveal
  ==================================================== */
  const compRows = document.querySelectorAll('.comp-row');
  const compObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        compRows.forEach((row, i) => {
          setTimeout(() => row.classList.add('visible'), i * 60);
        });
        compObserver.disconnect();
      }
    });
  }, { threshold: 0.15 });

  const compTable = document.querySelector('.comparison-table');
  if (compTable) compObserver.observe(compTable);


  /* ====================================================
     SECTION HEADER — active nav link highlight
  ==================================================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

  /* Active nav link style */
  const navStyle = document.createElement('style');
  navStyle.textContent = `.nav-links a.active { color: var(--blue); } .nav-links a.active::after { width: 100%; }`;
  document.head.appendChild(navStyle);


  /* ====================================================
     TILT EFFECT on price cards (desktop)
  ==================================================== */
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.price-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotateX = (y - cy) / cy * 3;
        const rotateY = (x - cx) / cx * -3;
        card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.4s ease';
        setTimeout(() => { card.style.transition = ''; }, 400);
      });
    });
  }


  /* ====================================================
     PAGE PROGRESS BAR
  ==================================================== */
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed; top: 0; right: 0; left: 0;
    height: 2.5px; background: linear-gradient(90deg, #1A56F0, #5B8EFF);
    transform-origin: right; transform: scaleX(0);
    z-index: 9999; transition: transform 0.1s linear;
    pointer-events: none;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;
    progressBar.style.transform = `scaleX(${progress})`;
  }, { passive: true });


  /* ====================================================
     FAQ ACCORDION
  ==================================================== */
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-question').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(open => open.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });


  /* ====================================================
     LAZY SECTION BG GRADIENT (visual polish)
  ==================================================== */
  const sectionBgObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.method-step').forEach(el => sectionBgObserver.observe(el));


  /* ====================================================
     TOUCH: remove hover delays on mobile
  ==================================================== */
  if ('ontouchstart' in window) {
    document.documentElement.classList.add('touch');
    const touchStyle = document.createElement('style');
    touchStyle.textContent = `.touch .btn { transition: transform 0.15s ease, background 0.15s ease; }`;
    document.head.appendChild(touchStyle);
  }

}); // end DOMContentLoaded



