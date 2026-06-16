const opcoes = ["pedra", "papel", "tesoura"];

const emojis = {
    pedra: "🪨",
    papel: "📄",
    tesoura: "✂️"
};

const emojiJogador = document.getElementById("emoji-jogador");
const emojiComputador = document.getElementById("emoji-computador");
const resultado = document.getElementById("resultado");
const botaoReiniciar = document.getElementById("reiniciar");
const somVitoria = document.getElementById("som-vitoria");

const botoes = document.querySelectorAll("button");

botoes.forEach(botao => {
    if (botao.id !== "reiniciar") {
        botao.addEventListener("click", () => {
            jogar(botao.dataset.escolha);
        });
    }
});

botaoReiniciar.addEventListener("click", reiniciarJogo);

function jogar(escolhaJogador) {
    bloquearBotoes();

    resultado.textContent = "";

    emojiJogador.textContent = "✊";
    emojiComputador.textContent = "✊";

    emojiJogador.classList.add("sacudir");
    emojiComputador.classList.add("sacudir");

    const escolhaComputador = gerarEscolhaComputador();

    setTimeout(() => {
        emojiJogador.classList.remove("sacudir");
        emojiComputador.classList.remove("sacudir");

        emojiJogador.textContent = emojis[escolhaJogador];
        emojiComputador.textContent = emojis[escolhaComputador];

        animarRevelacao(emojiJogador);
        animarRevelacao(emojiComputador);

        const vencedor = determinarVencedor(
            escolhaJogador,
            escolhaComputador
        );

        resultado.textContent = vencedor;

        if (vencedor === "Você venceu!") {
            somVitoria.currentTime = 0;
            somVitoria.play();
        }

        botoes.forEach(botao => {
            if (botao.id !== "reiniciar") {
                botao.style.display = "none";
            }
        });

        botaoReiniciar.hidden = false;
    }, 1000);
}

function gerarEscolhaComputador() {
    const indice = Math.floor(Math.random() * opcoes.length);
    return opcoes[indice];
}

function determinarVencedor(jogador, computador) {
    if (jogador === computador) {
        return "Empate!";
    }

    if (
        (jogador === "pedra" && computador === "tesoura") ||
        (jogador === "papel" && computador === "pedra") ||
        (jogador === "tesoura" && computador === "papel")
    ) {
        return "Você venceu!";
    }

    return "Computador venceu!";
}

function animarRevelacao(elemento) {
    elemento.classList.remove("revelar");

    void elemento.offsetWidth;

    elemento.classList.add("revelar");
}

function bloquearBotoes() {
    botoes.forEach(botao => {
        if (botao.id !== "reiniciar") {
            botao.disabled = true;
        }
    });
}

function desbloquearBotoes() {
    botoes.forEach(botao => {
        if (botao.id !== "reiniciar") {
            botao.disabled = false;
        }
    });
}

function reiniciarJogo() {
    emojiJogador.textContent = "❔";
    emojiComputador.textContent = "❔";

    resultado.textContent = "";

    botaoReiniciar.hidden = true;

    botoes.forEach(botao => {
        if (botao.id !== "reiniciar") {
            botao.style.display = "inline-block";
        }
    });

    desbloquearBotoes();
}