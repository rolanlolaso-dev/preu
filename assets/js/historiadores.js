import { $, esc, contarEstudio } from './comun.js';
import { aniosProceso, fuentes, cita, sinCitas, enlacesTemas } from './historia.js';

const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const main = document.getElementById('contenido');
const titulo = document.title;
const autor = id => AUTORES.find(a => a.id === id);
const corriente = a => CORRIENTES.find(c => c.id === a.co);
for (const a of AUTORES) a.busca = norm(sinCitas([a.n, a.o, a.r, corriente(a).t, ...a.i, ...a.ob.flat().map(String), ...a.cl.flat()].join(' ')));
let q = '';

const parrafos = (l, s) => l.map(t => `<p>${cita(t, s)}</p>`).join('');
const enlaceMirada = m => `<li><a href="#mirada-${m.id}"><b>${esc(m.t)}</b><span>${esc(m.r)}</span></a></li>`;

function resultados() {
  const l = AUTORES.filter(a => norm(q).split(/\s+/).every(w => a.busca.includes(w)));
  $('cuenta').textContent = l.length === 1 ? '1 ficha' : `${l.length} fichas`;
  $('fichas').innerHTML = l.length ? CORRIENTES.map(c => {
    const suyos = l.filter(a => a.co === c.id);
    return suyos.length ? `<section class="tramo"><div><h2>${esc(c.t)}</h2><p>${esc(c.e)}</p></div><div><p>${cita(c.r, FUENTES_CORRIENTES, 'c')}</p>
      <ul class="gente">${suyos.map(a => `<li><a href="#${a.id}"><b>${esc(a.n)}</b><span>${esc(a.r)}</span></a></li>`).join('')}</ul></div></section>` : '';
  }).join('') : '<div class="vacio"><p>No hay fichas con esa búsqueda. Prueba con un apellido, un libro o un tema.</p></div>';
}

function indice() {
  document.title = titulo;
  main.innerHTML = `<section class="banda rosa"><div class="in">
    <h1>Historiadores</h1>
    <p class="entrada">Quién escribe la fuente que te toca, qué defiende y con quién discute. Los agrupamos por su forma de mirar la historia.</p>
    <div class="campos buscar"><label>Buscar<input id="q" type="search" placeholder="Ej.: Salazar, Portales, salitre" value="${esc(q)}"></label></div>
  </div></section>
  <section class="banda"><div class="in"><div class="dos"><div><h2>Un mismo hecho, miradas distintas</h2><p>Los datos son los mismos. Cambia qué causa destaca cada uno y a quién pone al centro.</p><ul class="ahondar">${MIRADAS.map(enlaceMirada).join('')}</ul></div>
    <div><div class="aviso"><h3>Antes de usar estas fichas</h3><p>La respuesta siempre está en el texto que te dan. Saber quién es el autor te ayuda a entenderlo más rápido, pero no reemplaza la lectura.</p><p>Un autor puede sorprenderte. Si el fragmento dice algo distinto de lo que esperabas, créele al fragmento.</p></div></div></div></div></section>
  <section class="banda"><div class="in"><p class="nota" id="cuenta" aria-live="polite"></p><div id="fichas"></div><h3>Fuentes de esta página</h3>${fuentes(FUENTES_CORRIENTES, 'c')}</div></section>`;
  $('q').addEventListener('input', e => { q = e.target.value; resultados(); });
  resultados();
}

