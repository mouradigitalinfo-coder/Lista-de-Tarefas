function adicionarTarefa() {
    //Obtém o valor do campo de input(entrada) e remove espaços em branco
    const inputTarefa = document.getElementById("inputTarefa")
    let tarefa = inputTarefa.value.trim();

    //Verifica se o campo de tarefa está vazio
    if (tarefa === "") {
        let erro = document.getElementById("erro");
        erro.style.display = "block";
        //Esconde a mensagem de erro depois de 3 segundos
        setTimeout(function() {
            erro.style.display = "none";
        }, 3000);
        return;

    } else {
            //Exibe a mensagem de sucesso
        let mensagem = document.getElementById("mensagem");
        mensagem.style.display = "block";
        //Esconde a mensagem após 3 segundos
        setTimeout(function() {
            mensagem.style.display = "none";
        }, 3000);
        
    }

    //Cria um novo elemento de lista para a tarefa
    const listaTarefas = document.getElementById("listaTarefas");
    let novaTarefa = document.createElement("li");
    novaTarefa.textContent = tarefa;

    //Criar botão remover para cada tarefa
    let btnRemover = document.createElement("buttonRemover");
    btnRemover.textContent = "Remover";
    btnRemover.onclick = function() {
        listaTarefas.removeChild(novaTarefa);
    };
    //Adiciona o botão de remover à tarefa e a tarefa à lista
    novaTarefa.appendChild(btnRemover);
    listaTarefas.appendChild(novaTarefa);
    //Limpa o campo de entrada após adicionar a tarefa
    inputTarefa.value = "";


}
