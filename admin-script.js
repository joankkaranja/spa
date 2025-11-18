// Admin Dashboard JavaScript - With Authentication

// Check admin authentication
function checkAdminAuthentication() {
    try {
        const adminSession = JSON.parse(
            sessionStorage.getItem('La ChiqSpaAdminSession') ||
            localStorage.getItem('La ChiqSpaAdminSession') ||
            'null'
        );

        console.log('Admin script auth check:', adminSession);

        if (!adminSession || !adminSession.isAdmin) {
            console.log('Admin not authenticated, redirecting...');
            window.location.href = 'admin-login.html';
            return false;
        }
        return true;
    } catch (error) {
        console.error('Error in admin authentication:', error);
        window.location.href = 'admin-login.html';
        return false;
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Admin dashboard initializing...');

    // Check authentication first
    if (!checkAdminAuthentication()) {
        return;
    }

    // If authenticated, initialize the dashboard
    initializeDashboard();
    setupEventListeners();
    loadAllData();

    // Display admin info
    displayAdminInfo();
});

// Display admin information
function displayAdminInfo() {
    const admin = getCurrentAdmin();
    if (admin) {
        const userMenu = document.querySelector('.user-info');
        if (userMenu) {
            userMenu.querySelector('span').textContent = admin.name || 'Admin User';
        }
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

// Logout function for admin
function adminLogout() {
    // Clear both session and local storage
    sessionStorage.removeItem('La ChiqSpaAdminSession');
    localStorage.removeItem('La ChiqSpaAdminSession');

    // Redirect to admin login page
    window.location.href = 'admin-login.html';
}

// Add logout functionality to user menu
function setupEventListeners() {
    // ... your existing event listeners ...

    // Add logout functionality
    const userMenu = document.querySelector('.user-info');
    if (userMenu) {
        userMenu.addEventListener('click', function() {
            // Create logout option (you can enhance this with a dropdown)
            if (confirm('Are you sure you want to logout?')) {
                adminLogout();
            }
        });
    }

    // ... rest of your existing event listeners ...
}



// Admin Dashboard JavaScript - Complete Version

// Sample data for the entire application
const spaData = {
    appointments: [
        { id: 1, client: 'Sarah Johnson', service: 'Full Set Lashes', technician: 'Emma Wilson', date: '2024-01-15', time: '10:00 AM', status: 'confirmed', amount: 85 },
        { id: 2, client: 'Maria Garcia', service: 'Gel Manicure', technician: 'Sophia Chen', date: '2024-01-15', time: '11:30 AM', status: 'confirmed', amount: 45 },
        { id: 3, client: 'Lisa Brown', service: 'Facial Treatment', technician: 'Jessica Lee', date: '2024-01-15', time: '2:00 PM', status: 'pending', amount: 75 },
        { id: 4, client: 'Amy Davis', service: 'Eyebrow Shaping', technician: 'Rachel Kim', date: '2024-01-15', time: '3:30 PM', status: 'confirmed', amount: 35 },
        { id: 5, client: 'Jennifer Wilson', service: 'Classic Pedicure', technician: 'Sophia Chen', date: '2024-01-16', time: '10:00 AM', status: 'confirmed', amount: 40 },
        { id: 6, client: 'Nicole Taylor', service: 'Lash Extensions', technician: 'Emma Wilson', date: '2024-01-16', time: '1:00 PM', status: 'completed', amount: 120 }
    ],
    technicians: [
        { id: 1, name: 'Emma Wilson', specialty: 'Eyelashes', email: 'emma@La Chiqspa.com', phone: '(555) 123-4567', status: 'available', appointments: 3, rating: 4.9 },
        { id: 2, name: 'Sophia Chen', specialty: 'Nails', email: 'sophia@La Chiqspa.com', phone: '(555) 123-4568', status: 'available', appointments: 2, rating: 4.8 },
        { id: 3, name: 'Jessica Lee', specialty: 'Facials', email: 'jessica@La Chiqspa.com', phone: '(555) 123-4569', status: 'busy', appointments: 1, rating: 4.7 },
        { id: 4, name: 'Rachel Kim', specialty: 'Eyebrows', email: 'rachel@La Chiqspa.com', phone: '(555) 123-4570', status: 'available', appointments: 2, rating: 4.9 }
    ],
    clients: [
        { id: 1, name: 'Sarah Johnson', email: 'sarah@email.com', phone: '(555) 987-6543', lastVisit: '2024-01-10', totalVisits: 12, loyaltyPoints: 120 },
        { id: 2, name: 'Maria Garcia', email: 'maria@email.com', phone: '(555) 987-6544', lastVisit: '2024-01-08', totalVisits: 8, loyaltyPoints: 80 },
        { id: 3, name: 'Lisa Brown', email: 'lisa@email.com', phone: '(555) 987-6545', lastVisit: '2024-01-05', totalVisits: 15, loyaltyPoints: 150 },
        { id: 4, name: 'Amy Davis', email: 'amy@email.com', phone: '(555) 987-6546', lastVisit: '2024-01-12', totalVisits: 6, loyaltyPoints: 60 },
        { id: 5, name: 'Jennifer Wilson', email: 'jennifer@email.com', phone: '(555) 987-6547', lastVisit: '2024-01-03', totalVisits: 20, loyaltyPoints: 200 }
    ],
    services: {
        nails: [
            { id: 1, name: 'Classic Manicure', duration: '30 min', price: 25 },
            { id: 2, name: 'Gel Manicure', duration: '45 min', price: 45 },
            { id: 3, name: 'Classic Pedicure', duration: '45 min', price: 35 },
            { id: 4, name: 'Spa Pedicure', duration: '60 min', price: 55 }
        ],
        facials: [
            { id: 5, name: 'Basic Facial', duration: '60 min', price: 75 },
            { id: 6, name: 'Anti-Aging Facial', duration: '90 min', price: 120 },
            { id: 7, name: 'Hydrating Facial', duration: '75 min', price: 95 }
        ],
        eyelashes: [
            { id: 8, name: 'Classic Lashes', duration: '90 min', price: 85 },
            { id: 9, name: 'Volume Lashes', duration: '120 min', price: 120 },
            { id: 10, name: 'Lash Lift & Tint', duration: '60 min', price: 65 }
        ],
        eyebrows: [
            { id: 11, name: 'Eyebrow Shaping', duration: '30 min', price: 35 },
            { id: 12, name: 'Henna Brows', duration: '45 min', price: 50 },
            { id: 13, name: 'Brow Lamination', duration: '60 min', price: 75 }
        ]
    },
    stats: {
        todayAppointments: 8,
        totalClients: 142,
        revenueToday: 1240,
        availableTechnicians: 3
    }
};

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupEventListeners();
    loadAllData();
});

