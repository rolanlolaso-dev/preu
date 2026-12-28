import { $, esc, TEMAS, reloj, duracion, leer, guardar, guardarSesion, contarEstudio, fechaCorta } from './comun.js';
import { cargar, dibujarPregunta, dibujarResultado, evaluar, errorCarga } from './preguntas.js';

let ensayos = [], ens = null, st = null, corriendo = false, previo = 0;
const total = () => ens.minutos * 60;
const ver = id => { for (const x of ['intro', 'juego', 'fin']) $(x).hidden = x !== id; scrollTo({ top: 0, behavior: 'instant' }); };
// El avance queda guardado: si se cierra la página, el reloj se detiene y se puede retomar.
// Cada ensayo guarda su propio avance. d.ensayo es el formato anterior, de cuando había un solo ensayo.
const persistir = () => guardar(d => { d.ensayos = { ...d.ensayos, [st.ensayo]: st }; if (d.ensayo?.ensayo === st.ensayo) d.ensayo = null; });
const aMedias = (d, id) => d.ensayos?.[id] || (d.ensayo?.ensayo === id ? d.ensayo : null);

function intro() {
  const d = leer();
  $('lista').innerHTML = '<p>Puedes saltarte preguntas, marcarlas para revisar y volver a ellas. Las explicaciones aparecen al entregar.</p>' + ensayos.map(e => {
    const abierto = aMedias(d, e.id), hechos = d.sesiones.filter(s => s.tipo === 'ensayo' && s.ensayo === e.id);
    return `<div class="sec"><h2>${esc(e.titulo)}</h2>
${abierto ? `<div class="aviso"><h3>Tienes este ensayo a medias</h3><p>Llevas ${Object.keys(abierto.resp).length} respuestas y te quedan ${duracion(e.minutos * 60 - abierto.seg)}.</p></div>` : ''}
<div class="fila">${abierto ? `<button class="btn" data-seguir="${e.id}">Continuar</button><button class="btn claro" data-nuevo="${e.id}">Empezar de cero</button>` : `<button class="btn" data-nuevo="${e.id}">Empezar el ensayo</button>`}</div>
${hechos.length ? `<div class="sec"><h3 style="margin-bottom:8px">Tus intentos</h3>${hechos.slice().reverse().map(s => `<p style="margin-bottom:6px">${fechaCorta(s.fecha)}: ${s.respuestas.filter(r => r.ok).length} de ${s.respuestas.length} correctas en ${duracion(s.segundos)}</p>`).join('')}</div>` : ''}</div>`;
  }).join('');
}
function empezar(id, nuevo) {
  ens = ensayos.find(e => e.id === id);
  st = nuevo ? { ensayo: id, i: 0, seg: 0, resp: {}, duda: [], fecha: Date.now() } : aMedias(leer(), id);
  persistir(); ver('juego'); correr(true); mostrar();
}
function correr(si) {
  corriendo = si; previo = Date.now();
  $('zona').hidden = !si; $('pausa').textContent = si ? 'Pausar' : 'Continuar'; $('entregar').disabled = !si;
  $('confirma').hidden = si;
  if (!si) $('confirma').innerHTML = '<h3>Ensayo en pausa</h3><p>El reloj está detenido. En la prueba real no hay pausas.</p>';
  tiempo(); persistir();
}
function tiempo() { const q = total() - st.seg; $('reloj').textContent = reloj(q); $('reloj').classList.toggle('poco', q <= 600); }
function mostrar(foco) {
  const q = ens.preguntas[st.i], n = ens.preguntas.length;
  $('avance').textContent = `${Object.keys(st.resp).length} de ${n} respondidas`;
  $('pregunta').innerHTML = `<p class="tema" style="--k:var(--${q.tema})">Pregunta ${st.i + 1} · ${TEMAS[q.tema]}</p>${dibujarPregunta(q, st.resp[q.id], false, false)}`;
  $('ant').disabled = !st.i; $('sig').disabled = st.i === n - 1;
  const d = st.duda.includes(q.id);
  $('duda').setAttribute('aria-pressed', d); $('duda').textContent = d ? 'Quitar marca' : 'Marcar para revisar';
  $('mapa').innerHTML = ens.preguntas.map((x, k) => `<button type="button" data-i="${k}" class="${st.resp[x.id] ? 'lista' : ''} ${st.duda.includes(x.id) ? 'duda' : ''}" ${k === st.i ? 'aria-current="true"' : ''} aria-label="Pregunta ${k + 1}, ${st.resp[x.id] ? 'respondida ' + st.resp[x.id] : 'sin responder'}${st.duda.includes(x.id) ? ', marcada' : ''}">${k + 1}</button>`).join('');
  if (foco) { scrollTo({ top: 0, behavior: 'instant' }); $('pregunta').focus({ preventScroll: true }); }
}
function entregar(porTiempo) {
  corriendo = false;
  const r = ens.preguntas.map(q => evaluar(q, st.resp[q.id]));
  guardarSesion({ id: 'e-' + st.fecha, tipo: 'ensayo', ensayo: ens.id, titulo: ens.titulo, fecha: Date.now(), segundos: Math.round(st.seg), respuestas: r });
  guardar(d => { if (d.ensayos) delete d.ensayos[ens.id]; if (d.ensayo?.ensayo === ens.id) d.ensayo = null; });
  $('fin-t').textContent = porTiempo ? 'Se acabó el tiempo. Este es tu resultado' : 'Tu resultado';
  $('res').innerHTML = dibujarResultado(ens.preguntas, r, st.seg);
  st = null; ver('fin'); $('fin-t').focus({ preventScroll: true });
}
const ir = k => { st.i = Math.min(ens.preguntas.length - 1, Math.max(0, k)); persistir(); mostrar(true); };

