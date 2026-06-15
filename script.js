document.addEventListener('DOMContentLoaded', () => {

  // -------------------------------------------------------------
  // 1. SCROLL PROGRESS INDICATOR
  // -------------------------------------------------------------
  const scrollProgress = document.getElementById('scroll-progress');
  
  const updateScrollProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    if (scrollHeight > 0) {
      const scrolled = (scrollTop / scrollHeight) * 100;
      if (scrollProgress) {
        scrollProgress.style.width = `${scrolled}%`;
      }
    }
  };

  window.addEventListener('scroll', updateScrollProgress);
  updateScrollProgress(); // Initial execution

  // -------------------------------------------------------------
  // 2. ACTIVE NAVIGATION HIGHLIGHT (SCROLLSPY)
  // -------------------------------------------------------------
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');
  
  const spyOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px', // Active when section occupies upper-middle third of the viewport
    threshold: 0
  };

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, spyOptions);

  sections.forEach(section => {
    const id = section.getAttribute('id');
    if (document.querySelector(`.nav-link[href="#${id}"]`)) {
      spyObserver.observe(section);
    }
  });

  // Fallback for page boundaries (scrolling to top or bottom)
  window.addEventListener('scroll', () => {
    const scrollPos = window.innerHeight + window.scrollY;
    const offsetHeight = document.documentElement.scrollHeight;
    
    // Scrolled to very top: highlight 'About'
    if (window.scrollY < 50) {
      navLinks.forEach(link => {
        if (link.getAttribute('href') === '#about') {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
    // Scrolled to bottom: highlight 'Contact'
    else if (scrollPos >= offsetHeight - 10) {
      navLinks.forEach(link => {
        if (link.getAttribute('href') === '#contact') {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  });

  // -------------------------------------------------------------
  // 3. FADE-IN ON SCROLL ANIMATIONS
  // -------------------------------------------------------------
  const fadeElements = document.querySelectorAll('.fade-up');
  
  const fadeOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters view
  };

  const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, fadeOptions);

  fadeElements.forEach(element => {
    fadeObserver.observe(element);
  });

});
