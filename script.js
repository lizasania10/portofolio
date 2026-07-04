/* =============================================
   PORTFOLIO JAVASCRIPT
   Finance, Accounting & Tax Internship
   ============================================= */

'use strict';

// ========== DOM ELEMENTS ==========
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const backToTop = document.getElementById('backToTop');
const typewriterEl = document.getElementById('typewriter');
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

// ========== NAVBAR SCROLL ==========
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top visibility
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }

  // Active nav link
  updateActiveNav();
});

// ========== HAMBURGER MENU ==========
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('mobile-open');
  hamburger.classList.toggle('open');
});

// Close mobile menu on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('mobile-open');
    hamburger.classList.remove('open');
  });
});

// ========== BACK TO TOP ==========
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== ACTIVE NAV LINK ==========
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      if (navLink) navLink.classList.add('active');
    }
  });
}

// ========== TYPEWRITER EFFECT ==========
const phrases = [
  'Finance Analyst Intern',
  'Accounting Intern',
  'Tax Specialist Intern',
  'Audit Intern',
  'Treasury Intern',
];

let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeWriter() {
  const current = phrases[phraseIdx];

  if (isDeleting) {
    typewriterEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
    typeSpeed = 60;
  } else {
    typewriterEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
    typeSpeed = 100;
  }

  if (!isDeleting && charIdx === current.length) {
    isDeleting = true;
    typeSpeed = 1600; // pause before delete
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    typeSpeed = 400; // pause before next phrase
  }

  setTimeout(typeWriter, typeSpeed);
}

typeWriter();

// ========== PARTICLE SYSTEM ==========
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = 40;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    // Random position & size
    const size = Math.random() * 3 + 1;
    const left = Math.random() * 100;
    const delay = Math.random() * 15;
    const duration = Math.random() * 15 + 10;
    const opacity = Math.random() * 0.5 + 0.1;

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: -10px;
      animation-delay: ${delay}s;
      animation-duration: ${duration}s;
      opacity: ${opacity};
    `;

    // Alternate colors
    if (Math.random() > 0.7) {
      particle.style.background = '#3b82f6';
    }

    container.appendChild(particle);
  }
}

createParticles();

// ========== COUNTER ANIMATION ==========
function animateCounter(el, target, suffix = '') {
  const isDecimal = target % 1 !== 0;
  const duration = 2000;
  const steps = 60;
  const increment = target / steps;
  let current = 0;
  let step = 0;

  const timer = setInterval(() => {
    step++;
    current += increment;
    if (step >= steps) {
      current = target;
      clearInterval(timer);
    }

    if (isDecimal) {
      el.textContent = current.toFixed(2) + suffix;
    } else {
      el.textContent = Math.floor(current) + suffix;
    }
  }, duration / steps);
}

// ========== INTERSECTION OBSERVER ==========
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -60px 0px',
};

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.section-header, .about-card, .skill-bar-item, .timeline-card, .project-card, .cert-card, .contact-item').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// Skill bars animation
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        const width = bar.getAttribute('data-width');
        setTimeout(() => {
          bar.style.width = width + '%';
        }, 200);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.querySelector('.skills');
if (skillsSection) skillObserver.observe(skillsSection);

// Counter animation observer
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(el => {
        const target = parseFloat(el.getAttribute('data-target'));
        const suffix = el.getAttribute('data-suffix') || '';
        animateCounter(el, target, suffix);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) counterObserver.observe(heroStats);

// ========== EXPERIENCE TABS ==========
const tabBtns = document.querySelectorAll('.tab-btn');
const educationTimeline = document.getElementById('educationTimeline');
const organizationTimeline = document.getElementById('organizationTimeline');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.getAttribute('data-tab');

    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (tab === 'education') {
      educationTimeline.classList.remove('hidden');
      organizationTimeline.classList.add('hidden');
    } else {
      organizationTimeline.classList.remove('hidden');
      educationTimeline.classList.add('hidden');
    }

    // Re-animate timeline items
    const timeline = tab === 'education' ? educationTimeline : organizationTimeline;
    timeline.querySelectorAll('.timeline-item').forEach((item, i) => {
      item.style.opacity = '0';
      item.style.transform = 'translateX(-20px)';
      setTimeout(() => {
        item.style.transition = 'all 0.4s ease';
        item.style.opacity = '1';
        item.style.transform = 'translateX(0)';
      }, i * 100);
    });
  });
});

// ========== PROJECT FILTERS ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');

    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.style.display = 'flex';
        card.style.animation = 'none';
        setTimeout(() => {
          card.style.animation = 'fadeIn 0.4s ease forwards';
        }, 10);
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ========== CONTACT FORM ==========
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Mengirim...</span>';
    submitBtn.disabled = true;

    // Simulate sending
    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-check"></i> <span>Terkirim!</span>';
      formSuccess.classList.add('show');
      contactForm.reset();

      setTimeout(() => {
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> <span>Kirim Pesan</span>';
        submitBtn.disabled = false;
        formSuccess.classList.remove('show');
      }, 4000);
    }, 1800);
  });
}

// ========== INPUT ANIMATIONS ==========
document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(input => {
  input.addEventListener('focus', function () {
    this.parentElement.querySelector('label').style.color = 'var(--gold-400)';
  });

  input.addEventListener('blur', function () {
    this.parentElement.querySelector('label').style.color = '';
  });
});

// ========== SMOOTH SCROLL for all anchor links ==========
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ========== CURSOR GLOW EFFECT ==========
const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(212,168,83,0.04) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
  transform: translate(-50%, -50%);
  transition: opacity 0.3s ease;
  top: 0;
  left: 0;
`;
document.body.appendChild(glow);

let mouseX = 0, mouseY = 0;
let glowX = 0, glowY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateGlow() {
  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;
  glow.style.left = glowX + 'px';
  glow.style.top = glowY + 'px';
  requestAnimationFrame(animateGlow);
}
animateGlow();

// ========== PAGE LOAD ANIMATION ==========
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});

console.log('%c💼 Finance & Tax Portfolio | Liza Sania Khulatus Syafaah', 'color: #d4a853; font-size: 16px; font-weight: bold;');
console.log('%cInformatics Engineering → Finance, Accounting & Tax Internship Candidate', 'color: #94a3b8; font-size: 12px;');
