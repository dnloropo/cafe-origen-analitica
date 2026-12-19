# Bitácora — Café Origen Analítica

## Diccionario de datos

| Campo     | Tipo   | Descripción                        | Ejemplo          |
|-----------|--------|------------------------------------|------------------|
| id        | number | Identificador único de venta       | 1                |
| fecha     | string | Fecha en formato YYYY-MM-DD        | "2024-09-01"     |
| producto  | string | Nombre del producto vendido        | "Café Origen"    |
| cantidad  | number | Unidades vendidas (0 = anulada)    | 3                |
| precio    | number | Precio unitario en COP             | 8500             |
| ciudad    | string | Ciudad donde se realizó la venta   | "Bogotá"         |
| cliente   | string | Código del cliente                 | "C01"            |

## MiniReto 1 — Módulo de datos y exploración
- Creado `src/datos.js` con 12 registros de ventas de septiembre 2024
- `src/explorar.js` muestra recuento, primer/último registro, producto en posición 4
- Caso borde: registro con cantidad 0 (id 6) representa una venta anulada

## MiniReto 2 — Funciones analíticas con ciclos
- `valorVenta`: precio × cantidad
- `totalVendido`: acumula con for...of, filtra cantidad > 0
- `unidadesVendidas`: suma cantidades válidas
- `ventaMayor`: recorre buscando el máximo valor
- `ticketPromedio`: total / conteo de ventas válidas
- `ventasPorCiudad`: filtra por ciudad normalizada
- Decisión: normalizar ciudad a minúsculas + capitalizar para evitar errores

## MiniReto 3 — Verificación ciclos vs métodos
- `totalVendidoM`: usa filter + reduce
- `unidadesVendidasM`: usa filter + reduce
- `ventasPorCiudadM`: usa filter
- Verificar.js compara ambas versiones, todas dan OK

## MiniReto 4 — Reporte formateado
- Reporte con secciones: indicadores, ciudades, top productos, recurrentes
- Soporte para `node src/reporte.js N` con datos sintéticos
- Tag v0.1

## MiniReto 5 — Generador sintético
- `generarVentas(n)` genera n ventas aleatorias
- 5% de ventas con cantidad=0 (anuladas)
- 50 clientes, 8 productos, 5 ciudades

## MiniReto 6 — Medición de rendimiento
- `medir.js` ejecuta funciones con n=100, 1K, 10K, 100K
- Omite clientesRecurrentes O(n²) para n≥10K
- Usa performance.now() para precisión

## MiniReto 7 — Catálogo de productos
- 8 productos con precios para análisis combinatorio
- Tag v0.2

## MiniReto 8 — Funciones v1.0
- `clientesRecurrentesSet`: Map para conteo O(n) vs O(n²) original
- `comprasPorCliente`: Map agrupando ventas por cliente
- `comboRegalo`: técnica de complemento con Map + fuerza bruta
- `productoEstrellaPorCiudad`: Map anidado de frecuencias
- `primerClienteUnico`: dos pasadas con Map (retorna C04)
- `mejorSemana`: ventana deslizante + verificación fuerza bruta
- `parMasCercano`: two pointers sobre precios ordenados

## MiniReto 9 — Reporte v1.0
- Integra todas las funciones optimizadas
- 9 secciones: indicadores, ciudades, top, estrellas, recurrentes, único, combos, semana, par
- `node src/reporte.js 100000` ejecuta en < 5 segundos sin O(n²)

## MiniReto 10 — Bitácora
- Documentación completa del proceso de desarrollo
- Diccionario de datos, pseudocódigo, decisiones de diseño

## MiniReto 11 — README y documentación
- Documentación de uso e instalación
- Tabla de complejidad de funciones

## MiniReto 12 — RENDIMIENTO.md
- Análisis formal de complejidad
- Comparación v0.1 vs v1.0
- Proyección para 1M registros
- Tag v1.0

## Decisiones de diseño
- Normalización de ciudades centralizada en `normalizarCiudad()`
- Ventas con cantidad=0 se filtran en cada función (no en datos)
- Map/Set para O(n) en lugar de búsqueda lineal O(n²)
- Ventana deslizante para mejorSemana evita O(n×k)
- Two pointers requiere ordenar O(n log n) pero búsqueda es O(n)

## Debugging
- Caso borde: `ticketPromedio` divide por 0 si no hay ventas válidas → retorna 0
- `primerClienteUnico` con datos originales retorna "C04" (único cliente con 1 compra)
- `comboRegalo` con Map puede perder pares si hay precios duplicados → fuerza bruta verifica
