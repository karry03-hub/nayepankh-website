/**
 * NAYEPANKH FOUNDATION - MAIN JAVASCRIPT
 * Clean, accessible, secure frontend functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initNavigation();
    initScrollEffects();
    initCounters();
    initDonationForm();
    initVolunteerForm();
    initContactForm();
    initScrollToTop();
    initCurrentYear();
});

/* ============================================
   NAVIGATION
   ============================================ */
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = isExpanded ? '' : 'hidden';
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Navbar background on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

/* ============================================
   SCROLL EFFECTS
   ============================================ */
function initScrollEffects() {
    // Smooth scroll for anchor links (handled by CSS, but enhanced here)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                const navHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================
   ANIMATED COUNTERS
   ============================================ */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(easeOutQuart * (target - start) + start);
        
        // Format number with commas
        element.textContent = current.toLocaleString('en-IN');
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString('en-IN') + '+';
        }
    }
    
    requestAnimationFrame(updateCounter);
}

/* ============================================
   DONATION FORM
   ============================================ */
function initDonationForm() {
    const form = document.getElementById('donateForm');
    const amountButtons = document.querySelectorAll('.amount-btn');
    const customAmount = document.getElementById('customAmount');
    const successMessage = document.getElementById('donateSuccess');
    const resetButton = document.getElementById('resetDonate');
    
    if (!form) return;
    
    // Amount button selection
    amountButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active from all
            amountButtons.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            this.classList.add('active');
            // Update custom amount
            customAmount.value = this.getAttribute('data-amount');
        });
    });
    
    // Custom amount clears buttons
    customAmount.addEventListener('input', function() {
        amountButtons.forEach(b => b.classList.remove('active'));
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateDonationForm()) {
            // Generate demo transaction ID
            const transactionId = 'NAYE' + Date.now().toString(36).toUpperCase();
            document.getElementById('demoTransactionId').textContent = transactionId;
            
            // Show success message
            form.style.display = 'none';
            successMessage.style.display = 'block';
            successMessage.focus();
        }
    });
    
    // Reset form
    if (resetButton) {
        resetButton.addEventListener('click', function() {
            form.reset();
            amountButtons.forEach(b => b.classList.remove('active'));
            form.style.display = 'block';
            successMessage.style.display = 'none';
            clearErrors(form);
        });
    }
}

function validateDonationForm() {
    const name = document.getElementById('donorName');
    const email = document.getElementById('donorEmail');
    const amount = document.getElementById('customAmount');
    let isValid = true;
    
    // Clear previous errors
    clearErrors(document.getElementById('donateForm'));
    
    // Validate name
    if (!name.value.trim()) {
        showError(name, 'nameError', 'Please enter your full name');
        isValid = false;
    } else if (name.value.trim().length < 2) {
        showError(name, 'nameError', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        showError(email, 'emailError', 'Please enter your email address');
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        showError(email, 'emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate amount
    const hasButtonSelected = document.querySelector('.amount-btn.active');
    if (!hasButtonSelected && (!amount.value || amount.value < 100)) {
        showError(amount, null, 'Please select or enter a donation amount (minimum ₹100)');
        isValid = false;
    }
    
    return isValid;
}

/* ============================================
   VOLUNTEER FORM
   ============================================ */
function initVolunteerForm() {
    const form = document.getElementById('volunteerForm');
    const successMessage = document.getElementById('volunteerSuccess');
    const resetButton = document.getElementById('resetVolunteer');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateVolunteerForm()) {
            form.style.display = 'none';
            successMessage.style.display = 'block';
            successMessage.focus();
        }
    });
    
    if (resetButton) {
        resetButton.addEventListener('click', function() {
            form.reset();
            form.style.display = 'block';
            successMessage.style.display = 'none';
            clearErrors(form);
        });
    }
}

