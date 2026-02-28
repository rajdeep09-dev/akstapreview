document.addEventListener('DOMContentLoaded', () => {
    // --- Preloader ---
    const preloader = document.getElementById('preloader');
    const loadingBar = document.querySelector('.preloader-bar-fill'); // Fixed selector
    const loadingCounter = document.querySelector('.preloader-counter'); // Fixed selector
    
    // Animate counter from 0 to 100 over 2s to match CSS bar animation
    let count = 0;
    const duration = 2000;
    const intervalTime = 20;
    const steps = duration / intervalTime;
    const increment = 100 / steps;
    
    const counterInterval = setInterval(() => {
        count += increment;
        if (count >= 100) {
            count = 100;
            clearInterval(counterInterval);
            // Trigger Exit
            setTimeout(() => {
                preloader.classList.add('exit');
                // Trigger Hero Animations after curtain split (0.8s duration)
                setTimeout(() => {
                    animateHero();
                    preloader.style.display = 'none'; // Clean up
                }, 800);
            }, 500); // Short pause at 100%
        }
        loadingCounter.textContent = Math.round(count);
    }, intervalTime);

    function animateHero() {
        const heroTitle = document.querySelector('.hero-title');
        // Word staggering is handled by CSS animation-delay on spans if we split them
        // Let's split them now for the effect
        const text = heroTitle.innerHTML;
        // Don't split the span with class
        // Simplified approach: Add 'is-visible' to all data-animate in hero
        document.querySelectorAll('.hero [data-animate], .hero-title span').forEach(el => {
            el.classList.add('is-visible');
        });
    }

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Scroll to top button
        const scrollTopBtn = document.getElementById('scroll-top');
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    // --- Mobile Menu ---
    const navToggle = document.querySelector('.nav-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu .nav-link');

    navToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        navToggle.classList.toggle('active'); // Animate hamburger
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // --- Smooth Scroll for Anchors ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, 
                    behavior: 'smooth'
                });
            }
        });
    });

    document.getElementById('scroll-top').addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- Intersection Observer for Scroll Animations ---
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                
                // Count up numbers
                if (entry.target.querySelector('.counter')) {
                    entry.target.querySelectorAll('.counter').forEach(runCounter);
                }
                
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Observe all elements with data-animate
    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });
    
    // Handle Stagger Groups
    document.querySelectorAll('[data-animate-stagger="true"]').forEach(group => {
        const children = group.children;
        Array.from(children).forEach((child, index) => {
            child.setAttribute('data-animate', 'fade-up'); // Default animation
            child.style.transitionDelay = `${index * 0.15}s`;
            observer.observe(child);
        });
    });

    // --- Number Counter Animation ---
    function runCounter(el) {
        const target = +el.getAttribute('data-target');
        const duration = 2000; 
        const increment = target / (duration / 16); 
        
        let current = 0;
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                el.innerText = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                el.innerText = target;
            }
        };
        updateCounter();
    }

    // --- 3D Tilt Effect for Cards ---
    if (window.matchMedia("(min-width: 1024px)").matches) {
        document.querySelectorAll('.glass-panel, .portfolio-item').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -3; // Max 3deg
                const rotateY = ((x - centerX) / centerX) * 3;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = ''; // Reset to CSS transition state
                // Note: might conflict slightly with hover translateY, but usually fine
            });
        });
    }

    // --- FAQ Accordion ---
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const isActive = item.classList.contains('active');
            
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // --- Copyright Year ---
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
