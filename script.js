document.addEventListener('DOMContentLoaded', () => {
  // --- Navigation & Mobile Menu ---
  const header = document.querySelector('.header');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
    highlightNavLink();
  });

  // Toggle mobile menu
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      // Simple toggle menu icon (hamburger to X)
      if (navMenu.classList.contains('active')) {
        menuToggle.innerHTML = '&#x2715;'; // X mark
      } else {
        menuToggle.innerHTML = '&#x2630;'; // Hamburger
      }
    });
  }

  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu) {
        navMenu.classList.remove('active');
        menuToggle.innerHTML = '&#x2630;';
      }
    });
  });

  // Scrollspy: Highlight active nav link based on scroll position
  function highlightNavLink() {
    const scrollPosition = window.scrollY + 100;
    const sections = document.querySelectorAll('section, header');

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // --- Theme Toggle (Dark/Light Mode) ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme');

  // Check saved theme or system preference
  if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      let theme = document.documentElement.getAttribute('data-theme');
      if (theme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
      }
    });
  }

  // --- Typing Effect ---
  const typingTextElement = document.querySelector('.typing-text');
  if (typingTextElement) {
    const words = JSON.parse(typingTextElement.getAttribute('data-words') || '["System Engineer", "Linux Administrator", "Zimbra Expert", "Infrastructure Specialist"]');
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
      const currentWord = words[wordIndex];
      
      if (isDeleting) {
        // Deleting characters
        typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
      } else {
        // Typing characters
        typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
      }

      // Switching logic
      if (!isDeleting && charIndex === currentWord.length) {
        // Pause at full word
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        // Pause before typing next word
        typeSpeed = 500;
      }

      setTimeout(type, typeSpeed);
    }

    // Start typewriter
    setTimeout(type, 1000);
  }

  // --- Project Filtering ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons and add to clicked
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        // Reset animation states before transition
        card.style.transform = 'scale(0.95)';
        card.style.opacity = '0';
        
        setTimeout(() => {
          if (filterValue === 'all' || category === filterValue) {
            card.classList.remove('hidden');
            // Force a reflow to restart animation
            void card.offsetWidth; 
            card.style.transform = 'scale(1)';
            card.style.opacity = '1';
          } else {
            card.classList.add('hidden');
          }
        }, 200);
      });
    });
  });



  // --- Certificate Modal Viewer ---
  const certCards = document.querySelectorAll('.cert-card');
  const certModal = document.getElementById('cert-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCaption = document.getElementById('modal-caption');
  const modalDownload = document.getElementById('modal-download');
  const modalClose = document.querySelector('.modal-close');

  if (certCards.length > 0 && certModal) {
    certCards.forEach(card => {
      card.addEventListener('click', () => {
        const imgUrl = card.getAttribute('data-img');
        const pdfUrl = card.getAttribute('data-pdf');
        const title = card.getAttribute('data-title');
        const inst = card.getAttribute('data-inst');

        if (modalImg) modalImg.src = imgUrl;
        if (modalDownload) modalDownload.href = pdfUrl;
        if (modalCaption) modalCaption.innerHTML = `<strong>${title}</strong><br>${inst}`;
        
        certModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling background
      });
    });

    const closeModalFunc = () => {
      certModal.classList.remove('active');
      document.body.style.overflow = ''; // Restore scrolling
    };

    if (modalClose) {
      modalClose.addEventListener('click', closeModalFunc);
    }

    // Close when clicking background
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) {
        closeModalFunc();
      }
    });

    // Close with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && certModal.classList.contains('active')) {
        closeModalFunc();
      }
    });
  }
});
