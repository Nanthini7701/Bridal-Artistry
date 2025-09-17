 // Mobile Menu Toggle Script
  const toggle = document.querySelector('.beauty-menu-toggle');
  const mobileMenu = document.querySelector('.beauty-mobile-menu');

  toggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
  });