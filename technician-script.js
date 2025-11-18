// Technician Dashboard JavaScript

// Get current technician session
function getCurrentTechnician() {
    try {
        return JSON.parse(
            sessionStorage.getItem('La ChiqSpaTechnicianSession') ||
            localStorage.getItem('La ChiqSpaTechnicianSession') ||
            'null'
        );
    } catch (error) {
        console.error('Error getting technician session:', error);
        return null;
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Technician dashboard initializing...');

    // Check authentication first
    if (!checkTechnicianAuth()) {
        return;
    }

    // If authenticated, initialize the dashboard
    initializeTechnicianDashboard();
    setupTechnicianEventListeners();
    loadTechnicianData();

    // Display technician info
    displayTechnicianInfo();
});

// Display technician information
function displayTechnicianInfo() {
    const technician = getCurrentTechnician();
    if (technician) {
        document.getElementById('tech-name').textContent = technician.name;

        // Set profile form values
        document.getElementById('profile-name').value = technician.name || '';
        document.getElementById('profile-email').value = technician.email || '';
        document.getElementById('profile-phone').value = technician.phone || '';
        document.getElementById('profile-specialty').value = technician.specialty || '';
    }
}

// Initialize technician dashboard
function initializeTechnicianDashboard() {
    updateCurrentDate();
    updatePageTitle('My Schedule');

    // Set today's date as default for schedule
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('schedule-date').value = today;
}

// Set up event listeners
function setupTechnicianEventListeners() {
    // Navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');
            switchTechnicianPage(targetPage);

            // Update active state
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // User dropdown
    setupTechnicianDropdown();

    // Schedule date filter
    document.getElementById('schedule-date').addEventListener('change', loadTechnicianAppointments);

    // Client search
    document.getElementById('client-search').addEventListener('input', searchTechnicianClients);

    // Forms
    document.getElementById('techProfileForm').addEventListener('submit', updateTechnicianProfile);
    document.getElementById('techPasswordForm').addEventListener('submit', changeTechnicianPassword);
}

// User dropdown for technician
function setupTechnicianDropdown() {
    const userMenu = document.querySelector('.user-info');
    const dropdown = document.getElementById('userDropdown');

    if (userMenu && dropdown) {
        userMenu.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdown.classList.toggle('show');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function() {
            dropdown.classList.remove('show');
        });
    }
}

