// Global variables
let currentRating = 0;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavbar();
    initializeScrollAnimations();
    initializeRatingSystem();
    initializeForms();
    initializeRoomModals();
    initializeDateInputs();
    initializeNewsletterForm();
    
    // Initialize animations
    animateOnScroll();
});

// Navbar functionality
function initializeNavbar() {
    const navbar = document.querySelector('.luxury-nav');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Scroll animations
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.feature-card, .room-card, .promotion-card, .testimonial-card');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
        element.style.transitionDelay = `${index * 0.1}s`;
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 200 + (index * 100));
    });
}

// Rating system for feedback
function initializeRatingSystem() {
    const ratingStars = document.querySelectorAll('.rating-star');
    
    ratingStars.forEach((star, index) => {
        star.addEventListener('mouseenter', function() {
            highlightStars(index + 1);
        });
        
        star.addEventListener('click', function() {
            currentRating = index + 1;
            setRating(currentRating);
        });
    });
    
    const ratingContainer = document.querySelector('.rating-stars');
    if (ratingContainer) {
        ratingContainer.addEventListener('mouseleave', function() {
            setRating(currentRating);
        });
    }
}

function highlightStars(rating) {
    const ratingStars = document.querySelectorAll('.rating-star');
    ratingStars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('bi-star');
            star.classList.add('bi-star-fill');
            star.style.color = 'var(--primary-gold)';
        } else {
            star.classList.remove('bi-star-fill');
            star.classList.add('bi-star');
            star.style.color = '#e2e8f0';
        }
    });
}

function setRating(rating) {
    currentRating = rating;
    highlightStars(rating);
}