function ficha(a) {
  document.title = `${a.n} | ${titulo}`;
  const i = AUTORES.indexOf(a), ant = AUTORES[i - 1], sig = AUTORES[i + 1];
  const procesos = PROCESOS.filter(p => a.pr.includes(p.id)), temas = TEMAS.filter(t => a.g.includes(t.id));
  const miradas = MIRADAS.filter(m => m.l.some(([id]) => id === a.id)), dos = / y /.test(a.n);
  main.innerHTML = `<section class="banda rosa cabeza"><div class="in">
    <p><a href="#">Todos los historiadores</a></p>
    <h1>${esc(a.n)}</h1>
    <dl class="datos"><div><dt>${dos ? 'Quiénes son' : 'Quién es'}</dt><dd>${esc(a.o)}</dd></div><div><dt>Vida</dt><dd>${esc(a.v)}</dd></div><div><dt>Forma de mirar</dt><dd>${esc(corriente(a).t)}</dd></div>${a.d ? `<div><dt>En la PAES</dt><dd>${a.d === 1 ? '1 pregunta' : `${a.d} preguntas`} de 2023 a 2027</dd></div>` : ''}</dl>
    <p class="entrada">${esc(a.r)}</p>
  </div></section>
  <section class="banda"><div class="in ficha-cuerpo">
    <div>
      <h2>${dos ? 'Qué sostienen' : 'Qué sostiene'}</h2><div class="relato">${parrafos(a.i, a.s)}</div>
      <h2 class="separa">Cómo ${dos ? 'leerlos' : 'leer sus textos'}</h2>
      <dl class="leyes">${a.cl.map(([t, x]) => `<div><dt>${esc(t)}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl>
      ${a.cr.length ? `<h2 class="separa">Qué se le discute</h2><div class="relato">${parrafos(a.cr, a.s)}</div>` : ''}
      <h2 class="separa">Su vida</h2><div class="relato">${parrafos(a.b, a.s)}</div>
      <h2 class="separa">Obras para reconocer</h2>
      <ol class="hechos">${a.ob.map(([y, t, x]) => `<li><b>${y}</b><div><p><cite>${esc(t)}</cite><br>${esc(x)}</p></div></li>`).join('')}</ol>
    </div>
    <div>
      <div class="aviso"><h3>Para la PAES</h3><p>${esc(a.p)}</p></div>
      ${miradas.length ? `<h3>Compáralo con otros</h3><ul class="ahondar">${miradas.map(enlaceMirada).join('')}</ul>` : ''}
      ${procesos.length ? `<h3>Dónde te sirve</h3><ul class="gente">${procesos.map(p => `<li><a href="/procesos/${p.id}/"><b>${esc(p.t)}</b><span>${aniosProceso(p)}</span></a></li>`).join('')}</ul>` : ''}
      ${temas.length ? `<h3>Para profundizar</h3>${enlacesTemas(temas)}` : ''}
      <h3>Fuentes</h3>${fuentes(a.s)}
      <p class="nota">Las claves de lectura y el consejo son nuestros. ${a.d ? 'El número de preguntas es un conteo propio de 655 preguntas publicadas por DEMRE.' : ''}</p>
    </div>
  </div></section>
  <nav class="in vecinos" aria-label="Más fichas">${ant ? `<a href="#${ant.id}"><small>Anterior</small>${esc(ant.n)}</a>` : '<span></span>'}${sig ? `<a href="#${sig.id}"><small>Siguiente</small>${esc(sig.n)}</a>` : ''}</nav>`;
}

function mirada(m) {
  document.title = `${m.t} | ${titulo}`;
  const p = PROCESOS.find(x => x.id === m.pr);
  main.innerHTML = `<section class="banda rosa cabeza"><div class="in"><p><a href="#">Todos los historiadores</a></p><h1>${esc(m.t)}</h1><p class="entrada">${esc(m.r)}</p></div></section>
  <section class="banda"><div class="in ficha-cuerpo"><div><h2>Qué responde cada uno</h2>
    <dl class="leyes miradas">${m.l.map(([id, t]) => `<div><dt><a href="#${id}">${esc(autor(id).n)}</a></dt><dd>${cita(t, m.s)}</dd></div>`).join('')}</dl></div>
    <div><div class="aviso"><h3>Cómo compararlos</h3><p>${esc(m.q)}</p></div><h3>El proceso</h3><ul class="gente"><li><a href="/procesos/${p.id}/"><b>${esc(p.t)}</b><span>${aniosProceso(p)}</span></a></li></ul>
    <h3>Otras comparaciones</h3><ul class="ahondar">${MIRADAS.filter(x => x !== m).map(enlaceMirada).join('')}</ul><h3>Fuentes</h3>${fuentes(m.s)}</div></div></section>`;
}

function ruta(e) {
  const h = location.hash.slice(1), a = autor(h), m = MIRADAS.find(x => `mirada-${x.id}` === h);
  if (a) ficha(a); else if (m) mirada(m); else indice();
  if (a || m || e) scrollTo({ top: 0, behavior: 'instant' });
}
addEventListener('hashchange', ruta);
ruta();
contarEstudio();
