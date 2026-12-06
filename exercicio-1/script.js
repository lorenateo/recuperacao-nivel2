
const campoTarefa = document.getElementById("tarefa");
const botaoAdicionar = document.getElementById("adicionar");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");

function atualizarContador() {
    const quantidade = lista.children.length;
    contador.textContent = quantidade + (quantidade === 1 ? " tarefa" : " tarefas");
}

botaoAdicionar.addEventListener("click", function() {

    const texto = campoTarefa.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa antes de adicionar!");
        return;
    }

    const novaTarefa = document.createElement("li");
    novaTarefa.textContent = texto;

    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "Remover";

    botaoRemover.addEventListener("click", function() {
        lista.removeChild(novaTarefa);
        atualizarContador();
    });

    novaTarefa.appendChild(botaoRemover);
    lista.appendChild(novaTarefa);

    campoTarefa.value = "";

    atualizarContador();
});

