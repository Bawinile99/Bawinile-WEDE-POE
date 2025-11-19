// Main JavaScript functionality for Urban Threads Boutique

// SEO Optimization - Structured Data
const structuredData = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    "name": "Urban Threads Boutique",
    "description": "Premium fashion for the modern urban lifestyle. Discover curated collections of clothing, accessories and footwear.",
    "url": "https://urbanthreads.co.za",
    "telephone": "+27-11-123-4567",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "123 Fashion Street",
        "addressLocality": "Johannesburg",
        "addressCountry": "ZA"
    },
    "openingHours": "Mo-Fr 09:00-18:00, Sa 09:00-16:00, Su 10:00-14:00",
    "priceRange": "R200 - R5000"
};

// Add structured data to page
function addStructuredData() {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);
}

// Enhanced Form Validation System
class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.fields = this.form.querySelectorAll('input, textarea, select');
        this.init();
    }

    init() {
        this.fields.forEach(field => {
            field.addEventListener('blur', () => this.validateField(field));
            field.addEventListener('input', () => this.clearError(field));
            
            // Real-time validation for specific fields
            if (field.type === 'email' || field.name === 'phone') {
                field.addEventListener('input', () => this.validateField(field));
            }
        });

        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.getAttribute('name') || field.type;
        
        this.clearError(field);

        // Required field validation
        if (field.hasAttribute('required') && value === '') {
            return this.showError(field, 'This field is required');
        }

        // Email validation
        if (field.type === 'email' && value !== '') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                return this.showError(field, 'Please enter a valid email address');
            }
        }

        // Phone validation
        if (field.name === 'phone' && value !== '') {
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
            if (!phoneRegex.test(value)) {
                return this.showError(field, 'Please enter a valid phone number');
            }
        }

        // Minimum length validation
        if (field.hasAttribute('minlength')) {
            const minLength = parseInt(field.getAttribute('minlength'));
            if (value.length < minLength) {
                return this.showError(field, `Must be at least ${minLength} characters`);
            }
        }

        this.showSuccess(field);
        return true;
    }

    showError(field, message) {
        field.classList.add('error');
        
        let errorElement = field.parentNode.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            field.parentNode.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        return false;
    }

    showSuccess(field) {
        field.classList.remove('error');
        
        let successElement = field.parentNode.querySelector('.success-message');
        if (!successElement) {
            successElement = document.createElement('div');
            successElement.className = 'success-message';
            field.parentNode.appendChild(successElement);
        }
        
        successElement.textContent = '✓ Valid';
        successElement.style.display = 'block';
        
        // Hide success message after 2 seconds
        setTimeout(() => {
            successElement.style.display = 'none';
        }, 2000);
    }

    clearError(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
        
        const successElement = field.parentNode.querySelector('.success-message');
        if (successElement) {
            successElement.style.display = 'none';
        }
    }

    validateForm() {
        let isValid = true;
        
        this.fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        if (!this.validateForm()) {
            this.showNotification('Please fix the errors in the form', 'error');
            return;
        }

        const formData = new FormData(this.form);
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

        try {
            // Simulate API call - replace with actual endpoint
            const response = await this.submitForm(formData);
            
            if (response.success) {
                this.showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
                this.form.reset();
                
                // Clear all success messages
                this.fields.forEach(field => this.clearError(field));
            } else {
                throw new Error(response.message || 'Submission failed');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            this.showNotification('Error sending message. Please try again.', 'error');
        } finally {
            // Restore button state
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    }

    async submitForm(formData) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // In a real application, you would send to your backend
        // const response = await fetch('/api/contact', {
        //     method: 'POST',
        //     body: formData
        // });
        // return await response.json();
        
        // Simulate successful submission
        return { success: true, message: 'Form submitted successfully' };
    }

    showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        const notificationText = document.getElementById('notification-text');
        
        notificationText.textContent = message;
        notification.className = `notification ${type}`;
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 5000);
    }
}

// Lightbox Gallery System
class Lightbox {
    constructor() {
        this.currentIndex = 0;
        this.images = [];
        this.init();
    }

