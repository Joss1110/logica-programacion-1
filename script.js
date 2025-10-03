//pedimos los numeros al usuario con un prom y con la funcion number los convertimos

let num1 = Number(prompt("ingresa el primer Numero: "));
let num2 = Number(prompt("ingresa el segundo Numero: "));
let num3 = Number(prompt("ingresa el tercer Numero: "));

//con un if validamos que sean numeros si no mandara un mensaje de que ponga numeros validos
// con el isNaN verificamos que si sean numeros si no manda el mensaje
if(isNaN(num1) || isNaN(num2) || isNaN(num3)){
console.log("Ingresa numeros validos. ")

}else{
    //se guardan los numeros en el arreglo
    let numeros = [num1,num2,num3];
//ahora los ordenamos con .sor
let mayorMenor = [numeros].sort((a, b) => a - b)

let menorMayor = [numeros].sort((a , b) => a - b )

console.log("Mayor a Menor: ", mayorMenor)
console.log("Menor a Mayor: ", menorMayor)

if(num1 === num2 && num2 === num3){
console.log("Los numeros son iguales.")

}

}
