// src/medir.js — MiniReto 6: Medición de rendimiento con conteo de operaciones

const { generarVentas } = require("./generador");
const ana = require("./analitica");

function medirTiempo(nombre, fn, datos) {
  const inicio = performance.now();
  const resultado = fn(datos);
  const ms = (performance.now() - inicio).toFixed(3);
  return { nombre, ms, resultado };
}

const tamanos = [100, 1000, 10000, 100000];

console.log("╔══════════════════════════════════════════════════╗");
console.log("║   Café Origen — Medición de Rendimiento          ║");
console.log("╚══════════════════════════════════════════════════╝\n");

for (const n of tamanos) {
  const datos = generarVentas(n);
  console.log(`\n📏 n = ${n.toLocaleString()}`);
  console.log("─".repeat(55));

  const funciones = [
    ["totalVendido (for...of)", d => ana.totalVendido(d)],
    ["totalVendidoM (reduce)", d => ana.totalVendidoM(d)],
    ["unidadesVendidas", d => ana.unidadesVendidas(d)],
    ["ventaMayor", d => ana.ventaMayor(d)],
    ["ticketPromedio", d => ana.ticketPromedio(d)],
    ["totalPorCiudad", d => ana.totalPorCiudad(d)],
    ["unidadesPorProducto", d => ana.unidadesPorProducto(d)],
    ["topProductosPorValor", d => ana.topProductosPorValor(d)],
    ["clientesRecurrentes O(n²)", d => ana.clientesRecurrentes(d)],
  ];

  // Add v1.0 functions if available
  if (ana.clientesRecurrentesSet) {
    funciones.push(["clientesRecurrentesSet O(n)", d => ana.clientesRecurrentesSet(d)]);
  }

  for (const [nombre, fn] of funciones) {
    if (n >= 10000 && nombre.includes("O(n²)")) {
      console.log(`  ⏭️  ${nombre.padEnd(35)} OMITIDO (lento)`);
      continue;
    }
    const { ms } = medirTiempo(nombre, fn, datos);
    console.log(`  ⏱️  ${nombre.padEnd(35)} ${ms.padStart(10)} ms`);
  }
}
