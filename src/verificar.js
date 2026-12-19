// src/verificar.js — MiniReto 3: Verificación ciclos vs métodos

const { ventas } = require("./datos");
const {
  totalVendido, totalVendidoM,
  unidadesVendidas, unidadesVendidasM,
  ventasPorCiudad, ventasPorCiudadM,
} = require("./analitica");

console.log("╔══════════════════════════════════════════════╗");
console.log("║   Café Origen — Verificación ciclo vs método ║");
console.log("╚══════════════════════════════════════════════╝\n");

function comparar(nombre, ciclo, metodo) {
  const ok = JSON.stringify(ciclo) === JSON.stringify(metodo);
  console.log(`  ${ok ? "OK" : "DIFERENTE"}  ${nombre}`);
  if (!ok) {
    console.log(`    Ciclo:  ${JSON.stringify(ciclo)}`);
    console.log(`    Método: ${JSON.stringify(metodo)}`);
  }
}

comparar("totalVendido", totalVendido(ventas), totalVendidoM(ventas));
comparar("unidadesVendidas", unidadesVendidas(ventas), unidadesVendidasM(ventas));
comparar("ventasPorCiudad(Bogotá)", 
  ventasPorCiudad(ventas, "Bogotá").map(v => v.id),
  ventasPorCiudadM(ventas, "Bogotá").map(v => v.id));
