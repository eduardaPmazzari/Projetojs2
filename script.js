
let listaAlunos = [];

function calcularMedia() {
    let nome = document.getElementById("nome").value;
    let notas = document.getElementsByClassName('nota');
    
    
    if (nome === "") {
        alert("Por favor, digite o nome do aluno!");
        return;
    }

    let soma = 0;
    for (let i = 0; i < 2; i++) {
        soma += Number(notas[i].value);
    }

    let media = soma / 2;

    let aluno = {
        nome: nome,
        media: media
    };
    listaAlunos.push(aluno);

    document.getElementById("mensagem").textContent = nome + " : confira a sua média 📝";
    document.getElementById('textoMedia').innerText = "Média: " + media.toFixed(1);

    let statusElemento = document.getElementById('statusTurma');
    if (media >= 7) {
        statusElemento.innerText = "APROVADA! alegria 💚";
        statusElemento.style.color = "verde"; 
    } else {
        statusElemento.innerText = "REPROVADA! triste 💔";
        statusElemento.style.color = "vermelho"; 
    }

    
    document.getElementById("nome").value = "";
}


function listarNota10() {
    let listaHTML = document.getElementById("listaAlunos10");
    listaHTML.innerHTML = ""; 

    
    let excelentes = listaAlunos.filter(aluno => aluno.media === 10);

    if (excelentes.length === 0) {
        listaHTML.innerHTML = "<li>Nenhum aluno com nota 10 por enquanto.</li>";
    } else {
        excelentes.forEach(aluno => {
            let item = document.createElement("li");
            item.textContent = "💯 " + aluno.nome + " (Média: 10)";
            listaHTML.appendChild(item);
        });
    }
}