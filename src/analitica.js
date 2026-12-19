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

// ══════════════════════════════════════════════
//  v1.0 — Funciones optimizadas con Map y Set
// ══════════════════════════════════════════════

function clientesRecurrentesSet(datos) {
  const conteo = new Map();
  for (const v of datos) {
    if (v.cantidad > 0) conteo.set(v.cliente, (conteo.get(v.cliente) || 0) + 1);
  }
  const recurrentes = [];
  for (const [cli, n] of conteo) {
    if (n > 1) recurrentes.push(cli);
  }
  return recurrentes;
}

function comprasPorCliente(datos) {
  const mapa = new Map();
  for (const v of datos) {
    if (v.cantidad > 0) {
      if (!mapa.has(v.cliente)) mapa.set(v.cliente, []);
      mapa.get(v.cliente).push(v);
    }
  }
  return mapa;
}

function comboRegalo(catalogo, valor) {
  // Complemento con Map
  const pares = [];
  const vistos = new Map(); // precio -> producto
  for (const p of catalogo) {
    const complemento = valor - p.precio;
    if (vistos.has(complemento)) {
      pares.push([vistos.get(complemento), p.nombre]);
    }
    vistos.set(p.precio, p.nombre);
  }
  // Fuerza bruta para verificar
  const paresBF = [];
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        paresBF.push([catalogo[i].nombre, catalogo[j].nombre]);
      }
    }
  }
  return { map: pares, fuerzaBruta: paresBF };
}

function productoEstrellaPorCiudad(datos) {
  const frecuencia = new Map();
  for (const v of datos) {
    if (v.cantidad > 0) {
      const c = normalizarCiudad(v.ciudad);
      if (!frecuencia.has(c)) frecuencia.set(c, new Map());
      const ciudadMap = frecuencia.get(c);
      ciudadMap.set(v.producto, (ciudadMap.get(v.producto) || 0) + v.cantidad);
    }
  }
  const resultado = {};
  for (const [ciudad, prods] of frecuencia) {
    let maxProd = "";
    let maxCant = 0;
    for (const [prod, cant] of prods) {
      if (cant > maxCant) { maxCant = cant; maxProd = prod; }
    }
    resultado[ciudad] = { producto: maxProd, unidades: maxCant };
  }
  return resultado;
}

function primerClienteUnico(datos) {
  // Dos pasadas con Map
  const conteo = new Map();
  for (const v of datos) {
    if (v.cantidad > 0) conteo.set(v.cliente, (conteo.get(v.cliente) || 0) + 1);
  }
  for (const v of datos) {
    if (v.cantidad > 0 && conteo.get(v.cliente) === 1) return v.cliente;
  }
  return null;
}

function mejorSemana(dias, k) {
  if (dias.length < k) return { inicio: 0, total: 0 };
  // Ventana deslizante
  let suma = 0;
  for (let i = 0; i < k; i++) suma += dias[i];
  let mejorSuma = suma;
  let mejorInicio = 0;
  for (let i = k; i < dias.length; i++) {
    suma += dias[i] - dias[i - k];
    if (suma > mejorSuma) {
      mejorSuma = suma;
      mejorInicio = i - k + 1;
    }
  }
  // Fuerza bruta para verificar
  let mejorBF = 0, inicioBF = 0;
  for (let i = 0; i <= dias.length - k; i++) {
    let s = 0;
    for (let j = i; j < i + k; j++) s += dias[j];
    if (s > mejorBF) { mejorBF = s; inicioBF = i; }
  }
  return { inicio: mejorInicio, total: mejorSuma, verificacion: { inicio: inicioBF, total: mejorBF } };
}

function parMasCercano(precios, presupuesto) {
  const ordenados = [...precios].sort((a, b) => a - b);
  let izq = 0, der = ordenados.length - 1;
  let mejorPar = null, mejorDist = Infinity;
  while (izq < der) {
    const suma = ordenados[izq] + ordenados[der];
    const dist = Math.abs(suma - presupuesto);
    if (dist < mejorDist) {
      mejorDist = dist;
      mejorPar = [ordenados[izq], ordenados[der]];
    }
    if (suma < presupuesto) izq++;
    else if (suma > presupuesto) der--;
    else break;
  }
  return mejorPar;
}

// Ventas diarias septiembre (en miles)
const ventasDiarias = [320, 410, 280, 390, 510, 620, 700, 300, 290, 450, 480, 530, 610, 680, 350, 330, 420, 470, 560, 640, 710, 380, 360, 440, 500, 590, 650, 720, 400, 370];

module.exports = {
  ...module.exports,
  clientesRecurrentesSet, comprasPorCliente,
  comboRegalo, productoEstrellaPorCiudad, primerClienteUnico,
  mejorSemana, parMasCercano, ventasDiarias,
};
