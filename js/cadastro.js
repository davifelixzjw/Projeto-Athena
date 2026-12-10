const formCadastro = document.querySelector("#form-cadastro");
const avisoCadastro = document.querySelector("#cadastro-aviso");
const botaoCadastrar = document.querySelector("#btn-cadastrar");

function mostrarAviso(texto, ehErro) {
    avisoCadastro.textContent = texto;
    avisoCadastro.classList.toggle("erro", ehErro);
}

formCadastro.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const genero = document.querySelector("#categoria-favorita").value;
    const senha = document.querySelector("#senha").value;
    const confirmarSenha = document.querySelector("#confirmar-senha").value;

    if (senha !== confirmarSenha) {
        mostrarAviso("As senhas não são iguais. Confira e tente de novo.", true);
        return;
    }

    botaoCadastrar.disabled = true;
    botaoCadastrar.textContent = "Criando conta...";

    const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: senha,
        options: { data: { nome: nome, genero: genero } }
    });

    botaoCadastrar.disabled = false;
    botaoCadastrar.textContent = "Criar conta";

    if (error) {
        if (error.message.includes("already registered")) {
            mostrarAviso("Este e-mail já está cadastrado. Tente fazer login.", true);
        } else {
            mostrarAviso("Não foi possível criar a conta: " + error.message, true);
        }
        return;
    }

    if (data.session) {
        window.location.href = "index.html";
    } else {
        mostrarAviso("Conta criada! Confira seu e-mail para confirmar o cadastro e depois faça login.", false);
        formCadastro.reset();
    }
});
