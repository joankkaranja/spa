// Login Page JavaScript

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeLoginPage();
    setupEventListeners();
    checkAuthenticationStatus();
});

// Initialize login page
function initializeLoginPage() {
    updateActiveNavLink();
    setupScrollEffects();

    // Check if user is already logged in
    if (isUserLoggedIn()) {
        redirectToBooking();
    }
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

    // Auth tabs
    const authTabs = document.querySelectorAll('.auth-tab');
    authTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            switchAuthTab(targetTab);
        });
    });

    // Login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Signup form submission
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Forgot password form submission
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', handleForgotPassword);
    }

    // Toggle password visibility
    const toggleLoginPassword = document.getElementById('toggleLoginPassword');
    if (toggleLoginPassword) {
        toggleLoginPassword.addEventListener('click', function() {
            togglePasswordVisibility('login-password', this);
        });
    }

    const toggleSignupPassword = document.getElementById('toggleSignupPassword');
    if (toggleSignupPassword) {
        toggleSignupPassword.addEventListener('click', function() {
            togglePasswordVisibility('signup-password', this);
        });
    }

    // Password strength indicator
    const signupPassword = document.getElementById('signup-password');
    if (signupPassword) {
        signupPassword.addEventListener('input', updatePasswordStrength);
    }

    // Forgot password link
    const forgotPasswordLink = document.querySelector('.forgot-password');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            showForgotPasswordModal();
        });
    }

    // Close modal buttons
    const closeModalButtons = document.querySelectorAll('.close-modal');
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.style.display = 'none';
        });
    });

    // Close modal when clicking outside
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.style.display = 'none';
            }
        });
    });

    // Social login buttons
    const googleButton = document.querySelector('.btn-google');
    if (googleButton) {
        googleButton.addEventListener('click', handleGoogleLogin);
    }

    const facebookButton = document.querySelector('.btn-facebook');
    if (facebookButton) {
        facebookButton.addEventListener('click', handleFacebookLogin);
    }
}

// Switch between login and signup tabs
function switchAuthTab(tabName) {
    // Update tabs
    const authTabs = document.querySelectorAll('.auth-tab');
    authTabs.forEach(tab => {
        if (tab.getAttribute('data-tab') === tabName) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });

    // Update forms
    const authForms = document.querySelectorAll('.auth-form');
    authForms.forEach(form => {
        if (form.id === `${tabName}-form`) {
            form.classList.add('active');
        } else {
            form.classList.remove('active');
        }
    });
}

// Handle login form submission
function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;

    // Basic validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    // Show loading state
    const submitButton = e.target.querySelector('.btn-auth');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
    submitButton.disabled = true;

    // Simulate API call
    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('La ChiqSpaUsers') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Login successful
            const sessionData = {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                phone: user.phone,
                isAdmin: false,
                loginTime: new Date().toISOString()
            };

            // Store session
            if (rememberMe) {
                localStorage.setItem('La ChiqSpaUserSession', JSON.stringify(sessionData));
            } else {
                sessionStorage.setItem('La ChiqSpaUserSession', JSON.stringify(sessionData));
            }

            showNotification('Login successful! Redirecting...', 'success');

            // Redirect to booking page
            setTimeout(() => {
                window.location.href = 'booking.html';
            }, 1500);
        } else {
            // Login failed
            showNotification('Invalid email or password', 'error');
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }
    }, 1000);
}

// Handle signup form submission
function handleSignup(e) {
    e.preventDefault();

    const firstName = document.getElementById('signup-firstname').value;
    const lastName = document.getElementById('signup-lastname').value;
    const email = document.getElementById('signup-email').value;
    const phone = document.getElementById('signup-phone').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    const newsletter = document.getElementById('newsletter-signup').checked;
    const terms = document.getElementById('terms').checked;

    // Validation
    if (!firstName || !lastName || !email || !phone || !password || !confirmPassword) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }

    if (!terms) {
        showNotification('Please agree to the terms and conditions', 'error');
        return;
    }

    // Check password strength
    const strength = checkPasswordStrength(password);
    if (strength === 'weak') {
        showNotification('Please choose a stronger password', 'warning');
        return;
    }

    // Show loading state
    const submitButton = e.target.querySelector('.btn-auth');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
    submitButton.disabled = true;

    // Simulate API call
    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('La ChiqSpaUsers') || '[]');

        // Check if user already exists
        if (users.find(u => u.email === email)) {
            showNotification('An account with this email already exists', 'error');
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
            return;
        }

        // Create new user
        const newUser = {
            id: generateUserId(),
            firstName,
            lastName,
            email,
            phone,
            password, // In real app, this would be hashed
            newsletter,
            joinDate: new Date().toISOString(),
            loyaltyPoints: 100 // Welcome bonus
        };

        users.push(newUser);
        localStorage.setItem('La ChiqSpaUsers', JSON.stringify(users));

        // Auto-login the new user
        const sessionData = {
            id: newUser.id,
            email: newUser.email,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            phone: newUser.phone,
            isAdmin: false,
            loginTime: new Date().toISOString()
        };

        sessionStorage.setItem('La ChiqSpaUserSession', JSON.stringify(sessionData));

        showNotification('Account created successfully! Welcome to La Chiq Spa!', 'success');

        // Redirect to booking page
        setTimeout(() => {
            window.location.href = 'booking.html';
        }, 1500);
    }, 1000);
}

