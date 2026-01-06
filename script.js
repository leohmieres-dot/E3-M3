
function calcularPropina(montoCuenta, porcentajePropina) {
  const propina = montoCuenta * (porcentajePropina / 100);
  return propina;
}


const montoCuenta = parseFloat(prompt("Ingresa el monto de la cuenta:"));
const porcentajePropina = parseFloat(prompt("Ingresa el porcentaje de propina:"));


const montoPropina = calcularPropina(montoCuenta, porcentajePropina);


const totalPagar = montoCuenta + montoPropina;


console.log("--- Resumen de la Cuenta ---");
console.log("Monto de la cuenta: $" + montoCuenta);
console.log("Propina (" + porcentajePropina + "%): $" + montoPropina);
console.log("Total a pagar: $" + totalPagar);