    init() {
        // Create lightbox element
        this.lightbox = document.createElement('div');
        this.lightbox.id = 'lightbox';
        this.lightbox.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close">&times;</button>
                <img src="" alt="">
                <div class="lightbox-caption"></div>
                <button class="lightbox-nav lightbox-prev">&#10094;</button>
                <button class="lightbox-nav lightbox-next">&#10095;</button>
            </div>
        `;
        document.body.appendChild(this.lightbox);

        this.setupEventListeners();
    }

    setupEventListeners() {
        // Close lightbox
        this.lightbox.querySelector('.lightbox-close').addEventListener('click', () => this.close());
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) this.close();
        });

        // Navigation
        this.lightbox.querySelector('.lightbox-prev').addEventListener('click', () => this.prev());
        this.lightbox.querySelector('.lightbox-next').addEventListener('click', () => this.next());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.lightbox.style.display === 'flex') {
                if (e.key === 'Escape') this.close();
                if (e.key === 'ArrowLeft') this.prev();
                if (e.key === 'ArrowRight') this.next();
            }
        });
    }

    open(images, startIndex = 0) {
        this.images = images;
        this.currentIndex = startIndex;
        this.updateLightbox();
        this.lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }

    close() {
        this.lightbox.style.display = 'none';
        document.body.style.overflow = ''; // Restore scrolling
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.updateLightbox();
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.updateLightbox();
    }

    updateLightbox() {
        const img = this.lightbox.querySelector('img');
        const caption = this.lightbox.querySelector('.lightbox-caption');
        
        img.src = this.images[this.currentIndex].src;
        img.alt = this.images[this.currentIndex].alt;
        caption.textContent = this.images[this.currentIndex].alt;
    }
}

// Product Filtering and Search System
class ProductManager {
    constructor() {
        this.products = Array.from(document.querySelectorAll('.product-item'));
        this.filters = {
            category: 'all',
            price: 'all',
            search: ''
        };
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupLightbox();
    }

    setupEventListeners() {
        // Category filters
        document.querySelectorAll('[data-filter]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filters.category = e.target.getAttribute('data-filter');
                this.updateActiveFilter(btn);
                this.filterProducts();
            });
        });

        // Price filters
        document.querySelectorAll('[data-price]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filters.price = e.target.getAttribute('data-price');
                this.updateActiveFilter(btn);
                this.filterProducts();
            });
        });

        // Search
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filters.search = e.target.value.toLowerCase();
                this.filterProducts();
            });
        }

        // Sort
        const sortSelect = document.getElementById('sortSelect');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.sortProducts(e.target.value);
            });
        }
    }

    updateActiveFilter(activeBtn) {
        // Remove active class from all buttons in the same group
        activeBtn.parentNode.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        // Add active class to clicked button
        activeBtn.classList.add('active');
    }

    filterProducts() {
        this.products.forEach(product => {
            const category = product.getAttribute('data-category');
            const price = parseFloat(product.getAttribute('data-price'));
            const name = product.querySelector('h3').textContent.toLowerCase();
            const description = product.querySelector('p')?.textContent.toLowerCase() || '';

            let showProduct = true;

            // Category filter
            if (this.filters.category !== 'all' && this.filters.category !== category) {
                showProduct = false;
            }

            // Price filter
            if (this.filters.price !== 'all') {
                const [min, max] = this.filters.price.split('-').map(val => 
                    val === '+' ? Infinity : parseFloat(val)
                );
                
                if (this.filters.price === '2000+') {
                    if (price <= 2000) showProduct = false;
                } else if (price < min || price > max) {
                    showProduct = false;
                }
            }

            // Search filter
            if (this.filters.search && !name.includes(this.filters.search) && !description.includes(this.filters.search)) {
                showProduct = false;
            }

            product.style.display = showProduct ? 'block' : 'none';
        });
    }

    sortProducts(criteria) {
        const productGrid = document.querySelector('.product-grid');
        const productsArray = Array.from(this.products.filter(p => p.style.display !== 'none'));

        productsArray.sort((a, b) => {
            const aName = a.querySelector('h3').textContent;
            const bName = b.querySelector('h3').textContent;
            const aPrice = parseFloat(a.getAttribute('data-price'));
            const bPrice = parseFloat(b.getAttribute('data-price'));
            const aIsNew = a.querySelector('.badge-new') !== null;
            const bIsNew = b.querySelector('.badge-new') !== null;

            switch(criteria) {
                case 'name':
                    return aName.localeCompare(bName);
                case 'price-low':
                    return aPrice - bPrice;
                case 'price-high':
                    return bPrice - aPrice;
                case 'newest':
                    return (aIsNew === bIsNew) ? 0 : aIsNew ? -1 : 1;
                default:
                    return 0;
            }
        });

        // Re-append sorted products
        productsArray.forEach(product => {
            productGrid.appendChild(product);
        });
    }

    setupLightbox() {
        this.lightbox = new Lightbox();
        
        this.products.forEach((product, index) => {
            const img = product.querySelector('img');
            img.style.cursor = 'pointer';
            
            img.addEventListener('click', () => {
                const productImages = this.products.map(p => p.querySelector('img'));
                this.lightbox.open(productImages, index);
            });
        });
    }
}

// Interactive Map System
class StoreMap {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.map = null;
        this.markers = [];
        this.init();
    }

    init() {
        if (!this.container) return;

        // Initialize Leaflet map
        this.map = L.map(this.container).setView([-26.1954, 28.0341], 13);

        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(this.map);

        this.addStoreLocations();
    }

    addStoreLocations() {
        const stores = [
            {
                name: "Urban Threads - Main Store",
                coords: [-26.1954, 28.0341],
                address: "123 Fashion Street, Sandton, Johannesburg, 2196",
                hours: "Mon-Fri: 9AM-6PM, Sat: 9AM-4PM, Sun: 10AM-2PM"
            },
            {
                name: "Urban Threads - Cape Town",
                coords: [-33.9257, 18.4232],
                address: "45 Trendy Avenue, Cape Town City Centre, 8001",
                hours: "Mon-Fri: 9AM-6PM, Sat: 9AM-4PM, Sun: 10AM-2PM"
            }
        ];

        stores.forEach(store => {
            const marker = L.marker(store.coords)
                .addTo(this.map)
                .bindPopup(`
                    <div class="store-popup">
                        <h3>${store.name}</h3>
                        <p>📍 ${store.address}</p>
                        <p>🕒 ${store.hours}</p>
                        <p>📞 +27 11 123 4567</p>
                    </div>
                `);
            
            this.markers.push(marker);
        });

        // Fit map to show all markers
        if (this.markers.length > 0) {
            const group = new L.featureGroup(this.markers);
            this.map.fitBounds(group.getBounds().pad(0.1));
        }
    }
}

// Accordion System
class Accordion {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        this.items = this.container.querySelectorAll('.accordion-item');
        this.init();
    }

    init() {
        this.items.forEach(item => {
            const header = item.querySelector('.accordion-header');
            header.addEventListener('click', () => this.toggleItem(item));
        });
    }

    toggleItem(item) {
        const isActive = item.classList.contains('active');
        
        // Close all items
        this.items.forEach(i => i.classList.remove('active'));
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    }
}

// Main initialization
document.addEventListener('DOMContentLoaded', function() {
    // Initialize SEO
    addStructuredData();

    // Initialize splash screen
    const splashScreen = document.getElementById('splash-screen');
    if (splashScreen) {
        setTimeout(() => {
            splashScreen.style.opacity = '0';
            setTimeout(() => {
                splashScreen.style.display = 'none';
            }, 500);
        }, 2000);
    }

    // Initialize form validators
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        new FormValidator('contact-form');
    }

    const enquiryForm = document.getElementById('enquiry-form');
    if (enquiryForm) {
        new FormValidator('enquiry-form');
    }

    // Initialize product management
    const productGrid = document.querySelector('.product-grid');
    if (productGrid) {
        new ProductManager();
    }

    // Initialize map
    const mapContainer = document.getElementById('storeMap');
    if (mapContainer) {
        new StoreMap('storeMap');
    }

    // Initialize accordions
    const faqSection = document.getElementById('faq-section');
    if (faqSection) {
        new Accordion('faq-section');
    }

    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.padding = '0.5rem 0';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
        } else {
            header.style.padding = '1rem 0';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        }
    });

    // Add to cart functionality
    document.querySelectorAll('.btn').forEach(button => {
        if (button.textContent.includes('Add to Cart')) {
            button.addEventListener('click', function() {
                const productName = this.closest('.product-item').querySelector('h3').textContent;
                const productPrice = this.closest('.product-item').querySelector('p').textContent;
                
                showNotification(`Added ${productName} to your cart! ${productPrice} 🛒`, 'success');
            });
        }
    });

    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (validateEmail(email)) {
                showNotification('Thank you for subscribing to our newsletter! 📧', 'success');
                this.reset();
            } else {
                showNotification('Please enter a valid email address', 'error');
            }
        });
    }
});

// Utility functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type = 'success') {
    // Create notification if it doesn't exist
    let notification = document.getElementById('notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'notification';
        notification.innerHTML = '<span id="notification-text"></span>';
        document.body.appendChild(notification);
    }

    const notificationText = document.getElementById('notification-text');
    notificationText.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 5000);
}

// Lazy loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading when DOM is ready
if ('IntersectionObserver' in window) {
    document.addEventListener('DOMContentLoaded', initLazyLoading);
}