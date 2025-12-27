/**
 * PITELLA - Premium Landscape Website
 * JavaScript - Parallax, Scroll Animations & Interactivity
 */

// ============================================
// DOM Elements
// ============================================
const header = document.getElementById('mainHeader');
const scrollContainer = document.getElementById('scrollContainer');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const parallaxContainer = document.querySelector('.parallax-container');
const contactForm = document.getElementById('contactForm');

// ============================================
// State
// ============================================
let lastScrollTop = 0;
let isScrolling = false;
let currentSection = 0;

// ============================================
// Initialize
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize internationalization first
    if (typeof initI18n === 'function') {
        initI18n();
    }
    
    initScrollAnimations();
    initParallax();
    initHeader();
    initMobileMenu();
    initNavigation();
    initCounterAnimation();
    initLazyLoading();
    
    // Trigger initial animations for hero section
    setTimeout(() => {
        const heroElements = document.querySelectorAll('#hero [class*="animate-"]');
        heroElements.forEach(el => el.classList.add('visible'));
    }, 100);
});

// ============================================
// Scroll Animations with Intersection Observer
// ============================================
function initScrollAnimations() {
    // Options for the observer
    const observerOptions = {
        root: scrollContainer,
        rootMargin: '-10% 0px -10% 0px',
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5]
    };
    
    // Callback for animations
    const animationCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
                entry.target.classList.add('visible');
            }
        });
    };
    
    // Create observer
    const animationObserver = new IntersectionObserver(animationCallback, observerOptions);
    
    // Observe all animated elements
    const animatedElements = document.querySelectorAll('[class*="animate-"]');
    animatedElements.forEach(el => {
        // Don't observe hero elements (they animate on load)
        if (!el.closest('#hero')) {
            animationObserver.observe(el);
        }
    });
    
    // Section observer for nav highlighting and page transitions
    const sectionOptions = {
        root: scrollContainer,
        rootMargin: '-30% 0px -30% 0px',
        threshold: 0
    };
    
    const sectionCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                updateActiveNav(sectionId);
                currentSection = Array.from(sections).indexOf(entry.target);
                
                // Update smart navigation button
                updateSmartNavButton(currentSection);
                
                // Add page transition animation
                entry.target.classList.add('transitioning');
                setTimeout(() => {
                    entry.target.classList.remove('transitioning');
                }, 600);
            }
        });
    };
    
    const sectionObserver = new IntersectionObserver(sectionCallback, sectionOptions);
    sections.forEach(section => sectionObserver.observe(section));
}

