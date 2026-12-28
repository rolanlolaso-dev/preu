// Cabecera, pie y nombre del sitio. Se carga al inicio de <body> en todas las páginas.
// Para cambiar el nombre del preu, basta con editar NOMBRE.
{
  const NOMBRE = 'PAES Historia';
  const SECCIONES = [
    ['/practica/', 'Evalúa tu conocimiento'],
    ['/ensayo/', 'Ensayo'],
    ['/lineas-de-tiempo/', 'Líneas de tiempo'],
    ['/procesos/', 'Procesos'],
    ['/personajes/', 'Presidentes y personajes'],
    ['/historiadores/', 'Historiadores'],
    ['/como-es-la-paes/', 'Cómo es la PAES'],
    ['/material-oficial/', 'Material oficial'],
    ['/mi-progreso/', 'Mi progreso']
  ];
  const aqui = location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
  document.title = document.title ? `${document.title} | ${NOMBRE}` : NOMBRE;
  document.currentScript.insertAdjacentHTML('afterend', `<a class="saltar" href="#contenido">Ir al contenido</a>
<header class="cab"><div class="in"><a class="marca" href="/"><i></i>${NOMBRE}</a>
<nav aria-label="Secciones">${SECCIONES.map(([u, t]) => `<a href="${u}"${aqui.startsWith(u) ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></div></header>`);
  addEventListener('DOMContentLoaded', () => {
    document.body.insertAdjacentHTML('beforeend', `<footer class="pie"><div class="in">
<p>Las preguntas de práctica y del ensayo son originales de este sitio. No son preguntas oficiales.</p>
<p>Este sitio no pertenece a DEMRE ni a la Universidad de Chile. El material oficial está en <a href="https://demre.cl/publicaciones/">demre.cl</a>.</p></div></footer>`);
    const nav = document.querySelector('.cab nav'), a = nav.querySelector('[aria-current]');
    if (a) nav.scrollLeft = a.offsetLeft - nav.offsetLeft - 40;
  });
}
