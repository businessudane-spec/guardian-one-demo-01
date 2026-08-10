document.addEventListener('DOMContentLoaded', () => {
    // Header scroll state
    const header = document.querySelector('.header-wrapper');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Search overlay interaction
    const searchTrigger = document.querySelector('.btn-search-trigger');
    const searchOverlay = document.querySelector('.search-overlay');
    const searchClose = document.querySelector('.search-close');
    const searchInput = document.querySelector('.search-box input');

    if (searchTrigger && searchOverlay && searchClose) {
        searchTrigger.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            setTimeout(() => searchInput.focus(), 100);
        });

        searchClose.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
        });

        searchOverlay.addEventListener('click', (e) => {
            if (e.target === searchOverlay) {
                searchOverlay.classList.remove('active');
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
                searchOverlay.classList.remove('active');
            }
        });
    }

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileCloseBtn = document.querySelector('.mobile-nav-close');

    if (mobileNav) {
        if (mobileToggle) {
            mobileToggle.addEventListener('click', () => {
                mobileToggle.classList.toggle('active');
                mobileNav.classList.toggle('active');
                document.body.classList.toggle('no-scroll');
            });
        }

        if (mobileCloseBtn) {
            mobileCloseBtn.addEventListener('click', () => {
                if (mobileToggle) mobileToggle.classList.remove('active');
                mobileNav.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        }
    }

    // Mobile Accordion Menus
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const parentLi = link.parentElement;
            const submenu = parentLi.querySelector('.mobile-submenu');
            
            if (submenu) {
                e.preventDefault();
                
                // Toggle current submenu
                const isActive = submenu.classList.contains('active');
                
                // Close other submenus at the same level
                const siblingLis = parentLi.parentElement.children;
                for (let sibling of siblingLis) {
                    const siblingSub = sibling.querySelector('.mobile-submenu');
                    const siblingLink = sibling.querySelector('.mobile-nav-link');
                    if (siblingSub && siblingSub !== submenu) {
                        siblingSub.classList.remove('active');
                        if (siblingLink) siblingLink.classList.remove('active');
                    }
                }
                
                if (isActive) {
                    submenu.classList.remove('active');
                    link.classList.remove('active');
                } else {
                    submenu.classList.add('active');
                    link.classList.add('active');
                }
            }
        });
    });



    // Testimonial Slider Interaction
    const testimonials = [
        {
            category: "Managed Infrastructure",
            quote: `"Guardian One manages our infrastructure, security, and strategy as one connected effort — not three separate vendors we have to coordinate ourselves. That alone has saved us months of internal overhead."`,
            author: "Leila Al Mansoori",
            position: "Director of Operations",
            image: "testimonials_ai_01.jpg"
        },
        {
            category: "AI Automation & Systems",
            quote: `"Implementing Guardian One's custom AI solutions transformed our operational efficiency, automating over 75% of high-volume inquiries while guaranteeing full compliance."`,
            author: "Robert Fox",
            position: "Chief Technology Officer",
            image: "ai_about.jpg"
        },
        {
            category: "Cybersecurity & Compliance",
            quote: `"Their round-the-clock Centre of Excellence gave us total visibility into critical infrastructure threats, allowing us to pass rigorous regulatory audits effortlessly."`,
            author: "Kristin Watson",
            position: "VP of Information Security",
            image: "ai_000002.png"
        },
        {
            category: "Digital Transformation",
            quote: `"Guardian One brought senior consultants to every single phase of our enterprise cloud migration. Their hands-on leadership delivered 99.99% uptime throughout the transition."`,
            author: "Tariq Al-Hassan",
            position: "Head of Enterprise Architecture",
            image: "inr_01.jpg"
        }
    ];

    let currentTestimonialIndex = 0;

    const testimonialImage = document.getElementById('testimonial-image');
    const testimonialCategory = document.getElementById('testimonial-category');
    const testimonialQuote = document.getElementById('testimonial-quote');
    const testimonialAuthor = document.getElementById('testimonial-author');
    const testimonialPosition = document.getElementById('testimonial-position');
    const btnPrev = document.querySelector('.btn-prev');
    const btnNext = document.querySelector('.btn-next');

    function updateTestimonial(index) {
        if (!testimonialImage || !testimonialCategory || !testimonialQuote || !testimonialAuthor || !testimonialPosition) return;
        
        testimonialImage.style.opacity = 0;
        testimonialQuote.style.opacity = 0;

        setTimeout(() => {
            const data = testimonials[index];
            testimonialImage.src = data.image;
            testimonialCategory.textContent = data.category;
            testimonialQuote.textContent = data.quote;
            testimonialAuthor.textContent = data.author;
            testimonialPosition.textContent = data.position;

            testimonialImage.style.opacity = 1;
            testimonialQuote.style.opacity = 1;
        }, 250);
    }

    if (btnPrev && btnNext) {
        btnPrev.addEventListener('click', () => {
            currentTestimonialIndex = (currentTestimonialIndex - 1 + testimonials.length) % testimonials.length;
            updateTestimonial(currentTestimonialIndex);
        });

        btnNext.addEventListener('click', () => {
            currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
            updateTestimonial(currentTestimonialIndex);
        });
    }

    // Scroll Reveal Animation Observer
    const revealElements = document.querySelectorAll('.hero-content, .hero-image-wrapper, .deck-card, .innovation-text-col, .innovation-img-col, .stat-counter-card, .industry-item-link, .industries-text-col, .why-us-left, .why-us-right, .industries-links-col, .faq-accordion, .contact-form-card, .contact-info-cards-list, .contact-banner-content');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target); // Animates once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => {
        el.classList.add('reveal-hidden');
        revealObserver.observe(el);
    });

    // Number Counter Animation
    const counterElements = document.querySelectorAll('[data-counter]');
    
    const countUp = (element) => {
        const target = parseFloat(element.getAttribute('data-counter'));
        const suffix = element.getAttribute('data-suffix') || '';
        const duration = 1000; // Animation duration in milliseconds (fast)
        const startTime = performance.now();
        
        const updateCount = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Ease out quad timing
            const easeProgress = progress * (2 - progress);
            const currentValue = easeProgress * target;
            
            if (target % 1 !== 0) {
                element.textContent = currentValue.toFixed(1) + suffix;
            } else {
                element.textContent = Math.floor(currentValue) + suffix;
            }
            
            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                if (target % 1 !== 0) {
                    element.textContent = target.toFixed(1) + suffix;
                } else {
                    element.textContent = target + suffix;
                }
            }
        };
        
        requestAnimationFrame(updateCount);
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                countUp(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    counterElements.forEach(el => {
        const suffix = el.getAttribute('data-suffix') || '';
        el.textContent = "0" + suffix;
        counterObserver.observe(el);
    });

});

// FAQ Accordion Global Interaction
function toggleFaq(element) {
    if (!element) return;
    const isActive = element.classList.contains('active');
    
    // Collapse all items
    const allItems = document.querySelectorAll('.faq-item');
    allItems.forEach(i => {
        i.classList.remove('active');
        const arrow = i.querySelector('.faq-arrow');
        if (arrow) arrow.textContent = '→';
    });

    // Open clicked if it was closed
    if (!isActive) {
        element.classList.add('active');
        const arrow = element.querySelector('.faq-arrow');
        if (arrow) arrow.textContent = '↓';
    }
}
window.toggleFaq = toggleFaq;
