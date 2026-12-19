// src/reporte.js — Reporte Café Origen v1.0

const { ventas } = require("./datos");
const { catalogo } = require("./catalogo");
const ana = require("./analitica");

const args = process.argv.slice(2);
let datos = ventas;

if (args[0]) {
  const { generarVentas } = require("./generador");
  const n = parseInt(args[0], 10);
  console.log(`Generando ${n} ventas sintéticas...\n`);
  datos = generarVentas(n);
}

const fmt = n => `$${n.toLocaleString()}`;

console.log("╔══════════════════════════════════════════════════════════════╗");
console.log("║        CAFÉ ORIGEN — REPORTE DE ANALÍTICA v1.0             ║");
console.log("╚══════════════════════════════════════════════════════════════╝\n");

// 1. Indicadores generales
console.log("📊 INDICADORES GENERALES:");
console.log("─".repeat(55));
console.log(`  Total vendido:          ${fmt(ana.totalVendido(datos))}`);
console.log(`  Unidades vendidas:      ${ana.unidadesVendidas(datos)}`);
console.log(`  Ticket promedio:        ${fmt(ana.ticketPromedio(datos))}`);
const mayor = ana.ventaMayor(datos);
if (mayor) console.log(`  Venta mayor:            id ${mayor.id} → ${fmt(ana.valorVenta(mayor))}`);

// 2. Totales por ciudad
console.log("\n🏙️  TOTALES POR CIUDAD:");
console.log("─".repeat(55));
const porCiudad = ana.totalPorCiudad(datos);
Object.entries(porCiudad).sort((a, b) => b[1] - a[1]).forEach(([c, t]) => {
  console.log(`  ${c.padEnd(14)} ${fmt(t).padStart(14)}`);
});

// 3. Top productos
console.log("\n🏆 TOP 5 PRODUCTOS:");
console.log("─".repeat(55));
ana.topProductosPorValor(datos, 5).forEach((p, i) => {
  const m = ["🥇","🥈","🥉","  ","  "][i];
  console.log(`  ${m} ${i+1}. ${p}`);
});

// 4. Producto estrella por ciudad
console.log("\n⭐ PRODUCTO ESTRELLA POR CIUDAD:");
console.log("─".repeat(55));
const estrellas = ana.productoEstrellaPorCiudad(datos);
for (const [c, info] of Object.entries(estrellas)) {
  console.log(`  ${c.padEnd(14)} ${info.producto.padEnd(16)} (${info.unidades} uds)`);
}

// 5. Clientes recurrentes (Set)
console.log("\n👥 CLIENTES RECURRENTES:");
console.log("─".repeat(55));
const rec = ana.clientesRecurrentesSet(datos);
console.log(`  ${rec.length} clientes: ${rec.slice(0, 10).join(", ")}${rec.length > 10 ? "..." : ""}`);

// 6. Primer cliente único
console.log("\n🔍 PRIMER CLIENTE ÚNICO:");
console.log("─".repeat(55));
console.log(`  ${ana.primerClienteUnico(datos) || "Ninguno"}`);

// 7. Combo regalo (solo con catálogo real)
if (datos === ventas) {
  console.log("\n🎁 COMBOS REGALO ($20,000):");
  console.log("─".repeat(55));
  const combos = ana.comboRegalo(catalogo, 20000);
  combos.map.forEach(([a, b]) => console.log(`  ${a} + ${b}`));
}

// 8. Mejor semana (ventana deslizante)
console.log("\n📅 MEJOR SEMANA (ventana k=7):");
console.log("─".repeat(55));
const sem = ana.mejorSemana(ana.ventasDiarias, 7);
console.log(`  Inicio día ${sem.inicio + 1}, total ${fmt(sem.total)} (en miles)`);

// 9. Par más cercano a presupuesto
if (datos === ventas) {
  console.log("\n💰 PAR MÁS CERCANO A $18,000:");
  console.log("─".repeat(55));
  const precios = catalogo.map(p => p.precio);
  const par = ana.parMasCercano(precios, 18000);
  if (par) console.log(`  ${fmt(par[0])} + ${fmt(par[1])} = ${fmt(par[0]+par[1])}`);
}

console.log("\n═".repeat(55));
console.log("Reporte generado — Café Origen v1.0");