// Switch between technician pages
function switchTechnicianPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page-content');
    pages.forEach(page => page.classList.remove('active'));

    // Show target page
    const targetPage = document.getElementById(`${pageId}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
        updatePageTitle(getTechnicianPageTitle(pageId));
        loadTechnicianPageData(pageId);
    }
}

// Get page title for header
function getTechnicianPageTitle(pageId) {
    const titles = {
        schedule: 'My Schedule',
        clients: 'My Clients',
        profile: 'My Profile'
    };
    return titles[pageId] || 'Technician Dashboard';
}

// Update page title in header
function updatePageTitle(title) {
    document.getElementById('page-title').textContent = title;
}

// Update current date display
function updateCurrentDate() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    const dateString = now.toLocaleDateString('en-US', options);
    document.getElementById('currentDate').textContent = dateString;
}

// Load data for specific page
function loadTechnicianPageData(pageId) {
    switch (pageId) {
        case 'schedule':
            loadTechnicianAppointments();
            break;
        case 'clients':
            loadTechnicianClients();
            break;
        case 'profile':
            // Profile data is already loaded in displayTechnicianInfo
            break;
    }
}

// Load all initial technician data
function loadTechnicianData() {
    loadTechnicianAppointments();
}

// Load technician's appointments
function loadTechnicianAppointments() {
    const technician = getCurrentTechnician();
    if (!technician) return;

    const selectedDate = document.getElementById('schedule-date').value;
    const container = document.getElementById('tech-appointments');

    if (!container) return;

    container.innerHTML = '';

    // Get all appointments from localStorage or use sample data
    const allAppointments = JSON.parse(localStorage.getItem('La ChiqSpaAppointments') || '[]');

    // Filter appointments for this technician on selected date
    const technicianAppointments = allAppointments.filter(apt =>
        apt.technician === technician.name && apt.date === selectedDate
    );

    // Update stats
    document.getElementById('today-count').textContent = technicianAppointments.length;
    document.getElementById('completed-count').textContent = technicianAppointments.filter(apt => apt.status === 'completed').length;
    document.getElementById('pending-count').textContent = technicianAppointments.filter(apt => apt.status === 'pending' || apt.status === 'confirmed').length;

    if (technicianAppointments.length === 0) {
        container.innerHTML = `
          <div class="empty-state">
              <i class="fas fa-calendar-times"></i>
              <h3>No appointments scheduled</h3>
              <p>You have no appointments for the selected date.</p>
          </div>
      `;
        return;
    }

    technicianAppointments.forEach(appointment => {
                const statusClass = `status-${appointment.status}`;

                const appointmentHTML = `
          <div class="appointment-item">
              <div class="appointment-info">
                  <h4>${appointment.client}</h4>
                  <p><strong>Service:</strong> ${appointment.service}</p>
                  <p><strong>Duration:</strong> ${appointment.duration || '1 hour'}</p>
                  <p><strong>Notes:</strong> ${appointment.notes || 'No special notes'}</p>
              </div>
              <div class="appointment-details">
                  <div class="appointment-time">${appointment.time}</div>
                  <span class="status-badge ${statusClass}">${appointment.status}</span>
                  <div class="appointment-actions" style="margin-top: 0.5rem;">
                      ${appointment.status === 'confirmed' ? ` <
            button class = "btn-primary"
        onclick = "markAppointmentCompleted(${appointment.id})"
        style = "padding: 0.5rem 1rem; font-size: 0.9rem;" >
            Mark Complete <
            /button>
        ` : ''}
                  </div>
              </div>
          </div>
      `;
        container.innerHTML += appointmentHTML;
    });
}

// Load technician's clients
function loadTechnicianClients() {
    const technician = getCurrentTechnician();
    if (!technician) return;

    const container = document.getElementById('tech-clients-table');
    if (!container) return;

    container.innerHTML = '';

    // Get unique clients from technician's appointments
    const allAppointments = JSON.parse(localStorage.getItem('La ChiqSpaAppointments') || '[]');
    const technicianAppointments = allAppointments.filter(apt => apt.technician === technician.name);

    const uniqueClients = [];
    const clientMap = new Map();

    technicianAppointments.forEach(apt => {
        if (!clientMap.has(apt.client)) {
            clientMap.set(apt.client, true);
            uniqueClients.push({
                name: apt.client,
                lastService: apt.service,
                lastDate: apt.date,
                phone: apt.phone || 'N/A',
                email: apt.email || 'N/A'
            });
        }
    });

    if (uniqueClients.length === 0) {
        container.innerHTML = `
          <tr>
              <td colspan="5" style="text-align: center; padding: 2rem; color: var(--charcoal); opacity: 0.7;">
                  <i class="fas fa-users" style="font-size: 2rem; margin-bottom: 1rem; display: block;"></i>
                  <p>No clients found</p>
              </td>
          </tr>
      `;
        return;
    }

    uniqueClients.forEach(client => {
        const clientHTML = `
          <tr>
              <td>${client.name}</td>
              <td>${client.lastService}<br><small>${client.lastDate}</small></td>
              <td>No upcoming appointments</td>
              <td>
                  ${client.phone}<br>
                  <small>${client.email}</small>
              </td>
              <td>
                  <button class="btn-icon" title="Contact Client">
                      <i class="fas fa-envelope"></i>
                  </button>
                  <button class="btn-icon" title="View History">
                      <i class="fas fa-history"></i>
                  </button>
              </td>
          </tr>
      `;
        container.innerHTML += clientHTML;
    });
}

// Search technician's clients
function searchTechnicianClients() {
    const searchTerm = document.getElementById('client-search').value.toLowerCase();
    const container = document.getElementById('tech-clients-table');

    if (!container) return;

    // Reload all clients and filter (in a real app, this would be more efficient)
    loadTechnicianClients();

    if (searchTerm) {
        const rows = container.getElementsByTagName('tr');
        for (let row of rows) {
            const text = row.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    }
}

// Mark appointment as completed
function markAppointmentCompleted(appointmentId) {
    const allAppointments = JSON.parse(localStorage.getItem('La ChiqSpaAppointments') || '[]');
    const appointmentIndex = allAppointments.findIndex(apt => apt.id === appointmentId);

    if (appointmentIndex !== -1) {
        allAppointments[appointmentIndex].status = 'completed';
        localStorage.setItem('La ChiqSpaAppointments', JSON.stringify(allAppointments));

        showNotification('Appointment marked as completed!', 'success');
        loadTechnicianAppointments();
    }
}

// Update technician profile
function updateTechnicianProfile(e) {
    e.preventDefault();

    const technician = getCurrentTechnician();
    if (!technician) return;

    const updatedData = {
        ...technician,
        name: document.getElementById('profile-name').value,
        email: document.getElementById('profile-email').value,
        phone: document.getElementById('profile-phone').value
    };

    // Update in localStorage
    const allTechnicians = JSON.parse(localStorage.getItem('La ChiqSpaTechnicians') || '[]');
    const techIndex = allTechnicians.findIndex(tech => tech.id === technician.id);

    if (techIndex !== -1) {
        allTechnicians[techIndex] = {...allTechnicians[techIndex], ...updatedData };
        localStorage.setItem('La ChiqSpaTechnicians', JSON.stringify(allTechnicians));

        // Update session
        sessionStorage.setItem('La ChiqSpaTechnicianSession', JSON.stringify(updatedData));
        if (localStorage.getItem('La ChiqSpaTechnicianSession')) {
            localStorage.setItem('La ChiqSpaTechnicianSession', JSON.stringify(updatedData));
        }

        showNotification('Profile updated successfully!', 'success');
        displayTechnicianInfo(); // Refresh displayed info
    }
}

// Change technician password
function changeTechnicianPassword(e) {
    e.preventDefault();

    const currentPassword = document.getElementById('tech-current-password').value;
    const newPassword = document.getElementById('tech-new-password').value;
    const confirmPassword = document.getElementById('tech-confirm-password').value;

    if (newPassword !== confirmPassword) {
        showNotification('New passwords do not match!', 'error');
        return;
    }

    if (newPassword.length < 6) {
        showNotification('Password must be at least 6 characters long!', 'error');
        return;
    }

    const technician = getCurrentTechnician();
    if (!technician) return;

    // In a real app, verify current password first
    // For demo, we'll just update
    const updatedTechnician = {
        ...technician,
        password: newPassword
    };

    // Update in localStorage
    const allTechnicians = JSON.parse(localStorage.getItem('La ChiqSpaTechnicians') || '[]');
    const techIndex = allTechnicians.findIndex(tech => tech.id === technician.id);

    if (techIndex !== -1) {
        allTechnicians[techIndex].password = newPassword;
        localStorage.setItem('La ChiqSpaTechnicians', JSON.stringify(allTechnicians));

        showNotification('Password changed successfully!', 'success');
        document.getElementById('techPasswordForm').reset();
    }
}

// Technician logout
function technicianLogout() {
    if (confirm('Are you sure you want to logout?')) {
        sessionStorage.removeItem('La ChiqSpaTechnicianSession');
        localStorage.removeItem('La ChiqSpaTechnicianSession');
        window.location.href = 'technician-login.html';
    }
}

// Notification system (similar to admin)
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
          <i class="fas fa-${getNotificationIcon(type)}"></i>
          <span>${message}</span>
      </div>
      <button class="notification-close">&times;</button>
  `;

    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
          .notification {
              position: fixed;
              top: 2rem;
              right: 2rem;
              background: var(--white);
              padding: 1rem 1.5rem;
              border-radius: 8px;
              box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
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
              border-left-color: var(--error);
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
          }
      `;
        document.head.appendChild(styles);
    }

    // Add to page
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);

    // Close on click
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

// Add some sample data if none exists
function initializeSampleData() {
    if (!localStorage.getItem('La ChiqSpaAppointments')) {
        const sampleAppointments = [{
                id: 1,
                client: 'Sarah Johnson',
                service: 'Full Set Lashes',
                technician: 'Emma Wilson',
                date: new Date().toISOString().split('T')[0],
                time: '10:00 AM',
                status: 'confirmed',
                amount: 85,
                duration: '90 min',
                notes: 'Client prefers classic style'
            },
            {
                id: 2,
                client: 'Maria Garcia',
                service: 'Gel Manicure',
                technician: 'Emma Wilson',
                date: new Date().toISOString().split('T')[0],
                time: '2:00 PM',
                status: 'pending',
                amount: 45,
                duration: '45 min',
                notes: 'First time client'
            }
        ];
        localStorage.setItem('La ChiqSpaAppointments', JSON.stringify(sampleAppointments));
    }
}

// Call this in your initialization
initializeSampleData();