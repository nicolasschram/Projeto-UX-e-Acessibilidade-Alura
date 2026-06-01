let tamanhoFonte = 22;

function aumentarFonte(){

    tamanhoFonte += 2;

    document.documentElement.style.setProperty(
        "--fonte",
        tamanhoFonte + "px"
    );
}

function diminuirFonte(){

    if(tamanhoFonte > 16){

        tamanhoFonte -= 2;

        document.documentElement.style.setProperty(
            "--fonte",
            tamanhoFonte + "px"
        );
    }
}

function lerTexto(){

    const texto =
    document.getElementById("texto").innerText;

    const fala =
    new SpeechSynthesisUtterance(texto);

    fala.lang = "pt-BR";

    speechSynthesis.speak(fala);
}

function abrirModal(){

    document.getElementById("modalAjuda").style.display = "block";
}

function fecharModal(){

    document.getElementById("modalAjuda").style.display = "none";
}

window.onclick = function(event){

    const modal =
    document.getElementById("modalAjuda");

    if(event.target === modal){

        modal.style.display = "none";
    }
}