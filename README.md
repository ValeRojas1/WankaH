# Wanka Hogar · Revisión comercial de ventas

Demo web del proyecto académico de Inteligencia de Negocios de Comercial Wanka Hogar (empresa ficticia, Huancayo). Permite:

1. Analizar **una línea** de venta (importe, costo, descuento) y ver su grupo G1–G4.
2. **Cargar un Excel** compatible con la base analítica y obtener asignaciones K-means (K=4) con resumen, centros y descarga CSV.
3. Revisar **Recomendaciones** para dirección: el asistente prioriza hallazgos sobre líneas con `DistanciaAlta` y propone acciones orientativas (la decisión final la toma la gerencia).
4. Revisar la pestaña **Dashboards** con la distribución G1–G4, perfiles/centros, margen-utilidad y comparación de k del entregable `WANKA-K4-20261127`.

El modelo es el entrenado `WANKA-K4-20261127` (parámetros equivalentes a `modelo_entrenado.joblib` / `asignar_lineas` en `modelo.py`). No reentrena: solo asigna grupos. Las recomendaciones son un asistente de reglas transparentes sobre esos resultados, no un LLM externo ni una decisión automática.

## Ejecutar localmente

Sin instalación de backend:

```bash
git clone https://github.com/ValeRojas1/WankaH.git
cd WankaH
```

Abre `index.html` en el navegador **o** sirve la carpeta (recomendado si el navegador bloquea scripts locales):

```bash
python3 -m http.server 8080
# luego http://127.0.0.1:8080
```

Necesitas la carpeta `vendor/` (SheetJS) junto a `index.html` para leer `.xlsx`.

## Carga de Excel

1. Entra a la sección **Cargar Excel y asignar grupos**.
2. Sube un `.xlsx` (hoja preferida: `Datos_400`; si no existe, se usa la primera).
3. Revisa el resumen por grupo, los centros y la tabla de asignaciones.
4. Opcional: **Descargar asignaciones CSV**.

Hay un Excel de ejemplo en `samples/Wanka_Hogar_Base_Analitica_400.xlsx`.

### Columnas esperadas

**Mínimas** (equivalente a `asignar_lineas` en `modelo.py`):

| Columna | Descripción |
| --- | --- |
| `IdRegistro` | Identificador único de la línea |
| `Cantidad` | Unidades (&gt; 0 para entrar al modelo) |
| `VentaNetaSinIGV` | Venta neta sin IGV, ya con descuento |
| `CostoVenta` | Costo total de la línea (&gt; 0) |
| `DescuentoPct` | Descuento en **fracción** entre 0 y 1 (0.07 = 7 %). Valores como `7` se rechazan con mensaje de corrección antes de calcular |

**Opcionales / base analítica completa:**

| Columna | Uso |
| --- | --- |
| `PrecioUnitSinIGV`, `CostoUnitSinIGV` | Si están, se recalculan venta neta y costo como en `datos_base.py` |
| `IncluirAnalisis` | Solo se asignan filas con valor `1` |
| `Categoria`, `Anio`, `Canal` | Se conservan en el CSV de salida; `Anio` define `PeriodoModelo` (`Desarrollo 2024` / `Contraste 2025`) |
| `LogVenta`, `PeriodoModelo` | Se calculan y se incluyen en el CSV de asignaciones |

Se omiten notas de crédito / líneas no positivas. G1–G4 son **líneas de venta**, no segmentos de cliente. `DistanciaAlta` marca revisión descriptiva (umbral p95 de 2024), no fraude.

## Cómo funciona

- Una línea: `score` estandariza `log1p(venta)`, descuento y margen, y elige el centro más cercano.
- Excel: misma lógica por fila (`app.js` → `scoreLine` / `prepareRows`), alineada con el pipeline StandardScaler + KMeans del joblib.
- Recomendaciones: tras cargar el Excel, `buildRecommendations` analiza `DistanciaAlta` por grupo, categoría y periodo, y arma propuestas priorizadas para dirección (`app.js` → `renderRecommendations`).
- Librería de lectura: `vendor/xlsx.full.min.js` (SheetJS).

## Estructura

```
index.html          # UI (Una línea · Excel · Dashboards)
app.js              # scoring + carga Excel + dashboards fijos del modelo
vendor/xlsx.full.min.js
samples/            # Excel y artefactos de referencia
README.md
```

## Limitaciones

Caso simulado académico. No es pronóstico de ventas ni evidencia causal. La silueta/ARI no miden “exactitud comercial”. Conserva las notas del entregable ML original (`LEEME.txt` del paquete K4).
