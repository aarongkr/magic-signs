document.addEventListener('DOMContentLoaded', () => {

    /**
     * Responsive Navigation Menu (Hamburger)
     */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    /**
     * Smooth Scrolling for internal links on the homepage
     */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Check if the link is on the homepage before preventing default
            if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    /**
     * Automatic Image Carousel Function
     * @param {string} carouselSelector - The CSS selector for the carousel container.
     */
    const initCarousel = (carouselSelector) => {
        const carousels = document.querySelectorAll(carouselSelector);
        
        carousels.forEach(carousel => {
            const images = carousel.querySelectorAll('img');
            if (images.length > 1) { // Only run if there's more than one image
                let currentIndex = 0;
                images[currentIndex].classList.add('active');

                setInterval(() => {
                    images[currentIndex].classList.remove('active');
                    currentIndex = (currentIndex + 1) % images.length;
                    images[currentIndex].classList.add('active');
                }, 5000); // Change image every 5 seconds
            }
        });
    };

    // Initialize carousels on the page
    initCarousel('.about-carousel');
    initCarousel('.product-carousel');

    /**
     * Contact Form Submission with EmailJS
     */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        // IMPORTANT: Replace with your public key from EmailJS dashboard
        emailjs.init('Px4_NW2EM357yGO2s'); 

        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            // Client-side validation
            const name = this.querySelector('#name').value.trim();
            const email = this.querySelector('#email').value.trim();
            const subject = this.querySelector('#subject').value.trim();
            const message = this.querySelector('#message').value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields.');
                return;
            }

            if (!emailPattern.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // IMPORTANT: Replace with your Service ID and Template ID from EmailJS
            const serviceID = 'service_2dwi0ak';
            const templateID = 'template_wbazbdc';

            const templateParams = {
                name: name,
                email: email,
                subject: subject,
                message: message,
            };

            emailjs.send(serviceID, templateID, templateParams)
                .then(() => {
                   alert('Your message has been sent successfully!');
                   contactForm.reset();
                }, (err) => {
                   alert('Failed to send message. Please try again later. Error: ' + JSON.stringify(err));
                });
        });
    }
});