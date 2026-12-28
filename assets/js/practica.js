import { $, esc, TEMAS, reloj, ultimas, guardarSesion, contarEstudio } from './comun.js';
import { cargar, dibujarPregunta, dibujarResultado, evaluar, errorCarga } from './preguntas.js';

let todas = [], procesos = [], lista = [], resp = [], i = 0, seg = 0, sesion = null, corriendo = false;
const valor = n => document.querySelector(`[name=${n}]:checked`).value;
const temas = () => [...document.querySelectorAll('[name=tema]:checked')].map(x => x.value);
const ver = id => { for (const x of ['elegir', 'juego', 'fin']) $(x).hidden = x !== id; scrollTo({ top: 0, behavior: 'instant' }); };

function mezclar(a) {
  a = [...a];
  for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; }
  return a;
}
function unidades(elegida = $('unidad').value) {
  const ts = temas(), us = [...new Set(todas.filter(q => ts.includes(q.tema)).map(q => q.unidad))];
  $('unidad').innerHTML = '<option value="">Todas las unidades</option>' + us.map(u => `<option>${esc(u)}</option>`).join('');
  $('unidad').value = us.includes(elegida) ? elegida : '';
}
function candidatas() {
  const ts = temas(), u = $('unidad').value, p = $('proceso').value, c = valor('cuales'), ya = ultimas();
  return todas.filter(q => ts.includes(q.tema) && (!u || q.unidad === u) && (!p || q.proceso === p) && (c === 'todas' || (c === 'nuevas' ? !(q.id in ya) : ya[q.id] === false)));
}
function contar() {
  const hay = candidatas().length, n = Math.min(hay, +valor('n'));
  $('partir').disabled = !n;
  $('hay').textContent = !temas().length ? 'Elige al menos un tema.' : n ? `Te haremos ${n} de ${hay} preguntas disponibles.` : valor('cuales') === 'malas' ? 'No tienes preguntas falladas con estos filtros.' : 'No quedan preguntas con estos filtros.';
}

function mostrar() {
  const q = lista[i], r = resp[i];
  $('avance').textContent = `Pregunta ${i + 1} de ${lista.length}`;
  $('pregunta').innerHTML = `<p class="tema" style="--k:var(--${q.tema})">${TEMAS[q.tema]} · ${esc(q.unidad)}</p>${dibujarPregunta(q, r?.letra, !!r)}`;
  $('seguir').hidden = !r;
  $('seguir').textContent = i + 1 < lista.length ? 'Siguiente pregunta' : 'Ver mi resultado';
}
function terminar() {
  corriendo = false;
  if (!resp.length) { contar(); ver('elegir'); return; }
  $('res').innerHTML = dibujarResultado(lista.slice(0, resp.length), resp, seg);
  ver('fin');
  $('fin-t').focus({ preventScroll: true });
}

$('form').addEventListener('change', e => { if (e.target.name === 'tema') unidades(); contar(); });
$('form').addEventListener('submit', e => {
  e.preventDefault();
  lista = mezclar(candidatas()).slice(0, +valor('n'));
  if (!lista.length) return;
  resp = []; i = 0; seg = 0; corriendo = true;
  const ts = temas();
  sesion = { id: 'p-' + Date.now(), tipo: 'practica', titulo: procesos.find(p => p.id === $('proceso').value)?.t || $('unidad').value || (ts.length === 4 ? 'Todos los temas' : ts.map(t => TEMAS[t]).join(', ')), fecha: Date.now() };
  $('reloj').hidden = !$('ver-reloj').checked;
  $('reloj').textContent = reloj(0);
  ver('juego'); mostrar(); $('pregunta').focus({ preventScroll: true });
});
$('pregunta').addEventListener('click', e => {
  const b = e.target.closest('[data-letra]');
  if (!b) return;
  resp[i] = evaluar(lista[i], b.dataset.letra);
  // Se guarda en cada respuesta para no perder avance si se cierra la página.
  guardarSesion({ ...sesion, segundos: seg, respuestas: resp });
  mostrar(); $('pregunta').focus({ preventScroll: true });
});
$('seguir').addEventListener('click', () => {
  if (++i >= lista.length) return terminar();
  mostrar(); scrollTo({ top: 0, behavior: 'instant' }); $('pregunta').focus({ preventScroll: true });
});
$('terminar').addEventListener('click', terminar);
$('otra').addEventListener('click', () => { contar(); ver('elegir'); });
setInterval(() => { if (corriendo && !document.hidden) $('reloj').textContent = reloj(++seg); }, 1000);
contarEstudio(() => corriendo || !$('fin').hidden);

try {
  ({ todas, procesos } = await cargar());
  const p = new URLSearchParams(location.search), u = p.get('unidad'), dada = todas.find(q => q.unidad === u);
  const pedidos = u && dada ? [...new Set(todas.filter(q => q.unidad === u).map(q => q.tema))] : TEMAS[p.get('tema')] ? [p.get('tema')] : Object.keys(TEMAS);
  $('temas').innerHTML = Object.entries(TEMAS).map(([k, t]) => `<label class="op" style="--k:var(--${k})"><input type="checkbox" name="tema" value="${k}" ${pedidos.includes(k) ? 'checked' : ''}><span>${t} <em>${todas.filter(q => q.tema === k).length}</em></span></label>`).join('');
  unidades(u || '');
  $('proceso').innerHTML = '<option value="">Todos los procesos</option>' + procesos.map(x => `<option value="${esc(x.id)}">${esc(x.t)}</option>`).join('');
  if (procesos.some(x => x.id === p.get('proceso'))) $('proceso').value = p.get('proceso');
  contar();
} catch (e) { console.error(e); errorCarga($('form')); }
