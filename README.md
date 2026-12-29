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
| Historias de vida | `personajes/datos-vidas.js` |
| Procesos históricos | `procesos/datos-procesos.js` |
| Temas para profundizar | `procesos/datos-temas.js` |
| Cápsulas animadas | `capsulas/<proceso>/guion.js` (textos, mapas y preguntas) e `imagenes.js` (retratos, pinturas y sus créditos) |
| Historiadores | `historiadores/datos-historiadores.js` |
| Nombres con que se reconoce a cada historiador en una fuente | `assets/js/autores.js` |
| Preguntas | `datos/preguntas/` |
| Hitos de las líneas de tiempo | `lineas-de-tiempo/datos-chile.js` y `datos-universal.js` |
| Población, moneda, salario, salud y economía de Chile | `lineas-de-tiempo/indicadores-chile.js` |
| Enlaces a pruebas de DEMRE | `datos/pruebas-oficiales.json` |

## Editar hitos

Cada hito lleva sus fuentes en `fu`, una lista de `[nombre, enlace]`. Los libros van sin enlace. Si un dato no se pudo confirmar, se explica en `nc` y la página lo muestra. Después de editar, ejecuta `node herramientas/revisar-hitos.mjs`.

## Agregar preguntas

1. Crea un archivo en `datos/preguntas/`, por ejemplo `guerra-fria.json`, con la misma forma que `ensayo-01.json`.
2. Agrega su nombre a `bancos` en `datos/preguntas/indice.json`. Si es un ensayo completo, agrégalo también a `ensayos`, con `banco` si usa todo ese archivo o con `preguntas` si es una lista de `id` tomados de varios bancos (así están los ensayos 2 y 3).
3. Ejecuta `node herramientas/revisar-preguntas.mjs`, que avisa si falta algo.

Campos de cada pregunta: `id` (único, no se cambia nunca, porque el progreso lo usa), `tema` (`chile`, `mundo`, `ciudadania` o `economia`), `unidad`, `habilidad`, `fuentes`, `enunciado`, `alternativas` con su explicación y `hitos` de la línea de tiempo para repasar.

Hay un banco por cada proceso de la historia de Chile. Llevan además `proceso` (el nombre de su carpeta en `procesos/`) y `titulo` al inicio, y cada pregunta tiene `respaldo`: la lista de fuentes `[texto, enlace]` que se muestra después de responder. El enlace es opcional.

No se publican preguntas de DEMRE, ni iguales ni parafraseadas. Solo se enlaza a su página.

## Editar presidentes, personajes y procesos

Los campos están explicados al inicio de cada archivo de datos. Las fichas, los procesos y la línea de tiempo se enlazan por `id`, así que no conviene cambiarlos. Después de editar, ejecuta `node herramientas/revisar-historia.mjs`, que avisa si un enlace apunta a algo que no existe o si falta una fuente.

Las citas se escriben dentro del texto: `{1}` o `{1,3}` enlaza a la primera o a la primera y tercera fuente de la lista de esa ficha, proceso, tema o historia. El mismo revisor avisa si un párrafo no tiene cita o si una fuente quedó sin usar.

Los textos son propios y citan sus fuentes. No se copian párrafos de libros ni de sitios.

## Editar cápsulas animadas

Cada cápsula es una carpeta en `capsulas/`. Todo lo que se lee está en su `guion.js`: las escenas van en orden y al inicio del archivo se explica cada campo. Para cambiar un texto, una fecha o una pregunta basta con editar ahí. `imagenes.js` guarda el título, autor, licencia y enlace de cada imagen, que la cápsula muestra en Fuentes. El motor es común a todas: `assets/js/capsula.js` (pantallas y preguntas), `capsula-mapa.js` (mapa) y `capsula-escenas.js` (escenas dibujadas). Después de editar, ejecuta `node herramientas/revisar-capsulas.mjs`. Para que el botón aparezca en la página del proceso, agrega su `id` a `CAPSULAS` en `assets/js/procesos.js`.

## Editar historiadores

Cada ficha tiene vida, ideas, críticas y obras con sus fuentes citadas como en las demás secciones. Las claves de lectura (`cl`) y el consejo (`p`) son propios del sitio y van sin cita. Para que una pregunta enlace a la ficha, el nombre del autor debe estar en `assets/js/autores.js` y en la `referencia` de la fuente. El enlace no se muestra en el ensayo con reloj hasta que termina. Después de editar, ejecuta `node herramientas/revisar-historiadores.mjs`.

## Lo que falta

El progreso se guarda solo en el navegador de cada estudiante. Para compartirlo con amigos o cobrar por el acceso hacen falta cuentas y una base de datos. Mientras tanto, todo lo que está en este repositorio se puede ver sin pagar.
