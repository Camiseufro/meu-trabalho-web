// Validação do formulário de contato

document.getElementById("formContato").addEventListener("submit", function(event) {

    // Impede o envio do formulário
    event.preventDefault();

    // Obtém os valores dos campos
    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let mensagem = document.getElementById("mensagem").value.trim();

    // Verifica se todos os campos foram preenchidos
    if (nome === "" || email === "" || mensagem === "") {
        alert("Preencha todos os campos.");
        return;
    }

    // Validação simples do e-mail
    let emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(email)) {
        alert("Digite um e-mail válido.");
        return;
    }

    // Mensagem de confirmação
    alert("Mensagem enviada com sucesso!");

    // Limpa o formulário
    document.getElementById("formContato").reset();

});