// ============================================
// Parallax Effect
// ============================================
function initParallax() {
    if (!parallaxContainer) return;
    
    const layers = parallaxContainer.querySelectorAll('.parallax-layer');
    const trees = parallaxContainer.querySelectorAll('.tree');
    const branches = parallaxContainer.querySelectorAll('.branch');
    const leaves = parallaxContainer.querySelectorAll('.leaf');
    
    // Parallax scroll handler
    const handleParallaxScroll = () => {
        if (!scrollContainer) return;
        
        const scrollTop = scrollContainer.scrollTop;
        const viewportHeight = window.innerHeight;
        const scrollProgress = scrollTop / (scrollContainer.scrollHeight - viewportHeight);
        
        // Parallax for layers with different speeds
        layers.forEach((layer, index) => {
            const speed = (index + 1) * 0.15;
            const yOffset = scrollTop * speed;
            layer.style.transform = `translateY(${yOffset}px)`;
        });
        
        // Trees move slower (background feel)
        trees.forEach((tree, index) => {
            const speed = 0.05 + (index * 0.02);
            const yOffset = scrollTop * speed;
            const currentTransform = tree.style.transform || '';
            // Extract scale from current transform
            const scaleMatch = currentTransform.match(/scale\([^)]+\)/);
            const scale = scaleMatch ? scaleMatch[0] : '';
            tree.style.transform = `translateY(${yOffset}px) ${scale}`.trim();
        });
        
        // Branches move slightly faster
        branches.forEach((branch, index) => {
            const speed = 0.08 + (index * 0.03);
            const yOffset = scrollTop * speed;
            const rotation = Math.sin(scrollProgress * Math.PI * 2) * 5;
            branch.style.transform = `translateY(${yOffset}px) rotate(${rotation}deg)`;
        });
        
        // Leaves have the most movement
        leaves.forEach((leaf, index) => {
            const speed = 0.12 + (index * 0.04);
            const yOffset = scrollTop * speed;
            const xOffset = Math.sin(scrollProgress * Math.PI * 4 + index) * 20;
            leaf.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
        
        // Update parallax layer opacity based on scroll
        const fadeStart = viewportHeight * 2;
        const fadeEnd = viewportHeight * 4;
        
        if (scrollTop > fadeStart) {
            const opacity = 1 - Math.min((scrollTop - fadeStart) / (fadeEnd - fadeStart), 0.7);
            parallaxContainer.style.opacity = opacity;
        } else {
            parallaxContainer.style.opacity = 1;
        }
    };
    
    // Use requestAnimationFrame for smooth parallax
    let ticking = false;
    
    scrollContainer.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                handleParallaxScroll();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

// ============================================
// Header Behavior
// ============================================
function initHeader() {
    if (!header || !scrollContainer) return;
    
    let ticking = false;
    
    const handleScroll = () => {
        const scrollTop = scrollContainer.scrollTop;
        
        // Add scrolled class for background change
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        // Header always stays visible - no hide/show behavior
    };
    
    scrollContainer.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

// ============================================
// Smart Navigation Button
// ============================================
const sectionNames = {
    hero: { next: 'about', text: 'عن بتلة' },
    about: { next: 'services', text: 'خدماتنا' },
    services: { next: 'methodology', text: 'كيف نعمل' },
    methodology: { next: 'contact', text: 'تواصل معنا' },
    contact: { next: null, text: '' }
};

function updateSmartNavButton(sectionIndex) {
    const smartNavBtn = document.getElementById('smartNavBtn');
    const smartNavText = document.getElementById('smartNavText');
    if (!smartNavBtn || !smartNavText) return;
    
    const sectionIds = ['hero', 'about', 'services', 'methodology', 'contact'];
    const currentId = sectionIds[sectionIndex];
    const sectionData = sectionNames[currentId];
    
    if (sectionData && sectionData.next) {
        smartNavBtn.href = '#' + sectionData.next;
        smartNavText.textContent = sectionData.text;
        smartNavBtn.classList.remove('hidden');
    } else {
        // Hide button on last section (contact)
        smartNavBtn.classList.add('hidden');
    }
}

// ============================================
// Mobile Menu
// ============================================
function initMobileMenu() {
    if (!mobileMenuToggle) return;
    
    const mobileNav = document.getElementById('mobileNav');
    const navCloseBtn = document.getElementById('navCloseBtn');
    const navOverlay = document.getElementById('navOverlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav .nav-link');
    
    if (!mobileNav) return;
    
    // Function to close mobile menu
    const closeMobileMenu = () => {
        mobileMenuToggle.classList.remove('active');
        mobileNav.classList.remove('active');
        if (navOverlay) navOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };
    
    // Function to open mobile menu
    const openMobileMenu = () => {
        mobileMenuToggle.classList.add('active');
        mobileNav.classList.add('active');
        if (navOverlay) navOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
    
    // Toggle menu on hamburger click
    mobileMenuToggle.addEventListener('click', () => {
        if (mobileNav.classList.contains('active')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });
    
    // Close menu on close button click
    if (navCloseBtn) {
        navCloseBtn.addEventListener('click', closeMobileMenu);
    }
    
    // Close menu on overlay click
    if (navOverlay) {
        navOverlay.addEventListener('click', closeMobileMenu);
    }
    
    // Close menu when clicking a mobile nav link
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Close menu on resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
}

// ============================================
// Navigation
// ============================================
function initNavigation() {
    // Smooth scroll to sections with transition effect
    const allNavLinks = document.querySelectorAll('a[href^="#"]');
    allNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(href);
                if (targetSection && scrollContainer) {
                    // Add transition class before scrolling
                    targetSection.classList.add('transitioning');
                    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    
                    setTimeout(() => {
                        targetSection.classList.remove('transitioning');
                    }, 600);
                }
            }
        });
    });
}

