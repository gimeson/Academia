
//autor: Emerson da Silva Oliveira
const campo = (id) => document.getElementById(id);

function obterDadosDaTela() {
    return {
        nome: campo("nome").value,
        idade: campo("idade").value,
        peso: campo("peso").value,
        altura: campo("altura").value,
        objetivo: campo("objetivo").value
    };
}

function mostrarMensagem(texto, erro = false) {
    const mensagem = campo("mensagem");
    mensagem.textContent = texto;
    mensagem.style.color = erro ? "#b42318" : "#16834a";
}

// Botão Incluir: envia os campos para o servidor e grava no SQL Server.
campo("btnIncluir").addEventListener("click", async () => {
    try {
        const resposta = await fetch("/api/alunos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(obterDadosDaTela())
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.detalhe || resultado.mensagem);
        }

        mostrarMensagem(resultado.mensagem);
    } catch (erro) {
        mostrarMensagem("Erro ao incluir: " + erro.message, true);
    }
});

// Botão Limpar: apaga os valores dos campos.
campo("btnLimpar").addEventListener("click", () => {
    campo("formAluno").reset();
    mostrarMensagem("Campos limpos.");
});

// Botão Apresenta Dados: mostra o conteúdo da tela em formato JSON.
campo("btnDados").addEventListener("click", () => {
    campo("conteudoJson").textContent = JSON.stringify(obterDadosDaTela(), null, 4);
    campo("janelaJson").showModal();
});

campo("btnFechar").addEventListener("click", () => {
    campo("janelaJson").close();
});

// Botão Sair: tenta fechar a janela; se o navegador bloquear, volta à página inicial.
campo("btnSair").addEventListener("click", () => {
    window.close();
    mostrarMensagem("Para sair, feche esta aba do navegador.");
});

// Consulta extra para conferir o que foi salvo no banco.
campo("btnListar").addEventListener("click", async () => {
    try {
        const resposta = await fetch("/api/alunos");
        const alunos = await resposta.json();

        if (!resposta.ok) {
            throw new Error(alunos.detalhe || alunos.mensagem);
        }

        campo("listaAlunos").textContent = JSON.stringify(alunos, null, 4);
    } catch (erro) {
        campo("listaAlunos").textContent = "Erro: " + erro.message;
    }
});
