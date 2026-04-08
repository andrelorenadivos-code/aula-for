// Sortear 10 números
let numeroSorteado;
let maiorNumero = 0;
let menorNumero = 100;
let numerosSorteados = [];
let totalSoma = 0;
for (let i = 0; i <= 19; i++) {
    numeroSorteado = parseInt(Math.random() * 100);
    if (numeroSorteado >= maiorNumero) {
        maiorNumero = numeroSorteado;
    }
    if (numeroSorteado <= menorNumero) {
        menorNumero = numeroSorteado;
    }
    numerosSorteados.push(numeroSorteado);
    
    //somar os números
    totalSoma+=numeroSorteado;
}


//exibindo na página:
document.querySelector('#numeroMaior').textContent = 
`Maior número = ${maiorNumero}`;

document.querySelector('#numeroMenor').textContent =
`Menor número = ${menorNumero}`;

document.querySelector('#arrayNumeros').textContent = numerosSorteados;

document.querySelector('#somaNumeros').textContent = 
`Somatória dos números = ${totalSoma}`;

console.log(numerosSorteados[5]);
