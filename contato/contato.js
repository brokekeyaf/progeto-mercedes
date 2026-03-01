document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const btn = this.querySelector('.btn-submit');
    const originalText = btn.innerText;
    
    // Feedback visual de carregamento
    btn.innerText = "ENVIANDO...";
    btn.disabled = true;
    btn.style.opacity = "0.7";

    setTimeout(() => {
        // Feedback de sucesso
        btn.innerText = "MENSAGEM ENVIADA";
        btn.style.background = "#28a745";
        btn.style.color = "#fff";
        btn.style.opacity = "1";

        alert("Sua mensagem foi enviada com sucesso ao nosso Concierge.");
        
        // Reseta o formulário
        this.reset();
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = "#fff";
            btn.style.color = "#000";
            btn.disabled = false;
        }, 3000);
    }, 2000);
});