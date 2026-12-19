# RENDIMIENTO — Café Origen Analítica

## Tabla de funciones

| Función                    | Propósito                                 | Tiempo    | Espacio | Justificación                              | Ops (100K) |
|----------------------------|-------------------------------------------|-----------|---------|---------------------------------------------|------------|
| totalVendido               | Suma valor total de ventas válidas        | O(n)      | O(1)    | Una pasada, acumulador escalar              | ~100K      |
| unidadesVendidas           | Suma cantidades de ventas válidas         | O(n)      | O(1)    | Una pasada                                  | ~100K      |
| ventaMayor                 | Encuentra la venta de mayor valor         | O(n)      | O(1)    | Una pasada comparando máximo                | ~100K      |
| ticketPromedio             | Valor promedio por venta                  | O(n)      | O(1)    | Una pasada con acumulador doble             | ~100K      |
| ventasPorCiudad            | Filtra ventas de una ciudad (for...of)    | O(n)      | O(k)    | Recorrido lineal con filtro                 | ~100K      |
| totalVendidoM              | Igual que totalVendido, con métodos       | O(n)      | O(n)    | filter crea array intermedio                | ~200K      |
| clientesRecurrentes        | Clientes con >1 compra (v0.1)             | O(n²)     | O(n)    | Doble for + includes                        | ~10B       |
| clientesRecurrentesSet     | Clientes con >1 compra (v1.0)             | O(n)      | O(n)    | Map para conteo, una pasada                 | ~200K      |
| comprasPorCliente          | Agrupa ventas por cliente                 | O(n)      | O(n)    | Map con listas                              | ~100K      |
| comboRegalo                | Pares que suman un valor (Map)            | O(n)      | O(n)    | Técnica de complemento                      | ~8 (catálogo)|
| productoEstrellaPorCiudad  | Producto más vendido por ciudad           | O(n)      | O(c×p)  | Map anidado de frecuencias                  | ~100K      |
| primerClienteUnico         | Primer cliente con exactamente 1 compra   | O(n)      | O(n)    | Dos pasadas con Map                         | ~200K      |
| mejorSemana                | Mejor ventana de k días consecutivos      | O(n)      | O(1)    | Ventana deslizante                          | ~30        |
| parMasCercano              | Par de precios más cercano a presupuesto  | O(n log n)| O(n)    | Sort + two pointers                         | ~8 (catálogo)|

## Proyección para 1,000,000 de registros

| Función                 | 100K     | 1M (proyectado) | Riesgo               |
|-------------------------|----------|-----------------|----------------------|
| totalVendido            | < 10 ms  | ~100 ms         | Bajo                 |
| clientesRecurrentes     | > 60 s   | > 10 min        | ⚠️ INACEPTABLE       |
| clientesRecurrentesSet  | < 20 ms  | ~200 ms         | Bajo                 |
| productoEstrellaPorCiudad| < 30 ms | ~300 ms         | Bajo                 |
| primerClienteUnico      | < 20 ms  | ~200 ms         | Bajo                 |

## Riesgos identificados

1. **clientesRecurrentes O(n²)**: A 1M registros, el tiempo estimado supera 10 minutos. 
   Reemplazado por `clientesRecurrentesSet` O(n) en v1.0.

2. **Métodos encadenados (filter+map+reduce)**: Crean arrays intermedios. 
   A 1M registros con objetos pesados puede generar presión en el GC.
   Mitigación: usar versiones con for...of para volúmenes grandes.

3. **topProductosPorValor**: El sort es O(p log p) donde p = productos únicos.
   Con catálogo pequeño (<100 productos) no es riesgo.

## Plan de optimización

| Prioridad | Acción                                        | Estado   |
|-----------|-----------------------------------------------|----------|
| Alta      | Reemplazar clientesRecurrentes por Set/Map     | ✅ Hecho |
| Media     | Usar for...of en reporte para n > 10K          | ✅ Hecho |
| Baja      | Paralelizar con Workers para n > 1M            | Futuro   |

## Comparación v0.1 vs v1.0

| Aspecto              | v0.1               | v1.0                    |
|----------------------|---------------------|--------------------------|
| Recurrentes          | O(n²) — 2 for anidados | O(n) — Map               |
| Reporte 100K         | > 60 s (cuelga)     | < 5 s                   |
| Técnicas             | Ciclos básicos      | Map, Set, sliding window, two pointers |
| Funciones            | 15                  | 25                      |
| Verificación         | Manual              | verificar.js + medir.js |
