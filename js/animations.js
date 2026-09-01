/**
 * PREMIUM ANIMATIONS & INTERACTIVE EFFECTS - TARANTULA PROJECT
 * Enhanced user experience with smooth scroll, parallax, and micro-interactions
 */

document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    initParallaxEffect();
    initHoverGlowEffect();
    initCardStaggerAnimation();
    initFAQToggle();
    initNavigationScroll();
    initScrollToTop();
    initSmoothScroll();
});

// ============ SMOOTH SCROLL ANIMATIONS ============
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Stagger animation for cards
                if (entry.target.classList.contains('tarantula-card') || 
                    entry.target.classList.contains('compliance-card') ||
                    entry.target.classList.contains('badge')) {
                    const cards = entry.target.parentElement.querySelectorAll(
                        '.tarantula-card, .compliance-card, .badge'
                    );
                    cards.forEach((card, index) => {
                        card.style.setProperty('--stagger-delay', `${index * 100}ms`);
                        card.classList.add('animated');
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    document.querySelectorAll(
        'section, .tarantula-card, .compliance-card, .badge, .faq-item'
    ).forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// ============ PARALLAX EFFECT ============
function initParallaxEffect() {
    const heroOverlay = document.querySelector('.hero-overlay');
    if (!heroOverlay) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const parallaxElements = document.querySelectorAll('.hero-video');
        
        parallaxElements.forEach(el => {
            el.style.transform = `translateY(${scrollY * 0.3}px)`;
        });
    });
}

// ============ HOVER GLOW EFFECT ============
function initHoverGlowEffect() {
    const glowElements = document.querySelectorAll(
        '.tarantula-card, .compliance-card, .badge, .btn-primary, .nav-icon'
    );
    
    glowElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const glowX = (x / rect.width) * 100;
            const glowY = (y / rect.height) * 100;
            
            element.style.setProperty('--glow-x', `${glowX}%`);
            element.style.setProperty('--glow-y', `${glowY}%`);
        });

        element.addEventListener('mouseleave', () => {
            element.style.setProperty('--glow-x', '50%');
            element.style.setProperty('--glow-y', '50%');
        });
    });
}

// ============ CARD STAGGER ANIMATION ============
function initCardStaggerAnimation() {
    const grids = document.querySelectorAll(
        '.tarantula-grid, .compliance-grid, .trust-badges'
    );
    
    grids.forEach(grid => {
        const cards = grid.querySelectorAll(
            '.tarantula-card, .compliance-card, .badge'
        );
        
        cards.forEach((card, index) => {
            card.style.setProperty('--stagger-delay', `${index * 75}ms`);
        });
    });
}

// ============ FAQ TOGGLE WITH ANIMATION ============
function initFAQToggle() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;

        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
            
            // Add animation
            if (item.classList.contains('active')) {
                item.querySelector('.faq-answer').style.animation = 'slideUpEnter 0.3s ease-out';
            }
        });
    });
}