// Initialize dashboard components
function initializeDashboard() {
    updateCurrentDate();
    updatePageTitle('Dashboard');
}

// Set up all event listeners
function setupEventListeners() {
    // Navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');
            switchPage(targetPage);

            // Update active state
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Filter events
    document.getElementById('status-filter').addEventListener('change', filterAppointments);
    document.getElementById('date-filter').addEventListener('change', filterAppointments);
    document.getElementById('report-period').addEventListener('change', updateReports);
    document.getElementById('client-search').addEventListener('input', searchClients);
}

// Switch between pages
function switchPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page-content');
    pages.forEach(page => page.classList.remove('active'));

    // Show target page
    const targetPage = document.getElementById(`${pageId}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
        updatePageTitle(getPageTitle(pageId));
        loadPageData(pageId);
    }
}

// Get page title for header
function getPageTitle(pageId) {
    const titles = {
        dashboard: 'Dashboard',
        appointments: 'Appointments',
        technicians: 'Technicians',
        clients: 'Clients',
        services: 'Services',
        reports: 'Reports & Analytics'
    };
    return titles[pageId] || 'Admin Dashboard';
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
function loadPageData(pageId) {
    switch (pageId) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'appointments':
            loadAppointmentsData();
            break;
        case 'technicians':
            loadTechniciansData();
            break;
        case 'clients':
            loadClientsData();
            break;
        case 'services':
            loadServicesData();
            break;
        case 'reports':
            loadReportsData();
            break;
    }
}

// Load all initial data
function loadAllData() {
    loadDashboardData();
}

// ==================== DASHBOARD FUNCTIONS ====================
function loadDashboardData() {
    updateStats();
    loadTodayBookings();
    loadTechnicianSchedule();
}

function updateStats() {
    // Stats are already set in the HTML, but we can update them dynamically if needed
    console.log('Stats updated');
}

function loadTodayBookings() {
    const container = document.getElementById('today-bookings');
    if (!container) return;

    container.innerHTML = '';

    const today = new Date().toISOString().split('T')[0];
    const todayAppointments = spaData.appointments.filter(apt => apt.date === today);

    todayAppointments.forEach(appointment => {
        const statusClass = `status-${appointment.status}`;

        const appointmentHTML = `
          <div class="appointment-item">
              <div class="appointment-info">
                  <h4>${appointment.client}</h4>
                  <p>${appointment.service} with ${appointment.technician}</p>
              </div>
              <div class="appointment-details">
                  <span class="appointment-time">${appointment.time}</span>
                  <span class="status-badge ${statusClass}">${appointment.status}</span>
              </div>
          </div>
      `;
        container.innerHTML += appointmentHTML;
    });
}

function loadTechnicianSchedule() {
    const container = document.getElementById('tech-schedule');
    if (!container) return;

    container.innerHTML = '';

    spaData.technicians.forEach(tech => {
        const statusClass = `status-${tech.status}`;

        const techHTML = `
          <div class="tech-card">
              <h4>${tech.name}</h4>
              <p>Specialty: ${tech.specialty}</p>
              <p>Appointments today: <strong>${tech.appointments}</strong></p>
              <p><span class="status-badge ${statusClass}">${tech.status}</span></p>
              <div class="tech-schedule-list">
                  <div class="schedule-item">
                      <span>Rating:</span>
                      <span>${tech.rating}/5.0</span>
                  </div>
              </div>
          </div>
      `;
        container.innerHTML += techHTML;
    });
}

// ==================== APPOINTMENTS FUNCTIONS ====================
function loadAppointmentsData() {
    const container = document.getElementById('appointments-table-body');
    if (!container) return;

    container.innerHTML = '';

    spaData.appointments.forEach(appointment => {
        const statusClass = `status-${appointment.status}`;

        const appointmentHTML = `
          <tr>
              <td>${appointment.client}</td>
              <td>${appointment.service}</td>
              <td>${appointment.technician}</td>
              <td>${appointment.date} at ${appointment.time}</td>
              <td><span class="status-badge ${statusClass}">${appointment.status}</span></td>
              <td>$${appointment.amount}</td>
              <td>
                  <div class="action-buttons">
                      <button class="btn-icon btn-edit" title="Edit" onclick="editAppointment(${appointment.id})">
                          <i class="fas fa-edit"></i>
                      </button>
                      <button class="btn-icon btn-delete" title="Delete" onclick="deleteAppointment(${appointment.id})">
                          <i class="fas fa-trash"></i>
                      </button>
                  </div>
              </td>
          </tr>
      `;
        container.innerHTML += appointmentHTML;
    });
}

function filterAppointments() {
    const statusFilter = document.getElementById('status-filter').value;
    const dateFilter = document.getElementById('date-filter').value;

    let filteredAppointments = spaData.appointments;

    if (statusFilter !== 'all') {
        filteredAppointments = filteredAppointments.filter(apt => apt.status === statusFilter);
    }

    if (dateFilter) {
        filteredAppointments = filteredAppointments.filter(apt => apt.date === dateFilter);
    }

    // Re-render the table with filtered data
    const container = document.getElementById('appointments-table-body');
    container.innerHTML = '';

    filteredAppointments.forEach(appointment => {
        const statusClass = `status-${appointment.status}`;

        const appointmentHTML = `
          <tr>
              <td>${appointment.client}</td>
              <td>${appointment.service}</td>
              <td>${appointment.technician}</td>
              <td>${appointment.date} at ${appointment.time}</td>
              <td><span class="status-badge ${statusClass}">${appointment.status}</span></td>
              <td>$${appointment.amount}</td>
              <td>
                  <div class="action-buttons">
                      <button class="btn-icon btn-edit" title="Edit">
                          <i class="fas fa-edit"></i>
                      </button>
                      <button class="btn-icon btn-delete" title="Delete">
                          <i class="fas fa-trash"></i>
                      </button>
                  </div>
              </td>
          </tr>
      `;
        container.innerHTML += appointmentHTML;
    });
}

// ==================== TECHNICIANS FUNCTIONS ====================
function loadTechniciansData() {
    const container = document.getElementById('technicians-table-body');
    if (!container) return;

    container.innerHTML = '';

    spaData.technicians.forEach(tech => {
        const statusClass = `status-${tech.status}`;

        const techHTML = `
          <tr>
              <td>${tech.name}</td>
              <td>${tech.specialty}</td>
              <td>${tech.phone}<br>${tech.email}</td>
              <td><span class="status-badge ${statusClass}">${tech.status}</span></td>
              <td>${tech.appointments}</td>
              <td>${tech.rating}/5.0</td>
              <td>
                  <div class="action-buttons">
                      <button class="btn-icon btn-edit" title="Edit">
                          <i class="fas fa-edit"></i>
                      </button>
                      <button class="btn-icon btn-delete" title="Delete">
                          <i class="fas fa-trash"></i>
                      </button>
                      <button class="btn-icon" title="Schedule">
                          <i class="fas fa-calendar"></i>
                      </button>
                  </div>
              </td>
          </tr>
      `;
        container.innerHTML += techHTML;
    });
}

// ==================== CLIENTS FUNCTIONS ====================
function loadClientsData() {
    const container = document.getElementById('clients-table-body');
    if (!container) return;

    container.innerHTML = '';

    spaData.clients.forEach(client => {
        const clientHTML = `
          <tr>
              <td>${client.name}</td>
              <td>${client.email}</td>
              <td>${client.phone}</td>
              <td>${client.lastVisit}</td>
              <td>${client.totalVisits}</td>
              <td>${client.loyaltyPoints}</td>
              <td>
                  <div class="action-buttons">
                      <button class="btn-icon btn-edit" title="Edit">
                          <i class="fas fa-edit"></i>
                      </button>
                      <button class="btn-icon" title="View History">
                          <i class="fas fa-history"></i>
                      </button>
                      <button class="btn-icon" title="Send Message">
                          <i class="fas fa-envelope"></i>
                      </button>
                  </div>
              </td>
          </tr>
      `;
        container.innerHTML += clientHTML;
    });
}

function searchClients() {
    const searchTerm = document.getElementById('client-search').value.toLowerCase();
    const container = document.getElementById('clients-table-body');

    if (!container) return;

    container.innerHTML = '';

    const filteredClients = spaData.clients.filter(client =>
        client.name.toLowerCase().includes(searchTerm) ||
        client.email.toLowerCase().includes(searchTerm)
    );

    filteredClients.forEach(client => {
        const clientHTML = `
          <tr>
              <td>${client.name}</td>
              <td>${client.email}</td>
              <td>${client.phone}</td>
              <td>${client.lastVisit}</td>
              <td>${client.totalVisits}</td>
              <td>${client.loyaltyPoints}</td>
              <td>
                  <div class="action-buttons">
                      <button class="btn-icon btn-edit" title="Edit">
                          <i class="fas fa-edit"></i>
                      </button>
                      <button class="btn-icon" title="View History">
                          <i class="fas fa-history"></i>
                      </button>
                      <button class="btn-icon" title="Send Message">
                          <i class="fas fa-envelope"></i>
                      </button>
                  </div>
              </td>
          </tr>
      `;
        container.innerHTML += clientHTML;
    });
}

// ==================== SERVICES FUNCTIONS ====================
function loadServicesData() {
    // Load nail services
    const nailContainer = document.getElementById('nail-services');
    if (nailContainer) {
        nailContainer.innerHTML = '';
        spaData.services.nails.forEach(service => {
            nailContainer.innerHTML += createServiceHTML(service);
        });
    }

    // Load facial services
    const facialContainer = document.getElementById('facial-services');
    if (facialContainer) {
        facialContainer.innerHTML = '';
        spaData.services.facials.forEach(service => {
            facialContainer.innerHTML += createServiceHTML(service);
        });
    }

    // Load eyelash services
    const eyelashContainer = document.getElementById('eyelash-services');
    if (eyelashContainer) {
        eyelashContainer.innerHTML = '';
        spaData.services.eyelashes.forEach(service => {
            eyelashContainer.innerHTML += createServiceHTML(service);
        });
    }

    // Load eyebrow services
    const eyebrowContainer = document.getElementById('eyebrow-services');
    if (eyebrowContainer) {
        eyebrowContainer.innerHTML = '';
        spaData.services.eyebrows.forEach(service => {
            eyebrowContainer.innerHTML += createServiceHTML(service);
        });
    }
}

function createServiceHTML(service) {
    return `
      <div class="service-item">
          <div class="service-header">
              <div class="service-name">${service.name}</div>
              <div class="service-price">$${service.price}</div>
          </div>
          <div class="service-duration">${service.duration}</div>
          <div class="action-buttons" style="margin-top: 0.5rem;">
              <button class="btn-icon btn-edit" title="Edit">
                  <i class="fas fa-edit"></i>
              </button>
              <button class="btn-icon btn-delete" title="Delete">
                  <i class="fas fa-trash"></i>
              </button>
          </div>
      </div>
  `;
}

// ==================== REPORTS FUNCTIONS ====================
function loadReportsData() {
    loadPopularServices();
    loadTechnicianPerformance();
}

function loadPopularServices() {
    const container = document.getElementById('popular-services');
    if (!container) return;

    container.innerHTML = `
      <div class="popular-service-item">
          <div class="service-name">Classic Lashes</div>
          <div class="service-stats">
              <div class="stat">
                  <div class="stat-value">24</div>
                  <div class="stat-label">Bookings</div>
              </div>
              <div class="stat">
                  <div class="stat-value">Ksh44,000</div>
                  <div class="stat-label">Revenue</div>
              </div>
          </div>
      </div>
      <div class="popular-service-item">
          <div class="service-name">Gel Manicure</div>
          <div class="service-stats">
              <div class="stat">
                  <div class="stat-value">18</div>
                  <div class="stat-label">Bookings</div>
              </div>
              <div class="stat">
                  <div class="stat-value">Ksh22,000</div>
                  <div class="stat-label">Revenue</div>
              </div>
          </div>
      </div>
      <div class="popular-service-item">
          <div class="service-name">Anti-Aging Facial</div>
          <div class="service-stats">
              <div class="stat">
                  <div class="stat-value">12</div>
                  <div class="stat-label">Bookings</div>
              </div>
              <div class="stat">
                  <div class="stat-value">Ksh69,300</div>
                  <div class="stat-label">Revenue</div>
              </div>
          </div>
      </div>
  `;
}

function loadTechnicianPerformance() {
    const container = document.getElementById('technician-performance');
    if (!container) return;

    container.innerHTML = `
      <div class="performance-card">
          <div class="performance-name">Emma Wilson</div>
          <div class="performance-metric">4.9</div>
          <div class="performance-label">Rating</div>
          <div class="performance-metric">Ksh 82,440</div>
          <div class="performance-label">Monthly Revenue</div>
      </div>
      <div class="performance-card">
          <div class="performance-name">Sophia Chen</div>
          <div class="performance-metric">4.8</div>
          <div class="performance-label">Rating</div>
          <div class="performance-metric">Ksh 94,440</div>
          <div class="performance-label">Monthly Revenue</div>
      </div>
      <div class="performance-card">
          <div class="performance-name">Jessica Lee</div>
          <div class="performance-metric">4.7</div>
          <div class="performance-label">Rating</div>
          <div class="performance-metric">Ksh 79,150</div>
          <div class="performance-label">Monthly Revenue</div>
      </div>
      <div class="performance-card">
          <div class="performance-name">Rachel Kim</div>
          <div class="performance-metric">4.9</div>
          <div class="performance-label">Rating</div>
          <div class="performance-metric">Ksh 44,070</div>
          <div class="performance-label">Monthly Revenue</div>
      </div>
  `;
}

function updateReports() {
    const period = document.getElementById('report-period').value;
    console.log('Updating reports for period:', period);
    // In a real application, this would fetch new data from the server
}

// ==================== ACTION FUNCTIONS ====================
function editAppointment(id) {
    console.log('Editing appointment:', id);
    // Implementation for editing appointment
}

function deleteAppointment(id) {
    if (confirm('Are you sure you want to delete this appointment?')) {
        console.log('Deleting appointment:', id);
        // Implementation for deleting appointment
    }
}

// Add some CSS for status indicators
const style = document.createElement('style');
style.textContent = `
  .status-confirmed { background: #8A9B8C; color: white; }
  .status-pending { background: #C8A97E; color: #2C2C2C; }
  .status-completed { background: #8A9B8C; color: white; }
  .status-cancelled { background: #E8D5D2; color: #2C2C2C; }
  .status-available { background: #8A9B8C; color: white; }
  .status-busy { background: #C8A97E; color: #2C2C2C; }
  
  .appointment-details { text-align: right; }
  .status-badge { 
      display: inline-block; 
      padding: 0.3rem 0.8rem; 
      border-radius: 20px; 
      font-size: 0.8rem; 
      font-weight: 500; 
      text-transform: capitalize;
      margin-top: 0.3rem; 
  }
  
  .btn-icon { 
      background: none; 
      border: none; 
      padding: 0.5rem; 
      border-radius: 4px; 
      cursor: pointer; 
      transition: all 0.3s ease; 
      color: var(--charcoal); 
  }
  
  .btn-icon:hover { 
      background: var(--taupe); 
  }
  
  .btn-edit:hover { 
      color: var(--sage); 
  }
  
  .btn-delete:hover { 
      color: var(--error); 
  }
`;
document.head.appendChild(style);

// ==================== MODAL MANAGEMENT ====================
function showEditModal(appointmentId) {
    const appointment = spaData.appointments.find(apt => apt.id === appointmentId);
    if (!appointment) return;

    // Populate form fields
    document.getElementById('edit-appointment-id').value = appointment.id;
    document.getElementById('edit-client').value = appointment.client;
    document.getElementById('edit-service').value = appointment.service.toLowerCase().replace(' ', '-');
    document.getElementById('edit-technician').value = appointment.technician;
    document.getElementById('edit-date').value = appointment.date;
    document.getElementById('edit-time').value = appointment.time.replace(' AM', '').replace(' PM', '');
    document.getElementById('edit-status').value = appointment.status;
    document.getElementById('edit-notes').value = appointment.notes || '';

    // Show modal
    document.getElementById('editAppointmentModal').style.display = 'block';
}

function hideEditModal() {
    document.getElementById('editAppointmentModal').style.display = 'none';
}

// ==================== FORM HANDLING ====================
function setupEditForm() {
    const form = document.getElementById('editAppointmentForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        updateAppointment();
    });

    // Close modal events
    document.querySelector('.close-modal').addEventListener('click', hideEditModal);
    document.getElementById('cancel-edit').addEventListener('click', hideEditModal);

    // Close modal when clicking outside
    document.getElementById('editAppointmentModal').addEventListener('click', function(e) {
        if (e.target === this) hideEditModal();
    });
}

// ==================== UPDATE APPOINTMENT ====================
function updateAppointment() {
    const appointmentId = parseInt(document.getElementById('edit-appointment-id').value);
    const appointmentIndex = spaData.appointments.findIndex(apt => apt.id === appointmentId);

    if (appointmentIndex === -1) return;

    // Get updated values
    const updatedAppointment = {
        ...spaData.appointments[appointmentIndex],
        client: document.getElementById('edit-client').value,
        service: document.getElementById('edit-service').value,
        technician: document.getElementById('edit-technician').value,
        date: document.getElementById('edit-date').value,
        time: document.getElementById('edit-time').value + ' AM', // Simplified
        status: document.getElementById('edit-status').value,
        notes: document.getElementById('edit-notes').value,
        updatedAt: new Date().toISOString()
    };

    // In a real app, this would be an API call
    spaData.appointments[appointmentIndex] = updatedAppointment;

    // Show success message
    showNotification('Appointment updated successfully!', 'success');

    // Refresh the appointments table
    loadAppointmentsData();

    // Hide modal
    hideEditModal();

    // In a real app, you would notify the technician and client
    notifyTechnician(updatedAppointment.technician, updatedAppointment);
    notifyClient(updatedAppointment.client, updatedAppointment);
}

// ==================== NOTIFICATION SYSTEM ====================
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

// ==================== NOTIFICATION FUNCTIONS ====================
function notifyTechnician(technicianName, appointment) {
    // In a real app, this would send an email/SMS to the technician
    console.log(`Notifying technician ${technicianName} about appointment update:`, appointment);

    // Simulate notification
    showNotification(`Technician ${technicianName} notified about schedule change`, 'info');
}

function notifyClient(clientName, appointment) {
    // In a real app, this would send an email/SMS to the client
    console.log(`Notifying client ${clientName} about appointment update:`, appointment);

    // Simulate notification
    showNotification(`Client ${clientName} notified about appointment changes`, 'info');
}

// ==================== ENHANCED ACTION FUNCTIONS ====================
function editAppointment(id) {
    showEditModal(id);
}

function deleteAppointment(id) {
    if (confirm('Are you sure you want to delete this appointment? This action cannot be undone.')) {
        const appointmentIndex = spaData.appointments.findIndex(apt => apt.id === id);
        if (appointmentIndex !== -1) {
            const deletedAppointment = spaData.appointments[appointmentIndex];

            // Remove from array
            spaData.appointments.splice(appointmentIndex, 1);

            // Show success message
            showNotification('Appointment deleted successfully!', 'success');

            // Refresh data
            loadAppointmentsData();
            loadDashboardData();

            // Notify technician and client
            notifyTechnician(deletedAppointment.technician, {...deletedAppointment, status: 'cancelled' });
            notifyClient(deletedAppointment.client, {...deletedAppointment, status: 'cancelled' });
        }
    }
}




//----------------------LOGOUT TRIAL------------------------//
// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const logoutBtn = document.getElementById('logoutBtn');
    const logoutModal = document.getElementById('logoutModal');
    const cancelLogout = document.getElementById('cancelLogout');
    const confirmLogout = document.getElementById('confirmLogout');
    const closeModal = document.querySelector('.close-modal');

    // Show logout confirmation modal
    logoutBtn.addEventListener('click', function() {
        logoutModal.style.display = 'block';
    });

    // Hide modal when cancel button is clicked
    cancelLogout.addEventListener('click', function() {
        logoutModal.style.display = 'none';
    });

    // Hide modal when close button is clicked
    closeModal.addEventListener('click', function() {
        logoutModal.style.display = 'none';
    });

    // Hide modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target === logoutModal) {
            logoutModal.style.display = 'none';
        }
    });

    // Handle logout confirmation
    confirmLogout.addEventListener('click', function() {
        // In a real application, you would make an API call to logout
        // For this example, we'll just show an alert and redirect

        // Show loading state
        confirmLogout.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging out...';
        confirmLogout.disabled = true;

        // Simulate API call delay
        setTimeout(function() {
            alert('You have been successfully logged out!');
            // In a real app, redirect to login page
            window.location.href = 'login.html';
        }, 1500);
    });

    // Add keyboard support (ESC key to close modal)
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && logoutModal.style.display === 'block') {
            logoutModal.style.display = 'none';
        }
    });
});