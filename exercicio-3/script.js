
const form = document.getElementById("formCadastro");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const senha = document.getElementById("senha").value;

    const erroNome = document.getElementById("erroNome");
    const erroEmail = document.getElementById("erroEmail");
    const erroIdade = document.getElementById("erroIdade");
    const erroSenha = document.getElementById("erroSenha");

    const mensagemSucesso = document.getElementById("mensagemSucesso");

    erroNome.textContent = "";
    erroEmail.textContent = "";
    erroIdade.textContent = "";
    erroSenha.textContent = "";
    mensagemSucesso.textContent = "";

    let formularioValido = true;

    if (nome.length < 3) {
        erroNome.textContent = "O nome precisa ter pelo menos 3 letras.";
        formularioValido = false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        erroEmail.textContent = "Digite um e-mail válido, contendo @ e .";
        formularioValido = false;
    }

    if (!document.getElementById("idade").value || idade < 16) {
        erroIdade.textContent = "Você precisa ter pelo menos 16 anos.";
        formularioValido = false;
    }

    if (senha.length < 6) {
        erroSenha.textContent = "A senha precisa ter pelo menos 6 caracteres.";
        formularioValido = false;
    }

    if (formularioValido) {
        mensagemSucesso.textContent = `Cadastro realizado, ${nome}!`;

        form.reset();
    }
});