// Handle forgot password
function handleForgotPassword(e) {
    e.preventDefault();

    const email = document.getElementById('reset-email').value;

    if (!email) {
        showNotification('Please enter your email address', 'error');
        return;
    }

    // Show loading state
    const submitButton = e.target.querySelector('.btn-auth');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitButton.disabled = true;

    // Simulate API call
    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('La ChiqSpaUsers') || '[]');
        const userExists = users.find(u => u.email === email);

        if (userExists) {
            showNotification('Password reset link sent to your email', 'success');
            document.getElementById('forgotPasswordModal').style.display = 'none';
            document.getElementById('reset-email').value = '';
        } else {
            showNotification('No account found with this email address', 'error');
        }

        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
    }, 1000);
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

// Update password strength indicator
function updatePasswordStrength() {
    const password = document.getElementById('signup-password').value;
    const strengthFill = document.getElementById('passwordStrength');
    const strengthText = document.getElementById('passwordStrengthText');

    const strength = checkPasswordStrength(password);

    strengthFill.className = 'strength-fill ' + strength;
    strengthText.className = 'strength-text ' + strength;
    strengthText.textContent = strength.charAt(0).toUpperCase() + strength.slice(1);
}

// Check password strength
function checkPasswordStrength(password) {
    let strength = 0;

    if (password.length >= 8) strength++;
    if (password.match(/[a-z]+/)) strength++;
    if (password.match(/[A-Z]+/)) strength++;
    if (password.match(/[0-9]+/)) strength++;
    if (password.match(/[!@#$%^&*(),.?":{}|<>]+/)) strength++;

    if (strength < 2) return 'weak';
    if (strength < 4) return 'medium';
    return 'strong';
}

// Show forgot password modal
function showForgotPasswordModal() {
    document.getElementById('forgotPasswordModal').style.display = 'block';
}

// Handle social logins (simulated)
function handleGoogleLogin() {
    showNotification('Google login would be implemented here', 'info');
    // In real app, this would integrate with Google OAuth
}

function handleFacebookLogin() {
    showNotification('Facebook login would be implemented here', 'info');
    // In real app, this would integrate with Facebook OAuth
}

// Check if user is logged in
function isUserLoggedIn() {
    const session = JSON.parse(sessionStorage.getItem('La ChiqSpaUserSession') ||
        localStorage.getItem('La ChiqSpaUserSession') || 'null');
    return session !== null;
}

// Get current user session
function getCurrentUser() {
    return JSON.parse(sessionStorage.getItem('La ChiqSpaUserSession') ||
        localStorage.getItem('La ChiqSpaUserSession') || 'null');
}

// Redirect to booking page
function redirectToBooking() {
    window.location.href = 'booking.html';
}

// Generate unique user ID
function generateUserId() {
    return 'USER-' + Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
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
}

// Check authentication status and update UI
function checkAuthenticationStatus() {
    if (isUserLoggedIn()) {
        const user = getCurrentUser();
        const loginButton = document.querySelector('.btn-login');
        if (loginButton) {
            loginButton.innerHTML = `<i class="fas fa-user-check"></i> ${user.firstName}`;
            loginButton.href = 'profile.html'; // You can create a profile page later
        }
    }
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
              border-left-color: var(--success);
          }
          
          .notification-error {
              border-left-color: var(--error);
          }
          
          .notification-warning {
              border-left-color: var(--warning);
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

// Export functions for global access
window.isUserLoggedIn = isUserLoggedIn;
window.getCurrentUser = getCurrentUser;
window.showNotification = showNotification;