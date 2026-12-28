import { $, esc, pct, reloj, duracion, dia, leer, guardar, barras } from './comun.js';

let pruebas = [], minutosReloj = null;
const enlace = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
const enlaces = p => enlace(p.prueba, 'Abrir la prueba') + (p.clavijero ? ' · ' + enlace(p.clavijero, 'Clavijero') : ' · Clavijero aún no publicado');

// El reloj guarda la hora de inicio, así que sigue corriendo aunque se cambie de pestaña o se cierre la página.
const usado = c => Math.min(c.total, c.acum + (c.desde ? (Date.now() - c.desde) / 1000 : 0));
function reflejar() {
  const c = leer().crono, p = c && pruebas.find(x => x.id === c.prueba);
  $('crono').hidden = !p;
  if (!p) return;
  const u = usado(c), fin = u >= c.total;
  $('c-titulo').textContent = p.titulo;
  $('c-enlaces').innerHTML = enlaces(p);
  $('c-reloj').textContent = reloj(c.total - u);
  $('c-pausa').textContent = c.desde ? 'Pausar' : c.acum ? 'Continuar' : 'Iniciar';
  $('c-pausa').disabled = fin;
}
function llenar(p) { $('f-prueba').value = p.id; $('f-n').value = p.preguntas; }

function tabla() {
  const os = leer().oficiales.slice().sort((a, b) => a.fecha.localeCompare(b.fecha));
  if (!os.length) { $('tabla').innerHTML = '<div class="vacio"><p><b>Aún no anotas resultados.</b></p><p>Cuando guardes el primero, aparecerá aquí para compararlo con los siguientes.</p></div>'; return; }
  const p = o => pct(o.ok, o.n), u = os.at(-1), a = os.at(-2), dif = a ? p(u) - p(a) : 0, mejor = os.reduce((m, o) => (p(o) > p(m) ? o : m));
  $('tabla').innerHTML = `<div class="cifras" style="margin-bottom:28px"><div><b>${p(u)} %</b>en tu último intento</div><div><b>${p(mejor)} %</b>en tu mejor intento</div>${a ? `<div><b>${dif > 0 ? '+' : dif < 0 ? '−' : ''}${Math.abs(dif)}</b>puntos porcentuales desde el anterior</div>` : ''}</div>
${barras(os.map(o => ({ k: 'frambuesa', t: `${o.titulo}, ${fecha(o.fecha)}`, v: `${o.ok} de ${o.n} (${p(o)} %)`, p: p(o) })))}
<div class="tabla" style="margin-top:28px"><table><thead><tr><th scope="col">Prueba</th><th scope="col">Correctas</th><th scope="col">Tiempo</th><th scope="col"><span class="saltar">Borrar</span></th></tr></thead><tbody>${os.slice().reverse().map(o => `<tr><td>${esc(o.titulo)}<br><span class="nota">${fecha(o.fecha)}</span></td><td>${o.ok} de ${o.n}</td><td>${o.min ? duracion(o.min * 60) : 'Sin anotar'}</td><td><button class="enlace" type="button" data-borrar="${o.id}" aria-label="Borrar ${esc(o.titulo)}">Borrar</button></td></tr>`).join('')}</tbody></table></div>`;
}
const fecha = f => new Date(f + 'T12:00').toLocaleDateString('es-CL', { day: 'numeric', month: 'short', year: 'numeric' });

$('pruebas').addEventListener('click', e => {
  const id = e.target.dataset.crono;
  if (!id) return;
  const p = pruebas.find(x => x.id === id), c = leer().crono;
  // Si ya hay un reloj con tiempo en otra prueba, no se reemplaza sin avisar.
  if (c && usado(c) > 0 && c.prueba !== id) $('c-titulo').textContent = 'Primero termina o cancela esta prueba';
  else if (!c || c.prueba !== id) { guardar(d => { d.crono = { prueba: id, total: p.minutos * 60, acum: 0, desde: null }; }); reflejar(); }
  $('crono').scrollIntoView({ block: 'start' }); $('c-titulo').focus({ preventScroll: true });
});
$('c-pausa').onclick = () => { guardar(d => { const c = d.crono; if (c.desde) { c.acum = usado(c); c.desde = null; } else c.desde = Date.now(); }); reflejar(); };
$('c-cancelar').onclick = () => { guardar(d => { d.crono = null; }); reflejar(); };
$('c-fin').onclick = () => {
  const c = leer().crono;
  minutosReloj = Math.round(usado(c) / 60);
  guardar(d => { d.crono.acum = usado(d.crono); d.crono.desde = null; });
  llenar(pruebas.find(p => p.id === c.prueba)); $('f-min').value = minutosReloj; reflejar();
  $('anotar').scrollIntoView(); $('f-ok').focus({ preventScroll: true });
};
$('f-prueba').onchange = () => { const p = pruebas.find(x => x.id === $('f-prueba').value); $('f-n').value = p ? p.preguntas : ''; };
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const ok = +$('f-ok').value, n = +$('f-n').value, p = pruebas.find(x => x.id === $('f-prueba').value), min = +$('f-min').value || 0;
  const mal = ok > n ? 'Las correctas no pueden ser más que el total de preguntas.' : '';
  $('f-error').textContent = mal; $('f-error').hidden = !mal;
  if (mal) return;
  guardar(d => {
    d.oficiales.push({ id: 'o-' + Date.now(), prueba: p?.id || 'otro', titulo: p?.titulo || 'Otro material oficial', ok, n, min, fecha: $('f-fecha').value });
    if (d.crono && d.crono.prueba === p?.id) {
      // El tiempo cronometrado cuenta como estudio de hoy.
      d.estudio[dia()] = (d.estudio[dia()] || 0) + Math.round(usado(d.crono));
      d.crono = null;
    }
  });
  $('f-ok').value = ''; $('f-min').value = ''; reflejar(); tabla(); $('tabla').scrollIntoView({ block: 'center' });
});
$('tabla').addEventListener('click', e => { const id = e.target.dataset.borrar; if (id) { guardar(d => { d.oficiales = d.oficiales.filter(o => o.id !== id); }); tabla(); } });

try {
  pruebas = await (await fetch('/datos/pruebas-oficiales.json')).json();
  $('pruebas').innerHTML = pruebas.map(p => `<li><div><h3>${esc(p.titulo)}</h3><p>${p.preguntas === 45 ? '45 de las 65 preguntas, con la numeración original' : `${p.preguntas} preguntas`} · ${enlaces(p)}</p></div><button class="btn claro" type="button" data-crono="${p.id}" aria-label="Cronometrarme con ${esc(p.titulo)}">Cronometrarme</button></li>`).join('');
  $('f-prueba').innerHTML = pruebas.map(p => `<option value="${p.id}">${esc(p.titulo)}</option>`).join('') + '<option value="otro">Otro material oficial</option>';
  llenar(pruebas[0]);
} catch (e) { console.error(e); $('pruebas').innerHTML = '<li>No se pudo cargar la lista. Vuelve a cargar la página.</li>'; }
$('f-fecha').value = dia(); $('f-fecha').max = dia();
reflejar(); tabla(); setInterval(reflejar, 1000);
