

let menu = parseInt(prompt("Ingrese 1 para ver su cuenta, ingrese 2 para extraccion, ingrese 3 para deposito, otro numero para salir"))

switch(menu) {
  case 1:
    console.log("Total de la cuenta: $50.000")
    break
  case 2:
    console.log("Limite de extraccion: $10.000")
    break
  case 3:
    console.log("Limite de deposito: $15.000")
    break
  default:
    console.log("Retire su tarjeta")
}