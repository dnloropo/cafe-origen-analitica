// src/generador.js — MiniReto 5: Generador de ventas sintéticas

const ciudades = ["Bogotá", "Medellín", "Cali", "Barranquilla", "Cartagena"];
const productos = [
  "Café Origen", "Café Especial", "Café Latte", "Cappuccino",
  "Americano", "Espresso", "Mocaccino", "Chocolate",
];
const precios = [8500, 12000, 9500, 11000, 7000, 6500, 10000, 8000];
const clientes = [];
for (let i = 1; i <= 50; i++) clientes.push(`C${String(i).padStart(3, "0")}`);

function generarVentas(n) {
  const ventas = [];
  for (let i = 1; i <= n; i++) {
    const pi = Math.floor(Math.random() * productos.length);
    const dia = Math.floor(Math.random() * 30) + 1;
    ventas.push({
      id: i,
      fecha: `2024-09-${String(dia).padStart(2, "0")}`,
      producto: productos[pi],
      cantidad: Math.random() < 0.05 ? 0 : Math.floor(Math.random() * 10) + 1,
      precio: precios[pi],
      ciudad: ciudades[Math.floor(Math.random() * ciudades.length)],
      cliente: clientes[Math.floor(Math.random() * clientes.length)],
    });
  }
  return ventas;
}

module.exports = { generarVentas };
