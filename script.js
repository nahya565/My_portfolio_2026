document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. HEADER SCROLL EFFECT & PROGRESS BAR
    // ==========================================================================
    const header = document.querySelector('.header');
    const scrollProgress = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        // Sticky Header State
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll Progress Bar Update
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (windowHeight > 0) {
            const scrolledPercentage = (window.scrollY / windowHeight) * 100;
            scrollProgress.style.width = `${scrolledPercentage}%`;
        }
    });

    // ==========================================================================
    // 2. MOBILE MENU DRAWER TOGGLE
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('open');
        });
    }

    // Close mobile menu when a nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('open');
        });
    });

    // ==========================================================================
    // 3. INTERSECTION OBSERVER FOR ACTIVE NAV LINKS
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Triggers when section occupies middle region of viewport
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // ==========================================================================
    // 4. ANIMATED SKILL BARS ON SCROLL
    // ==========================================================================
    const skillSection = document.getElementById('skills');
    const skillBarFills = document.querySelectorAll('.skill-bar-fill');

    // Store final widths in a dataset and reset widths to 0 for animation trigger
    skillBarFills.forEach(bar => {
        const finalWidth = bar.style.width;
        bar.setAttribute('data-target-width', finalWidth);
        bar.style.width = '0%';
    });

    const skillObserverOptions = {
        root: null,
        threshold: 0.15
    };

    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBarFills.forEach(bar => {
                    const target = bar.getAttribute('data-target-width');
                    bar.style.width = target;
                });
                // Unobserve after running animation once
                observer.unobserve(entry.target);
            }
        });
    }, skillObserverOptions);

    if (skillSection) {
        skillObserver.observe(skillSection);
    }

    // ==========================================================================
    // 5. CERTIFICATIONS FILTERING LOGIC
    // ==========================================================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const certCards = document.querySelectorAll('.cert-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active status from other buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active status to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            certCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.classList.remove('hide');
                    // Simple animation reflow
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    // Match timeout to transitions in CSS before setting display none
                    setTimeout(() => {
                        card.classList.add('hide');
                    }, 350);
                }
            });
        });
    });

    // ==========================================================================
    // 6. CONTACT FORM HANDLING & VALIDATION
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear previous feedbacks
            formFeedback.className = 'form-feedback';
            formFeedback.textContent = '';

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            const submitBtn = contactForm.querySelector('.btn-submit');

            // Basic email validation regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name || !email || !subject || !message) {
                showFeedback('Please fill out all fields.', 'error');
                return;
            }

            if (!emailRegex.test(email)) {
                showFeedback('Please enter a valid email address.', 'error');
                return;
            }

            // Simulate sending message (loader state)
            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>';

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
                showFeedback('Thank you, your message has been sent successfully!', 'success');
                contactForm.reset();
            }, 1500);
        });
    }

    function showFeedback(text, type) {
        formFeedback.textContent = text;
        formFeedback.classList.add(type);
        formFeedback.style.display = 'block';

        // Auto hide validation errors after 5 seconds if desired, but keep success message
        if (type === 'error') {
            setTimeout(() => {
                formFeedback.style.opacity = '0';
                setTimeout(() => {
                    formFeedback.style.display = 'none';
                    formFeedback.style.opacity = '1';
                }, 300);
            }, 5000);
        }
    }
});
