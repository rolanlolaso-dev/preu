# Preu de Historia

Prototipo de la web para preparar la PAES de Historia y Ciencias Sociales. Es un sitio estático: HTML, CSS y JavaScript, sin instalación ni compilación.

## Verlo en tu computador

```
python3 -m http.server 8000
```

Después abre http://localhost:8000. No funciona abriendo los archivos con doble clic.

## Publicarlo en Vercel

Importa el repositorio en https://vercel.com/new, deja «Framework Preset» en «Other» y presiona «Deploy». Cada cambio que llegue a la rama principal se publica solo.

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Nombre del preu y menú | `assets/js/marco.js` |
| Colores | inicio de `assets/css/sitio.css` |
| Fichas de presidentes y personajes | `personajes/datos-presidentes.js` y `datos-personajes.js` |
| Procesos históricos | `procesos/datos-procesos.js` |
| Preguntas | `datos/preguntas/` |
| Hitos de las líneas de tiempo | `lineas-de-tiempo/datos-chile.js` y `datos-universal.js` |
| Enlaces a pruebas de DEMRE | `datos/pruebas-oficiales.json` |

## Agregar preguntas

1. Crea un archivo en `datos/preguntas/`, por ejemplo `guerra-fria.json`, con la misma forma que `ensayo-01.json`.
2. Agrega su nombre a `bancos` en `datos/preguntas/indice.json`. Si es un ensayo completo, agrégalo también a `ensayos`.
3. Ejecuta `node herramientas/revisar-preguntas.mjs`, que avisa si falta algo.

Campos de cada pregunta: `id` (único, no se cambia nunca, porque el progreso lo usa), `tema` (`chile`, `mundo`, `ciudadania` o `economia`), `unidad`, `habilidad`, `fuentes`, `enunciado`, `alternativas` con su explicación y `hitos` de la línea de tiempo para repasar.

No se publican preguntas de DEMRE, ni iguales ni parafraseadas. Solo se enlaza a su página.

## Editar presidentes, personajes y procesos

Los campos están explicados al inicio de cada archivo de datos. Las fichas, los procesos y la línea de tiempo se enlazan por `id`, así que no conviene cambiarlos. Después de editar, ejecuta `node herramientas/revisar-historia.mjs`, que avisa si un enlace apunta a algo que no existe o si falta una fuente.

Los textos son propios y citan sus fuentes. No se copian párrafos de libros ni de sitios.

## Lo que falta

El progreso se guarda solo en el navegador de cada estudiante. Para compartirlo con amigos o cobrar por el acceso hacen falta cuentas y una base de datos. Mientras tanto, todo lo que está en este repositorio se puede ver sin pagar.
