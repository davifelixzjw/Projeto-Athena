
async function carregarPerfil() {
    const { data, error } = await supabaseClient.auth.getUser();
    const usuario = data?.user;

    if (error || !usuario) return;

    const nome = usuario.user_metadata?.nome || "Leitor(a)";
    const email = usuario.email;
    const inicial = nome[0].toUpperCase();
    const primeiroNome = nome.split(" ")[0];

    // ATUALIZAR BOTÕES DE CADASTRO
    document.querySelectorAll('a[href="cadastro.html"]').forEach(function (link) {
        link.href = "estante.html";
        link.textContent = "Minha estante";
    });

    // ATUALIZAR BANNER INFERIOR
    const tituloCTA = document.querySelector(".cta-texto h2");
    const textoCTA = document.querySelector(".cta-texto p");

    if (tituloCTA) {
        tituloCTA.textContent = "Continue sua próxima leitura";
    }

    if (textoCTA) {
        textoCTA.textContent =
            "Acesse sua estante e explore suas histórias favoritas.";
    }

    // PERFIL DO USUÁRIO
    document.querySelectorAll(".actions, .nav-actions").forEach(function (area) {
        area.innerHTML = `
            <div class="perfil">
                <button type="button" class="perfil-botao" aria-label="Abrir perfil">
                    <span class="perfil-avatar"></span>
                    <span class="perfil-primeiro-nome"></span>
                </button>

                <div class="perfil-menu">
                    <span class="perfil-avatar perfil-avatar-grande"></span>
                    <strong class="perfil-nome"></strong>
                    <small class="perfil-email"></small>

                    <a href="estante.html" class="btn btn-contorno perfil-sair">
                        Minha estante
                    </a>

                    <button type="button" class="btn btn-primario perfil-sair">
                        Sair
                    </button>
                </div>
            </div>`;

        area.querySelectorAll(".perfil-avatar").forEach(function (a) {
            a.textContent = inicial;
        });

        area.querySelector(".perfil-primeiro-nome").textContent = primeiroNome;
        area.querySelector(".perfil-nome").textContent = nome;
        area.querySelector(".perfil-email").textContent = email;

        const perfil = area.querySelector(".perfil");

        area.querySelector(".perfil-botao").addEventListener("click", function (evento) {
            evento.stopPropagation();
            perfil.classList.toggle("aberto");
        });

        area.querySelector(".perfil-menu").addEventListener("click", function (evento) {
            evento.stopPropagation();
        });

        area.querySelector("button.perfil-sair").addEventListener("click", async function () {
            const { error } = await supabaseClient.auth.signOut();

            if (error) {
                alert("Não foi possível sair da conta.");
                return;
            }

            window.location.href = "index.html";
        });
    });

    document.addEventListener("click", function () {
        document.querySelectorAll(".perfil").forEach(function (p) {
            p.classList.remove("aberto");
        });
    });
}

carregarPerfil();
