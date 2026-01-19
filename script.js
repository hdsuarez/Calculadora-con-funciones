//operaciones

function sumar(a,b){
  return a+b;
}

function restar(a,b){
  return a+b;
}

function multiplicar(a,b){
  return a+b;
}




let numero1 = Number(prompt("Ingresa el primer número"));
let numero2 = Number(prompt("Ingresa el segundo número"));



let resultadoSuma = sumar(numero1, numero2);
let resultadoRestar = restar(numero1, numero2);
let resultadoMultiplicar = multiplicar(numero1, numero2);


alert("suma: " + resultadoSuma + " resta : " + resultadoRestar + " multiplicacion: " + resultadoMultiplicar);