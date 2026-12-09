import PromptSync from "prompt-sync"
const prompt = PromptSync() 

let animais = ['Leão', 'Girafa', 'Zebra', 'Macaco', 'Avestruz']
console.log('Lista de Animais: ', animais)
let qtdade = Number (prompt('Quantos animais deseja inserir? '))
for (let i = 1; i<=qtdade; i++){
    animais.push(prompt('Digite o nome do animal: '))
} 
console.log("Total de Animais Cadastrados:", animais.length);
console.log("Lista de Animais: ", animais);
let opcao = Number(prompt("Deseja remover um animal: 1-Remover primeiro animal, 2-Remover Ultimo animal, 3-Buscar: "))
switch (opcao) {
    case 1:
        animais.shift()
        console.log("Animais atualizado: ", animais)
        break
    case 2:
        animais.pop() 
        console.log("Animais Atualizado: ", animais)
        break
     case 3:
        let busca = prompt("O que voce procura: ")
        if(animais.includes(busca)){
            console.log("Animal Encontrado!")
        }else{
            console.log("Animal não Encontrado!")
        }
        break
    default:
        console.log("Opção inválida! Nenhum animal foi removido.")
        break
}