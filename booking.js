// Authentication check for booking page
function checkBookingAuthentication() {
    if (!isUserLoggedIn()) {
        showNotification('Please log in to book an appointment', 'warning');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return false;
    }
    return true;
}

// Update the initialize function in booking.js
function initializeBookingPage() {
    // Check authentication first
    if (!checkBookingAuthentication()) {
        return;
    }

    updateActiveNavLink();
    setupScrollEffects();
    updateProcessSteps();

    // Pre-fill user details if available
    prefillUserDetails();
}

// Pre-fill user details from session
function prefillUserDetails() {
    const user = getCurrentUser();
    if (user) {
        document.getElementById('first-name').value = user.firstName || '';
        document.getElementById('last-name').value = user.lastName || '';
        document.getElementById('email').value = user.email || '';
        document.getElementById('phone').value = user.phone || '';
    }
}

// Also add these helper functions to booking.js if they don't exist
function isUserLoggedIn() {
    const session = JSON.parse(sessionStorage.getItem('La ChiqSpaUserSession') ||
        localStorage.getItem('La ChiqSpaUserSession') || 'null');
    return session !== null;
}

function getCurrentUser() {
    return JSON.parse(sessionStorage.getItem('La ChiqSpaUserSession') ||
        localStorage.getItem('La ChiqSpaUserSession') || 'null');
}









// Booking Page JavaScript

// Global variables
let currentStep = 1;
let bookingData = {
    service: '',
    price: 0,
    duration: 0,
    date: '',
    time: '',
    technician: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    notes: '',
    newsletter: false
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeBookingPage();
    setupEventListeners();
    initializeDatePicker();
    loadExistingBookings();
});

// Initialize booking page
function initializeBookingPage() {
    updateActiveNavLink();
    setupScrollEffects();
    updateProcessSteps();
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

    // Service selection
    const serviceOptions = document.querySelectorAll('input[name="service"]');
    serviceOptions.forEach(option => {
        option.addEventListener('change', function() {
            if (this.checked) {
                bookingData.service = this.value;
                bookingData.price = parseFloat(this.getAttribute('data-price'));
                bookingData.duration = parseInt(this.getAttribute('data-duration'));
            }
        });
    });

    // Time slot selection
    const timeSlots = document.querySelectorAll('.time-slot:not(.disabled)');
    timeSlots.forEach(slot => {
        slot.addEventListener('click', function() {
            // Remove selected class from all slots
            timeSlots.forEach(s => s.classList.remove('selected'));
            // Add selected class to clicked slot
            this.classList.add('selected');
            bookingData.time = this.textContent;
        });
    });

    // Technician selection
    const technicianSelect = document.getElementById('technician');
    technicianSelect.addEventListener('change', function() {
        bookingData.technician = this.value;
    });

    // Form navigation
    const nextButtons = document.querySelectorAll('.btn-next');
    nextButtons.forEach(button => {
        button.addEventListener('click', function() {
            const nextStep = parseInt(this.getAttribute('data-next'));
            if (validateStep(currentStep)) {
                navigateToStep(nextStep);
            }
        });
    });

    const prevButtons = document.querySelectorAll('.btn-prev');
    prevButtons.forEach(button => {
        button.addEventListener('click', function() {
            const prevStep = parseInt(this.getAttribute('data-prev'));
            navigateToStep(prevStep);
        });
    });

    // Form submission
    const bookingForm = document.getElementById('bookingForm');
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        confirmBooking();
    });

    // Personal details form fields
    const formFields = ['first-name', 'last-name', 'email', 'phone', 'notes', 'newsletter', 'terms'];
    formFields.forEach(field => {
        const element = document.getElementById(field);
        if (element) {
            element.addEventListener('change', function() {
                updateBookingData();
            });
            element.addEventListener('input', function() {
                updateBookingData();
            });
        }
    });

    // Refresh bookings
    const refreshBtn = document.getElementById('refreshBookings');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadExistingBookings);
    }

    // Modal actions
    const closeModal = document.querySelector('.close-modal');
    if (closeModal) {
        closeModal.addEventListener('click', hideModal);
    }

    const addToCalendar = document.getElementById('addToCalendar');
    if (addToCalendar) {
        addToCalendar.addEventListener('click', addToCalendarFunction);
    }

    const bookAnother = document.getElementById('bookAnother');
    if (bookAnother) {
        bookAnother.addEventListener('click', bookAnotherAppointment);
    }

    // Close modal when clicking outside
    const modal = document.getElementById('bookingModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) hideModal();
        });
    }
}

// Initialize date picker
function initializeDatePicker() {
    const datePicker = document.getElementById('appointment-date');

    if (datePicker) {
        flatpickr(datePicker, {
            minDate: 'today',
            maxDate: new Date().fp_incr(30), // 30 days from now
            disable: [
                function(date) {
                    // Disable Sundays
                    return date.getDay() === 0;
                }
            ],
            onChange: function(selectedDates, dateStr, instance) {
                bookingData.date = dateStr;
                updateTimeSlots(dateStr);
            }
        });
    }
}

