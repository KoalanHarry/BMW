/* ============================================================
   BMW — THE ULTIMATE DRIVING MACHINE
   Global JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ===== SPLASH SCREEN =====
  const splash = document.getElementById('splash');
  if (splash) {
    setTimeout(() => splash.classList.add('hidden'), 2800);
  }

  // ===== PARTICLES =====
  const particleContainer = document.querySelector('.particles-bg');
  if (particleContainer) {
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (6 + Math.random() * 8) + 's';
      p.style.animationDelay = Math.random() * 6 + 's';
      p.style.width = p.style.height = (1 + Math.random() * 3) + 'px';
      particleContainer.appendChild(p);
    }
  }

  // ===== NAV SCROLL EFFECT =====
  const nav = document.getElementById('mainNav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 80);
    });
    // Trigger once on load
    nav.classList.toggle('scrolled', window.scrollY > 80);
  }

  // ===== MOBILE HAMBURGER =====
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // ===== PAGE TRANSITION ON NAV LINKS =====
  document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      const page = link.getAttribute('data-page');
      // Don't transition if already on this page
      if (window.location.pathname.endsWith(page)) return;

      e.preventDefault();
      const trans = document.getElementById('pageTransition');
      if (trans) {
        trans.classList.add('active');
        setTimeout(() => {
          window.location.href = page;
        }, 600);
      } else {
        window.location.href = page;
      }
    });
  });

  // ===== SCROLL-TRIGGERED ANIMATIONS =====
  const animItems = document.querySelectorAll('[data-anim]');
  if (animItems.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 100);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    animItems.forEach(item => observer.observe(item));
  }

  // ===== CAR CAROUSEL (best.html) =====
  const carCarousel = document.getElementById('carCarousel');
  if (carCarousel) {
    initCarousel();
  }

  // ===== CAR CARD TILT EFFECT =====
  document.querySelectorAll('.car-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-8px) perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });

  // ===== ACTIVE NAV HIGHLIGHT =====
  highlightActiveNav();

});


/* ============================================================
   CAR CAROUSEL
   ============================================================ */
let currentCar = 0;
let carouselInterval = null;

function initCarousel() {
  const cars = document.querySelectorAll('.carousel-car');
  const dotsContainer = document.getElementById('carouselDots');
  if (!cars.length || !dotsContainer) return;

  cars.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToCar(i);
    dotsContainer.appendChild(dot);
  });

  // Auto-rotate
  carouselInterval = setInterval(nextCar, 5000);
}

function goToCar(index) {
  const cars = document.querySelectorAll('.carousel-car');
  const dots = document.querySelectorAll('.carousel-dot');
  if (!cars.length) return;

  cars[currentCar].classList.remove('active');
  if (dots[currentCar]) dots[currentCar].classList.remove('active');

  currentCar = index;

  cars[currentCar].classList.add('active');
  if (dots[currentCar]) dots[currentCar].classList.add('active');

  // Reset auto-rotate timer
  if (carouselInterval) clearInterval(carouselInterval);
  carouselInterval = setInterval(nextCar, 5000);
}

function nextCar() {
  const cars = document.querySelectorAll('.carousel-car');
  goToCar((currentCar + 1) % cars.length);
}

function prevCar() {
  const cars = document.querySelectorAll('.carousel-car');
  goToCar((currentCar - 1 + cars.length) % cars.length);
}


/* ============================================================
   ACTIVE NAV HIGHLIGHT
   ============================================================ */
function highlightActiveNav() {
  const path = window.location.pathname;
  const filename = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    const page = link.getAttribute('data-page');
    if (page === filename) {
      link.classList.add('active');
    }
    // Also match if on index and link points to index
    if ((filename === '' || filename === 'index.html') && page === 'index.html') {
      link.classList.add('active');
    }
  });
}


/* ============================================================
   COUNTER ANIMATION (used on various pages)
   ============================================================ */
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

// Trigger counters when they scroll into view
const counterEls = document.querySelectorAll('[data-count]');
if (counterEls.length) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        counterObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });
  counterEls.forEach(el => counterObserver.observe(el));
}
