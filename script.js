// Mobile navigation
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

burger.addEventListener('click', () => {
    // Toggle Nav
    nav.classList.toggle('nav-active');

    // Burger Animation
    burger.classList.toggle('toggle');
});

// Close nav when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('nav-active');
        burger.classList.remove('toggle');
    });
});

// Scroll Animation for Project Cards
const projectCards = document.querySelectorAll('.project-card');

const checkScroll = () => {
    const triggerBottom = window.innerHeight / 5 * 4;

    projectCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < triggerBottom) {
            card.classList.add('fade-in');
        }
    });
};

window.addEventListener('scroll', checkScroll);
// Initial check
checkScroll();

// Contact Form submission (prevent default)
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('.submit-btn');
    const originalText = btn.textContent;
    btn.textContent = 'Message Sent!';
    btn.style.backgroundColor = '#4caf50';

    // reset form
    contactForm.reset();

    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = '';
    }, 3000);
});
