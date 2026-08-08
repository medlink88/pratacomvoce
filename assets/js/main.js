document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animation Logic
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Dispara quando 15% do elemento está visível
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                
                // Tratar logo na cena 2
                if (entry.target.id === 'cena-02') {
                    document.body.classList.add('scene-02-active');
                } else {
                    document.body.classList.remove('scene-02-active');
                }
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll, .scene');
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});
