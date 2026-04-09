let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativasRestantes = 10;

const campoInput = document.getElementById('value');
const botaoChutar = document.getElementById('submit');
const displayMensagem = document.getElementById('mensagem');
const displayTentativas = document.getElementById('status-tentativas');

botaoChutar.addEventListener('click', function () {
    let chute = parseInt(campoInput.value);

    if (isNaN(chute) || chute < 1 || chute > 100) {
        displayMensagem.textContent = "ERRO: Digite um número entre 1 e 100.";
        return;
    }

    tentativasRestantes--;

    if (chute === numeroSecreto) {
        displayMensagem.textContent = "Você acertou!";
        finalizarJogo();
    } else if (tentativasRestantes === 0) {
        displayMensagem.textContent = `Você perdeu! O número secreto era ${numeroSecreto}`;
        finalizarJogo();
    } else {
        if (chute > numeroSecreto) {
            displayMensagem.textContent = "O número secreto é menor";
        } else {
            displayMensagem.textContent = "O número secreto é maior";
        }
    }

    displayTentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;
    campoInput.value = "";
    campoInput.focus();
});

function finalizarJogo() {
    campoInput.disabled = true;
    botaoChutar.disabled = true;
}