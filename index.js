// Detectando clique do mouse nos botões da bateria.
const botoes = document.querySelectorAll(".drum");

botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
        const tecla = this.innerText.toLowerCase();
        tocarSom(tecla);
        animarBotao(tecla);
    });
});

// Detectar o pressionamento de teclas no teclado.
document.addEventListener("keydown", function (event) {
    const tecla = event.key.toLowerCase();
    tocarSom(tecla);
    animarBotao(tecla);
});

// Função que toca o som correspondente a uma tecla (pesquisar sobre o case).
function tocarSom(tecla) {
    switch (tecla) {
        case "a":
            new Audio("sounds/crash.mp3").play();
            break;

        case "s":
            new Audio("sounds/tom1.mp3").play();
            break;

        case "d":
            new Audio("sounds/snare.mp3").play();
            break;

        case "g":
            new Audio("sounds/kickbass.mp3").play(); 
            break;

        case "j":
            new Audio("sounds/tom3.mp3").play();
            break;

        case "k":
            new Audio("sounds/tom2.mp3").play();
            break;

        case "l":
            new Audio("sounds/crash.mp3").play();
            break;

        default:
            console.log("Tecla não mapeada:", tecla);
    }
}

// Função que anima o botão que foi pressionado ou clicado.
function animarBotao(tecla) {
    var botaoAtivo = document.querySelector("." + tecla);

    if (botaoAtivo) {
        botaoAtivo.classList.add("pressed");

        setTimeout(function () {
            botaoAtivo.classList.remove("pressed");
        }, 100);
    }
}
