// Funcionalidade 1: Mensagem de Boas-Vindas
function boasVindas() {
    alert("Bem-vindo professor!");
}

// Funcionalidade 2: Mudar a cor de fundo da página
function mudarCorFundo() {
    // Verifica a cor atual do fundo e alterna
    if (document.body.style.backgroundColor === "rgb(226, 232, 240)" || document.body.style.backgroundColor === "e2e8f0") {
        document.body.style.backgroundColor = "#ffffff"; // Volta para branco
    } else {
        document.body.style.backgroundColor = "#e2e8f0"; // Muda para cinza/azul clarinho
    }
}

// Funcionalidade 3: Mostrar a data atual no texto
function mostrarData() {
    const dataAtual = new Date().toLocaleDateString('pt-BR');
    document.getElementById("mensagem-data").innerText = "Data de hoje: " + dataAtual;
}
