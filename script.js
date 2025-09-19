// Otto's Café - Pure JavaScript

// Mobile menu toggle functionality
function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.querySelector('.menu-icon');
  const closeIcon = document.querySelector('.close-icon');
  
  if (mobileMenu.classList.contains('hidden')) {
    mobileMenu.classList.remove('hidden');
    menuIcon.classList.add('hidden');
    closeIcon.classList.remove('hidden');
  } else {
    mobileMenu.classList.add('hidden');
    menuIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
  }
}

// Smooth scrolling to sections
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    const navbarHeight = document.querySelector('.navbar').offsetHeight;
    const elementPosition = element.offsetTop - navbarHeight;
    
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  }
  
  // Close mobile menu if open
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.querySelector('.menu-icon');
  const closeIcon = document.querySelector('.close-icon');
  
  if (!mobileMenu.classList.contains('hidden')) {
    mobileMenu.classList.add('hidden');
    menuIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
  }
}

// Handle reservation button click
function handleReservation() {
  window.location.href = 'tel:+27784734989';
}

// Handle menu download
function handleMenuDownload() {
  window.open('assets/July2025_New_Menu_V5.pdf', '_blank');
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navbar = document.querySelector('.navbar');
  
  // Check if click is outside the navbar and mobile menu is open
  if (!navbar.contains(event.target) && !mobileMenu.classList.contains('hidden')) {
    const menuIcon = document.querySelector('.menu-icon');
    const closeIcon = document.querySelector('.close-icon');
    
    mobileMenu.classList.add('hidden');
    menuIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
  }
});

// Add scroll effect to navbar
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.style.background = 'hsla(35, 25%, 96%, 0.98)';
  } else {
    navbar.style.background = 'hsla(35, 25%, 96%, 0.95)';
  }
});

// Add fade-in animation on scroll
function addFadeInAnimation() {
  const observers = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-up');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  // Observe elements for animation
  const animatedElements = document.querySelectorAll('.menu-card, .review-card, .contact-card, .about-card');
  animatedElements.forEach(el => observers.observe(el));
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  addFadeInAnimation();
  
  // Add loading animation to images
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('load', function() {
      this.style.opacity = '1';
    });
    
    // Set initial opacity for smooth loading
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
  });
});

// Handle form submissions (if adding contact form later)
function handleFormSubmit(event) {
  event.preventDefault();
  // Add form handling logic here
  console.log('Form submitted');
}

// Keyboard navigation support
document.addEventListener('keydown', function(event) {
  // ESC key closes mobile menu
  if (event.key === 'Escape') {
    const mobileMenu = document.getElementById('mobile-menu');
    if (!mobileMenu.classList.contains('hidden')) {
      toggleMobileMenu();
    }
  }
});

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply throttling to scroll handler
const throttledScrollHandler = throttle(function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.style.background = 'hsla(35, 25%, 96%, 0.98)';
  } else {
    navbar.style.background = 'hsla(35, 25%, 96%, 0.95)';
  }
}, 16); // ~60fps

window.addEventListener('scroll', throttledScrollHandler);

// Add active navigation highlighting
function updateActiveNavigation() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .nav-mobile-link');
  
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;
    
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('onclick')?.includes(current)) {
      link.classList.add('active');
    }
  });
}

// Apply throttling to active navigation handler
const throttledNavHandler = throttle(updateActiveNavigation, 16);
window.addEventListener('scroll', throttledNavHandler);

// Add CSS class for active navigation
const style = document.createElement('style');
style.textContent = `
  .nav-link.active,
  .nav-mobile-link.active {
    color: var(--primary) !important;
    font-weight: 600;
  }
`;
document.head.appendChild(style);