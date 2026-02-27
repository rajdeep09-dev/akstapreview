document.addEventListener('DOMContentLoaded', () => {
    // --- Preloader ---
    const preloader = document.getElementById('preloader');
    const loadingBar = document.querySelector('.loading-bar');
    const loadingCounter = document.querySelector('.loading-counter');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 5) + 1;
        if (progress > 100) progress = 100;
        
        loadingBar.style.width = `${progress}%`;
        loadingCounter.textContent = `${progress}%`;
        
        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                preloader.classList.add('loaded');
                // Trigger Hero Animations
                document.querySelectorAll('.hero-content h1 span').forEach((span, i) => {
                    span.style.animationDelay = `${0.5 + (i * 0.1)}s`;
                });
            }, 500);
        }
    }, 30); // Approx 2 seconds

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
        navToggle.classList.toggle('active');
        // Animate hamburger icon (simple cross transform can be added in CSS)
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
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
                    top: targetElement.offsetTop - 80, // Adjust for navbar height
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
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Observe sections and elements
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('reveal');
        observer.observe(section);
    });

    // Staggered animations for grids
    document.querySelectorAll('.services-card, .portfolio-item, .team-card, .blog-card').forEach((el, index) => {
        el.classList.add('reveal');
        el.style.transitionDelay = `${(index % 3) * 0.1}s`; // Stagger based on column
        observer.observe(el);
    });

    // --- Hero Text Word Stagger ---
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.innerText;
        // Split by words but preserve HTML structure if possible, simplistic approach:
        // Actually, let's just wrap existing words in spans
        const words = heroTitle.innerHTML.split('<br>');
        let newHtml = '';
        words.forEach((line, lineIndex) => {
            const lineWords = line.split(' ');
            lineWords.forEach((word, wordIndex) => {
                // Check if tag
                if(word.includes('<') || word.trim() === '') {
                   newHtml += word + ' ';
                } else {
                   newHtml += `<span style="animation-delay: ${(lineIndex * 5 + wordIndex) * 0.1}s">${word}</span> `;
                }
            });
            if (lineIndex < words.length - 1) newHtml += '<br>';
        });
        heroTitle.innerHTML = newHtml;
    }

    // --- FAQ Accordion ---
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all others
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
    
    // --- Lazy Load Images (Polyfill-like) ---
    // Standard loading="lazy" is used in HTML, but we can add a fade-in effect on load
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('load', () => {
            img.style.opacity = 1;
        });
        if(img.complete) img.style.opacity = 1;
    });
});
