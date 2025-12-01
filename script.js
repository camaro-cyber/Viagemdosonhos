// Seleciona os elementos
const modal = document.getElementById("modal-zoom");
const imagemModal = document.getElementById("imagem-modal");
const imagensQuartos = document.querySelectorAll(".imagem-quarto");
const botaoFechar = document.querySelector(".fechar-modal");

// Adiciona evento de clique em cada imagem dos quartos
imagensQuartos.forEach(imagem => {
    imagem.addEventListener("click", () => {
        modal.classList.add("ativo"); // Mostra o modal
        imagemModal.src = imagem.src; // Pega o src da imagem clicada e joga no modal
    });
});

// Fecha o modal ao clicar no X
botaoFechar.addEventListener("click", () => {
    modal.classList.remove("ativo");
});

// Fecha o modal ao clicar fora da imagem (no fundo preto)
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("ativo");
    }
});