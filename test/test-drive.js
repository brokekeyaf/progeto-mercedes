document.getElementById('main-td-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const btn = this.querySelector('.btn-confirm');
    btn.innerText = "ENVIANDO...";
    btn.style.opacity = "0.7";
    btn.disabled = true;

    // Simulação de envio para o servidor
    setTimeout(() => {
        btn.innerText = "SOLICITAÇÃO ENVIADA";
        btn.style.background = "#28a745";
        btn.style.color = "#fff";
        btn.style.opacity = "1";

        alert("Obrigado! Um consultor Mercedes-Benz entrará em contato em breve.");
        
        // Redireciona para a home após 3 segundos
        setTimeout(() => {
            window.location.href = "index.html";
        }, 3000);
    }, 2000);
});