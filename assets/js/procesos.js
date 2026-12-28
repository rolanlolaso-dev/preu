import { esc, contarEstudio } from './comun.js';
import { aniosProceso, persona, hito, lista, fuentes, enlacesPersonas, enlacesHitos } from './historia.js';

const main = document.getElementById('contenido');
const p = PROCESOS.find(x => x.id === main.dataset.proceso);

if (p) {
  const i = PROCESOS.indexOf(p), ant = PROCESOS[i - 1], sig = PROCESOS[i + 1];
  const otros = PERSONAJES.filter(x => x.e.includes(p.id) && !p.pr.includes(x.id));
  main.innerHTML = `<section class="banda rosa cabeza"><div class="in">
    <p><a href="/procesos/">Todos los procesos</a></p>
    <p class="anios">${aniosProceso(p)}</p>
    <h1>${esc(p.t)}</h1>
    <p class="entrada">${esc(p.r)}</p>
  </div></section>
  <section class="banda"><div class="in ficha-cuerpo">
    <div class="relato"><h2>Qué sucedió</h2>${p.s.map(([t, l]) => `<h3>${esc(t)}</h3>${l.map(x => `<p>${esc(x)}</p>`).join('')}`).join('')}
      <h3>Cómo termina</h3><p>${esc(p.f)}</p></div>
    <div>
      <h2>Quiénes gobernaron</h2>${enlacesPersonas(p.pr.map(persona))}
      ${otros.length ? `<h3>Otros personajes</h3>${enlacesPersonas(otros)}` : ''}
      <h3>Conceptos que debes manejar</h3><dl class="leyes">${p.d.map(([t, x]) => `<div><dt>${esc(t)}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl>
    </div>
  </div></section>
  <section class="banda rosa"><div class="in"><div class="tres">
    <div><h2>Causas</h2>${lista(p.c)}</div><div><h2>Qué cambió</h2>${lista(p.k)}</div><div><h2>Qué siguió igual</h2>${lista(p.m)}</div>
  </div></div></section>
  <section class="banda"><div class="in">
    <h2>Sus hitos en la línea de tiempo</h2><div class="separa">${enlacesHitos(p.hi.map(hito).sort((a, b) => a.a - b.a))}</div>
    <div class="aviso separa"><h3>Para la PAES</h3><p>${esc(p.p)}</p></div>
    <p><a class="btn" href="/practica/?unidad=${encodeURIComponent(p.u)}">Practicar esta unidad</a></p>
    <h3 class="separa">Fuentes</h3>${fuentes(p.fu)}
  </div></section>
  <nav class="in vecinos" aria-label="Más procesos">${ant ? `<a href="/procesos/${ant.id}/"><small>Anterior</small>${esc(ant.t)}</a>` : '<span></span>'}${sig ? `<a href="/procesos/${sig.id}/"><small>Siguiente</small>${esc(sig.t)}</a>` : ''}</nav>`;
} else {
  main.innerHTML = `<section class="banda rosa"><div class="in"><h1>Procesos de la historia de Chile</h1>
    <p class="entrada">Once etapas para entender cómo se conectan los hechos. Cada una explica qué sucedió, sus causas, qué cambió y quiénes participaron.</p></div></section>
  <section class="banda"><ol class="in procesos">${PROCESOS.map(x => `<li><span class="anios">${aniosProceso(x)}</span><div><h2><a href="/procesos/${x.id}/">${esc(x.t)}</a></h2><p>${esc(x.x)}.</p>
    <p class="nota">Gobernaron: ${x.pr.map(id => `<a href="/personajes/#${id}">${esc(persona(id).c)}</a>`).join(', ')}</p></div></li>`).join('')}</ol></section>`;
}
contarEstudio();
