const cadastroForm = document.getElementById("cadastroForm");
const mensagem = document.getElementById("mensagem");
const btnVoltar = document.getElementById("btnVoltar");

function exibirMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = `message ${tipo}`;
}

cadastroForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const funcao = document.getElementById("funcao").value;

  if (!nome || !email || !funcao) {
    exibirMensagem("Preencha todos os campos.", "error");
    return;
  }

  const listaSolicitacoes = JSON.parse(localStorage.getItem("solicitacoesAcesso")) || [];

  const emailJaExiste = listaSolicitacoes.some(function (item) {
    return item.email.trim().toLowerCase() === email;
  });

  if (emailJaExiste) {
    exibirMensagem("Já existe uma solicitação com esse e-mail.", "error");
    return;
  }

  const novaSolicitacao = {
    id: Date.now(),
    nome: nome,
    email: email,
    funcao: funcao,
    status: "Pendente",
    senhaProvisoria: "",
    senhaDefinitiva: "",
    primeiroAcesso: true,
    dataSolicitacao: new Date().toLocaleDateString("pt-BR")
  };

  listaSolicitacoes.push(novaSolicitacao);
  localStorage.setItem("solicitacoesAcesso", JSON.stringify(listaSolicitacoes));

  exibirMensagem("Solicitação enviada com sucesso. Aguarde a autorização do administrador.", "success");
  cadastroForm.reset();
});

btnVoltar.addEventListener("click", function () {
  window.location.href = "index.html";
});