const loginForm = document.getElementById("loginForm");
const btnCadastrar = document.getElementById("btnCadastrar");
const mensagem = document.getElementById("mensagem");

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = `message ${tipo}`;
}

if (btnCadastrar) {
  btnCadastrar.addEventListener("click", function () {
    window.location.href = "cadastro.html";
  });
}

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim().toLowerCase();
  const senha = document.getElementById("senha").value.trim();

  if (!email || !senha) {
    mostrarMensagem("Informe e-mail e senha.", "error");
    return;
  }

  const listaSolicitacoes = JSON.parse(localStorage.getItem("solicitacoesAcesso")) || [];

  const usuarioEncontrado = listaSolicitacoes.find(function (item) {
    return item.email.trim().toLowerCase() === email;
  });

  if (!usuarioEncontrado) {
    mostrarMensagem("E-mail não encontrado.", "error");
    return;
  }

  if (usuarioEncontrado.status !== "Aprovado") {
    mostrarMensagem("Seu acesso ainda não foi autorizado pelo administrador.", "info");
    return;
  }

  if (usuarioEncontrado.primeiroAcesso === true) {
    if (senha !== (usuarioEncontrado.senhaProvisoria || "").trim()) {
      mostrarMensagem("Senha temporária inválida.", "error");
      return;
    }

    localStorage.setItem("usuarioTrocaSenha", JSON.stringify(usuarioEncontrado));
    window.location.href = "alterar-senha.html";
    return;
  }

  if (senha !== (usuarioEncontrado.senhaDefinitiva || "").trim()) {
    mostrarMensagem("Senha inválida.", "error");
    return;
  }

  localStorage.setItem("usuarioLogado", JSON.stringify(usuarioEncontrado));
  window.location.href = "painel-planilhas.html";
});