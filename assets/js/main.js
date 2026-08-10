document.addEventListener('DOMContentLoaded', () => {

  // 1. Theme Toggle Logic
  const themeToggles = document.querySelectorAll('.theme-toggle');
  const body = document.body;
  const html = document.documentElement;
  const savedTheme = localStorage.getItem('paintora-theme');

  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    html.setAttribute('data-theme', 'dark');
    updateThemeIcons('dark');
  } else {
    html.setAttribute('data-theme', 'light');
    updateThemeIcons('light');
  }

  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      const isDark = body.classList.contains('dark-mode');
      localStorage.setItem('paintora-theme', isDark ? 'dark' : 'light');
      html.setAttribute('data-theme', isDark ? 'dark' : 'light');
      updateThemeIcons(isDark ? 'dark' : 'light');
    });
  });

  function updateThemeIcons(theme) {
    themeToggles.forEach(toggle => {
      toggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
  }

  // 2. RTL Toggle Logic
  const rtlToggles = document.querySelectorAll('.rtl-toggle');
  const savedRTL = localStorage.getItem('paintora-rtl');

  function applyRTL(isRTL) {
    if (isRTL) {
      body.classList.add('rtl');
      html.setAttribute('dir', 'rtl');
      html.setAttribute('lang', 'ar');
    } else {
      body.classList.remove('rtl');
      html.setAttribute('dir', 'ltr');
      html.setAttribute('lang', 'en');
    }
  }

  // Apply saved RTL state on page load
  applyRTL(savedRTL === 'true');

  rtlToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const willBeRTL = !body.classList.contains('rtl');
      applyRTL(willBeRTL);
      localStorage.setItem('paintora-rtl', String(willBeRTL));
    });
  });

  // 3. Sticky Header Logic
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('glass');
        if(window.scrollY > 200) {
          header.classList.remove('glass');
          header.classList.add('solid');
        } else {
          header.classList.remove('solid');
        }
      } else {
        header.classList.remove('glass', 'solid');
      }
    });
  }

  // 4. Scroll Animations (Intersection Observer)
  const animElements = document.querySelectorAll('.animate-on-scroll, .split-text');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Handle split text delay logic natively if needed, else just add class
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // Run once
      }
    });
  }, observerOptions);

  animElements.forEach(el => observer.observe(el));

  // 5. Back to Top Button
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  
  // 6. Split Text Setup
  // Automatically wrap text in .split-line > span for elements with .split-text
  const splitTexts = document.querySelectorAll('.split-text');
  splitTexts.forEach(el => {
    if(!el.querySelector('.split-line')) {
      const text = el.innerText;
      el.innerText = '';
      const line = document.createElement('span');
      line.className = 'split-line';
      const innerSpan = document.createElement('span');
      innerSpan.innerText = text;
      line.appendChild(innerSpan);
      el.appendChild(line);
    }
  });

  // Mobile Menu Toggle & Signup Button Clone
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const headerActionsSignup = document.querySelector('.header-actions .btn-primary');
  
  if (mobileToggle && navLinks) {
    // Clone signup button for mobile menu
    if (headerActionsSignup && !navLinks.querySelector('.mobile-only-btn')) {
      const mobileSignup = headerActionsSignup.cloneNode(true);
      mobileSignup.classList.add('mobile-only-btn');
      navLinks.appendChild(mobileSignup);
    }
    
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

});
