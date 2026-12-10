async function protegerPagina() {
    const { data } = await supabaseClient.auth.getUser();
    const usuario = data.user;

    if (!usuario) {
        window.location.href = "login.html";
        return;
    }

    // Opcional: mostra o nome se existir um elemento com id="nome-usuario"
    const campoNome = document.querySelector("#nome-usuario");
    if (campoNome) {
        const nome = usuario.user_metadata.nome || "Leitor(a)";
        campoNome.textContent = nome.split(" ")[0];
    }
}

protegerPagina();

// Botão sair (só funciona se existir um elemento com id="btn-sair")
const botaoSair = document.querySelector("#btn-sair");
if (botaoSair) {
    botaoSair.addEventListener("click", async function () {
        await supabaseClient.auth.signOut();
        window.location.href = "login.html";
    });
}
