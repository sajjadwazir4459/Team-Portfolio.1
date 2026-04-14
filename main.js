// ===== Particles =====
(function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 25; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (8 + Math.random() * 15) + 's';
        p.style.animationDelay = (Math.random() * 10) + 's';
        p.style.width = (1 + Math.random() * 2) + 'px';
        p.style.height = p.style.width;
        container.appendChild(p);
    }
})();

// ===== Cursor Glow =====
const cursorGlow = document.getElementById('cursorGlow');
let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});
function animateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    requestAnimationFrame(animateGlow);
}
animateGlow();

// Hide cursor glow on mobile
if ('ontouchstart' in window) cursorGlow.style.display = 'none';

// ===== Navbar Scroll =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Scroll Reveal =====
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
revealElements.forEach(el => revealObserver.observe(el));

// ===== Counter Animation =====
const counterTargets = [
    { id: 'counter1', value: 150, suffix: '+' },
    { id: 'counter2', value: 80, suffix: '+' },
    { id: 'counter3', value: 7, suffix: '+' },
    { id: 'counter4', value: 12, suffix: '' }
];
let countersStarted = false;
const counterSection = document.getElementById('featured');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
            countersStarted = true;
            counterTargets.forEach(ct => {
                const el = document.getElementById(ct.id);
                let current = 0;
                const step = ct.value / 60;
                const interval = setInterval(() => {
                    current += step;
                    if (current >= ct.value) {
                        current = ct.value;
                        clearInterval(interval);
                    }
                    el.textContent = Math.floor(current) + ct.suffix;
                }, 25);
            });
        }
    });
}, { threshold: 0.3 });
counterObserver.observe(counterSection);

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});