// Update time slots based on selected date
function updateTimeSlots(selectedDate) {
    const timeSlots = document.querySelectorAll('.time-slot');

    // Reset all time slots
    timeSlots.forEach(slot => {
        slot.classList.remove('disabled', 'selected');
        slot.style.opacity = '1';
        slot.style.cursor = 'pointer';
    });

    // Simulate some booked time slots (in real app, this would come from backend)
    const today = new Date().toISOString().split('T')[0];
    if (selectedDate === today) {
        // Disable past times for today
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();

        timeSlots.forEach(slot => {
            const slotTime = slot.textContent;
            const [time, modifier] = slotTime.split(' ');
            let [hours, minutes] = time.split(':').map(Number);

            if (modifier === 'PM' && hours !== 12) hours += 12;
            if (modifier === 'AM' && hours === 12) hours = 0;

            if (hours < currentHour || (hours === currentHour && minutes < currentMinute)) {
                slot.classList.add('disabled');
                slot.style.opacity = '0.4';
                slot.style.cursor = 'not-allowed';
            }
        });
    }

    // Simulate some random booked appointments
    const randomBookedSlots = ['9:00 AM', '11:00 AM', '2:30 PM'];
    timeSlots.forEach(slot => {
        if (randomBookedSlots.includes(slot.textContent)) {
            slot.classList.add('disabled');
            slot.style.opacity = '0.4';
            slot.style.cursor = 'not-allowed';
        }
    });
}

// Navigate between form steps
function navigateToStep(step) {
    // Hide current step
    const currentStepElement = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    currentStepElement.classList.remove('active');

    // Show new step
    const newStepElement = document.querySelector(`.form-step[data-step="${step}"]`);
    newStepElement.classList.add('active');

    // Update current step
    currentStep = step;

    // Update process steps
    updateProcessSteps();

    // Update summary if we're on the confirmation step
    if (step === 4) {
        updateBookingSummary();
    }

    // Scroll to top of form
    const formSection = document.querySelector('.booking-form-section');
    formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Update process steps visual
function updateProcessSteps() {
    const steps = document.querySelectorAll('.step');
    steps.forEach(step => {
        const stepNumber = parseInt(step.getAttribute('data-step'));
        if (stepNumber === currentStep) {
            step.classList.add('active');
        } else if (stepNumber < currentStep) {
            step.classList.add('completed');
            step.classList.remove('active');
        } else {
            step.classList.remove('active', 'completed');
        }
    });
}

// Validate current step
function validateStep(step) {
    switch (step) {
        case 1:
            if (!bookingData.service) {
                showNotification('Please select a service', 'error');
                return false;
            }
            return true;

        case 2:
            if (!bookingData.date || !bookingData.time) {
                showNotification('Please select both date and time', 'error');
                return false;
            }
            return true;

        case 3:
            const requiredFields = ['firstName', 'lastName', 'email', 'phone'];
            for (let field of requiredFields) {
                if (!bookingData[field]) {
                    showNotification('Please fill in all required fields', 'error');
                    return false;
                }
            }

            if (!document.getElementById('terms').checked) {
                showNotification('Please agree to the terms and conditions', 'error');
                return false;
            }

            // Basic email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(bookingData.email)) {
                showNotification('Please enter a valid email address', 'error');
                return false;
            }

            return true;

        default:
            return true;
    }
}

// Update booking data from form fields
function updateBookingData() {
    bookingData.firstName = document.getElementById('first-name').value;
    bookingData.lastName = document.getElementById('last-name').value;
    bookingData.email = document.getElementById('email').value;
    bookingData.phone = document.getElementById('phone').value;
    bookingData.notes = document.getElementById('notes').value;
    bookingData.newsletter = document.getElementById('newsletter').checked;
}

// Update booking summary
function updateBookingSummary() {
    document.getElementById('summary-service').textContent = bookingData.service;
    document.getElementById('summary-datetime').textContent = `${bookingData.date} at ${bookingData.time}`;
    document.getElementById('summary-duration').textContent = `${bookingData.duration} minutes`;
    document.getElementById('summary-technician').textContent = bookingData.technician || 'Any Available';
    document.getElementById('summary-price').textContent = `$${bookingData.price}`;

    document.getElementById('summary-name').textContent = `${bookingData.firstName} ${bookingData.lastName}`;
    document.getElementById('summary-email').textContent = bookingData.email;
    document.getElementById('summary-phone').textContent = bookingData.phone;
    document.getElementById('summary-notes').textContent = bookingData.notes || 'None';
}

// Confirm booking
function confirmBooking() {
    // Generate unique appointment ID
    const appointmentId = 'APT-' + Date.now().toString().slice(-6);

    // Create appointment object
    const appointment = {
        id: appointmentId,
        ...bookingData,
        status: 'confirmed',
        bookedAt: new Date().toISOString()
    };

    // Save to localStorage (in real app, this would be sent to backend)
    saveAppointment(appointment);

    // Show confirmation modal
    showConfirmationModal(appointment);

    // Reset form for next booking
    resetBookingForm();
}