// Form handling
function initializeForms() {
    // Login form
    const loginForm = document.querySelector('#loginModal form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Registration form
    const registerForm = document.querySelector('#registerModal form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegistration);
    }
    
    // Booking form
    const bookingForm = document.querySelector('#bookingModal form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBooking);
    }
    
    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContact);
    }
    
    // Feedback form
    const feedbackForm = document.querySelector('#feedbackModal form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', handleFeedback);
    }
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (email && password) {
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading"></span> Logging in...';
        submitBtn.disabled = true;
        
        // Simulate login process
        setTimeout(() => {
            showNotification('Login successful! Welcome back.', 'success');
            bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
            
            // Reset form
            e.target.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }
}

function handleRegistration(e) {
    e.preventDefault();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters long!', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Creating Account...';
    submitBtn.disabled = true;
    
    // Simulate registration process
    setTimeout(() => {
        showNotification('Account created successfully! Please log in.', 'success');
        bootstrap.Modal.getInstance(document.getElementById('registerModal')).hide();
        
        // Reset form
        e.target.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show login modal
        setTimeout(() => {
            bootstrap.Modal.getOrCreateInstance(document.getElementById('loginModal')).show();
        }, 500);
    }, 2000);
}

function handleBooking(e) {
    e.preventDefault();
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    const guests = document.getElementById('guests').value;
    const roomType = document.getElementById('roomType').value;
    
    if (!checkIn || !checkOut || !guests || !roomType) {
        showNotification('Please fill in all required fields!', 'error');
        return;
    }
    
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (checkInDate < today) {
        showNotification('Check-in date cannot be in the past!', 'error');
        return;
    }
    
    if (checkOutDate <= checkInDate) {
        showNotification('Check-out date must be after check-in date!', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Checking Availability...';
    submitBtn.disabled = true;
    
    // Simulate booking process
    setTimeout(() => {
        showNotification('Great! Your room is available. Booking confirmed!', 'success');
        bootstrap.Modal.getInstance(document.getElementById('bookingModal')).hide();
        
        // Reset form
        e.target.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 3000);
}

function handleContact(e) {
    e.preventDefault();
    const firstName = document.getElementById('contactFirstName').value;
    const lastName = document.getElementById('contactLastName').value;
    const email = document.getElementById('contactEmail').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;
    
    if (!firstName || !lastName || !email || !subject || !message) {
        showNotification('Please fill in all required fields!', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Sending Message...';
    submitBtn.disabled = true;
    
    // Simulate message sending
    setTimeout(() => {
        showNotification('Thank you for your message! We\'ll get back to you within 24 hours.', 'success');
        
        // Reset form
        e.target.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function handleFeedback(e) {
    e.preventDefault();
    const name = document.getElementById('feedbackName').value;
    const email = document.getElementById('feedbackEmail').value;
    const message = document.getElementById('feedbackMessage').value;
    
    if (!name || !email || !message || currentRating === 0) {
        showNotification('Please fill in all fields and provide a rating!', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Submitting Feedback...';
    submitBtn.disabled = true;
    
    // Simulate feedback submission
    setTimeout(() => {
        showNotification('Thank you for your valuable feedback!', 'success');
        bootstrap.Modal.getInstance(document.getElementById('feedbackModal')).hide();
        
        // Reset form and rating
        e.target.reset();
        currentRating = 0;
        setRating(0);
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Room modal functionality
function initializeRoomModals() {
    const roomModal = document.getElementById('roomModal');
    if (!roomModal) return;
    
    roomModal.addEventListener('show.bs.modal', function(e) {
        const button = e.relatedTarget;
        const roomType = button.getAttribute('data-room');
        
        const roomData = {
            deluxe: {
                title: 'Deluxe Room',
                price: '$299',
                images: [
                    'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
                    'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
                    'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800'
                ],
                description: 'Experience comfort and elegance in our Deluxe Room featuring modern amenities and city views.',
                amenities: [
                    'King-size bed with premium linens',
                    'City or garden view',
                    'Free high-speed Wi-Fi',
                    '55" Smart TV with streaming services',
                    'Climate control',
                    'Coffee/tea making facilities',
                    'Mini refrigerator',
                    'Safe deposit box',
                    'Hair dryer and premium toiletries'
                ],
                specs: {
                    size: '35 sqm',
                    occupancy: '2 guests',
                    bed: 'King-size bed',
                    view: 'City or Garden'
                }
            },
            suite: {
                title: 'Executive Suite',
                price: '$499',
                images: [
                    'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=800',
                    'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
                    'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800'
                ],
                description: 'Indulge in spacious luxury with separate living area and premium furnishings.',
                amenities: [
                    'Separate living room and bedroom',
                    'King-size bed with luxury linens',
                    'Marble bathroom with bathtub',
                    'Premium city or ocean views',
                    'Work desk with ergonomic chair',
                    'Complimentary Wi-Fi',
                    'Flat-screen TV in both rooms',
                    '24/7 room service',
                    'Welcome fruit basket',
                    'Bathrobes and slippers'
                ],
                specs: {
                    size: '65 sqm',
                    occupancy: '3 guests',
                    bed: 'King-size bed + sofa bed',
                    view: 'Premium City or Ocean'
                }
            },
            presidential: {
                title: 'Presidential Suite',
                price: '$899',
                images: [
                    'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
                    'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=800',
                    'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800'
                ],
                description: 'The pinnacle of luxury with panoramic views, private balcony, and exclusive amenities.',
                amenities: [
                    'Panoramic city and ocean views',
                    'Private balcony with seating area',
                    'Master bedroom with king-size bed',
                    'Separate living and dining areas',
                    'Marble bathroom with jacuzzi',
                    'Personal butler service',
                    'Complimentary mini bar',
                    'Premium entertainment system',
                    'Private check-in/check-out',
                    'Complimentary airport transfer',
                    'Daily housekeeping service',
                    'Access to executive lounge'
                ],
                specs: {
                    size: '120 sqm',
                    occupancy: '4 guests',
                    bed: 'King-size bed + sofa beds',
                    view: 'Panoramic City and Ocean'
                }
            }
        };
        
        const room = roomData[roomType];
        if (room) {
            populateRoomModal(room);
        }
    });
}

function populateRoomModal(room) {
    const modalTitle = document.getElementById('roomModalTitle');
    const modalBody = document.getElementById('roomModalBody');
    
    modalTitle.textContent = room.title;
    
    modalBody.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <div id="roomCarousel" class="carousel slide mb-4" data-bs-ride="carousel">
                    <div class="carousel-inner">
                        ${room.images.map((image, index) => `
                            <div class="carousel-item ${index === 0 ? 'active' : ''}">
                                <img src="${image}" class="d-block w-100 rounded" alt="${room.title}" style="height: 300px; object-fit: cover;">
                            </div>
                        `).join('')}
                    </div>
                    <button class="carousel-control-prev" type="button" data-bs-target="#roomCarousel" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon"></span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#roomCarousel" data-bs-slide="next">
                        <span class="carousel-control-next-icon"></span>
                    </button>
                </div>
                
                <div class="room-specs">
                    <h6 class="text-gold mb-3">Room Specifications</h6>
                    <div class="row g-3">
                        <div class="col-6">
                            <div class="spec-item">
                                <i class="bi bi-arrows-fullscreen text-gold me-2"></i>
                                <small><strong>Size:</strong> ${room.specs.size}</small>
                            </div>
                        </div>
                        <div class="col-6">
                            <div class="spec-item">
                                <i class="bi bi-people text-gold me-2"></i>
                                <small><strong>Occupancy:</strong> ${room.specs.occupancy}</small>
                            </div>
                        </div>
                        <div class="col-6">
                            <div class="spec-item">
                                <i class="bi bi-bed text-gold me-2"></i>
                                <small><strong>Bed:</strong> ${room.specs.bed}</small>
                            </div>
                        </div>
                        <div class="col-6">
                            <div class="spec-item">
                                <i class="bi bi-eye text-gold me-2"></i>
                                <small><strong>View:</strong> ${room.specs.view}</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="room-details">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <h4 class="text-navy mb-0">${room.title}</h4>
                        <div class="room-price">
                            <span class="h4 text-gold mb-0">${room.price}</span>
                            <small class="text-muted">per night</small>
                        </div>
                    </div>
                    
                    <p class="mb-4">${room.description}</p>
                    
                    <h6 class="text-gold mb-3">Amenities & Features</h6>
                    <div class="amenities-list">
                        ${room.amenities.map(amenity => `
                            <div class="amenity-item mb-2">
                                <i class="bi bi-check-circle text-gold me-2"></i>
                                <span>${amenity}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Date input initialization
function initializeDateInputs() {
    const today = new Date().toISOString().split('T')[0];
    const checkInInputs = document.querySelectorAll('#checkIn');
    const checkOutInputs = document.querySelectorAll('#checkOut');
    
    checkInInputs.forEach(input => {
        if (input) {
            input.min = today;
            input.addEventListener('change', function() {
                const checkOutInput = document.querySelector('#checkOut');
                if (checkOutInput) {
                    const nextDay = new Date(this.value);
                    nextDay.setDate(nextDay.getDate() + 1);
                    checkOutInput.min = nextDay.toISOString().split('T')[0];
                    if (checkOutInput.value && checkOutInput.value <= this.value) {
                        checkOutInput.value = nextDay.toISOString().split('T')[0];
                    }
                }
            });
        }
    });
    
    checkOutInputs.forEach(input => {
        if (input) {
            input.min = today;
        }
    });
}

// Newsletter form
function initializeNewsletterForm() {
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (email) {
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<span class="loading"></span>';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    showNotification('Thank you for subscribing to our newsletter!', 'success');
                    this.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 1500);
            }
        });
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification alert alert-${type === 'error' ? 'danger' : type === 'success' ? 'success' : 'info'} alert-dismissible fade show position-fixed`;
    notification.style.cssText = `
        top: 100px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        box-shadow: var(--shadow-medium);
        border: none;
        border-radius: var(--border-radius);
    `;
    
    notification.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="bi bi-${type === 'error' ? 'exclamation-triangle' : type === 'success' ? 'check-circle' : 'info-circle'} me-2"></i>
            <span>${message}</span>
            <button type="button" class="btn-close ms-auto" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Smooth scroll for anchor links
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

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.remove('loading');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Performance optimization: Debounce scroll events
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Optimized scroll handler
const optimizedScrollHandler = debounce(function() {
    // Any scroll-based animations or updates go here
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScrollHandler);

// Service Worker registration for offline functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(error) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Add loading states to all buttons
document.addEventListener('click', function(e) {
    if (e.target.matches('button[type="submit"], .btn[type="submit"]')) {
        const button = e.target;
        if (!button.disabled) {
            setTimeout(() => {
                if (button.querySelector('.loading')) {
                    return; // Loading already applied
                }
            }, 100);
        }
    }
});

// Preload critical images
function preloadImages() {
    const criticalImages = [
        'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1920',
        'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Initialize preloading
preloadImages();

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Close modals with Escape key
    if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal.show');
        openModals.forEach(modal => {
            bootstrap.Modal.getInstance(modal)?.hide();
        });
    }
    
    // Navigation shortcuts
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 'h':
                e.preventDefault();
                window.location.href = 'index.html';
                break;
            case 'r':
                e.preventDefault();
                window.location.href = 'rooms.html';
                break;
            case 'c':
                e.preventDefault();
                window.location.href = 'contact.html';
                break;
        }
    }
});

// Add touch gestures for mobile
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', function(e) {
    if (!touchStartX || !touchStartY) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const diffX = touchStartX - touchEndX;
    const diffY = touchStartY - touchEndY;
    
    // Horizontal swipe
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        if (diffX > 0) {
            // Swipe left - next page logic could go here
        } else {
            // Swipe right - previous page logic could go here
        }
    }
    
    touchStartX = 0;
    touchStartY = 0;
});

console.log('LuxeStay Hotel website loaded successfully! 🏨✨');