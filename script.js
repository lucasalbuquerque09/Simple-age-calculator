// Pega o botão e adiciona um evento de clique
const btnCalcular = document.getElementById('btnCalcular');
btnCalcular.addEventListener('click', calcular);

function calcular(event) {
    event.preventDefault(); // Evita o envio do formulário
    
    // Pega os valores dos inputs
    const anoNascimento = document.getElementById('dataNascimento').value;
    const anoAtual = document.getElementById('dataAtual').value;
    const resultado = document.getElementById('resultado');
    
    // Calcula a idade (subtração simples)
    const idade = anoAtual - anoNascimento;
    
    // Verifica se o resultado é válido
    if (idade < 0) {
        resultado.textContent = 'O ano de nascimento não pode ser maior que o ano presente!';
        resultado.style.color = 'red';
    } else {
        resultado.textContent = `Voce tem ou tera ${idade} anos!`;
    }

    resultado.classList.remove('show');
    
    setTimeout(() => {
        resultado.classList.add('show');
    }, 10);
}
