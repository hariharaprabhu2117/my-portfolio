// ===================================
// 3D CANVAS ANIMATION FOR HERO SECTION
// ===================================

class ParticleBackground {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 100;
        
        this.resize();
        this.initParticles();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    initParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                radius: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.3
            });
        }
    }

    animate() {
        // Clear canvas with fade effect
        this.ctx.fillStyle = 'rgba(5, 8, 18, 0.2)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Update and draw particles
        this.particles.forEach((particle, index) => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Wrap around edges
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;

            // Draw particle
            this.ctx.fillStyle = `rgba(0, 212, 255, ${particle.opacity})`;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fill();

            // Draw connections
            for (let j = index + 1; j < this.particles.length; j++) {
                const dx = this.particles[j].x - particle.x;
                const dy = this.particles[j].y - particle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    this.ctx.strokeStyle = `rgba(0, 212, 255, ${0.1 * (1 - distance / 150)})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ===================================
// SMOOTH SCROLL BEHAVIOR
// ===================================

function smoothScroll() {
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

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================

function initializeIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe skill cards
    document.querySelectorAll('.skill-card').forEach(card => {
        card.classList.add('fade-in-element');
        observer.observe(card);
    });

    // Observe project cards
    document.querySelectorAll('.project-card').forEach(card => {
        card.classList.add('fade-in-element');
        observer.observe(card);
    });

    // Observe stat cards
    document.querySelectorAll('.stat-card').forEach(card => {
        card.classList.add('fade-in-element');
        observer.observe(card);
    });
}

// ===================================
// CONTACT FORM HANDLING
// ===================================

function handleContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Validation
        if (!name.trim() || !email.trim() || !message.trim()) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email', 'error');
            return;
        }

        const subject = encodeURIComponent(`Portfolio Contact Form - ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        const emailLink = `mailto:hariharaprabhu2117@gmail.com?subject=${subject}&body=${body}`;
        const whatsappLink = `https://wa.me/919159498776?text=${encodeURIComponent(`Hi Hari Hara Prabhu, this is ${name} (${email}).\n\n${message}`)}`;

        window.location.href = emailLink;
        window.open(whatsappLink, '_blank', 'noopener,noreferrer');

        showNotification('Your message is ready to send to email or WhatsApp.', 'success');
        
        // Reset form
        form.reset();
    });
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #00d4ff, #8000ff)' : 'linear-gradient(135deg, #ff006e, #ff4757)'};
        color: white;
        border-radius: 8px;
        z-index: 10000;
        animation: slideInNotification 0.3s ease-out;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutNotification 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===================================
// MOBILE MENU TOGGLE
// ===================================

function initializeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (!hamburger) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ===================================
// PARALLAX EFFECT
// ===================================

function initializeParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        document.querySelectorAll('[data-parallax]').forEach(element => {
            const parallax = element.getAttribute('data-parallax');
            element.style.transform = `translateY(${scrolled * parallax}px)`;
        });
    });
}

// ===================================
// MOUSE TRACKING FOR SKILL CARDS
// ===================================

function initializeMouseTracking() {
    document.querySelectorAll('.skill-card-inner').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(5deg) rotateY(10deg)`;
        });
    });
}

// ===================================
// SCROLL REVEAL ANIMATION
// ===================================

function addScrollRevealStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .fade-in-element {
            opacity: 0;
            animation: fadeInUp 0.6s ease-out forwards;
        }

        .fade-in-element:nth-child(1) { animation-delay: 0s; }
        .fade-in-element:nth-child(2) { animation-delay: 0.1s; }
        .fade-in-element:nth-child(3) { animation-delay: 0.2s; }
        .fade-in-element:nth-child(4) { animation-delay: 0.3s; }
        .fade-in-element:nth-child(5) { animation-delay: 0.4s; }
        .fade-in-element:nth-child(6) { animation-delay: 0.5s; }

        .in-view {
            opacity: 1 !important;
            animation: fadeInUp 0.6s ease-out forwards !important;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes slideInNotification {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        @keyframes slideOutNotification {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }

        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(10px, 10px);
        }

        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }

        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(8px, -8px);
        }

        .nav-menu.active {
            display: flex !important;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(10, 14, 39, 0.95);
            backdrop-filter: blur(10px);
            gap: 1rem;
            padding: 2rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
    `;
    document.head.appendChild(style);
}

// ===================================
// PROJECT DEMO BUTTON FUNCTIONALITY
// ===================================

function initializeProjectButtons() {
    document.querySelectorAll('.project-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            const url = btn.getAttribute('data-url') || 'https://hariharaprabhu2117.github.io/calculator/';
            window.open(url, '_blank', 'noopener,noreferrer');
            showNotification('Opening project demo in a new tab', 'success');
        });
    });
}

function initializeCtaButton() {
    const ctaButton = document.getElementById('ctaContact');
    if (!ctaButton) return;

    ctaButton.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector('#contact');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.replaceState(null, '', '#contact');
        }
    });
}

// ===================================
// THEME TOGGLE FUNCTIONALITY
// ===================================

function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const sunIcon = themeToggle.querySelector('.sun-icon');
    const moonIcon = themeToggle.querySelector('.moon-icon');

    // Check for saved theme preference or default to dark
    const currentTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (currentTheme === 'light') {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        if (newTheme === 'light') {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        } else {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        }

        showNotification(`Switched to ${newTheme} mode`, 'success');
    });
}

// ===================================
// TYPING ANIMATION
// ===================================

function initializeTypingAnimation() {
    const typingText = document.querySelector('.typing-text');
    const words = ['Full Stack Developer', 'React Developer', 'Node.js Developer', 'UI/UX Enthusiast'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeWriter() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(typeWriter, 2000); // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(typeWriter, 500); // Pause before next word
        } else {
            setTimeout(typeWriter, isDeleting ? 100 : 150);
        }
    }

    typeWriter();
}

// ===================================
// INITIALIZATION
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize canvas animation
    new ParticleBackground('canvas-hero');

    // Initialize all interactive features
    smoothScroll();
    addScrollRevealStyles();
    initializeIntersectionObserver();
    handleContactForm();
    initializeMobileMenu();
    initializeMouseTracking();
    initializeProjectButtons();
    initializeCtaButton();
    initializeThemeToggle();
    initializeBackToTop();
    initializeTypingAnimation();

    // Add smooth scrolling for navbar links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    // Add scroll event for navbar background
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        } else {
            navbar.style.background = 'rgba(10, 14, 39, 0.8)';
        }
    });

    console.log('Portfolio website loaded successfully!');
});

// ===================================
// UTILITY FUNCTIONS
// ===================================

// Add some nice console message
console.log('%c Welcome to My Portfolio!', 'font-size: 20px; color: #00d4ff; font-weight: bold;');
console.log('%c Made with ❤️ using HTML, CSS & JavaScript', 'font-size: 12px; color: #ff006e;');
