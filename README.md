# Guía de campo USAR

Guía interactiva de búsqueda y rescate urbano para consultar en terreno desde el teléfono.

- 22 apuntalamientos en 3D: girar, separar piezas, armar paso a paso, medir y ver los patrones de clavos.
- 71 fichas de procedimientos, con manual y página.
- Simulador de marcajes INSARAG y FEMA.
- Calculadoras de peso, largo de maderos, palancas y cajas.

Una vez abierta con señal, queda guardada en el teléfono y funciona sin señal.

> Material de consulta para personal con el curso. No reemplaza al especialista en estructuras ni la orden del jefe de la escena. Donde los manuales no coinciden, la guía lo señala.

## Fuentes

- Manual del Participante, Curso Búsqueda y Rescate Urbano (BRU), Academia Nacional de Bomberos de Chile.
- Rescate Urbano Pesado en Estructuras Colapsadas (RUPEC), Academia Nacional de Bomberos de Chile.
- US&R Shoring Operations Guide (GOA 2022), U.S. Army Corps of Engineers. Las láminas en inglés vienen de este documento.

Los manuales originales no están en este repositorio. Sus derechos son de sus autores.

## Derechos

Todos los derechos reservados sobre el contenido propio. Este repositorio **no** tiene licencia abierta: que sea público permite verlo, no reutilizarlo. El detalle, con lo que pertenece a otros, está en [LICENSE.md](LICENSE.md).

Para cambiar a nombre de quién va, edita `TITULAR` en `fuente/derechos.js` y genera la página.

## Carpetas

- En la raíz y en `docs/`, iguales: la página lista para publicar (`index.html`, `sw.js`, íconos). Así funciona con cualquiera de las dos opciones de GitHub Pages. No la edites a mano, se genera desde `fuente/`.
- `fuente/`: los textos (`cont/`), los modelos 3D (`shores.js`) y los marcajes (`marcas.js`).

Para actualizar la página después de un cambio, con Node.js instalado:

```
node fuente/build.js web
```

Incluye three.js (MIT) y la tipografía Barlow (SIL OFL). Las licencias están en `fuente/vendor/`.
