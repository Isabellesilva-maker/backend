import PromptSync from "prompt-sync"
const prompt = PromptSync() 
//let nome = prompt('Digite seu nome: ')
//console.log('Nome: ', nome)
let turma = []
for(let i = 0; i<9; i++){
    turma[i] = prompt('Digite seu nome: ')
}
console.log("Turma: ", turma)
turma[1] = 'Z'
console.log("Turma: ", turma)  
turma.push('X') // push adiciona valor no final do array 
turma.unshift('M') //unshift adiciona valor no início do ar 
console.log("Turma: ", turma)
console.log('Quantidade de elementos no Array: ', turma.length)
turma.pop() // pop retira o valor do final do array
turma.shift() //shift retira o valor do início do array
console.log("Turma: ", turma.toString()) // toString converte os valores do array em texto
console.log("isabelle: ", turma.includes('isabelle')) // includes verifica se o valor passado esta dentro do array retornando true ou false quando não encontra */
console.log("A: ", turma.includes('a'))
console.log("Silva: ", turma.indexOf('Silva'))
console.log("Silva: ", turma.indexof('g'))
/*indexOf retorna a posição do elemento passado quando encontra, ou -1 quando não encontra */
console.log ("Turma ao contrario: ", turma.reverse()) //inverte a ordem do array de trás pra frente
let texto = 'Programação é bom demais!'
console.log('Array novo: ', texto.split(' '))


