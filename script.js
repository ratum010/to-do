const entrada = document.getElementById("entrada");
const lista = document.getElementById("lista");
const telaLista = document.getElementById("tela-lista");
const telaNova = document.getElementById("tela-nova");

function mostrarTela(tela) {
    telaLista.classList.remove("ativa");
    telaNova.classList.remove("ativa");
    tela.classList.add("ativa");
};

document.getElementById("btn-abrir").addEventListener("click", () => {
    mostrarTela(telaNova);
    entrada.focus();
});

document.getElementById("btn-voltar").addEventListener("click", () => {
    mostrarTela(telaLista);
});

document.getElementById("btn-adicionar").addEventListener("click", () => {
    const texto = entrada.value.trim();
    if (texto === "")return window.alert("Digite algo");

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = texto;
    li.appendChild(span);
    
    li.addEventListener("click", () => li.classList.toggle("feita"));

    const remover = document.createElement("button");
    remover.className = "btn-remover";
    remover.textContent = "X";
    remover.addEventListener("click", (evento) => {
        evento.stopPropagation();
        li.remove();
    });
    li.appendChild(remover);

    lista.appendChild(li);
    entrada.value = "";
    mostrarTela(telaLista);
});