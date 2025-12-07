/*Alternância de tema claro/escuro com salvamento*/

const botaoTema =document.getElementById("btn-tema");

/*Ao carregar a página, verificar o tema salvo*/

const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "dark") {
    document.body.classList.add("dark");
}

/*Clicar para alterar o tema*/

if (botaoTema){
    botaoTema.addEventListener("click",() => {
        document.body.classList.toggle("dark");

        //Salvar no LocalStorage
        if (document.body.classList.contains("dark")){
            localStorage.setItem("tema", "dark");
        } else {
            localStorage.setItem("tema", "light");
        }
    
    });
}

/*Validação do Formulário - Contato*/

const form = document.getElementById("form-contato");

if (form){
    form.addEventListener("submit", function (event) {
        event.preventDefault();//impede envio real

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        //Verificar se os campos estão preenchidos
        if (!nome || !email || !mensagem){
            alert("Por favor, preencha todos os campos.");
            return;
        }

        //Validação simples de e-mail
        const regexEmail = /\S+@\S+\.\S+/;

        if (!regexEmail.test(email)) {
            alert("E-mail invalido!");
            return;
        }

        //Simulação do envio
        alert("Mensagem enviada com sucesso!");

        //Limpar os campos
        form.reset();
    });
}