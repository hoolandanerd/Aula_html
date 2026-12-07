// VALIDAÇÃO DO CAMPOS ANTES DA IRSERÇÃO
const form = document.querySelector(".formcad");

form.addEventListener("submit", function (event){
    event.preventDefault(); //impede o recarregamento da pagina inteira

    const nome = document.getElementById("nome").value;
    const notaTrabalho = document.getElementById("nota").value;
    const notaProva = document.getElementById("notaProva").value;
    

    const inserir = document.getElementById("insercao");

    if(notaTrabalho < 0 || notaTrabalho > 10 ){
        alert("Número inválido!!");
        return;
    }

    if(notaProva < 0 || notaProva > 10){
        alert("Número inválido!!");
        return;
    }

    if (nome === "" || notaTrabalho === "" || notaProva === ""){
        alert("Campo vazio, Preencha por favor!!");
        return;
    }

    salvarDados()

});
