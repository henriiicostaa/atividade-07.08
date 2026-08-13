function subtrair() {
 
    let numeroSub = Number(document.getElementById('sub').value)
 
    for(let numero = numeroSub; numero >= 0; numero--) {
        console.log(numero)
    }
 
}
 
function incremento(){
 
    let numeroSoma = Number(document.getElementById('soma').value)
 
    for(let numero = 0; numero <= numeroSoma; numero++){
        console.log(numero)
    }
 
}
 
let marcaCarros = [35 , "Castelo" , 25 , 'Rei' , 15, 'Sapo', 7, 'Brasileirinho' , 39, 'Itáu' , 50, 'teste' , 65, 35 , "Castelo" , 25, 'Rei' , 15,
'Sapo', 7, 'Brasileirinho' , 39, 'Itáu' , 50, 'teste' , 65, 35 , "Castelo" , 25, 'Rei' , 15, 'Sapo', 7]
 
console.log(`Tamanho do Vector: ${marcaCarros.length}`) /* TAMANHO DO VECTOR É 11*/
 
for(let contadora = 0; contadora < marcaCarros.length; contadora++){
 
    console.log(`${contadora + 1} - ${marcaCarros[contadora]}`)
 
}
 
/* let numero01 = 1
let numero02 = 2
 
console.log(`Número 1: ${numero01}, Número 2: ${numero02}`) */
 
/* let contadora = 2
A
console.log(marcaCarros[contadora])
 */