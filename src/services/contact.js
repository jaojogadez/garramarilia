// Validação e envio do formulário
document
  .getElementById("contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const assunto = document.getElementById("assunto").value;
    const mensagem = document.getElementById("mensagem").value;

    const subject = encodeURIComponent(`Contato pelo site - ${assunto}`);
    const body = encodeURIComponent(
      `Nome: ${nome}\r\nE-mail: ${email}\r\nTelefone: ${telefone}\r\n\r\n${mensagem}`
    );
    window.location.href = `mailto:garra.marilia@gmail.com?subject=${subject}&body=${body}`;
  });

// Máscara de telefone
document.getElementById("telefone").addEventListener("input", function (e) {
  let value = e.target.value.replace(/\D/g, "");

  if (value.length <= 11) {
    value = value.replace(/^(\d{2})(\d)/g, "($1) $2");
    value = value.replace(/(\d)(\d{4})$/, "$1-$2");
  }

  e.target.value = value;
});
