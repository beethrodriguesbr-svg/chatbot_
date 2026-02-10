function enviarMensagem() {
    let input = document.getElementById("userInput");
    let mensagem = input.value.toLowerCase();
    let chat = document.getElementById("chat");

    if (mensagem === "") return;

    // Mensagem do usuário
    chat.innerHTML += `<div class="user">${mensagem}</div>`;

    let resposta = "";

    if (mensagem.includes("horário")) {
        resposta = "O horário de funcionamento da escola é das 7h às 17h.";
    } 
    else if (mensagem.includes("matrícula")) {
        resposta = "As matrículas acontecem no início do ano letivo, na secretaria.";
    } 
    else if (mensagem.includes("prova")) {
        resposta = "As datas das provas estão disponíveis no calendário escolar.";
    } 
    else if (mensagem.includes("calendário")) {
        resposta = "Você pode acessar o calendário escolar no site da escola.";
    } 
    else if (mensagem.includes("contato")) {
        resposta = "Telefone: (00) 1234-5678 | Email: escola@email.com";
    } 
    else {
        resposta = "Desculpe, não entendi sua pergunta. Tente outra dúvida.";
    }

    // Resposta do bot
    chat.innerHTML += `<div class="bot">${resposta}</div>`;

    input.value = "";
    chat.scrollTop = chat.scrollHeight;
}