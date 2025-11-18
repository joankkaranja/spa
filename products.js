// Products Page JavaScript

// Shopping cart functionality
let cart = [];
let cartTotal = 0;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeProductsPage();
    setupEventListeners();
    setupProductFiltering();
    loadCartFromStorage();
    updateCartUI();
});

// Initialize products page
function initializeProductsPage() {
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

    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.btn-add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.getAttribute('data-product');
            const productPrice = parseFloat(this.getAttribute('data-price'));
            addToCart(productName, productPrice);
        });
    });

    // Cart toggle
    const cartToggle = document.getElementById('cartToggle');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.querySelector('.close-cart');

    if (cartToggle) {
        cartToggle.addEventListener('click', function() {
            cartSidebar.classList.add('active');
        });
    }

    if (closeCart) {
        closeCart.addEventListener('click', function() {
            cartSidebar.classList.remove('active');
        });
    }

    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', proceedToCheckout);
    }

    // Product search
    const searchInput = document.getElementById('products-search');
    if (searchInput) {
        searchInput.addEventListener('input', filterProductsBySearch);
    }

    // Size selection
    const sizeElements = document.querySelectorAll('.size');
    sizeElements.forEach(size => {
        size.addEventListener('click', function() {
            const parent = this.closest('.sizes');
            parent.querySelectorAll('.size').forEach(s => s.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Product filtering functionality
function setupProductFiltering() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const productCategories = document.querySelectorAll('.product-category');

    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');

            // Update active button
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Show/hide categories
            if (category === 'all') {
                productCategories.forEach(cat => {
                    cat.classList.add('active');
                    cat.style.display = 'block';
                });
            } else {
                productCategories.forEach(cat => {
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
            const firstVisible = document.querySelector('.product-category[style="display: block"]');
            if (firstVisible && category !== 'all') {
                firstVisible.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Search functionality
function filterProductsBySearch() {
    const searchTerm = this.value.toLowerCase();
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        const productName = card.querySelector('h3').textContent.toLowerCase();
        const productDescription = card.querySelector('.product-description').textContent.toLowerCase();

        if (productName.includes(searchTerm) || productDescription.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Shopping cart functions
function addToCart(productName, productPrice) {
    // Check if product already in cart
    const existingItem = cart.find(item => item.name === productName);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }

    // Update cart total
    cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    // Update UI
    updateCartUI();

    // Save to localStorage
    saveCartToStorage();

    // Show notification
    showNotification(`${productName} added to cart!`, 'success');

    // Open cart sidebar
    document.getElementById('cartSidebar').classList.add('active');
}

function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    updateCartUI();
    saveCartToStorage();
    showNotification(`${productName} removed from cart`, 'info');
}

function updateQuantity(productName, change) {
    const item = cart.find(item => item.name === productName);
    if (item) {
        item.quantity += change;

        if (item.quantity <= 0) {
            removeFromCart(productName);
        } else {
            cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
            updateCartUI();
            saveCartToStorage();
        }
    }
}

function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotalElement = document.getElementById('cartTotal');

    // Update cart count
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart total
    cartTotalElement.textContent = cartTotal.toFixed(2);

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <i class="fas fa-box"></i>
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity('${item.name}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity('${item.name}', 1)">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart('${item.name}')">Remove</button>
                </div>
            </div>
        `).join('');
    }
}

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'warning');
        return;
    }

    // In a real application, this would redirect to a checkout page
    showNotification('Proceeding to checkout...', 'success');
    console.log('Checkout initiated with items:', cart);

    // Simulate checkout process
    setTimeout(() => {
        showNotification('Order placed successfully! Thank you for your purchase.', 'success');
        cart = [];
        cartTotal = 0;
        updateCartUI();
        saveCartToStorage();
        document.getElementById('cartSidebar').classList.remove('active');
    }, 2000);
}

// Local storage functions
function saveCartToStorage() {
    localStorage.setItem('La ChiqSpaCart', JSON.stringify(cart));
    localStorage.setItem('La ChiqSpaCartTotal', cartTotal.toString());
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('La ChiqSpaCart');
    const savedTotal = localStorage.getItem('La ChiqSpaCartTotal');

    if (savedCart) {
        cart = JSON.parse(savedCart);
    }

    if (savedTotal) {
        cartTotal = parseFloat(savedTotal);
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

    // Fade in elements on scroll
    setupScrollAnimations();
}

// Setup scroll animations for elements
function setupScrollAnimations() {
    const animatedElements = document.querySelectorAll('.product-card');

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

// Product wishlist functionality (future enhancement)
function addToWishlist(productName) {
    // In a real application, this would be connected to user accounts
    showNotification(`${productName} added to wishlist!`, 'info');
}

// Export functions for global access
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.proceedToCheckout = proceedToCheckout;
window.showNotification = showNotification;