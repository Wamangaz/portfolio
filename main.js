/* ===========================
   EMAILJS CONFIG
   Replace these with your actual EmailJS credentials
=========================== */
const EMAILJS_PUBLIC_KEY    = 'FjFYErfNGyyj1gw-S';
const EMAILJS_SERVICE_ID    = 'service_han4q7b';
const TEMPLATE_NOTIFY_ID    = 'template_4agmy7g';   // Email sent to Collins
const TEMPLATE_AUTOREPLY_ID = 'template_p3fq21o';   // Auto-reply to sender

/* ===========================
   INIT EMAILJS
=========================== */
emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

/* ===========================
   LOADER
=========================== */
const loader     = document.getElementById('loader');
const loaderFill = document.getElementById('loaderFill');
let progress = 0;

document.body.classList.add('loading');

const interval = setInterval(() => {
  progress += Math.random() * 18 + 4;
  if (progress >= 100) {
    progress = 100;
    loaderFill.style.width = '100%';
    clearInterval(interval);
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.classList.remove('loading');
      triggerReveal();
    }, 350);
  } else {
    loaderFill.style.width = progress + '%';
  }
}, 80);

/* ===========================
   CUSTOM CURSOR
=========================== */
const cursor    = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mouseX = 0, mouseY = 0;
let curX = 0, curY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

function animateCursor() {
  curX += (mouseX - curX) * 0.12;
  curY += (mouseY - curY) * 0.12;
  cursor.style.left = curX + 'px';
  cursor.style.top  = curY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

const hoverEls = document.querySelectorAll('a, button, input, textarea, .btn, .project-img-wrap, .stack-tag, .skill-chip');
hoverEls.forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
});
document.querySelectorAll('p, .hero-bio, .project-desc, .about-content p').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('cursor-text'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-text'));
});

/* ===========================
   NAVBAR: scroll state
=========================== */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ===========================
   HAMBURGER MENU
=========================== */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open', open);
});
mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ===========================
   SCROLL REVEAL (IntersectionObserver)
=========================== */
function triggerReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ===========================
   COUNTER ANIMATION
=========================== */
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  let current = 0;
  const duration = 1600;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(el => countObserver.observe(el));

/* ===========================
   PARALLAX: hero bg text
=========================== */
const heroBgText = document.querySelector('.hero-bg-text');
window.addEventListener('scroll', () => {
  if (!heroBgText) return;
  const y = window.scrollY;
  heroBgText.style.transform = `translate(-50%, calc(-48% + ${y * 0.25}px))`;
}, { passive: true });

/* ===========================
   FORM: validation + submit
=========================== */
const form       = document.getElementById('contactForm');
const submitBtn  = document.getElementById('submitBtn');

function validateField(input, errorId, message) {
  const el = document.getElementById(errorId);
  if (!input.value.trim()) {
    input.classList.add('error');
    el.textContent = message;
    return false;
  }
  if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
    input.classList.add('error');
    el.textContent = 'Please enter a valid email address.';
    return false;
  }
  input.classList.remove('error');
  el.textContent = '';
  return true;
}

// Real-time validation clearing
['name', 'email', 'message'].forEach(id => {
  const input   = document.getElementById(id);
  const errorId = id + 'Error';
  input.addEventListener('input', () => {
    input.classList.remove('error');
    document.getElementById(errorId).textContent = '';
  });
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nameInput    = document.getElementById('name');
  const emailInput   = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const validName    = validateField(nameInput,    'nameError',    'Please enter your name.');
  const validEmail   = validateField(emailInput,   'emailError',   'Please enter your email.');
  const validMessage = validateField(messageInput, 'messageError', 'Please describe your project.');

  if (!validName || !validEmail || !validMessage) return;

  // Loading state
  submitBtn.disabled = true;
  submitBtn.classList.remove('success');
  submitBtn.classList.add('loading');

  const templateParams = {
    from_name:    nameInput.value.trim(),
    from_email:   emailInput.value.trim(),
    phone:        document.getElementById('phone').value.trim() || 'Not provided',
    message:      messageInput.value.trim(),
    to_email:     'collinskiyogo@gmail.com',
    reply_to:     emailInput.value.trim(),
    year:         new Date().getFullYear(),
  };

  try {
    // Send notification to Collins
    await emailjs.send(EMAILJS_SERVICE_ID, TEMPLATE_NOTIFY_ID, templateParams);
    // Send auto-reply to the visitor
    await emailjs.send(EMAILJS_SERVICE_ID, TEMPLATE_AUTOREPLY_ID, templateParams);

    submitBtn.classList.remove('loading');
    submitBtn.classList.add('success');
    form.reset();

    setTimeout(() => {
      submitBtn.classList.remove('success');
      submitBtn.disabled = false;
    }, 4000);
  } catch (err) {
    console.error('EmailJS error:', err);
    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;

    // Fallback: show a toast-style error
    showToast('Something went wrong. Please try again or email directly.', 'error');
  }
});

/* ===========================
   TOAST NOTIFICATION
=========================== */
function showToast(msg, type = 'info') {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed;
    bottom: 32px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: ${type === 'error' ? '#1a1a1a' : '#1a1a1a'};
    color: #fff;
    padding: 14px 24px;
    border-radius: 12px;
    font-size: 14px;
    font-family: var(--font-body, sans-serif);
    box-shadow: 0 8px 32px rgba(0,0,0,0.25);
    z-index: 99998;
    border-left: 3px solid ${type === 'error' ? '#e53e3e' : '#22c55e'};
    opacity: 0;
    transition: opacity 0.3s, transform 0.3s;
    max-width: 90vw;
    text-align: center;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/* ===========================
   FOOTER: current year
=========================== */
document.getElementById('year').textContent = new Date().getFullYear();

/* ===========================
   ACTIVE NAV LINK on scroll
=========================== */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link:not(.nav-cta)');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current ? 'var(--accent)' : '';
  });
}, { passive: true });