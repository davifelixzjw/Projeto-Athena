
const formLogin = document.querySelector("#form-login");
const avisoLogin = document.querySelector("#login-aviso");
const botaoEntrar = document.querySelector("#btn-entrar");

formLogin.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const email = document.querySelector("#email").value.trim();
    const senha = document.querySelector("#senha").value;

    botaoEntrar.disabled = true;
    botaoEntrar.textContent = "Entrando...";
    avisoLogin.textContent = "";
    avisoLogin.classList.remove("erro");

    try {
        const { data, error } =
            await supabaseClient.auth.signInWithPassword({
                email: email,
                password: senha
            });

        if (error) {
            throw error;
        }

        if (!data.session) {
            throw new Error("Não foi possível iniciar a sessão.");
        }

        avisoLogin.textContent = "Login realizado com sucesso!";

        window.location.href = "index.html";

    } catch (error) {
        console.error("Erro no login:", error);

        avisoLogin.classList.add("erro");

        if (error.code === "email_not_confirmed") {
            avisoLogin.textContent =
                "Confirme seu e-mail antes de entrar.";
        } else if (error.code === "invalid_credentials") {
            avisoLogin.textContent =
                "E-mail ou senha incorretos.";
        } else {
            avisoLogin.textContent =
                "Erro no login: " + error.message;
        }

    } finally {
        botaoEntrar.disabled = false;
        botaoEntrar.textContent = "Entrar";
    }
});
