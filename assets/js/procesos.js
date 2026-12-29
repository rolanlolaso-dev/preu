import { esc, contarEstudio } from './comun.js';
import { aniosProceso, persona, hito, lista, fuentes, cita, enlacesPersonas, enlacesHitos } from './historia.js';

// Procesos que ya tienen cápsula animada en /capsulas/.
const CAPSULAS = ['emancipacion', 'organizacion', 'conservador', 'liberal', 'parlamentarismo', 'presidencialismo', 'radicales', 'proyectos', 'dictadura', 'concertacion', 'actual'];
const main = document.getElementById('contenido');
const p = PROCESOS.find(x => x.id === main.dataset.proceso);

if (p) {
  const i = PROCESOS.indexOf(p), ant = PROCESOS[i - 1], sig = PROCESOS[i + 1];
  const otros = PERSONAJES.filter(x => x.e.includes(p.id) && !p.pr.includes(x.id));
  const temas = TEMAS.filter(t => t.pr === p.id);
  main.innerHTML = `<section class="banda rosa cabeza"><div class="in">
    <p><a href="/procesos/">Todos los procesos</a></p>
    <p class="anios">${aniosProceso(p)}</p>
    <h1>${esc(p.t)}</h1>
    <p class="entrada">${esc(p.r)}</p>
    <p>${CAPSULAS.includes(p.id) ? `<a class="btn" href="/capsulas/${p.id}/">Ver la cápsula animada</a> ` : ''}${temas.length ? `<a class="btn${CAPSULAS.includes(p.id) ? ' claro' : ''}" href="#profundizar">Profundizar en ${temas.length} temas</a>` : ''}</p>
  </div></section>
  <section class="banda"><div class="in ficha-cuerpo">
    <div class="relato"><h2>Qué sucedió</h2>${p.s.map(([t, l]) => `<h3>${esc(t)}</h3>${l.map(x => `<p>${cita(x, p.fu)}</p>`).join('')}`).join('')}
      <h3>Cómo termina</h3><p>${cita(p.f, p.fu)}</p></div>
    <div>
      <h2>Quiénes gobernaron</h2>${enlacesPersonas(p.pr.map(persona))}
      ${otros.length ? `<h3>Otros personajes</h3>${enlacesPersonas(otros)}` : ''}
      <h3>Conceptos que debes manejar</h3><dl class="leyes">${p.d.map(([t, x]) => `<div><dt>${esc(t)}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl>
    </div>
  </div></section>
  ${temas.length ? `<section class="banda rosa" id="profundizar"><div class="in"><h2>Para profundizar</h2><p class="nota">Abre el tema que te interese. Cada párrafo indica de dónde sale.</p>
    ${temas.map(t => `<details class="ahonda" id="${t.id}"><summary><b>${esc(t.t)}</b><span>${esc(t.b)}</span></summary><div class="relato">${t.l.map(x => `<p>${cita(x, t.fu, t.id)}</p>`).join('')}
      ${t.g.length ? `<h3>Quiénes aparecen</h3>${enlacesPersonas(t.g.map(persona))}` : ''}<h3>Fuentes</h3>${fuentes(t.fu, t.id)}</div></details>`).join('')}</div></section>` : ''}
  <section class="banda"><div class="in"><div class="tres">
    <div><h2>Causas</h2>${lista(p.c)}</div><div><h2>Qué cambió</h2>${lista(p.k)}</div><div><h2>Qué siguió igual</h2>${lista(p.m)}</div>
  </div><p class="nota separa">Estas tres listas son una síntesis nuestra a partir de las fuentes de esta página.</p></div></section>
  <section class="banda rosa"><div class="in">
    <h2>Sus hitos en la línea de tiempo</h2><div class="separa">${enlacesHitos(p.hi.map(hito).sort((a, b) => a.a - b.a))}</div>
    <div class="aviso separa"><h3>Para la PAES</h3><p>${esc(p.p)}</p></div>
    <p><a class="btn" href="/practica/?proceso=${p.id}">Practicar este proceso</a> <a class="btn claro" href="/practica/?unidad=${encodeURIComponent(p.u)}">Practicar la unidad completa</a></p>
    <h3 class="separa">Fuentes</h3>${fuentes(p.fu)}
  </div></section>
  <nav class="in vecinos" aria-label="Más procesos">${ant ? `<a href="/procesos/${ant.id}/"><small>Anterior</small>${esc(ant.t)}</a>` : '<span></span>'}${sig ? `<a href="/procesos/${sig.id}/"><small>Siguiente</small>${esc(sig.t)}</a>` : ''}</nav>`;
  const abrir = () => { const d = document.getElementById(location.hash.slice(1)); if (d) { if (d.matches('details')) d.open = true; d.scrollIntoView(); } };
  addEventListener('hashchange', abrir);
  abrir();
} else {
  main.innerHTML = `<section class="banda rosa"><div class="in"><h1>Procesos de la historia de Chile</h1>
    <p class="entrada">Once etapas para entender cómo se conectan los hechos. Cada una explica qué sucedió, sus causas, qué cambió y quiénes participaron.</p></div></section>
  <section class="banda"><ol class="in procesos">${PROCESOS.map(x => `<li><span class="anios">${aniosProceso(x)}</span><div><h2><a href="/procesos/${x.id}/">${esc(x.t)}</a></h2><p>${esc(x.x)}.</p>
    <p class="nota">Gobernaron: ${x.pr.map(id => `<a href="/personajes/#${id}">${esc(persona(id).c)}</a>`).join(', ')}</p></div></li>`).join('')}</ol></section>`;
}
contarEstudio();
