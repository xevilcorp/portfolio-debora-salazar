/**
 * Débora Salazar - Comércio Exterior & Operações Internacionais
 * Interactive Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initCounters();
  initContactForm();
  initCopyEmail();
  initMobileMenu();
});

// 1. Sticky Navbar & Active Section Tracking
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link highlighting
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// 2. Animated Metrics Counters
function initCounters() {
  const counters = document.querySelectorAll('.counter-val');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach(counter => {
          const target = +counter.getAttribute('data-target');
          const suffix = counter.getAttribute('data-suffix') || '';
          const prefix = counter.getAttribute('data-prefix') || '';
          const duration = 1500; // ms
          const stepTime = 20;
          const steps = duration / stepTime;
          const increment = target / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              counter.textContent = `${prefix}${target}${suffix}`;
              clearInterval(timer);
            } else {
              counter.textContent = `${prefix}${Math.floor(current)}${suffix}`;
            }
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.3 });

  const metricsSec = document.getElementById('metricas');
  if (metricsSec) {
    observer.observe(metricsSec);
  }
}

// 3. WhatsApp Direct Message & Quick Form Generator
function initContactForm() {
  const contactForm = document.getElementById('quick-msg-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('msg-name').value.trim();
    const company = document.getElementById('msg-company').value.trim();
    const subject = document.getElementById('msg-subject').value;
    const notes = document.getElementById('msg-text').value.trim();

    let text = `Olá Débora!`;
    if (name) text += ` Meu nome é ${name}`;
    if (company) text += ` da empresa ${company}`;
    text += `.\n\n*Assunto:* ${subject}\n`;
    if (notes) text += `*Mensagem:* ${notes}\n\n`;
    text += `Encontrei seu contato através do seu portfólio profissional.`;

    const encoded = encodeURIComponent(text);
    const phone = '5511910512279';
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phone}&text=${encoded}`;

    window.open(whatsappUrl, '_blank');
    showToast('Redirecionando para o WhatsApp...');
  });
}

// 4. Single-Click Copy Email Functionality
function initCopyEmail() {
  const copyBtn = document.getElementById('btn-copy-email');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', () => {
    const email = 'contato@deborasalazar.com.br';
    navigator.clipboard.writeText(email).then(() => {
      showToast('E-mail copiado: contato@deborasalazar.com.br');
      copyBtn.textContent = 'Copiado!';
      setTimeout(() => {
        copyBtn.textContent = 'Copiar E-mail';
      }, 2500);
    }).catch(() => {
      // Fallback
      prompt('Copie o e-mail abaixo:', email);
    });
  });
}

// 5. Toast Notification System
function showToast(message) {
  let toast = document.getElementById('toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.className = 'toast-msg';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

// 6. Mobile Menu Toggle
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      navLinks.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = 'rgba(8, 14, 26, 0.98)';
        navLinks.style.padding = '24px';
        navLinks.style.borderBottom = '1px solid rgba(56, 189, 248, 0.2)';
      }
    });

    // Close on link click
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          navLinks.style.display = 'none';
        }
      });
    });
  }
}
