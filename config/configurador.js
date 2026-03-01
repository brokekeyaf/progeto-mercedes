document.addEventListener('DOMContentLoaded', () => {
    const mainImg = document.getElementById('main-car-view');
    const swatches = document.querySelectorAll('.swatch');
    const wheelOptions = document.querySelectorAll('.wheel-option');
    const colorNameDisplay = document.querySelector('#color-name strong');
    const priceDisplay = document.getElementById('final-price');

    let basePrice = 1250000;
    let wheelPrice = 0;

    // Troca de Cor
    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            // UI Update
            swatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');

            // Troca de Imagem e Nome
            const newImg = swatch.getAttribute('data-img');
            const colorName = swatch.getAttribute('data-color');
            
            mainImg.style.opacity = '0'; // Efeito fade simples
            setTimeout(() => {
                mainImg.src = newImg;
                mainImg.style.opacity = '1';
                colorNameDisplay.innerText = colorName;
            }, 200);
        });
    });

    // Troca de Rodas e Preço
    wheelOptions.forEach(option => {
        option.addEventListener('click', () => {
            wheelOptions.forEach(o => o.classList.remove('active'));
            option.classList.add('active');

            wheelPrice = parseInt(option.getAttribute('data-price'));
            updatePrice();
        });
    });

    function updatePrice() {
        const total = basePrice + wheelPrice;
        priceDisplay.innerText = `R$ ${total.toLocaleString('pt-BR')}`;
    }
});