function updateActiveNav(sectionId) {
    navLinkItems.forEach(link => {
        const href = link.getAttribute('href');
        if (href === `#${sectionId}`) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ============================================
// Counter Animation
// ============================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-count]');
    if (counters.length === 0) return;
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-count'), 10);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    };
    
    // Observe counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, {
        root: scrollContainer,
        threshold: 0.5
    });
    
    counters.forEach(counter => counterObserver.observe(counter));
}

// ============================================
// Contact Form
// ============================================
function initContactForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());
        
        // Validate
        if (!data.name || !data.email || !data.message) {
            showFormMessage('يرجى ملء جميع الحقول المطلوبة', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showFormMessage('يرجى إدخال بريد إلكتروني صحيح', 'error');
            return;
        }
        
        // Simulate form submission
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<span>جاري الإرسال...</span>';
        submitButton.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            showFormMessage('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
            contactForm.reset();
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }, 1500);
    });
    
    // Input animations
    const inputs = contactForm.querySelectorAll('.form-input, .form-textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });
    });
}

function showFormMessage(message, type) {
    // Remove existing message
    const existingMessage = contactForm.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `form-message form-message-${type}`;
    messageEl.textContent = message;
    messageEl.style.cssText = `
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1rem;
        text-align: center;
        font-weight: 500;
        background: ${type === 'success' ? 'rgba(45, 90, 39, 0.2)' : 'rgba(220, 53, 69, 0.2)'};
        border: 1px solid ${type === 'success' ? 'rgba(45, 90, 39, 0.4)' : 'rgba(220, 53, 69, 0.4)'};
        color: ${type === 'success' ? '#8FBC8F' : '#ff6b6b'};
        animation: fadeIn 0.3s ease;
    `;
    
    contactForm.insertBefore(messageEl, contactForm.firstChild);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        messageEl.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => messageEl.remove(), 300);
    }, 5000);
}

// ============================================
// Lazy Loading
// ============================================
function initLazyLoading() {
    // Native lazy loading is already applied via loading="lazy" attribute
    // This is a fallback for browsers that don't support it
    
    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports native lazy loading
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        lazyImages.forEach(img => {
            if (img.dataset.src) {
                img.src = img.dataset.src;
            }
        });
    } else {
        // Fallback with Intersection Observer
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        }, {
            root: scrollContainer,
            rootMargin: '100px'
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
}

// ============================================
// Keyboard Navigation
// ============================================
document.addEventListener('keydown', (e) => {
    // Arrow key navigation between sections
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        
        const direction = e.key === 'ArrowDown' ? 1 : -1;
        const nextSection = currentSection + direction;
        
        if (nextSection >= 0 && nextSection < sections.length) {
            sections[nextSection].scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
    
    // Escape to close mobile menu
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        mobileMenuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ============================================
// Touch Gestures for Mobile
// ============================================
let touchStartY = 0;
let touchEndY = 0;

scrollContainer?.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

scrollContainer?.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) < swipeThreshold) return;
    
    // Swipe is handled by scroll-snap, but we can trigger haptic feedback here
    // or any additional effects
}

// ============================================
// Utility: Add CSS for form message animations
// ============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-10px); }
    }
`;
document.head.appendChild(style);

// ============================================
// Performance: Reduce motion if preferred
// ============================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    // Disable parallax for reduced motion
    if (parallaxContainer) {
        parallaxContainer.style.display = 'none';
    }
    
    // Make all animations instant
    document.querySelectorAll('[class*="animate-"]').forEach(el => {
        el.classList.add('visible');
    });
}

// Listen for changes
prefersReducedMotion.addEventListener('change', (e) => {
    if (e.matches && parallaxContainer) {
        parallaxContainer.style.display = 'none';
    } else if (parallaxContainer) {
        parallaxContainer.style.display = 'block';
    }
});
