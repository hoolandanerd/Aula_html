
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

// FUNÇÃO PARA EXCLUIR UMA LINHA DA TABELA
function Excluir(botao) {
    botao.closest("tr").remove();
}

// FUNÇÃO PARA SALVA OS DADOS
function salvarDados (){
    // DECLARAÇÃO DAS VARIAVEIS DE ACORDO COM O HTML
    const nome = document.getElementById("nome").value;
    const notaTrabalho = document.getElementById("nota").value;
    const notaProva = document.getElementById("notaProva").value;
    const inserir = document.getElementById("insercao");
    const botao = document.getElementById("btn");
    const media = (parseFloat(notaTrabalho) + parseFloat(notaProva)) / 2;

    // CRIAÇÃO DAS COLUNAS ATRAVÉS DO JS
    // createElement("tr") cria uma linha.
    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");
    let td5 = document.createElement("td");
    
    // INSERINDO OS DADOS DO INPUT NA TABELA
    td1.innerText = nome;
    td2.innerText = notaTrabalho;
    td3.innerText = notaProva;
    td4.innerText = media
    td5.innerHTML = '<button onclick="Excluir(this)">Excluir</button>';
   

    // APPEND COLOCA UM ELEMENTO DENTRO DE OUTRO ELEMENTO
    tr.append(td1, td2, td3, td4, td5);
    

    inserir.appendChild(tr);

    form.reset()


};


