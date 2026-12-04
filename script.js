//FOR menu clicking function in mobile devices

document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navToggle');
    const navbar = document.getElementById('myNavbar');

    if (navToggle && navbar) {
        navToggle.addEventListener('click', () => {
            navbar.classList.toggle('active');
            
            if (navbar.classList.contains('active')) {
                navToggle.textContent = '✕';
            } else {
                navToggle.textContent = '☰ MENU';
            }
        });
    }
});

//For stopping mobile device to hover
function checkScreenSize() {
    if (window.innerWidth <= 768) {
        document.body.classList.add('is-mobile');
    } else {
        document.body.classList.remove('is-mobile');
    }
}

checkScreenSize();

window.addEventListener('resize', checkScreenSize);

//For subtle fade in when scrolling
document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('section h1, section p, section ul, .logos');

    items.forEach((item) => item.classList.add('reveal'));

    if (!('IntersectionObserver' in window)) {
        items.forEach((item) => item.classList.add('show'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    items.forEach((item) => observer.observe(item));
});
