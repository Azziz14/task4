// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    /* ========================================================================
       1. DYNAMIC & HELPER FUNCTIONS
       ======================================================================== */

    // Set the current year in the footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /* ========================================================================
       2. NAVIGATION (Hamburger Menu & Active Link Highlighting)
       ======================================================================== */

    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        // Toggle mobile menu
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');

            // Manage ARIA state for accessibility
            const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
            hamburger.setAttribute('aria-expanded', !isExpanded);
        });

        // Close menu when a link is clicked or when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
                // Ensure ARIA state is correct when closing
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('main section');
    const navList = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 150) { // Offset for better accuracy
                current = section.getAttribute('id');
            }
        });

        navList.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').substring(1) === current) {
                a.classList.add('active');
            }
        });
    });

    /* ========================================================================
       3. DARK MODE (With localStorage Persistence)
       ======================================================================== */

    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    // Function to apply the correct theme
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            body.classList.add('dark-mode');
            darkModeToggle.textContent = '☀️';
        } else {
            body.classList.remove('dark-mode');
            darkModeToggle.textContent = '🌙';
        }
    };

    // Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    // Toggle theme on button click
    darkModeToggle.addEventListener('click', () => {
        const newTheme = body.classList.contains('dark-mode') ? 'light' : 'dark';
        localStorage.setItem('theme', newTheme);
        applyTheme(newTheme);
    });

    /* ========================================================================
       4. ANIMATIONS (Scroll Reveal & Typewriter)
       ======================================================================== */

    // Scroll Reveal using Intersection Observer (efficient)
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing after it's visible to save resources
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Typewriter effect (make sure your h1 is empty in the HTML)
    const heroTitle = document.querySelector('.hero-content h1');
    const titleText = "Ashish Gupta"; // Change this to your name
    let i = 0;

    function typeWriter() {
        if (i < titleText.length && heroTitle) {
            heroTitle.textContent += titleText.charAt(i);
            i++;
            setTimeout(typeWriter, 120); // Adjust typing speed here
        }
    }
    if (heroTitle) {
        heroTitle.textContent = ''; // Clear existing text
        typeWriter();
    }

    /* ========================================================================
       5. EXTRA FEATURES ("Back to Top" Button & Form Handling)
       ======================================================================== */

    // "Back to Top" button
    const backToTopButton = document.createElement('button');
    backToTopButton.textContent = '↑';
    backToTopButton.className = 'back-to-top';
    body.appendChild(backToTopButton);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });

    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Simple contact form feedback
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevents actual submission for this example

            // You would typically send form data to a server here
            alert('Thank you for your message!');
            contactForm.reset(); // Clears the form fields
        });
    }
});