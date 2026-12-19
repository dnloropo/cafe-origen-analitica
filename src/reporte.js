// src/reporte.js — MiniReto 4: Reporte formateado de Café Origen

const { ventas } = require("./datos");
const {
  valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio,
  totalPorCiudad, topProductosPorValor, ventasDelDia, clientesRecurrentes,
} = require("./analitica");

// Soporte para generador: node src/reporte.js 100000
const args = process.argv.slice(2);
let datos = ventas;

if (args[0]) {
  const { generarVentas } = require("./generador");
  const n = parseInt(args[0], 10);
  console.log(`Generando ${n} ventas sintéticas...\n`);
  datos = generarVentas(n);
}

console.log("╔══════════════════════════════════════════════════════════════╗");
console.log("║        CAFÉ ORIGEN — REPORTE DE ANALÍTICA v1.0             ║");
console.log("╚══════════════════════════════════════════════════════════════╝\n");

// Indicadores generales
const validas = datos.filter(v => v.cantidad > 0);
console.log("📊 INDICADORES GENERALES:");
console.log("─".repeat(55));
console.log(`  Total vendido:          $${totalVendido(datos).toLocaleString()}`);
console.log(`  Unidades vendidas:      ${unidadesVendidas(datos)}`);
console.log(`  Ticket promedio:        $${ticketPromedio(datos).toLocaleString()}`);
console.log(`  Ventas válidas:         ${validas.length} de ${datos.length}`);
const mayor = ventaMayor(datos);
if (mayor) {
  console.log(`  Venta mayor:            id ${mayor.id} — ${mayor.producto} → $${valorVenta(mayor).toLocaleString()}`);
}

// Totales por ciudad
console.log("\n🏙️  TOTALES POR CIUDAD:");
console.log("─".repeat(55));
const porCiudad = totalPorCiudad(datos);
Object.entries(porCiudad)
  .sort((a, b) => b[1] - a[1])
  .forEach(([c, t]) => {
    const barra = "█".repeat(Math.round(t / (datos.length > 100 ? t / 5 : 20000)));
    console.log(`  ${c.padEnd(12)} $${t.toLocaleString().padStart(12)}  ${barra}`);
  });

// Ranking de productos
console.log("\n🏆 TOP PRODUCTOS:");
console.log("─".repeat(55));
topProductosPorValor(datos, 5).forEach((p, i) => {
  const medalla = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : "  ";
  console.log(`  ${medalla} ${i + 1}. ${p}`);
});

// Clientes recurrentes (usa Set en v1.0)
console.log("\n👥 CLIENTES RECURRENTES:");
console.log("─".repeat(55));
const { clientesRecurrentesSet } = require("./analitica");
let recurrentes;
try {
  recurrentes = clientesRecurrentesSet(datos);
} catch {
  recurrentes = clientesRecurrentes(datos);
}
console.log(`  ${recurrentes.join(", ") || "Ninguno"}`);

console.log("\n═".repeat(55));
console.log("Reporte generado — Café Origen Analítica v1.0");
