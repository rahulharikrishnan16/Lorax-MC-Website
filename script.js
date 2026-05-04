document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animations using Intersection Observer
    const animatedElements = document.querySelectorAll('.scroll-animate, .fade-in-up, .slide-in-right');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once animated if you only want it to happen once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(8, 8, 8, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(8, 8, 8, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Trigger hero animations immediately on load
    setTimeout(() => {
        document.querySelector('.hero-content').classList.add('active');
        const character = document.querySelector('.hero-character');
        if (character) {
            character.classList.add('active');
        }
    }, 100);
});