$('lista').addEventListener('click', e => { const { nuevo, seguir } = e.target.dataset; if (nuevo || seguir) empezar(nuevo || seguir, !!nuevo); });
$('pregunta').addEventListener('click', e => {
  const b = e.target.closest('[data-letra]');
  if (!b) return;
  const id = ens.preguntas[st.i].id, l = b.dataset.letra;
  if (st.resp[id] === l) delete st.resp[id]; else st.resp[id] = l;
  persistir(); mostrar(); document.querySelector(`[data-letra="${l}"]`).focus({ preventScroll: true });
});
$('mapa').addEventListener('click', e => { if (e.target.dataset.i) ir(+e.target.dataset.i); });
$('ant').onclick = () => ir(st.i - 1);
$('sig').onclick = () => ir(st.i + 1);
$('duda').onclick = () => { const id = ens.preguntas[st.i].id; st.duda = st.duda.includes(id) ? st.duda.filter(x => x !== id) : [...st.duda, id]; persistir(); mostrar(); };
$('pausa').onclick = () => { correr(!corriendo); if (corriendo) mostrar(); };
$('entregar').onclick = () => {
  const faltan = ens.preguntas.length - Object.keys(st.resp).length;
  $('confirma').innerHTML = `<h3>¿Entregar el ensayo?</h3><p>${faltan ? `Te ${faltan === 1 ? 'falta 1 pregunta' : `faltan ${faltan} preguntas`} por responder.` : 'Respondiste todas las preguntas.'}</p><div class="fila" style="margin-top:12px"><button class="btn" type="button" id="si">Sí, entregar</button><button class="btn claro" type="button" id="no">Seguir respondiendo</button></div>`;
  $('confirma').hidden = false; scrollTo({ top: 0, behavior: 'instant' });
  $('si').onclick = () => entregar(false); $('no').onclick = () => { $('confirma').hidden = true; }; $('si').focus();
};
let n = 0;
setInterval(() => {
  if (!corriendo) return;
  const a = Date.now(); st.seg = Math.min(total(), st.seg + (a - previo) / 1000); previo = a; tiempo();
  if (st.seg >= total()) return entregar(true);
  if (++n % 5 === 0) persistir();
}, 1000);
addEventListener('pagehide', () => { if (st) persistir(); });
contarEstudio(() => corriendo || !$('fin').hidden);

try { ({ ensayos } = await cargar()); intro(); } catch (e) { console.error(e); errorCarga($('lista')); }
