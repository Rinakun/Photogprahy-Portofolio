// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('revealed'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll('.stat-num');
let counted = false;
const statsBar = document.querySelector('.stats-bar');
const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !counted) {
    counted = true;
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 1800;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        counter.textContent = Math.floor(current);
      }, 16);
    });
  }
}, { threshold: 0.4 });
if (statsBar) statsObserver.observe(statsBar);

// ===== GALLERY FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    galleryItems.forEach(item => {
      const match = filter === 'all' || item.classList.contains(filter);
      item.classList.toggle('hidden', !match);
    });
  });
});

// ===== LIGHTBOX =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let lightboxImages = [];
let lightboxIndex = 0;

function buildLightboxImages() {
  lightboxImages = [];
  document.querySelectorAll('.gallery-item:not(.hidden) .gallery-zoom').forEach(btn => {
    lightboxImages.push({ src: btn.getAttribute('data-img'), title: btn.getAttribute('data-title') });
  });
}

function openLightbox(index) {
  buildLightboxImages();
  lightboxIndex = index;
  showLightboxImage();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function showLightboxImage() {
  const img = lightboxImages[lightboxIndex];
  if (!img) return;
  lightboxImg.src = img.src;
  lightboxImg.alt = img.title;
  lightboxCaption.textContent = img.title;
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

document.querySelectorAll('.gallery-zoom').forEach((btn, i) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    buildLightboxImages();
    const visibleBtns = [...document.querySelectorAll('.gallery-item:not(.hidden) .gallery-zoom')];
    const idx = visibleBtns.indexOf(btn);
    openLightbox(idx >= 0 ? idx : 0);
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

lightboxPrev.addEventListener('click', () => {
  lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
  showLightboxImage();
});
lightboxNext.addEventListener('click', () => {
  lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
  showLightboxImage();
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') { lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length; showLightboxImage(); }
  if (e.key === 'ArrowRight') { lightboxIndex = (lightboxIndex + 1) % lightboxImages.length; showLightboxImage(); }
});

// ===== TESTIMONIALS SLIDER =====
const track = document.getElementById('testiTrack');
const dots = document.querySelectorAll('.testi-dot');
let testiIndex = 0;
let autoSlide;

function goToTesti(idx) {
  const cards = track.querySelectorAll('.testi-card');
  const cardW = cards[0].offsetWidth + 24; // 24 = gap
  const isMobile = window.innerWidth <= 600;
  const perPage = isMobile ? 1 : 3;
  const maxIdx = Math.max(0, cards.length - perPage);
  testiIndex = Math.min(idx, maxIdx);
  track.style.transform = `translateX(-${testiIndex * cardW}px)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === testiIndex));
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => { goToTesti(i); resetAuto(); });
});

function resetAuto() {
  clearInterval(autoSlide);
  autoSlide = setInterval(() => {
    const cards = track.querySelectorAll('.testi-card');
    const isMobile = window.innerWidth <= 600;
    const perPage = isMobile ? 1 : 3;
    const maxIdx = Math.max(0, cards.length - perPage);
    goToTesti(testiIndex >= maxIdx ? 0 : testiIndex + 1);
  }, 4000);
}
resetAuto();

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = document.getElementById('formSubmitBtn');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.style.display = 'none';
    formSuccess.classList.add('show');
    contactForm.reset();
  }, 1200);
});

// ===== SMOOTH ACTIVE NAV ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navAs.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--gold)' : '';
  });
}, { passive: true });
