// Technician Login Functionality
document.addEventListener('DOMContentLoaded', function() {
    const techLoginForm = document.getElementById('technicianLoginForm');
    const togglePasswordBtn = document.getElementById('toggleTechPassword');
    const passwordInput = document.getElementById('tech-password');

    // Toggle password visibility
    if (togglePasswordBtn && passwordInput) {
        togglePasswordBtn.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            const eyeIcon = this.querySelector('i');
            if (type === 'text') {
                eyeIcon.classList.remove('fa-eye');
                eyeIcon.classList.add('fa-eye-slash');
            } else {
                eyeIcon.classList.remove('fa-eye-slash');
                eyeIcon.classList.add('fa-eye');
            }
        });
    }

    // Form submission
    if (techLoginForm) {
        techLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const username = document.getElementById('tech-username').value;
            const password = passwordInput.value;
            const remember = document.getElementById('tech-remember').checked;

            // Basic validation
            if (!username || !password) {
                showNotification('Please fill in all fields', 'error');
                return;
            }

            // Attempt login
            attemptTechnicianLogin(username, password, remember);
        });
    }

    // Technician login function
    function attemptTechnicianLogin(username, password, remember) {
        const submitBtn = techLoginForm.querySelector('.btn-auth');
        const originalText = submitBtn.innerHTML;

        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
        submitBtn.disabled = true;

        // Simulate API call delay
        setTimeout(() => {
            // Get technicians from localStorage
            const technicians = JSON.parse(localStorage.getItem('La ChiqSpaTechnicians') || '[]');
            const technician = technicians.find(tech =>
                tech.username === username && tech.password === password
            );

            if (technician) {
                // Create session
                const techSession = {
                    ...technician,
                    isTechnician: true,
                    loginTime: new Date().toISOString()
                };

                // Store session
                if (remember) {
                    localStorage.setItem('La ChiqSpaTechnicianSession', JSON.stringify(techSession));
                } else {
                    sessionStorage.setItem('La ChiqSpaTechnicianSession', JSON.stringify(techSession));
                }

                showNotification('Login successful! Redirecting...', 'success');

                // Redirect to technician dashboard
                setTimeout(() => {
                    window.location.href = 'technician-dashboard.html';
                }, 1500);
            } else {
                showNotification('Invalid username or password', 'error');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        }, 2000);
    }

    // Notification system (same as admin login)
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification-toast');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `notification-toast notification-${type}`;
        notification.innerHTML = `
          <div class="notification-content">
              <i class="fas fa-${getNotificationIcon(type)}"></i>
              <span>${message}</span>
          </div>
          <button class="notification-close">
              <i class="fas fa-times"></i>
          </button>
      `;

        // Add styles for notification
        notification.style.cssText = `
          position: fixed;
          top: 100px;
          right: 2rem;
          background: ${getNotificationColor(type)};
          color: white;
          padding: 1rem 1.5rem;
          border-radius: 8px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          display: flex;
          align-items: center;
          gap: 1rem;
          z-index: 10000;
          max-width: 400px;
          animation: slideInRight 0.3s ease;
          border-left: 4px solid ${getNotificationBorderColor(type)};
      `;

        document.body.appendChild(notification);

        // Add close functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        });

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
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

    function getNotificationColor(type) {
        const colors = {
            success: '#27ae60',
            error: '#e74c3c',
            warning: '#f39c12',
            info: '#8A9B8C'
        };
        return colors[type] || '#8A9B8C';
    }

    function getNotificationBorderColor(type) {
        const colors = {
            success: '#219653',
            error: '#c0392b',
            warning: '#e67e22',
            info: '#7a8c7c'
        };
        return colors[type] || '#7a8c7c';
    }

    // Add keyframe animations for notifications
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
      }
      
      @keyframes slideOutRight {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(100%); opacity: 0; }
      }
      
      .notification-content {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex: 1;
      }
      
      .notification-close {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          opacity: 0.8;
          padding: 0.25rem;
          border-radius: 4px;
          transition: opacity 0.3s ease;
      }
      
      .notification-close:hover {
          opacity: 1;
          background: rgba(255,255,255,0.1);
      }
  `;
    document.head.appendChild(style);
});