// Save appointment to localStorage
function saveAppointment(appointment) {
    let appointments = JSON.parse(localStorage.getItem('La ChiqSpaAppointments') || '[]');
    appointments.push(appointment);
    localStorage.setItem('La ChiqSpaAppointments', JSON.stringify(appointments));
}

// Show confirmation modal
function showConfirmationModal(appointment) {
    document.getElementById('modal-appointment-id').textContent = appointment.id;
    document.getElementById('modal-datetime').textContent = `${appointment.date} at ${appointment.time}`;
    document.getElementById('modal-service').textContent = appointment.service;

    const modal = document.getElementById('bookingModal');
    modal.style.display = 'block';
}

// Hide modal
function hideModal() {
    const modal = document.getElementById('bookingModal');
    modal.style.display = 'none';
}

// Add to calendar function
function addToCalendarFunction() {
    // In a real app, this would generate a calendar file
    showNotification('Calendar event created!', 'success');
}

// Book another appointment
function bookAnotherAppointment() {
    hideModal();
    navigateToStep(1);
    loadExistingBookings();
}

// Reset booking form
function resetBookingForm() {
    bookingData = {
        service: '',
        price: 0,
        duration: 0,
        date: '',
        time: '',
        technician: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        notes: '',
        newsletter: false
    };

    // Reset form fields
    document.getElementById('bookingForm').reset();

    // Reset time slots
    const timeSlots = document.querySelectorAll('.time-slot');
    timeSlots.forEach(slot => slot.classList.remove('selected'));
}

// Load existing bookings
function loadExistingBookings() {
    const bookingsList = document.getElementById('bookingsList');
    const appointments = JSON.parse(localStorage.getItem('La ChiqSpaAppointments') || '[]');

    if (appointments.length === 0) {
        bookingsList.innerHTML = `
            <div class="empty-bookings">
                <i class="fas fa-calendar-plus"></i>
                <p>No upcoming appointments</p>
                <span>Book your first appointment to get started!</span>
            </div>
        `;
        return;
    }

    // Sort appointments by date (soonest first)
    appointments.sort((a, b) => new Date(a.date) - new Date(b.date));

    bookingsList.innerHTML = appointments.map(appointment => `
        <div class="booking-item">
            <div class="booking-header">
                <div>
                    <div class="booking-service">${appointment.service}</div>
                    <div class="booking-date">${formatDate(appointment.date)} at ${appointment.time}</div>
                </div>
                <span class="booking-status status-${appointment.status}">${appointment.status}</span>
            </div>
            <div class="booking-details">
                <div class="booking-detail">
                    <i class="fas fa-user"></i>
                    <span>${appointment.technician || 'Any Technician'}</span>
                </div>
                <div class="booking-detail">
                    <i class="fas fa-clock"></i>
                    <span>${appointment.duration} minutes</span>
                </div>
                <div class="booking-detail">
                    <i class="fas fa-dollar-sign"></i>
                    <span>$${appointment.price}</span>
                </div>
            </div>
            <div class="booking-actions">
                <button class="btn-action btn-reschedule" onclick="rescheduleAppointment('${appointment.id}')">
                    <i class="fas fa-calendar-alt"></i> Reschedule
                </button>
                <button class="btn-action btn-cancel" onclick="cancelAppointment('${appointment.id}')">
                    <i class="fas fa-times"></i> Cancel
                </button>
            </div>
        </div>
    `).join('');
}

// Format date for display
function formatDate(dateString) {
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Reschedule appointment
function rescheduleAppointment(appointmentId) {
    const appointments = JSON.parse(localStorage.getItem('La ChiqSpaAppointments') || '[]');
    const appointment = appointments.find(apt => apt.id === appointmentId);

    if (appointment) {
        // Pre-fill the form with existing appointment details
        bookingData = {...appointment };

        // Navigate to date & time step
        navigateToStep(2);

        // Pre-fill the form
        document.querySelector(`input[value="${appointment.service}"]`).checked = true;
        document.getElementById('appointment-date').value = appointment.date;
        document.getElementById('technician').value = appointment.technician;

        // Update time slots and select the previous time
        updateTimeSlots(appointment.date);
        setTimeout(() => {
            const timeSlots = document.querySelectorAll('.time-slot');
            timeSlots.forEach(slot => {
                if (slot.textContent === appointment.time) {
                    slot.classList.add('selected');
                }
            });
        }, 100);

        showNotification('You can now reschedule your appointment', 'info');
    }
}

// Cancel appointment
function cancelAppointment(appointmentId) {
    if (confirm('Are you sure you want to cancel this appointment? This action cannot be undone.')) {
        let appointments = JSON.parse(localStorage.getItem('La ChiqSpaAppointments') || '[]');
        appointments = appointments.filter(apt => apt.id !== appointmentId);
        localStorage.setItem('La ChiqSpaAppointments', JSON.stringify(appointments));

        loadExistingBookings();
        showNotification('Appointment cancelled successfully', 'success');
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

    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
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
window.rescheduleAppointment = rescheduleAppointment;
window.cancelAppointment = cancelAppointment;
window.showNotification = showNotification;