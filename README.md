# Wanka Hogar · Revisión comercial de ventas

Demo web del proyecto académico de Inteligencia de Negocios de Comercial Wanka Hogar, empresa ficticia de Huancayo. Permite explorar cómo cambian el perfil y la utilidad bruta de una línea de venta al variar su importe, costo o descuento.

## Ejecutar la demo

Descarga o clona el repositorio y abre `index.html` en un navegador. Funciona sin instalación ni conexión a internet. Elige uno de los cuatro ejemplos, cambia los valores y pulsa **Analizar venta**. Introduce la venta neta total sin IGV después del descuento, el costo total de la línea y el descuento como porcentaje (por ejemplo, `7` para indicar 7 %).

## Cómo funciona

La función `score` aplica el modelo K-means guardado `WANKA-K4-20261127`. Calcula el logaritmo natural de uno más el importe, convierte el descuento a fracción y obtiene el margen bruto como `(venta − costo) / venta`. Estandariza las tres variables con los parámetros de entrenamiento y asigna el grupo G1–G4 según el centro más cercano. La distancia se compara con el percentil 95 de las distancias de 2024 para señalar operaciones poco habituales.

## Usarla como base

La interfaz, los estilos y el código JavaScript están en `index.html`. Los ejemplos están en `examples`, los textos comerciales en `actions` y los parámetros entrenados en `M`. Las recomendaciones orientan la revisión de la venta. El procesamiento ocurre en el navegador y los cambios se conservan únicamente durante la sesión de la página.
