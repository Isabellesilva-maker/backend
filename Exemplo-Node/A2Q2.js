import PromptSync from "prompt-sync"
const prompt = PromptSync()

let continuar
let ItensPedido = 0 
let total = 0
let totalPedido = 0

do{
    console.log(`## CARDÁPIO ##
    1- Burguer - R$ 19,50
    2- X-Burguer - R$ 21,50
    3- X-Salada - R$ 23,50
    4- X-Bacon - R$ 24,50
    5- X-Bacon egg - R$ 25,50
    6- X-Tudo - R$ 25,50
    7- Caipira - R$ 22,50`)

    let opcao = Number(prompt('Digite de 1 a 7 para escolher seu pedido:'))
    let qtdade = Number(prompt(`Digite a quantidade: `))
switch(opcao){
    case 1:   
       console.log('Pedido:' , qtdade, 'Burguer\nTotal:', qtdade*19.50)
   break
   case 2:  
       console.log('Pedido: ', qtdade, 'X-Burguer\nTotal:', qtdade*21.50)
     break
    case 3: 
       console.log('Pedido: ', qtdade, 'X-Salada\nTotal:', qtdade*23.50)
    break
    case 4: 
       console.log('Pedido:' , qtdade, 'X-Bacon\nTotal:', qtdade*24.50)
    break
    case 5:
        console.log('Pedido: ', qtdade, 'X-Bacon Egg\nTotal:', qtdade*25.50)
    break
    case 6:
        console.log('Pedido: ', qtdade, 'X-Tudo\nTotal:', qtdade*25.50)
    break
    case 7: 
    console.log('Pedido:', qtdade, 'Caipira\nTotal:', qtdade*22.50)
    default:
        console.log('Número Inválido! escolha de 1 a 7.') 
           
}
do{
totalPedido = totalPedido + total 
itensPedido
continuar = prompt('Deseja continuar S ou N? '). toLowerCase() //toUpperCase
} while (continuar === 's')
console.log('## Nota do Pedido ## \nQuantidade de itens: ', itensPedidos,"\nTotal do Pedido: ", totalPedido)    