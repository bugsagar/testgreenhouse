document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if(targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // Pre-book button interaction
  const prebookBtns = document.querySelectorAll('.btn-prebook');
  prebookBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const originalText = this.innerText;
      this.innerText = 'Added to Cart ✓';
      this.style.backgroundColor = 'var(--color-success)';
      this.style.color = 'var(--color-primary)';
      
      setTimeout(() => {
        this.innerText = originalText;
        this.style.backgroundColor = '';
        this.style.color = '';
      }, 2000);
    });
  });

  // Navbar background change on scroll
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });
});