// ============ NAVIGATION SCROLL EFFECT ============
function initNavigationScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        let scrollTop = window.scrollY;

        if (scrollTop > 50) {
            navbar.style.backdropFilter = 'blur(15px)';
            navbar.style.boxShadow = '0 8px 30px rgba(212, 175, 55, 0.15)';
            navbar.style.borderBottomColor = 'rgba(212, 175, 55, 0.4)';
        } else {
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.boxShadow = 'none';
            navbar.style.borderBottomColor = 'rgba(212, 175, 55, 0.2)';
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// ============ SCROLL TO TOP BUTTON ============
function initScrollToTop() {
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '↑';
    scrollButton.className = 'scroll-to-top';
    scrollButton.setAttribute('aria-label', 'Scroll to top');
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #ff6b35, #ff8c42);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 8px 25px rgba(255, 107, 53, 0.4);
        font-weight: bold;
    `;
    document.body.appendChild(scrollButton);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollButton.style.opacity = '1';
            scrollButton.style.visibility = 'visible';
        } else {
            scrollButton.style.opacity = '0';
            scrollButton.style.visibility = 'hidden';
        }
    });

    scrollButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    scrollButton.addEventListener('mouseenter', () => {
        scrollButton.style.transform = 'translateY(-5px)';
        scrollButton.style.boxShadow = '0 12px 35px rgba(255, 107, 53, 0.6)';
    });

    scrollButton.addEventListener('mouseleave', () => {
        scrollButton.style.transform = 'translateY(0)';
        scrollButton.style.boxShadow = '0 8px 25px rgba(255, 107, 53, 0.4)';
    });
}

// ============ SMOOTH SCROLL FOR LINKS ============
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============ INTERSECTION OBSERVER FOR ANIMATIONS ============
window.addEventListener('load', () => {
    const animateOnScroll = document.querySelectorAll('.animate-on-scroll:not(.animated)');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

    animateOnScroll.forEach(el => observer.observe(el));
});

// ============ CARD HOVER EFFECTS ============
document.querySelectorAll('.tarantula-card, .compliance-card, .badge').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = '';
        }, 10);
    });
});

// ============ RIPPLE EFFECT ON BUTTONS ============
function addRippleEffect() {
    const buttons = document.querySelectorAll('.btn, .nav-icon, .modal-close');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: radial-gradient(circle, rgba(255,255,255,0.5), transparent);
                border-radius: 50%;
                transform: translate(${x}px, ${y}px) scale(0);
                animation: ripple-animation 0.6s ease-out;
                pointer-events: none;
                top: 0;
                left: 0;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

document.addEventListener('DOMContentLoaded', addRippleEffect);

// ============ ADD RIPPLE ANIMATION ============
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-animation {
        to {
            transform: translate(var(--x), var(--y)) scale(1);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============ PRELOAD ANIMATIONS ============
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    .scroll-to-top:hover {
        transform: translateY(-5px);
        box-shadow: 0 12px 35px rgba(255, 107, 53, 0.6);
    }

    .scroll-to-top:active {
        transform: translateY(-2px);
    }

    @media (max-width: 768px) {
        .scroll-to-top {
            width: 40px;
            height: 40px;
            bottom: 20px;
            right: 20px;
            font-size: 18px;
        }
    }
`;
document.head.appendChild(animationStyle);

// ============ LOG INITIALIZATION ============
console.log('✨ Premium animations initialized for TARANTULA project');
                    }
                }
            });
        }, animationOptions);

        // Observe all elements with animation classes
        const animatedElements = document.querySelectorAll(
            '[class*="on-scroll"], [class*="animate-"], .stagger-container, .parallax-element'
        );

        animatedElements.forEach(el => {
            animationObserver.observe(el);
            this.elementObservers.push(animationObserver);
        });
    }

    applyParallax(element, ratio) {
        const speed = element.dataset.speed || 0.5;
        const offset = window.scrollY;
        element.style.transform = `translateY(${offset * speed}px)`;
    }

    applyStaggerAnimation(container) {
        const children = container.querySelectorAll('[class*="item"]');
        children.forEach((child, index) => {
            setTimeout(() => {
                child.classList.add('visible');
            }, index * 100);
        });
    }

    setupHoverAnimations() {
        // Magnetic hover effect
        this.setupMagneticHover();

        // 3D rotation on hover
        this.setup3DRotation();

        // Light following effect
        this.setupLightFollowing();
    }

    setupMagneticHover() {
        const magneticElements = document.querySelectorAll('[data-magnetic]');

        magneticElements.forEach(el => {
            const magneticChild = el.querySelector('[data-magnetic-child]') || el;

            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;

                const distanceX = (e.clientX - centerX) * 0.3;
                const distanceY = (e.clientY - centerY) * 0.3;

                magneticChild.style.transform = `translate(${distanceX}px, ${distanceY}px)`;
            });

            el.addEventListener('mouseleave', () => {
                magneticChild.style.transform = 'translate(0, 0)';
            });
        });
    }

    setup3DRotation() {
        const rotationElements = document.querySelectorAll('[data-3d-rotate]');

        rotationElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = (e.clientY - rect.top) / rect.height;
                const y = (e.clientX - rect.left) / rect.width;

                const rotateX = (x - 0.5) * 20;
                const rotateY = (y - 0.5) * -20;

                el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            });
        });
    }

    setupLightFollowing() {
        const lightElements = document.querySelectorAll('[data-light-follow]');

        document.addEventListener('mousemove', (e) => {
            lightElements.forEach(el => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                el.style.setProperty('--mouse-x', `${x}px`);
                el.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    }

    setupPageLoadAnimations() {
        // Animate hero section on load
        this.animateHeroOnLoad();

        // Animate navigation on load
        this.animateNavOnLoad();

        // Cascade animation for cards
        this.cascadeCardAnimation();
    }

    animateHeroOnLoad() {
        const heroElements = document.querySelectorAll(
            '.hero-subtitle, .hero-title, .hero-description, .hero-buttons, .scroll-indicator'
        );

        // Elements already have animation via CSS
        // Just ensure they're visible
        heroElements.forEach(el => {
            el.classList.add('animated');
        });
    }

    animateNavOnLoad() {
        const navItems = document.querySelectorAll('.nav-link');
        navItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
            item.classList.add('fade-in-animation');
        });
    }

    cascadeCardAnimation() {
        const cards = document.querySelectorAll('.tarantula-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.15}s`;
            card.classList.add('cascade-animation');
        });
    }

    observeVisibility() {
        // Pause animations when page is not visible
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseAllAnimations();
            } else {
                this.resumeAllAnimations();
            }
        });
    }

    pauseAllAnimations() {
        document.querySelectorAll('[class*="animate"]').forEach(el => {
            el.style.animationPlayState = 'paused';
        });
    }

    resumeAllAnimations() {
        document.querySelectorAll('[class*="animate"]').forEach(el => {
            el.style.animationPlayState = 'running';
        });
    }

    // Smooth counter animation for numbers
    animateCounter(element, target, duration = 2000) {
        let current = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString();
            }
        }, 16);
    }

    // Animate elements in sequence
    staggerAnimateElements(elements, delayBetween = 100) {
        elements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('visible');
            }, index * delayBetween);
        });
    }

    // Create particle effect
    createParticleEffect(x, y, container) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 10px;
            height: 10px;
            background: radial-gradient(circle, var(--primary-color), var(--secondary-color));
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            box-shadow: 0 0 10px var(--primary-color);
        `;

        container.appendChild(particle);

        const duration = Math.random() * 1000 + 500;
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 150 + 50;

        const keyframes = [
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`, opacity: 0 }
        ];

        particle.animate(keyframes, {
            duration: duration,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            fill: 'forwards'
        }).onfinish = () => particle.remove();
    }

    // Smooth scroll to element
    smoothScrollTo(element, offset = 0, duration = 1000) {
        const startPosition = window.scrollY;
        const targetPosition = element.offsetTop - offset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        const animation = (currentTime) => {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);

            const ease = this.easeInOutCubic(progress);
            window.scrollTo(0, startPosition + distance * ease);

            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        };

        requestAnimationFrame(animation);
    }

    // Easing functions
    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    }

    easeOutQuad(t) {
        return -t * (t - 2);
    }

    easeInQuad(t) {
        return t * t;
    }

    // Cleanup function
    destroy() {
        this.elementObservers.forEach(observer => observer.disconnect());
        this.elementObservers = [];
    }
}

// Initialize animation manager
let animationManager;

document.addEventListener('DOMContentLoaded', () => {
    animationManager = new AnimationManager();
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (animationManager) {
        animationManager.destroy();
    }
});
