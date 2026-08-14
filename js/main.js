/**
 * Débora Salazar - Comércio Exterior & Operações Internacionais
 * Apple Cupertino Minimalist Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initCopyEmail();
  initMobileMenu();
});

// 1. Navbar Scroll Tracking
function initNavbar() {
  const navLinks = document.querySelectorAll('.nav-link-item');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 80;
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

// 2. Single-Click Copy Email Functionality
function initCopyEmail() {
  const email = 'contato@deborasalazar.com.br';
  const heroBtn = document.getElementById('btn-copy-email-hero');
  const cardBtn = document.getElementById('btn-copy-email-card');

  function copyHandler(btnElement) {
    navigator.clipboard.writeText(email).then(() => {
      showToast('E-mail copiado: contato@deborasalazar.com.br');
      if (btnElement) {
        const originalText = btnElement.textContent;
        btnElement.textContent = 'Copiado!';
        setTimeout(() => {
          btnElement.textContent = originalText;
        }, 2500);
      }
    }).catch(() => {
      prompt('Copie o e-mail abaixo:', email);
    });
  }

  if (heroBtn) {
    heroBtn.addEventListener('click', () => copyHandler(heroBtn));
  }
  if (cardBtn) {
    cardBtn.addEventListener('click', () => copyHandler(cardBtn));
  }
}

// 3. Mobile Menu Toggle
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      const isVisible = navMenu.style.display === 'flex';
      navMenu.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        navMenu.style.flexDirection = 'column';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '100%';
        navMenu.style.left = '0';
        navMenu.style.right = '0';
        navMenu.style.background = 'rgba(255, 255, 255, 0.98)';
        navMenu.style.padding = '18px 24px';
        navMenu.style.borderBottom = '1px solid #d2d2d7';
        navMenu.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.08)';
        navMenu.style.gap = '16px';
      }
    });

    document.querySelectorAll('.nav-link-item').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 680) {
          navMenu.style.display = 'none';
        }
      });
    });
  }
}

// 4. Apple Toast Notification System
function showToast(message) {
  let toast = document.getElementById('apple-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'apple-toast';
    toast.className = 'toast-apple';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}
