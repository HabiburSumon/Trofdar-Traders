import './style.css'
import { initI18n } from './i18n.js'

// Initialize i18n
initI18n();

// Mobile menu toggle
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const closeIcon = document.getElementById('close-icon');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    menuIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
  });

  // Close menu when clicking a link
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
    });
  });
}

// Sticky navbar with scroll effect
const navbar = document.getElementById('navbar');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  
  if (navbar) {
    if (scrollY > 50) {
      navbar.classList.add('shadow-lg');
      navbar.classList.remove('shadow-sm');
    } else {
      navbar.classList.remove('shadow-lg');
      navbar.classList.add('shadow-sm');
    }
  }
  
  lastScrollY = scrollY;
}, { passive: true });

// Contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const message = formData.get('message');
    
    // Construct WhatsApp message
    const waMessage = `আসসালামু আলাইকুম, আমি ${name}। ${message}। আমার ফোন: ${phone}`;
    const waUrl = `https://wa.me/8801724707781?text=${encodeURIComponent(waMessage)}`;
    
    window.open(waUrl, '_blank');
    
    // Show success message
    const successEl = document.getElementById('form-success');
    if (successEl) {
      successEl.classList.remove('hidden');
      setTimeout(() => successEl.classList.add('hidden'), 5000);
    }
    
    contactForm.reset();
  });
}

// Simple scroll reveal with IntersectionObserver
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('opacity-100', 'translate-y-0');
      entry.target.classList.remove('opacity-0', 'translate-y-4');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.scroll-reveal').forEach(el => {
  el.classList.add('opacity-0', 'translate-y-4', 'transition-all', 'duration-700');
  observer.observe(el);
});

// Hero Slider
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');
  if (!slides.length) return;
  let current = 0;
  let interval = null;
  function goToSlide(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }
  function startAuto() { stopAuto(); interval = setInterval(() => goToSlide(current + 1), 5000); }
  function stopAuto() { if (interval) clearInterval(interval); }
  if (nextBtn) nextBtn.addEventListener('click', () => { goToSlide(current + 1); startAuto(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { goToSlide(current - 1); startAuto(); });
  dots.forEach(dot => { dot.addEventListener('click', () => { goToSlide(parseInt(dot.dataset.slide)); startAuto(); }); });
  startAuto();
}
initHeroSlider();

// Back to top button visibility
const backToTopBtn = document.getElementById('back-to-top');
if (backToTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
      backToTopBtn.classList.add('opacity-100');
    } else {
      backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
      backToTopBtn.classList.remove('opacity-100');
    }
  }, { passive: true });
}
