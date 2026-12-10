
 // =========================================================
 // MENU HAMBÚRGUER
 // =========================================================
const botaoMenu = document.querySelector("#btn-menu");
const menu = document.querySelector(".nav");

if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", function () {
        menu.classList.toggle("ativo");
    });
}

// =========================================================
// FECHAR MENU AO CLICAR EM UM LINK
// =========================================================
const linksDoMenu = document.querySelectorAll(".nav a");

linksDoMenu.forEach(function (link) {
    link.addEventListener("click", function () {
        if (menu) {
            menu.classList.remove("ativo");
        }
    });
});

// =========================================================
// FORMULÁRIO DE CONTATO
// =========================================================
const formContato = document.querySelector("#form-contato");
const avisoForm = document.querySelector("#form-aviso");

if (formContato && avisoForm) {
    formContato.addEventListener("submit", function (evento) {
        evento.preventDefault();

        avisoForm.textContent =
            "O envio de mensagens ainda não está disponível.";
    });
}

// =========================================================
// ANO AUTOMÁTICO NO RODAPÉ
// =========================================================
const campoAno = document.querySelector("#ano");

if (campoAno) {
    campoAno.textContent = new Date().getFullYear();
}
