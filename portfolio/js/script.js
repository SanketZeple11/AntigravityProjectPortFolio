document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation
  const mobileIcon = document.getElementById('mobile-icon');
  const navLinks = document.getElementById('nav-links');

  if (mobileIcon) {
    mobileIcon.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Scroll Animations using IntersectionObserver
  const reveals = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // observer.unobserve(entry.target); // Un-comment to only animate once
      } else {
        entry.target.classList.remove('active'); // Remove to allow repeating animation
      }
    });
  }, {
    threshold: 0.15
  });

  reveals.forEach(reveal => {
    revealObserver.observe(reveal);
  });

  // Active Link Highlighting based on scroll
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${current}`) {
        item.classList.add('active');
      }
    });
  });
});
