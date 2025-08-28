// Global Variables
let currentSlide = 1;
let currentTestimonial = 0;
let currentTab = 0;
let isAutoPlaying = true;
let slideInterval;
let testimonialInterval;
let tabInterval;

// Slide Data
const slides = [
     {
        bg: "https://images.pexels.com/photos/789750/pexels-photo-789750.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
        location: "Nairobi • Kenya's vibrant capital city"
    },
        {
        bg: "16.jpg",
        location: "image 16"
    },
    {
        bg: "15.jpg",
        location: "image 15"
    },
    {
        bg: "14.jpg",
        location: "image 14"
    },
    {
        bg: "13.jpg",
        location: "image 13"
    },
    {
        bg: "12.jpg",
        location: "image 12"
    },
    {
        bg: "11.jpg",
        location: "image 11"
    },
   
];

// Testimonial Data
const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Marketing Director",
        company: "Tech Solutions Ltd",
        location: "UK → Nairobi",
        image: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
        text: "Karibu Relocation made our move to Nairobi incredibly smooth. Their team handled everything from finding our perfect home to helping our kids settle into their new school. The cultural integration support was invaluable - we felt at home within weeks!",
        highlights: ["Family Relocation", "School Integration", "Cultural Support"],
        date: "March 2024",
        videoThumbnail: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop"
    },
    {
        name: "Michael Chen",
        role: "Software Engineer",
        company: "Digital Innovations",
        location: "Singapore → Mombasa",
        image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
        text: "The legal support and property search services were exceptional. They helped me navigate the land acquisition process with complete confidence and transparency. Every step was explained clearly, and I never felt overwhelmed.",
        highlights: ["Land Acquisition", "Legal Support", "Investment Guidance"],
        date: "February 2024",
        videoThumbnail: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop"
    },
    {
        name: "Dr. Amara Okafor",
        role: "Medical Professional",
        company: "International Health Services",
        location: "Nigeria → Kisumu",
        image: "https://images.pexels.com/photos/18922740/pexels-photo-18922740.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
        text: "Moving to Kenya felt overwhelming until I found Karibu. Their cultural integration support and local insights made all the difference. The personalized approach and 24/7 support gave me confidence throughout the entire process.",
        highlights: ["Professional Relocation", "Cultural Integration", "Healthcare Access"],
        date: "January 2024",
        videoThumbnail: "https://images.pexels.com/photos/18922740/pexels-photo-18922740.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
        name: "James & Lisa Thompson",
        role: "Retired Couple",
        company: "Retirement Planning",
        location: "Canada → Mombasa Coast",
        image: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
        text: "We couldn't have asked for better support during our retirement relocation to Mombasa. The team's attention to detail and genuine care made our dream move a reality. They handled every aspect with professionalism and warmth.",
        highlights: ["Retirement Relocation", "Coastal Living", "Lifestyle Transition"],
        date: "December 2023",
        videoThumbnail: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop"
    }
];

// Tab Data
const tabs = ['expertise', 'service', 'efficiency', 'legal', 'results', 'global'];

// This function toggles the video display when the "Discover Nairobi" button is clicked
function toggleVideo() {
    const container = document.getElementById("videoContainer");
    
    // Check if the container has the 'show' class
    if (container.classList.contains("show")) {
        container.classList.remove("show"); // Hide the video
        // Stop the video when hidden by resetting the iframe's src
        const iframe = document.getElementById("nairobiVideo");
        iframe.src = iframe.src; // Reloads the iframe to stop the video
    } else {
        container.classList.add("show"); // Show the video
    }
}



// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeSlider();
    initializeNavigation();
    initializeTestimonials();
    initializeTabs();
    initializeAnimations();
    initializeForm();
    initializeMobileMenu();
    
    // Start auto-play intervals
    startSlideAutoPlay();
    startTestimonialAutoPlay();
    startTabAutoPlay();
});

// ✅ Fix for mobile button click
    const letsTalkBtn = document.getElementById('letsTalkBtn');
    if (letsTalkBtn) {
        letsTalkBtn.addEventListener('click', function() {
            scrollToSection('contact');
        });
    }

// Slider Functions
function initializeSlider() {
    const slideElements = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Set initial backgrounds
    slideElements.forEach((slide, index) => {
        slide.style.backgroundImage = `url(${slides[index].bg})`;
    });
    
    updateSlide();
    startSlideAutoPlay();
}

