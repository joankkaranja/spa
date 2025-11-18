// WhatsApp API Integration
document.getElementById('whatsappBtn').addEventListener('click', function(e) {
    e.preventDefault();

    // Replace with your actual WhatsApp number (country code + number without any special characters)
    const phoneNumber = "+254705466270";

    // Default message that will be pre-filled in WhatsApp
    const defaultMessage = "Hello! I'm interested in your products/services. Could you please provide more information?";

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(defaultMessage);

    // Create the WhatsApp URL
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Open WhatsApp in a new tab
    window.open(whatsappURL, '_blank');
});

// Contact Form Submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Here you would normally send the form data to your server
    // For this example, we'll just show an alert
    alert(`Thank you, ${name}! Your message has been received. We'll get back to you soon.`);

    // Reset the form
    document.getElementById('contactForm').reset();
});