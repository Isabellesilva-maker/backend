import PromptSync from "prompt-sync"
const prompt = PromptSync() 

let inicio = Number(prompt('Digite um valor inicial: '))
let final = Number(prompt('DIgite um valor final: '))
let sorteio = prompt('Quer sortear agora S ou N? ').toUpperCase()
//let i = i
let numero

while(sorteio === 'S'){ // i <= 10
    //Math.floor - converte em número inteiro, deixa apenas o valor antes da virgula
    //Math.floor - gera um número aleatorio entre 0 e 1
    numero = Math.floor(Math.random() * (final - inicio)) + inicio
    console.log(numero)
    sorteio = prompt('Quer sortear novamente S ou N??? ').toUpperCase()
}