function changeSlide(direction) {
    const slideElements = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Remove active classes
    slideElements[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    // Update current slide (skip the first image)
    currentSlide += direction;

    // Loop logic: Skip the first image (index 0) and loop from slides 1 to 5
    if (currentSlide >= slides.length) currentSlide = 1;  // Loop back to the second slide
    if (currentSlide < 1) currentSlide = slides.length - 1;  // Loop to the last slide

    updateSlide();
    resetSlideAutoPlay();
}

function goToSlide(index) {
    const slideElements = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Remove active classes
    slideElements[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    // Skip the first image if it's selected
    if (index === 0) {
        currentSlide = 1; // Skip the first image and go to the second
    } else {
        currentSlide = index;
    }


    updateSlide();
    resetSlideAutoPlay();
}

function updateSlide() {
    const slideElements = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    const locationBadge = document.querySelector('.location-badge');
    
    // Add active classes
    slideElements[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    // Update location badge
    if (locationBadge) {
        locationBadge.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${slides[currentSlide].location}`;
    }

     // No dimming of images, all images are visible
    slideElements.forEach((slide) => {
        const image = slide.querySelector('img');
        if (image) {
            image.style.opacity = '1';  // Make sure all images are fully visible
        }
    });
}

function startSlideAutoPlay() {
    slideInterval = setInterval(() => {
        if (isAutoPlaying) {
            changeSlide(1);
        }
    }, 60000);
}

function resetSlideAutoPlay() {
    clearInterval(slideInterval);
    startSlideAutoPlay();
}

// Navigation Functions
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Mobile Menu Functions
function initializeMobileMenu() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
        
        // Close menu when clicking on links
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
    }
}

// Testimonials Functions
function initializeTestimonials() {
    updateTestimonial();
    
    // Add click handlers to testimonial items
    document.querySelectorAll('.testimonial-item').forEach((item, index) => {
        item.addEventListener('click', () => {
            goToTestimonial(index);
        });
    });
}

function changeTestimonial(direction) {
    currentTestimonial += direction;
    if (currentTestimonial >= testimonials.length) currentTestimonial = 0;
    if (currentTestimonial < 0) currentTestimonial = testimonials.length - 1;
    
    updateTestimonial();
    resetTestimonialAutoPlay();
}

function goToTestimonial(index) {
    currentTestimonial = index;
    updateTestimonial();
    resetTestimonialAutoPlay();
}

function updateTestimonial() {
    const testimonial = testimonials[currentTestimonial];
    
    // Update main testimonial content
    const videoThumbnail = document.querySelector('.video-thumbnail');
    const locationText = document.querySelector('.location-text');
    const testimonialText = document.querySelector('.testimonial-text');
    const clientName = document.querySelector('.client-name');
    const clientRole = document.querySelector('.client-role');
    const clientCompany = document.querySelector('.client-company');
    const clientDate = document.querySelector('.client-date');
    const clientPhoto = document.querySelector('.client-photo');
    const highlightsContainer = document.querySelector('.testimonial-highlights');
    
    if (videoThumbnail) videoThumbnail.src = testimonial.videoThumbnail;
    if (locationText) locationText.textContent = testimonial.location;
    if (testimonialText) testimonialText.textContent = `"${testimonial.text}"`;
    if (clientName) clientName.textContent = testimonial.name;
    if (clientRole) clientRole.textContent = testimonial.role;
    if (clientCompany) clientCompany.textContent = testimonial.company;
    if (clientDate) clientDate.innerHTML = `<i class="fas fa-calendar-alt"></i> ${testimonial.date}`;
    if (clientPhoto) clientPhoto.src = testimonial.image;
    
    // Update highlights
    if (highlightsContainer) {
        highlightsContainer.innerHTML = testimonial.highlights
            .map(highlight => `<span class="highlight">${highlight}</span>`)
            .join('');
    }
    
    // Update sidebar items
    document.querySelectorAll('.testimonial-item').forEach((item, index) => {
        item.classList.toggle('active', index === currentTestimonial);
    });
    
    // Update progress indicators
    document.querySelectorAll('.progress-bar').forEach((bar, index) => {
        bar.classList.toggle('active', index === currentTestimonial);
    });
}

function startTestimonialAutoPlay() {
    testimonialInterval = setInterval(() => {
        if (isAutoPlaying) {
            changeTestimonial(1);
        }
    }, 8000);
}

function resetTestimonialAutoPlay() {
    clearInterval(testimonialInterval);
    startTestimonialAutoPlay();
}

// Tabs Functions
function initializeTabs() {
    // Add click handlers to tab buttons
    document.querySelectorAll('.tab-button').forEach((button, index) => {
        button.addEventListener('click', () => {
            goToTab(index);
        });
    });
    
    updateTab();
}

function goToTab(index) {
    currentTab = index;
    updateTab();
    resetTabAutoPlay();
}

function updateTab() {
    // Update tab buttons
    document.querySelectorAll('.tab-button').forEach((button, index) => {
        button.classList.toggle('active', index === currentTab);
    });
    
    // Update tab panels
    document.querySelectorAll('.tab-panel').forEach((panel, index) => {
        panel.classList.toggle('active', index === currentTab);
    });
}

function startTabAutoPlay() {
    tabInterval = setInterval(() => {
        if (isAutoPlaying) {
            currentTab = (currentTab + 1) % tabs.length;
            updateTab();
        }
    }, 4000);
}

function resetTabAutoPlay() {
    clearInterval(tabInterval);
    startTabAutoPlay();
}

// Animation Functions
function initializeAnimations() {
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);
    
    // Observe all elements with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
    
    // Counter animations
    animateCounters();
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.textContent.replace(/\D/g, ''));
                const suffix = counter.textContent.replace(/\d/g, '');
                
                animateCounter(counter, 0, target, suffix, 2000);
                observer.unobserve(counter);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, start, end, suffix, duration) {
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * easeOutQuart(progress));
        element.textContent = current + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
}

// Form Functions
function initializeForm() {
    const form = document.getElementById('consultation-form');
    
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
        
        // Add input validation
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateInput);
            input.addEventListener('input', clearValidationError);
        });
    }
}

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('.submit-btn');
    const formData = new FormData(form);
    
    // Validate form
    if (!validateForm(form)) {
        return;
    }
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    
    try {
        // Create a temporary form for submission to avoid page refresh
        const tempForm = document.createElement('form');
        tempForm.method = form.method || 'POST';
        tempForm.action = form.action;
        tempForm.style.display = 'none';
        
        // Copy form data to temporary form
        for (let [key, value] of formData.entries()) {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = key;
            input.value = value;
            tempForm.appendChild(input);
        }
        
        document.body.appendChild(tempForm);
        
        // Submit the temporary form
        tempForm.submit();
        
        // Clear the original form immediately after submission
        clearForm(form);
        
        // Remove temporary form after a short delay
        setTimeout(() => {
            if (document.body.contains(tempForm)) {
                document.body.removeChild(tempForm);
            }
        }, 100);
        
    } catch (error) {
        console.error('Form submission error:', error);
        alert('There was an error submitting your form. Please try again.');
    } finally {
        // Reset button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Book Your Free Consultation';
    }
}

// New function to clear form data
function clearForm(form) {
    // Reset all form fields
    form.reset();
    
    // Clear any custom styling or validation errors
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.style.borderColor = '#e5e7eb';
        
        // Clear any validation error messages
        const wrapper = input.closest('.input-wrapper');
        if (wrapper) {
            const errorMessage = wrapper.parentNode.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.remove();
            }
        }
    });
    
    // Reset select elements to their default option
    const selects = form.querySelectorAll('select');
    selects.forEach(select => {
        select.selectedIndex = 0;
    });
}

function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!validateInput({ target: field })) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateInput(e) {
    const input = e.target;
    const value = input.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Remove existing error
    clearValidationError(e);
    
    // Check if required field is empty
    if (input.hasAttribute('required') && !value) {
        errorMessage = 'This field is required';
        isValid = false;
    }
    
    // Email validation
    if (input.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            errorMessage = 'Please enter a valid email address';
            isValid = false;
        }
    }
    
    // Phone validation
    if (input.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value.replace(/\s/g, ''))) {
            errorMessage = 'Please enter a valid phone number';
            isValid = false;
        }
    }
    
    if (!isValid) {
        showValidationError(input, errorMessage);
    }
    
    return isValid;
}

function showValidationError(input, message) {
    input.style.borderColor = '#dc2626';
    
    // Create error message element
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.style.color = '#dc2626';
    errorElement.style.fontSize = '14px';
    errorElement.style.marginTop = '4px';
    errorElement.textContent = message;
    
    // Insert error message after input wrapper
    const wrapper = input.closest('.input-wrapper');
    wrapper.parentNode.insertBefore(errorElement, wrapper.nextSibling);
}

function clearValidationError(e) {
    const input = e.target;
    input.style.borderColor = '#e5e7eb';
    
    // Remove error message
    const wrapper = input.closest('.input-wrapper');
    const errorMessage = wrapper.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

function showSuccessModal() {
    const modal = document.getElementById('success-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal() {
    const modal = document.getElementById('success-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Performance optimizations
const debouncedResize = debounce(() => {
    // Handle resize events
    updateSlide();
    updateTestimonial();
}, 250);

window.addEventListener('resize', debouncedResize);

// Pause auto-play when page is not visible
document.addEventListener('visibilitychange', () => {
    isAutoPlaying = !document.hidden;
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'ArrowLeft':
            if (e.target.closest('.hero')) {
                changeSlide(-1);
            }
            break;
        case 'ArrowRight':
            if (e.target.closest('.hero')) {
                changeSlide(1);
            }
            break;
        case 'Escape':
            closeModal();
            break;
    }
});

// Touch/swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe(e);
});

function handleSwipe(e) {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (e.target.closest('.hero')) {
            if (diff > 0) {
                changeSlide(1); // Swipe left - next slide
            } else {
                changeSlide(-1); // Swipe right - previous slide
            }
        }
    }
}

// Preload images for better performance
function preloadImages() {
    slides.forEach(slide => {
        const img = new Image();
        img.src = slide.bg;
    });
    
    testimonials.forEach(testimonial => {
        const img = new Image();
        img.src = testimonial.image;
        const videoImg = new Image();
        videoImg.src = testimonial.videoThumbnail;
    });
}

// Initialize preloading
preloadImages();

// Export functions for global access
window.changeSlide = changeSlide;
window.goToSlide = goToSlide;
window.changeTestimonial = changeTestimonial;
window.scrollToSection = scrollToSection;
window.closeModal = closeModal;