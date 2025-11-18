// Admin Login JavaScript - Fixed Version

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Admin login page loaded');
    initializeAdminLogin();
    setupAdminEventListeners();
    checkAdminAuthenticationStatus();
});

// Initialize admin login page
function initializeAdminLogin() {
    updateActiveNavLink();
    setupScrollEffects();

    // Check if admin is already logged in
    if (isAdminLoggedIn()) {
        console.log('Admin already logged in, redirecting...');
        redirectToAdminDashboard();
    } else {
        console.log('No admin session found');
    }
}

// Set up event listeners
function setupAdminEventListeners() {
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

    // Admin login form submission
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        console.log('Admin login form found, adding event listener');
        adminLoginForm.addEventListener('submit', handleAdminLogin);
    } else {
        console.error('Admin login form not found!');
    }

    // Toggle password visibility
    const toggleAdminPassword = document.getElementById('toggleAdminPassword');
    if (toggleAdminPassword) {
        toggleAdminPassword.addEventListener('click', function() {
            togglePasswordVisibility('admin-password', this);
        });
    }
}

// Handle admin login form submission - FIXED VERSION
function handleAdminLogin(e) {
    e.preventDefault();
    console.log('Admin login form submitted');

    const email = document.getElementById('admin-email').value;
    const password = document.getElementById('admin-password').value;
    const rememberMe = document.getElementById('admin-remember').checked;

    // Basic validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    // Show loading state
    const submitButton = e.target.querySelector('.btn-auth');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
    submitButton.disabled = true;

    console.log('Attempting admin login with:', { email, password: '***' });

    // Simulate API call
    setTimeout(() => {
        // In a real app, this would be a secure API call to verify admin credentials
        const adminCredentials = {
            email: 'admin@lachiqspa.com',
            password: 'admin123' // In real app, this would be hashed and secure
        };

        console.log('Checking credentials against:', adminCredentials.email);

        if (email === adminCredentials.email && password === adminCredentials.password) {
            // Admin login successful
            console.log('Admin credentials valid');
            const adminSession = {
                id: 'ADMIN-001',
                email: email,
                name: 'Spa Administrator',
                isAdmin: true,
                permissions: ['view_appointments', 'manage_technicians', 'view_reports', 'manage_services'],
                loginTime: new Date().toISOString()
            };

            // Store session
            try {
                if (rememberMe) {
                    localStorage.setItem('La ChiqSpaAdminSession', JSON.stringify(adminSession));
                    console.log('Admin session saved to localStorage');
                } else {
                    sessionStorage.setItem('La ChiqSpaAdminSession', JSON.stringify(adminSession));
                    console.log('Admin session saved to sessionStorage');
                }
            } catch (error) {
                console.error('Error saving admin session:', error);
                showNotification('Error saving session', 'error');
                return;
            }

            showNotification('Admin access granted! Redirecting to dashboard...', 'success');

            // Redirect to admin dashboard - FIXED: Added slight delay to ensure session is saved
            setTimeout(() => {
                console.log('Redirecting to admin dashboard...');
                window.location.href = 'admin-dashboard.html';
            }, 1000);
        } else {
            // Login failed
            console.log('Invalid admin credentials');
            showNotification('Invalid admin credentials', 'error');
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }
    }, 1000);
}

// Check if admin is logged in - FIXED VERSION
function isAdminLoggedIn() {
    try {
        const session = JSON.parse(
            sessionStorage.getItem('La ChiqSpaAdminSession') ||
            localStorage.getItem('La ChiqSpaAdminSession') ||
            'null'
        );
        console.log('Admin session check:', session);
        return session !== null && session.isAdmin === true;
    } catch (error) {
        console.error('Error checking admin session:', error);
        return false;
    }
}

// Get current admin session
function getCurrentAdmin() {
    try {
        return JSON.parse(
            sessionStorage.getItem('La ChiqSpaAdminSession') ||
            localStorage.getItem('La ChiqSpaAdminSession') ||
            'null'
        );
    } catch (error) {
        console.error('Error getting admin session:', error);
        return null;
    }
}

// Redirect to admin dashboard
function redirectToAdminDashboard() {
    console.log('Redirecting to admin dashboard');
    window.location.href = 'admin-dashboard.html';
}

// Check admin authentication status
function checkAdminAuthenticationStatus() {
    console.log('Checking admin authentication status...');
    if (isAdminLoggedIn()) {
        console.log('Admin is logged in, redirecting...');
        redirectToAdminDashboard();
    } else {
        console.log('Admin is not logged in');
    }
}

// Toggle password visibility
function togglePasswordVisibility(inputId, button) {
    const input = document.getElementById(inputId);
    const icon = button.querySelector('i');

    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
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

    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// Notification system
function showNotification(message, type = 'info') {
    console.log(`Notification: ${message} (${type})`);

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
              border-left-color: #27ae60;
          }
          
          .notification-error {
              border-left-color: #e74c3c;
          }
          
          .notification-warning {
              border-left-color: #f39c12;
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