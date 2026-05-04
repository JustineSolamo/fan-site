// Dark Mode Toggle
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const prefersDarkMode = localStorage.getItem('darkMode') === 'true' || 
                            window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (prefersDarkMode) {
        document.body.classList.add('dark-mode');
        updateToggleIcon(true);
    }
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDarkMode = document.body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', isDarkMode);
            updateToggleIcon(isDarkMode);
        });
    }
}

function updateToggleIcon(isDarkMode) {
    const toggle = document.getElementById('darkModeToggle');
    if (toggle) {
        toggle.querySelector('.toggle-icon').textContent = isDarkMode ? '☀️' : '🌙';
    }
}

// Carousel Variables
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.indicator');
const totalSlides = slides.length;
let carouselInterval;
const CAROUSEL_INTERVAL = 4000; // 4 seconds

// Initialize carousel
function initCarousel() {
    if (totalSlides > 0) {
        startCarousel();
    }
}

// Start carousel auto-play
function startCarousel() {
    carouselInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }, CAROUSEL_INTERVAL);
}

// Stop carousel
function stopCarousel() {
    clearInterval(carouselInterval);
}

// Change slide manually
function changeSlide(direction) {
    stopCarousel();
    currentSlide = (currentSlide + direction + totalSlides) % totalSlides;
    updateCarousel();
    startCarousel();
}

// Go to specific slide
function goToSlide(index) {
    stopCarousel();
    currentSlide = index;
    updateCarousel();
    startCarousel();
}

// Update carousel display
function updateCarousel() {
    slides.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index === currentSlide) {
            slide.classList.add('active');
        }
    });

    indicators.forEach((indicator, index) => {
        indicator.classList.remove('active');
        if (index === currentSlide) {
            indicator.classList.add('active');
        }
    });
}

// Stop carousel on hover
const heroCarousel = document.getElementById('heroCarousel');
if (heroCarousel) {
    heroCarousel.addEventListener('mouseenter', stopCarousel);
    heroCarousel.addEventListener('mouseleave', startCarousel);
}

// Initialize carousel on page load
document.addEventListener('DOMContentLoaded', () => {
    initDarkMode();
    initCarousel();
});

// Navbar Transparency on Scroll
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close menu when nav link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Gallery Lightbox
function openGallery(element) {
    let imgElement;
    if (element.tagName === 'IMG') {
        imgElement = element;
    } else {
        // If clicked on card, find the img inside
        imgElement = element.querySelector('img');
    }

    if (!imgElement) return;

    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.querySelector('.lightbox-image');

    if (!lightbox || !lightboxImage) {
        return;
    }

    lightboxImage.src = imgElement.src;
    lightboxImage.alt = imgElement.alt || 'Gallery image';
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    // Close on Escape key
    document.addEventListener('keydown', closeLightboxOnEscape);
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
    document.removeEventListener('keydown', closeLightboxOnEscape);
}

function closeLightboxOnEscape(e) {
    if (e.key === 'Escape') {
        closeLightbox();
    }
}

// Gallery lightbox close on background click
const lightbox = document.getElementById('lightbox');
if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// Scroll to Top Button
const scrollTop = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTop.classList.add('show');
    } else {
        scrollTop.classList.remove('show');
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Active Navigation Link Highlighting
const sections = document.querySelectorAll('.section');

const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -50% 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + id) {
                    link.classList.add('active');
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// Smooth Scroll for Hash Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href !== '#') {
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Message form handling
const messageForm = document.getElementById('messageForm');
const messagesList = document.getElementById('messagesList');
const messageStatus = document.getElementById('messageStatus');

// Load messages from localStorage
function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('fanMessages') || '[]');
    return messages;
}

// Save messages to localStorage
function saveMessages(messages) {
    localStorage.setItem('fanMessages', JSON.stringify(messages));
}

// Display messages
function displayMessages() {
    const messages = loadMessages();
    messagesList.innerHTML = '';

    if (messages.length === 0) {
        messagesList.innerHTML = '<p class="no-messages">No messages yet. Be the first to leave a message!</p>';
        return;
    }

    messages.forEach(message => {
        const messageItem = document.createElement('div');
        messageItem.className = 'message-item';
        messageItem.innerHTML = `
            <p class="message-name">${escapeHtml(message.name)}</p>
            <p class="message-text">${escapeHtml(message.message)}</p>
            <p class="message-time">${message.timestamp}</p>
        `;
        messagesList.appendChild(messageItem);
    });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Handle message form submission
if (messageForm) {
    messageForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('fanName');
        const messageInput = document.getElementById('fanMessage');

        const name = nameInput.value.trim();
        const message = messageInput.value.trim();

        if (!name || !message) {
            showMessageStatus('Please fill in all fields.', 'error');
            return;
        }

        // Create new message
        const newMessage = {
            name: name,
            message: message,
            timestamp: new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            })
        };

        // Add to messages
        const messages = loadMessages();
        messages.unshift(newMessage); // Add to beginning

        // Keep only last 10 messages
        if (messages.length > 10) {
            messages.splice(10);
        }

        saveMessages(messages);
        displayMessages();

        // Clear form
        messageForm.reset();

        // Show success message
        showMessageStatus('Thank you for your message!', 'success');

        // Hide status after 3 seconds
        setTimeout(() => {
            messageStatus.style.display = 'none';
        }, 3000);
    });
}

// Show message status
function showMessageStatus(message, type) {
    messageStatus.textContent = message;
    messageStatus.className = `form-message ${type}`;
    messageStatus.style.display = 'block';
}

// Initialize messages on page load
document.addEventListener('DOMContentLoaded', () => {
    displayMessages();

    // Add fade-in animation to elements as they come into view
    const fadeElements = document.querySelectorAll('.section, .hero, .about-card, .gallery-card, .music-card, .social-link');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    fadeElements.forEach(el => {
        el.style.opacity = '0.8';
        fadeObserver.observe(el);
    });

    // Add keyboard accessibility for gallery cards
    document.querySelectorAll('.gallery-card').forEach(card => {
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openGallery(card);
            }
        });
    });
});