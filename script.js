document.addEventListener('DOMContentLoaded', () => {
    const title = document.querySelector('.title');
    const subtitle = document.querySelector('.subtitle');
    const heroImg = document.querySelector('.hero-img');

    // Efeito de entrada suave
    setTimeout(() => {
        heroImg.style.transform = 'scale(1)'; // Tira o zoom lentamente
        
        subtitle.style.transition = 'all 1.5s ease';
        subtitle.style.opacity = '1';
        subtitle.style.transform = 'translateY(0)';
    }, 500);

    setTimeout(() => {
        title.style.transition = 'all 1.5s ease';
        title.style.opacity = '1';
    }, 1000);
});

// Efeito de movimento sutil com o mouse
document.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.pageX) / 50;
    const y = (window.innerHeight / 2 - e.pageY) / 50;
    const content = document.querySelector('.hero-content');
    
    content.style.transform = `translateX(${x}px) translateY(${y}px)`;
});






// Adicione ao seu script.js

const observerOptions = {
    threshold: 0.2 // Dispara quando 20% do elemento aparece
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Seleciona todos os itens que queremos revelar no scroll
document.querySelectorAll('.model-item, .info-container').forEach(el => {
    // Adicionamos a classe base para animação caso não esteja no CSS
    el.style.transition = "all 1.2s ease-out"; 
    observer.observe(el);
});

// Permitir scroll novamente (remover o overflow:hidden do body se existir)
document.body.style.overflow = "auto";





window.addEventListener('scroll', () => {
    const scrollValue = window.scrollY;
    const parallaxImgs = document.querySelectorAll('.parallax-img');

    parallaxImgs.forEach(img => {
        // O valor 0.2 controla a intensidade do efeito (mais alto = mais movimento)
        let speed = 0.2;
        img.style.transform = `translateY(${scrollValue * speed}px)`;
    });
});










