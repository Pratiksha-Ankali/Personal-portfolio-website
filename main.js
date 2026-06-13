// Use the main.js code you provided
/**
 * ACCESSIBLE PORTFOLIO - MAIN JAVASCRIPT
 * Mobile menu toggle with accessibility support
 */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navList = document.getElementById('main-nav');
    
    if (menuToggle && navList) {
        menuToggle.addEventListener('click', function() {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            
            // Toggle visual state
            navList.classList.toggle('active');
            
            // Update ARIA attribute
            menuToggle.setAttribute('aria-expanded', !isExpanded);
        });
        
        // Close menu when clicking on a link
        navList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                navList.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
        
        // Close menu when pressing Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navList.classList.contains('active')) {
                navList.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.focus();
            }
        });
    }
    
    // Form Validation (Accessible)
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get all required fields
            const requiredFields = contactForm.querySelectorAll('[required]');
            let hasError = false;
            
            // Clear previous errors
            clearErrors();
            
            // Validate each required field
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    showError(field, 'This field is required');
                    hasError = true;
                }
                
                // Email validation
                if (field.type === 'email' && field.value.trim()) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(field.value)) {
                        showError(field, 'Please enter a valid email address');
                        hasError = true;
                    }
                }
            });
            
            if (!hasError) {
                // Form is valid - submit (or show success message)
                alert('Thank you! Your message has been sent successfully.');
                contactForm.reset();
            }
        });
        
        function showError(field, message) {
            field.setAttribute('aria-invalid', 'true');
            
            // Remove existing error message
            const existingError = field.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }
            
            // Create error message
            const errorMessage = document.createElement('span');
            errorMessage.className = 'error-message';
            errorMessage.textContent = message;
            errorMessage.setAttribute('role', 'alert');
            errorMessage.style.color = '#dc2626';
            errorMessage.style.fontSize = '0.875rem';
            errorMessage.style.marginTop = '0.25rem';
            
            field.parentNode.appendChild(errorMessage);
            field.focus();
        }
        
        function clearErrors() {
            contactForm.querySelectorAll('[aria-invalid="true"]').forEach(field => {
                field.removeAttribute('aria-invalid');
            });
            
            contactForm.querySelectorAll('.error-message').forEach(error => {
                error.remove();
            });
        }
    }
    
    // Smooth scroll for skip link (keyboard accessibility)
    const skipLink = document.querySelector('.skip-link');
    
    if (skipLink) {
        skipLink.addEventListener('click', function(e) {
            e.preventDefault();
            const mainContent = document.getElementById('main-content');
            
            if (mainContent) {
                mainContent.focus();
                mainContent.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});