// src/analitica.js — Motor de analítica Café Origen

function normalizarCiudad(ciudad) {
  const c = ciudad.trim().toLowerCase();
  return c.charAt(0).toUpperCase() + c.slice(1);
}

function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

// ── Ciclos for...of ──

function totalVendido(datos) {
  let total = 0;
  for (const v of datos) {
    if (v.cantidad > 0) total += v.cantidad * v.precio;
  }
  return total;
}

function unidadesVendidas(datos) {
  let unidades = 0;
  for (const v of datos) {
    if (v.cantidad > 0) unidades += v.cantidad;
  }
  return unidades;
}

function ventaMayor(datos) {
  let mayor = null;
  let mayorValor = -Infinity;
  for (const v of datos) {
    const val = valorVenta(v);
    if (v.cantidad > 0 && val > mayorValor) {
      mayorValor = val;
      mayor = v;
    }
  }
  return mayor;
}

function ticketPromedio(datos) {
  let totalValor = 0;
  let conteo = 0;
  for (const v of datos) {
    if (v.cantidad > 0) {
      totalValor += valorVenta(v);
      conteo++;
    }
  }
  return conteo === 0 ? 0 : Math.round(totalValor / conteo);
}

function ventasPorCiudad(datos, ciudad) {
  const norm = normalizarCiudad(ciudad);
  const resultado = [];
  for (const v of datos) {
    if (normalizarCiudad(v.ciudad) === norm) resultado.push(v);
  }
  return resultado;
}

// ── Métodos de arreglo ──

function totalVendidoM(datos) {
  return datos.filter(v => v.cantidad > 0).reduce((acc, v) => acc + valorVenta(v), 0);
}

function unidadesVendidasM(datos) {
  return datos.filter(v => v.cantidad > 0).reduce((acc, v) => acc + v.cantidad, 0);
}

function ventasPorCiudadM(datos, ciudad) {
  const norm = normalizarCiudad(ciudad);
  return datos.filter(v => normalizarCiudad(v.ciudad) === norm);
}

// ── Agrupaciones ──

function totalPorCiudad(datos) {
  return datos.filter(v => v.cantidad > 0).reduce((acc, v) => {
    const c = normalizarCiudad(v.ciudad);
    acc[c] = (acc[c] || 0) + valorVenta(v);
    return acc;
  }, {});
}

function unidadesPorProducto(datos) {
  return datos.filter(v => v.cantidad > 0).reduce((acc, v) => {
    acc[v.producto] = (acc[v.producto] || 0) + v.cantidad;
    return acc;
  }, {});
}

function topProductosPorValor(datos, k = 3) {
  const valorPorProd = datos.filter(v => v.cantidad > 0).reduce((acc, v) => {
    acc[v.producto] = (acc[v.producto] || 0) + valorVenta(v);
    return acc;
  }, {});
  return Object.entries(valorPorProd)
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([nombre]) => nombre);
}

function ventasDelDia(datos, fecha) {
  return datos.filter(v => v.fecha === fecha && v.cantidad > 0);
}

// ── Clientes recurrentes O(n²) ──

function clientesRecurrentes(datos) {
  const validas = datos.filter(v => v.cantidad > 0);
  const recurrentes = [];
  for (let i = 0; i < validas.length; i++) {
    const cliente = validas[i].cliente;
    if (recurrentes.includes(cliente)) continue;
    let conteo = 0;
    for (let j = 0; j < validas.length; j++) {
      if (validas[j].cliente === cliente) conteo++;
    }
    if (conteo > 1 && !recurrentes.includes(cliente)) {
      recurrentes.push(cliente);
    }
  }
  return recurrentes;
}

// ── Variantes de totalPorCiudad ──

function totalCiudadCadena(datos, ciudad) {
  const norm = normalizarCiudad(ciudad);
  return datos
    .filter(v => v.cantidad > 0)
    .filter(v => normalizarCiudad(v.ciudad) === norm)
    .map(v => valorVenta(v))
    .reduce((a, b) => a + b, 0);
}

function totalCiudadUnaPasada(datos, ciudad) {
  const norm = normalizarCiudad(ciudad);
  let total = 0;
  for (const v of datos) {
    if (v.cantidad > 0 && normalizarCiudad(v.ciudad) === norm) {
      total += valorVenta(v);
    }
  }
  return total;
}

module.exports = {
  normalizarCiudad, valorVenta,
  totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad,
  totalVendidoM, unidadesVendidasM, ventasPorCiudadM,
  totalPorCiudad, unidadesPorProducto, topProductosPorValor, ventasDelDia,
  clientesRecurrentes,
  totalCiudadCadena, totalCiudadUnaPasada,
};
