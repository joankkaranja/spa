// Homepage JavaScript - La Chiq Spa

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeHomepage();
    setupEventListeners();
    setupAnimations();
});

// Initialize homepage components
function initializeHomepage() {
    updateActiveNavLink();
    setupScrollEffects();
}

// Set up all event listeners
function setupEventListeners() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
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

// Setup scroll effects
function setupScrollEffects() {
    // Header background on scroll
    const header = document.querySelector('.header');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Fade in elements on scroll
    setupScrollAnimations();
}

// Setup scroll animations for elements
function setupScrollAnimations() {
    const animatedElements = document.querySelectorAll('.service-card, .feature, .testimonial-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Setup additional animations
function setupAnimations() {
    // Add loading animation to service cards with staggered delay
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // Add hover effects to buttons
    setupButtonEffects();
}

// Enhanced button effects
function setupButtonEffects() {
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('mouseenter', function(e) {
            const buttonRect = this.getBoundingClientRect();
            const x = e.clientX - buttonRect.left;
            const y = e.clientY - buttonRect.top;

            const ripple = document.createElement('span');
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('btn-ripple');

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add CSS for ripple effect
const rippleStyles = document.createElement('style');
rippleStyles.textContent = `
  .btn {
      position: relative;
      overflow: hidden;
  }
  
  .btn-ripple {
      position: absolute;
      background: rgba(255, 255, 255, 0.5);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s linear;
      pointer-events: none;
  }
  
  @keyframes ripple {
      to {
          transform: scale(4);
          opacity: 0;
      }
  }
`;
document.head.appendChild(rippleStyles);

// Newsletter subscription (example functionality)
function setupNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;

            // In a real app, you would send this to your backend
            console.log('Newsletter subscription:', email);
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            this.reset();
        });
    }
}

// Notification system (reuse from admin with adjustments)
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
          <i class="fas fa-${getNotificationIcon(type)}"></i>
          <span>${message}</span>
      </div>
      <button class="notification-close">&times;</button>
  `;

    // Add notification styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const notificationStyles = document.createElement('style');
        notificationStyles.id = 'notification-styles';
        notificationStyles.textContent = `
          .notification {
              position: fixed;
              top: 2rem;
              right: 2rem;
              background: var(--white);
              padding: 1rem 1.5rem;
              border-radius: 8px;
              box-shadow: 0 5px 15px rgba(0,0,0,0.2);
              border-left: 4px solid var(--sage);
              transform: translateX(400px);
              transition: transform 0.3s ease;
              z-index: 1001;
              max-width: 400px;
          }
          
          .notification.show {
              transform: translateX(0);
          }
          
          .notification-success {
              border-left-color: var(--sage);
          }
          
          .notification-error {
              border-left-color: #e74c3c;
          }
          
          .notification-warning {
              border-left-color: var(--gold);
          }
          
          .notification-info {
              border-left-color: var(--taupe);
          }
          
          .notification-content {
              display: flex;
              align-items: center;
              gap: 0.75rem;
          }
          
          .notification-close {
              background: none;
              border: none;
              position: absolute;
              top: 0.5rem;
              right: 0.5rem;
              cursor: pointer;
              opacity: 0.7;
              transition: opacity 0.3s ease;
          }
          
          .notification-close:hover {
              opacity: 1;
          }
      `;
        document.head.appendChild(notificationStyles);
    }

    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add('show'), 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);

    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Service filtering functionality (for future use)
function filterServices(category) {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

// Add loading state for better user experience
function setLoadingState(element, isLoading) {
    if (isLoading) {
        element.classList.add('loading');
        element.disabled = true;
    } else {
        element.classList.remove('loading');
        element.disabled = false;
    }
}

// Initialize any additional components
setupNewsletter();

// Export functions for global access (if needed)
window.filterServices = filterServices;
window.showNotification = showNotification;