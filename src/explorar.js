// src/explorar.js — MiniReto 1: Exploración inicial del dataset

const { ventas } = require("./datos");

console.log("╔══════════════════════════════════════════════╗");
console.log("║     Café Origen — Exploración de datos      ║");
console.log("╚══════════════════════════════════════════════╝\n");

console.log(`Total de registros: ${ventas.length}`);
console.log(`Primer registro:`);
console.log(ventas[0]);
console.log(`Último registro:`);
console.log(ventas[ventas.length - 1]);
console.log(`Producto en posición 4:`);
console.log(ventas[4].producto);
console.log("\nTabla completa:");
console.table(ventas);
