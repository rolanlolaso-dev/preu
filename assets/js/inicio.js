import { $, esc, dia, guardarSesion } from './comun.js';
import { cargar, dibujarPregunta, evaluar, errorCarga } from './preguntas.js';

const CINTA = [['chile', 'junta'], ['universal', 'alemania'], ['chile', 'guerra1891'], ['universal', 'crisis29'], ['chile', 'corfo'], ['universal', 'guerra-fria'], ['chile', 'golpe'], ['chile', 'plebiscito88']];
$('cinta').innerHTML = CINTA.map(([l, id]) => {
  const h = (l === 'chile' ? CHILE : UNIVERSAL).hitos.find(x => x.id === id);
  return `<a href="/lineas-de-tiempo/#${l}-${id}" style="--k:var(--${l === 'chile' ? 'chile' : 'mundo'})"><b>${h.a}</b><span>${esc(h.t)}</span></a>`;
}).join('');

try {
  const { todas } = await cargar();
  for (const e of document.querySelectorAll('[data-n]')) e.textContent = `${todas.filter(q => q.tema === e.dataset.n).length} preguntas`;
  // Una pregunta corta por día, la misma para todos.
  const cortas = todas.filter(q => !q.fuentes.length && q.enunciado.length < 330);
  const q = cortas[[...dia()].reduce((s, c) => s * 31 + c.charCodeAt(0), 7) % cortas.length];
  const poner = letra => {
    $('muestra').innerHTML = `<h3 style="margin-bottom:12px">Pregunta de hoy</h3>${dibujarPregunta(q, letra, !!letra)}${letra ? `<div class="pasos"><a class="btn" href="/practica/?tema=${q.tema}">Seguir con este tema</a></div>` : ''}`;
  };
  poner();
  $('muestra').addEventListener('click', e => {
    const b = e.target.closest('[data-letra]');
    if (!b) return;
    poner(b.dataset.letra);
    guardarSesion({ id: 'hoy-' + dia(), tipo: 'practica', titulo: 'Pregunta de hoy', fecha: Date.now(), segundos: 0, respuestas: [evaluar(q, b.dataset.letra)] });
  });
} catch (e) { console.error(e); errorCarga($('muestra')); }
