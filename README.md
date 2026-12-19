# Café Origen — Motor de Analítica

Sistema de análisis de ventas para la cadena Café Origen, implementado en JavaScript/Node.js.

## Estructura del proyecto

```
cafe-origen/
├── src/
│   ├── datos.js         # 12 registros de ventas de septiembre 2024
│   ├── explorar.js      # Exploración inicial de los datos
│   ├── analitica.js     # Motor de funciones analíticas (25 funciones)
│   ├── verificar.js     # Verificación ciclos vs métodos
│   ├── reporte.js       # Reporte formateado v1.0
│   ├── generador.js     # Generador de ventas sintéticas
│   ├── medir.js         # Medición de rendimiento
│   └── catalogo.js      # Catálogo de 8 productos
├── bitacora.md           # Bitácora de desarrollo
├── RENDIMIENTO.md        # Análisis de complejidad
└── README.md
```

## Uso

```bash
# Exploración de datos
node src/explorar.js

# Verificación ciclos vs métodos
node src/verificar.js

# Reporte con datos originales (12 registros)
node src/reporte.js

# Reporte con 100,000 registros sintéticos
node src/reporte.js 100000

# Medición de rendimiento
node src/medir.js
```

## Tabla de complejidad

| Función                   | Tiempo   | Espacio | Técnica                |
|--------------------------|----------|---------|------------------------|
| totalVendido             | O(n)     | O(1)    | for...of               |
| unidadesVendidas         | O(n)     | O(1)    | for...of               |
| ventaMayor               | O(n)     | O(1)    | for...of               |
| ticketPromedio           | O(n)     | O(1)    | for...of               |
| ventasPorCiudad          | O(n)     | O(k)    | for...of + filtro      |
| totalVendidoM            | O(n)     | O(n)    | filter + reduce        |
| unidadesVendidasM        | O(n)     | O(n)    | filter + reduce        |
| ventasPorCiudadM         | O(n)     | O(k)    | filter                 |
| totalPorCiudad           | O(n)     | O(c)    | reduce + objeto        |
| unidadesPorProducto      | O(n)     | O(p)    | reduce + objeto        |
| topProductosPorValor     | O(n+plogp)| O(p)   | reduce + sort          |
| ventasDelDia             | O(n)     | O(k)    | filter                 |
| clientesRecurrentes      | O(n²)   | O(n)    | doble for (v0.1)       |
| clientesRecurrentesSet   | O(n)     | O(n)    | Map (v1.0)             |
| comprasPorCliente        | O(n)     | O(n)    | Map                    |
| comboRegalo              | O(n)     | O(n)    | complemento Map        |
| productoEstrellaPorCiudad| O(n)     | O(c×p)  | Map anidado            |
| primerClienteUnico       | O(n)     | O(n)    | dos pasadas Map        |
| mejorSemana              | O(n)     | O(1)    | ventana deslizante     |
| parMasCercano            | O(nlogn) | O(n)    | two pointers           |

*n = registros, c = ciudades, p = productos, k = resultados filtrados*

## Versiones

- **v0.1**: Funciones base con ciclos y métodos
- **v0.2**: Generador, medición y catálogo
- **v1.0**: Funciones optimizadas (Map, Set, sliding window, two pointers)

## Autor

Daniel Andrés Orrego Palacio — Riwi Cohorte C8+, Clan Ritchie
