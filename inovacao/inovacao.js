document.addEventListener('DOMContentLoaded', () => {
    // 1. Efeito de Revelação (Scroll Reveal)
    const observers = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.1 });

    // Seleciona elementos para animar
    const elementsToAnimate = document.querySelectorAll('h1, .text-content p, .stat-item, .detail-card, .image-content');
    elementsToAnimate.forEach(el => {
        el.classList.add('hidden-up'); // Classe inicial
        observers.observe(el);
    });

    // 2. Efeito Parallax Sutil na Imagem
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const image = document.querySelector('.image-content img');
        if(image) {
            image.style.transform = `translateY(${scrolled * 0.1}px) scale(${1 + scrolled * 0.0002})`;
        }
    });
});









let currentPos = 0;
const track = document.querySelector('.slider-track');
const nextBtn = document.getElementById('nextSlide');
const prevBtn = document.getElementById('prevSlide');

nextBtn.addEventListener('click', () => {
    if (currentPos > -1800) { // Ajuste conforme o número de fotos
        currentPos -= 620;
        track.style.transform = `translateX(${currentPos}px)`;
    }
});

prevBtn.addEventListener('click', () => {
    if (currentPos < 0) {
        currentPos += 620;
        track.style.transform = `translateX(${currentPos}px)`;
    }
});