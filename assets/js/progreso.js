import { $, esc, pct, TEMAS, leer, porTema, barras, duracion, dia, fechaCorta, borrarTodo } from './comun.js';

const MINIMO = 5; // respuestas necesarias para decir qué tema se maneja mejor
function pintar() {
  const d = leer(), hechas = d.sesiones.flatMap(s => s.respuestas).filter(r => r.letra), temas = porTema(hechas);
  const seg = Object.values(d.estudio).reduce((a, b) => a + b, 0);
  const orden = temas.filter(t => t.n >= MINIMO).sort((a, b) => b.ok / b.n - a.ok / a.n);
  $('cifras').innerHTML = `<div><b>${duracion(seg)}</b>de estudio</div><div><b>${hechas.length}</b>${hechas.length === 1 ? 'pregunta respondida' : 'preguntas respondidas'}</div><div><b>${hechas.length ? pct(hechas.filter(r => r.ok).length, hechas.length) + ' %' : 'Sin datos'}</b>de acierto</div>`;

  let frase = '';
  if (orden.length > 1 && orden[0].ok / orden[0].n > orden.at(-1).ok / orden.at(-1).n) frase = `<p>El tema que mejor manejas es <b>${orden[0].t}</b>. El que más te conviene repasar es <a href="/practica/?tema=${orden.at(-1).k}">${orden.at(-1).t}</a>.</p>`;
  else if (temas.length) frase = `<p>Responde al menos ${MINIMO} preguntas de dos temas para saber cuál manejas mejor.</p>`;
  $('temas').innerHTML = temas.length ? frase + barras(temas.map(t => ({ k: t.k, t: t.t, v: `${t.ok} de ${t.n} (${pct(t.ok, t.n)} %)`, p: pct(t.ok, t.n) })))
    : '<div class="vacio"><p><b>Aún no respondes preguntas.</b></p><p>Practica unas pocas y verás aquí tus temas fuertes y los que faltan.</p><a class="btn" href="/practica/">Empezar a practicar</a></div>';

  const dias = Array.from({ length: 14 }, (_, i) => { const f = new Date(); f.setHours(12); f.setDate(f.getDate() - 13 + i); return { f, s: d.estudio[dia(f)] || 0 }; });
  const max = Math.max(1800, ...dias.map(x => x.s));
  $('dias').innerHTML = dias.map(x => `<div title="${x.f.toLocaleDateString('es-CL', { day: 'numeric', month: 'long' })}: ${duracion(x.s)}">${x.s >= 30 ? Math.round(x.s / 60) : ''}<i style="height:${(x.s / max) * 78}%"></i><span>${x.f.getDate()}</span></div>`).join('');
  $('dias').setAttribute('role', 'img');
  $('dias').setAttribute('aria-label', 'Minutos por día: ' + dias.map(x => `día ${x.f.getDate()}, ${Math.round(x.s / 60)}`).join('; '));

  const ss = d.sesiones.slice().sort((a, b) => b.fecha - a.fecha).slice(0, 20);
  $('sesiones').innerHTML = ss.length ? `<div class="tabla"><table><thead><tr><th scope="col">Qué hiciste</th><th scope="col">Correctas</th><th scope="col">Tiempo</th></tr></thead><tbody>${ss.map(s => `<tr><td>${s.tipo === 'ensayo' ? '<b>Ensayo completo:</b> ' : ''}${esc(s.titulo)}<br><span class="nota">${fechaCorta(s.fecha)}</span></td><td>${s.respuestas.filter(r => r.ok).length} de ${s.respuestas.length}</td><td>${s.segundos ? duracion(s.segundos) : 'Sin reloj'}</td></tr>`).join('')}</tbody></table></div>`
    : '<p>Cuando termines una práctica o un ensayo, aparecerá aquí.</p>';
  const os = d.oficiales.slice().sort((a, b) => a.fecha.localeCompare(b.fecha));
  $('oficial').innerHTML = (os.length ? barras(os.map(o => ({ k: 'frambuesa', t: o.titulo, v: `${o.ok} de ${o.n} (${pct(o.ok, o.n)} %)`, p: pct(o.ok, o.n) }))) : '<p>Aún no anotas resultados con pruebas oficiales.</p>') + '<p style="margin-top:14px"><a href="/material-oficial/">Ir al material oficial</a></p>';
}
$('borrar').onclick = () => { $('confirma').hidden = false; $('no').focus(); };
$('no').onclick = () => { $('confirma').hidden = true; };
$('si').onclick = () => { borrarTodo(); $('confirma').hidden = true; pintar(); scrollTo(0, 0); };
pintar();
