// Services Page JavaScript

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeServicesPage();
    setupEventListeners();
    setupServiceFiltering();
});

// Initialize services page
function initializeServicesPage() {
    updateActiveNavLink();
    setupScrollEffects();
}

// Set up event listeners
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

    // Book service buttons
    const bookButtons = document.querySelectorAll('.btn-book-service');
    bookButtons.forEach(button => {
        button.addEventListener('click', function() {
            const service = this.getAttribute('data-service');
            const price = this.getAttribute('data-price');
            bookService(service, price);
        });
    });
}

// Service filtering functionality
function setupServiceFiltering() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const serviceCategories = document.querySelectorAll('.service-category');

    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');

            // Update active button
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Show/hide categories
            if (category === 'all') {
                serviceCategories.forEach(cat => {
                    cat.classList.add('active');
                    cat.style.display = 'block';
                });
            } else {
                serviceCategories.forEach(cat => {
                    if (cat.id === `${category}-category`) {
                        cat.classList.add('active');
                        cat.style.display = 'block';
                    } else {
                        cat.classList.remove('active');
                        cat.style.display = 'none';
                    }
                });
            }

            // Scroll to the first visible category
            const firstVisible = document.querySelector('.service-category[style="display: block"]');
            if (firstVisible && category !== 'all') {
                firstVisible.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Book service function
function bookService(serviceName, servicePrice) {
    // Store service details for the booking page
    localStorage.setItem('selectedService', serviceName);
    localStorage.setItem('selectedPrice', servicePrice);

    // Redirect to booking page
    window.location.href = 'booking.html';

    // If booking page doesn't exist yet, show a message
    console.log(`Booking ${serviceName} for $${servicePrice}`);
    showNotification(`Ready to book: ${serviceName} for $${servicePrice}`, 'success');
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
    const animatedElements = document.querySelectorAll('.service-detail-card');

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

// Notification system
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

// Price calculator for combined services
function calculateTotalPrice(selectedServices) {
    return selectedServices.reduce((total, service) => total + service.price, 0);
}

// Service search functionality
function setupServiceSearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search services...';
    searchInput.className = 'service-search';

    const searchContainer = document.createElement('div');
    searchContainer.className = 'service-search-container';
    searchContainer.appendChild(searchInput);

    // Insert search at the beginning of services navigation
    const servicesNav = document.querySelector('.services-nav .container');
    servicesNav.insertBefore(searchContainer, servicesNav.firstChild);

    // Add search functionality
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const serviceCards = document.querySelectorAll('.service-detail-card');

        serviceCards.forEach(card => {
            const serviceName = card.querySelector('h3').textContent.toLowerCase();
            const serviceDescription = card.querySelector('.service-description').textContent.toLowerCase();

            if (serviceName.includes(searchTerm) || serviceDescription.includes(searchTerm)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Initialize search if needed
// setupServiceSearch();

// Export functions for global access
window.bookService = bookService;
window.showNotification = showNotification;