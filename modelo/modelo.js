document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.model-slide');
    const nextBtn = document.getElementById('next');
    const prevBtn = document.getElementById('prev');
    const counter = document.querySelector('.counter');

    let currentSlide = 0;

    function updateSlider() {
        // Alterna classes
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });

        // Atualiza contador
        const displayIndex = (currentSlide + 1).toString().padStart(2, '0');
        const totalSlides = slides.length.toString().padStart(2, '0');
        counter.textContent = `${displayIndex} / ${totalSlides}`;
    }

    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlider();
    });

    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlider();
    });

    // Parallax suave no mouse
    document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.pageX) / 50;
        const y = (window.innerHeight / 2 - e.pageY) / 50;
        const activeImg = document.querySelector('.model-slide.active .model-image');
        if (activeImg) {
            activeImg.style.transform = `translate(${x}px, ${y}px)`;
        }
    });
});




