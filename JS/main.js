console.log("Javascript animations file loaded successfully.");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2 
});

document.querySelectorAll('.reveal-u, .reveal-d, .reveal-l, .reveal-r').forEach((el) => observer.observe(el));
