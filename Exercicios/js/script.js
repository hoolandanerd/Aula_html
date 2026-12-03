



form.addEventListener("submit", function (event){
    event.preventDefault(); //impede o recarregamento da pagina inteira

    const nome = document.getElementById("nome").value;
    const nota = document.getElementById("nota").value;
    const notaProva = document.getElementById("notaProva").value;

    const inserir = document.getElementById("insercao");

    if (nome === "" || nota === "" || notaProva === ""){
        inserir.textContent = "Preencha todos os campos!";
        return;
    }

    inserir.textContent = "Dados enviados com sucesso!";

});

function salvarDados (){

    alert('teste');
    const nome = document.getElementById("nome").value
    const nota = document.getElementById("nota").value
    const notaProva = document.getElementById("notaProva").value
    const inserir = document.getElementById("insercao").value
    const botao = document.getElementById("btn")

    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");
    let td5 = document.createElement("td");

    td1.innerText = nome;
    td2.innerText = nota;
    td3.innerText = notaProva;
    td4.innerText = "10";
    td5.innerHTML = '<button>Excluir</button>';

    tr.append(Ttd1);


};