function validateVolunteerForm() {
    const firstName = document.getElementById('volFirstName');
    const lastName = document.getElementById('volLastName');
    const email = document.getElementById('volEmail');
    const phone = document.getElementById('volPhone');
    const city = document.getElementById('volCity');
    const interest = document.getElementById('volInterest');
    const terms = document.getElementById('volTerms');
    
    let isValid = true;
    clearErrors(document.getElementById('volunteerForm'));
    
    // First name
    if (!firstName.value.trim()) {
        showError(firstName, 'firstNameError', 'Please enter your first name');
        isValid = false;
    }
    
    // Last name
    if (!lastName.value.trim()) {
        showError(lastName, 'lastNameError', 'Please enter your last name');
        isValid = false;
    }
    
    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        showError(email, 'volEmailError', 'Please enter your email address');
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        showError(email, 'volEmailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Phone
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    if (!phone.value.trim()) {
        showError(phone, 'volPhoneError', 'Please enter your phone number');
        isValid = false;
    } else if (!phoneRegex.test(phone.value)) {
        showError(phone, 'volPhoneError', 'Please enter a valid phone number');
        isValid = false;
    }
    
    // City
    if (!city.value.trim()) {
        showError(city, 'volCityError', 'Please enter your city');
        isValid = false;
    }
    
    // Interest
    if (!interest.value) {
        showError(interest, 'volInterestError', 'Please select an area of interest');
        isValid = false;
    }
    
    // Terms
    if (!terms.checked) {
        showError(terms, 'termsError', 'You must agree to the terms and conditions');
        isValid = false;
    }
    
    return isValid;
}

/* ============================================
   CONTACT FORM
   ============================================ */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('contactSuccess');
    const resetButton = document.getElementById('resetContact');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateContactForm()) {
            form.style.display = 'none';
            successMessage.style.display = 'block';
            successMessage.focus();
        }
    });
    
    if (resetButton) {
        resetButton.addEventListener('click', function() {
            form.reset();
            form.style.display = 'block';
            successMessage.style.display = 'none';
            clearErrors(form);
        });
    }
}

function validateContactForm() {
    const name = document.getElementById('contactName');
    const email = document.getElementById('contactEmail');
    const subject = document.getElementById('contactSubject');
    const message = document.getElementById('contactMessage');
    
    let isValid = true;
    clearErrors(document.getElementById('contactForm'));
    
    // Name
    if (!name.value.trim()) {
        showError(name, 'contactNameError', 'Please enter your name');
        isValid = false;
    }
    
    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        showError(email, 'contactEmailError', 'Please enter your email address');
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        showError(email, 'contactEmailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Subject
    if (!subject.value.trim()) {
        showError(subject, 'contactSubjectError', 'Please enter a subject');
        isValid = false;
    }
    
    // Message
    if (!message.value.trim()) {
        showError(message, 'contactMessageError', 'Please enter your message');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showError(message, 'contactMessageError', 'Message must be at least 10 characters');
        isValid = false;
    }
    
    return isValid;
}

/* ============================================
   FORM UTILITIES
   ============================================ */
function showError(inputElement, errorId, message) {
    // Add error class to parent
    inputElement.closest('.form-group').classList.add('has-error');
    
    // Show error message if error element exists
    if (errorId) {
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            errorElement.textContent = message;
        }
    }
    
    // Add aria-invalid for accessibility
    inputElement.setAttribute('aria-invalid', 'true');
}

function clearErrors(form) {
    // Remove error classes
    form.querySelectorAll('.has-error').forEach(el => {
        el.classList.remove('has-error');
    });
    
    // Clear error messages
    form.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
    
    // Remove aria-invalid
    form.querySelectorAll('[aria-invalid="true"]').forEach(el => {
        el.removeAttribute('aria-invalid');
    });
}

/* ============================================
   SCROLL TO TOP
   ============================================ */
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (!scrollTopBtn) return;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ============================================
   CURRENT YEAR
   ============================================ */
function initCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

/* ============================================
   SECURITY: PREVENT UNSAFE PRACTICES
   ============================================ */

// Prevent eval() usage
window.eval = function() {
    console.warn('eval() is disabled for security reasons');
    return null;
};

// Sanitize any user input before DOM insertion (if needed)
function sanitizeInput(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
}

// Safe event delegation
document.addEventListener('click', function(e) {
    // Prevent any potential XSS through javascript: URLs
    if (e.target.tagName === 'A') {
        const href = e.target.getAttribute('href');
        if (href && href.startsWith('javascript:')) {
            e.preventDefault();
            console.warn('Blocked javascript: URL');
        }
    }
});