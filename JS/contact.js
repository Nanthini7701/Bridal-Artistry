   const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    form.addEventListener('submit', function(e) {
      e.preventDefault(); 
      successMessage.style.display = 'block';

      setTimeout(() => {
        successMessage.style.display = 'none';
        form.reset();
      }, 3000);
    });