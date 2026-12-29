// Reproductor de cápsulas: una historia que avanza con «Siguiente», con mapa animado, retratos y preguntas.
// El contenido vive en capsulas/<proceso>/guion.js. Aquí no hay textos de historia.
import { $, esc, guardarSesion, contarEstudio } from './comun.js';
import { crearMapa, BANDOS } from './capsula-mapa.js';
import { ESCENAS, CUADRO } from './capsula-escenas.js';
// Dice si un color de fondo es claro, para elegir letra oscura o blanca.
function claro(hex) { const [r, v, a] = [1, 3, 5].map(j => parseInt(hex.slice(j, j + 2), 16)); return r * .3 + v * .59 + a * .11 >= 130; }

Object.assign(BANDOS, GUION.bandos);
const RUTA = '/assets/capsulas/', FOTOS = window.IMAGENES || {}, CLAVE = `capsula-${GUION.id}`;
const rico = t => esc(t).replace(/\*([^*]+)\*/g, '<b>$1</b>');
const plano = t => t.replace(/\*/g, '');
const voz = 'speechSynthesis' in window;
let guardado = { hecho: {}, resp: {} };
try { guardado = { ...guardado, ...JSON.parse(localStorage.getItem(CLAVE) || '{}') }; } catch { /* sin almacenamiento: la cápsula funciona igual */ }
const anotar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(guardado)); } catch { /* idem */ } };

for (const p of GUION.partes) p.escenas.reduce((ant, e) => { if (e.mas) e.ver = [...(ant?.ver || []), ...e.mas]; e.cam ||= ant?.cam; return e; }, null);
const vistos = p => GUION.partes.slice(0, p + 1).flatMap((q, i) => q.escenas.slice(0, i < p ? undefined : st.i + 1).flatMap(e => e.gente || []));

const st = { p: -1, i: 0, resp: {}, inicio: 0 };
const mapa = crearMapa($('lienzo'), MAPA, `${RUTA}mapas/`, colocarPines, GUION.capas);
const escenario = $('escenario'), panel = $('panel');

/* ---------- Retratos y pinturas ---------- */
const iniciales = n => n.replace(/^(Lord|José de) /, '').split(' ').filter(x => /^[A-ZÁÉÍÓÚÑ]/.test(x)).slice(0, 2).map(x => x[0]).join('');
const foto = id => FOTOS[id] ? `<img src="${RUTA}${GUION.id}/${FOTOS[id].a}" alt="" style="object-position:${FOTOS[id].o || '50% 20%'}">` : `<i aria-hidden="true">${iniciales(GENTE[id].n)}</i>`;
const lamina = (id, i) => `<li class="lamina${FOTOS[id].alta ? ' alta' : ''}" style="--i:${i}"><button type="button" data-lamina="${id}" aria-label="Ampliar: ${esc(FOTOS[id].t)}"><img src="${RUTA}${GUION.id}/${FOTOS[id].a}" alt="${esc(FOTOS[id].alt || '')}" style="object-position:${FOTOS[id].o || '50% 50%'}"><span>${esc(FOTOS[id].pie || FOTOS[id].t)}${FOTOS[id].anio ? `, ${esc(FOTOS[id].anio)}` : ''}</span></button></li>`;
const retrato = (id, i) => !GENTE[id] ? (FOTOS[id] ? lamina(id, i) : '') : `<li style="--k:${BANDOS[GENTE[id].b]};--i:${i}"><button type="button" data-gente="${id}" aria-label="Ver quién es ${esc(GENTE[id].n)}">${foto(id)}<span><b>${esc(GENTE[id].n)}</b>${esc(GENTE[id].r)}</span></button></li>`;

function dibujarEscena(e, ant) {
  const esPar = e.esc && ant?.esc && e.esc.split(':')[0] === ant.esc.split(':')[0] && ant.d === e.d, capa = $('capa');
  escenario.classList.toggle('dibujo', !!e.esc && !e.cam || !!e.esc && !e.ver);
  if (!esPar || e.esc?.startsWith('bandera')) {
    capa.innerHTML = '';
    if (e.esc) { const [n, f] = e.esc.split(':'); capa.innerHTML = ESCENAS[n](+(f || 1), e.d, { w: escenario.clientWidth, h: escenario.clientHeight, foto: id => FOTOS[id] && `${RUTA}${GUION.id}/${FOTOS[id].a}`, fotos: FOTOS }); }
  }
  if (e.esc) {
    const [n, f] = e.esc.split(':'); capa.firstElementChild.dataset.fase = f || 1;
    if (CUADRO[n]) { const el = capa.firstElementChild, t0 = performance.now(), espera = 1500, paso = t => { if (el.isConnected && CUADRO[n](el, matchMedia('(prefers-reduced-motion:reduce)').matches ? 1e6 : t - t0 - espera)) requestAnimationFrame(paso); }; requestAnimationFrame(paso); }
  }
  const c = e.cuadro && FOTOS[e.cuadro];
  $('cuadro').innerHTML = c ? `<figure><img src="${RUTA}${GUION.id}/${c.a}" alt="${esc(c.alt || c.t)}"><figcaption><b>${esc(c.t)}</b> ${esc(c.autor)}${c.anio ? `, ${esc(c.anio)}` : ''}</figcaption></figure>` : '';
  escenario.classList.toggle('con-cuadro', !!c);
  const g = $('gente'), antes = (ant?.gente || []).join(), ahora = (e.gente || []).join();
  if (antes !== ahora || !!ant?.versus !== !!e.versus) g.innerHTML = (e.gente || []).map(retrato).join('');
  g.classList.toggle('versus', !!e.versus);
  escenario.classList.toggle('con-gente', escenario.classList.contains('dibujo') && !!e.gente?.length); escenario.classList.toggle('con-lamina', escenario.classList.contains('con-gente') && !!g.querySelector('.lamina')); escenario.style.setProperty('--gw', `${g.childElementCount ? (e.versus || escenario.clientWidth < 620 && escenario.classList.contains('con-gente') ? 1 : g.childElementCount) * (g.firstElementChild.offsetWidth + 16) : 0}px`); escenario.style.setProperty('--gh', `${g.offsetHeight + 16}px`);
  $('fecha').textContent = e.f || '';
  $('fecha').hidden = !e.f;
  $('aclara').textContent = e.nota || ''; $('aclara').hidden = !e.nota;
}

/* ---------- Encuadre: el mapa deja libre lo que tapan la fecha y los retratos ---------- */
function margenes(e) {
  const chico = escenario.clientWidth < 620, g = $('gente'), n = g.childElementCount, perfil = e?.esc?.startsWith('perfil');
  const m = { t: chico ? 48 : 74, b: perfil ? (chico ? 124 : 210) : chico ? 24 : 34, l: chico ? 24 : 40, r: chico ? 56 : 90 };
  mapa.tapar([$('fecha'), $('aclara'), $('capa').querySelector('.esc-perfil'), ...g.children].filter(x => x && x.offsetWidth).map(x => { const o = x.parentNode === g ? g : { offsetLeft: 0, offsetTop: 0 }, X = x.offsetLeft + o.offsetLeft, Y = x.offsetTop + o.offsetTop; return [X - 2, Y - 2, X + x.offsetWidth + 2, Y + x.offsetHeight + 2]; }));
  if (!n) return mapa.margen(m);
  const lado = g.firstElementChild.offsetWidth + (chico ? 18 : 40), ancho = e?.versus ? lado : lado * n;
  mapa.margen({ ...m, b: g.offsetHeight + 26 }, { ...m, l: e?.versus ? lado + 8 : m.l, r: ancho + (chico ? 36 : 60) });
}

/* ---------- Preguntas ---------- */
let pines = [];
function colocarPines() { for (const b of $('pines').children) { const q = mapa.punto(pines[b.dataset.i].p); if (q) b.style.transform = `translate(${q[0]}px,${q[1]}px)`; } }
const LETRAS = 'ABCDEFGH';

function cuerpoPregunta(e) {
  const r = st.resp[e.id || e.t];
  if (e.q === 'orden') {
    const mezcla = e.a.map((_, i) => i).sort((a, b) => (a * 7 + 3) % 5 - (b * 7 + 3) % 5), el = r?.el || [];
    return `<ol class="ordena">${mezcla.map(i => { const n = el.indexOf(i), c = r?.fin ? (n === i ? ' si' : ' no') : ''; return `<li><button type="button" class="alt${c}" data-op="${i}"${r?.fin || n >= 0 ? ' disabled' : ''}><i>${n >= 0 ? n + 1 : ''}</i><span>${esc(e.a[i])}${r?.fin && n !== i ? `<small>Iba en el lugar ${i + 1}</small>` : ''}</span></button></li>`; }).join('')}</ol>
      ${!r?.fin && el.length ? '<button type="button" class="enlace" data-borrar>Empezar de nuevo</button>' : ''}${r?.fin ? veredicto(r.ok, e.e) : ''}`;
  }
  if (e.q === 'clas') {
    const el = r?.el || [], n = el.length;
    const hechas = el.map((g, i) => `<li class="${g === e.a[i].g ? 'si' : 'no'}"><b>${esc(e.a[i].t)}</b> ${g === e.a[i].g ? 'Bien' : 'No'}: ${esc(e.g[e.a[i].g].toLowerCase())}. ${esc(e.a[i].e)}</li>`).reverse().join('');
    return `${n < e.a.length ? `<div class="tarjeta"><small>${n + 1} de ${e.a.length}</small><b>${esc(e.a[n].t)}</b><div class="fila">${e.g.map((t, i) => `<button type="button" class="btn claro" data-op="${i}">${esc(t)}</button>`).join('')}</div></div>` : `<p class="veredicto si"><b>${r.aciertos} de ${e.a.length} bien clasificados</b></p>`}<ul class="hechas" aria-live="polite">${hechas}</ul>`;
  }
  return `<div class="alts" role="group" aria-label="Alternativas">${e.a.map((a, i) => {
    const mia = r?.el === i, d = `<i>${LETRAS[i]}</i><span>${r && (a.ok || mia) && e.q !== 'decide' ? `<strong>${a.ok ? (mia ? 'Correcta, tu respuesta' : 'Correcta') : 'Tu respuesta'}</strong>` : ''}${r || e.q !== 'mapa' ? esc(a.t) : `Punto ${LETRAS[i]}`}${r ? `<small>${esc(a.e)}</small>` : ''}</span>`;
    return r ? `<div class="alt${e.q === 'decide' ? (mia ? ' mia' : '') : a.ok ? ' si' : mia ? ' no' : ''}">${d}</div>` : `<button type="button" class="alt" data-op="${i}">${d}</button>`;
  }).join('')}</div>`;
}
const veredicto = (ok, t) => `<p class="veredicto ${ok ? 'si' : 'no'}" role="status"><b>${ok ? 'Correcto.' : 'No era ese orden.'}</b> ${esc(t)}</p>`;

function responder(e, op) {
  const k = e.id || e.t, r = st.resp[k];
  if (e.q === 'orden') {
    const el = [...(r?.el || []), op], fin = el.length === e.a.length || el.length === e.a.length - 1;
    if (fin && el.length < e.a.length) el.push(e.a.findIndex((_, i) => !el.includes(i)));
    st.resp[k] = { el, fin, ok: fin && el.every((x, i) => x === i) };
  } else if (e.q === 'clas') {
    const el = [...(r?.el || []), op], aciertos = el.filter((g, i) => g === e.a[i].g).length;
    st.resp[k] = { el, aciertos, fin: el.length === e.a.length, ok: el.length === e.a.length && aciertos === el.length };
  } else st.resp[k] = { el: op, fin: true, ok: !!e.a[op].ok };
  pintarPanel(true); pintarPines(e);
  if (st.resp[k].fin) $('siguiente').focus({ preventScroll: true });
  else panel.querySelector('[data-op]:not(:disabled)')?.focus({ preventScroll: true });
}
function pintarPines(e) {
  const r = e.q === 'mapa' && st.resp[e.id]; pines = e.q === 'mapa' ? e.a : [];
  $('pines').innerHTML = pines.map((a, i) => r ? `<span data-i="${i}" class="pin ${a.ok ? 'si' : r.el === i ? 'no' : ''}"><i>${LETRAS[i]}</i><b>${esc(a.t)}</b></span>` : `<button type="button" data-i="${i}" data-op="${i}" class="pin" aria-label="Punto ${LETRAS[i]}"><i>${LETRAS[i]}</i></button>`).join('');
  colocarPines();
}

/* ---------- Panel de lectura ---------- */
const enlaces = l => l.map(n => `<li>${FUENTES[n - 1][1] ? `<a href="${esc(FUENTES[n - 1][1])}" target="_blank" rel="noopener">${esc(FUENTES[n - 1][0])}</a>` : esc(FUENTES[n - 1][0])}</li>`).join('');
const parte = () => GUION.partes[st.p];
const notas = p => { const qs = p.escenas.filter(e => e.q && e.id); return { ok: qs.filter(e => st.resp[e.id]?.ok).length, n: qs.length }; };

function pintarPortada() {
  document.body.style.setProperty('--mar', GUION.partes[0].mar);
  panel.innerHTML = `<div class="hoja-cap portada-cap"><p class="anios">${esc(GUION.a.replace('-', ' a '))}</p><h1${GUION.t.split(" ").some(p => p.length > 12) ? " class=\"largo\"" : ""}>${esc(GUION.t)}</h1><p class="lema">${esc(GUION.lema)}</p>
    <ol class="partes">${GUION.partes.map((p, i) => { const h = guardado.hecho[p.id]; return `<li><button type="button" data-parte="${i}" style="--k:${p.mar};--n:${claro(p.mar) ? '#17181a' : '#fff'}"><i>${i + 1}</i><span><b>${esc(p.t)}</b><small>${esc(p.a.replace('-', ' a '))}. ${esc(p.b)}.</small>${h ? `<em>Terminada: ${h.ok} de ${h.n} correctas</em>` : ''}</span></button></li>`; }).join('')}</ol></div>`;
  $('parte').textContent = ''; $('avance').innerHTML = ''; $('pie').hidden = true; $('escuchar').hidden = true;
}

function pintarPanel(quedarse) {
  const p = parte(), e = p.escenas[st.i], r = st.resp[e.id || e.t], n = notas(p);
  let h = '';
  if (e.q) h = `<p class="tipo">${e.q === 'decide' ? 'Decide tú' : 'Pregunta'}</p><h2 tabindex="-1">${esc(e.t)}</h2><p class="pregunta">${esc(e.p)}</p>${cuerpoPregunta(e)}`;
  else if (e.fin) h = `<p class="tipo">Lo que te llevas</p><h2 tabindex="-1">${esc(e.t)}</h2><ul class="llevas">${e.x.map(t => `<li>${rico(t)}</li>`).join('')}</ul>
    <div class="nota-cap"><b>${n.ok} de ${n.n}</b><span>preguntas correctas en esta parte${p.escenas.some(x => x.q && x.id && !st.resp[x.id]?.fin) ? '. Te quedaron algunas sin responder.' : '.'}</span></div>
    <p class="fila"><a class="btn claro" href="${GUION.practicar}">Practicar con preguntas tipo PAES</a> <button type="button" class="enlace" data-parte="${st.p}">Repetir esta parte</button></p>`;
  else h = `<h2 tabindex="-1">${esc(e.t)}</h2>${e.x.map(t => `<p>${rico(t)}</p>`).join('')}`;
  if (e.c && (!e.q || r?.fin)) h += `<details class="de-donde"><summary>De dónde sale esto</summary><ul>${enlaces(e.c)}</ul></details>`;
  panel.innerHTML = `<div class="hoja-cap${quedarse ? ' quieta' : ''}">${h}</div>`;
  if (!quedarse) panel.scrollTop = 0;
  const ultima = st.i === p.escenas.length - 1, sig = GUION.partes[st.p + 1];
  $('siguiente').textContent = ultima ? (sig ? `Seguir: ${sig.t}` : 'Volver al inicio') : e.q && !r?.fin ? 'Saltar' : 'Siguiente';
  $('siguiente').classList.toggle('claro', !!e.q && !r?.fin);
  $('atras').disabled = false;
  $('avance').innerHTML = p.escenas.map((x, i) => `<button type="button" data-ir="${i}" class="${i < st.i ? 'visto' : ''}${x.q ? ' q' : ''}"${i === st.i ? ' aria-current="step"' : ''} aria-label="${esc(`${i + 1} de ${p.escenas.length}: ${x.t}`)}"><i></i></button>`).join('');
}

/* ---------- Avanzar ---------- */
function mostrar(p, i, foco = true) {
  callar();
  const nuevaParte = p !== st.p, ant = nuevaParte ? null : parte()?.escenas[st.i], atras = !nuevaParte && i < st.i, salto = !nuevaParte && Math.abs(i - st.i) > 1;
  if (nuevaParte) { st.inicio = Date.now(); if (p >= 0) for (const e of GUION.partes[p].escenas) if (e.q) delete st.resp[e.id || e.t]; }
  st.p = p; st.i = i;
  if (p < 0) {
    delete document.body.dataset.tipo; $('partes').hidden = true;
    pintarPortada(); $('capa').innerHTML = $('cuadro').innerHTML = $('gente').innerHTML = $('pines').innerHTML = ''; escenario.className = ''; $('fecha').hidden = $('aclara').hidden = true;
    mapa.color(GUION.partes[0].mar, null); margenes(); mapa.ir(GUION.portada.cam); mapa.ver(GUION.portada.ver, true);
    history.replaceState(null, '', location.pathname + location.search); return;
  }
  const q = parte(), e = q.escenas[i];
  document.body.style.setProperty('--mar', q.mar); document.body.dataset.parte = q.id;
  document.body.classList.toggle('oscuro', !claro(q.mar));
  if (nuevaParte) mapa.color(q.mar, q.tono);
  $('parte').textContent = q.t; $('pie').hidden = false; $('escuchar').hidden = !voz;
  document.body.dataset.tipo = e.q && e.q !== 'mapa' ? 'pregunta' : e.fin ? 'fin' : 'relato'; $('partes').hidden = false;
  dibujarEscena(e, ant); pintarPanel(); pintarPines(e);
  margenes(e);
  if (e.cam) mapa.ir(e.cam);
  mapa.ver(e.ver || [], atras || salto);
  history.replaceState(null, '', `#${q.id}-${i + 1}`);
  if (foco) panel.querySelector('h2')?.focus({ preventScroll: true });
  if (e.fin) terminar(q);
  if (leyendo) hablar();
  // Deja lista la imagen que viene.
  const sig = q.escenas[i + 1]; for (const id of [sig?.cuadro, ...(sig?.gente || [])]) if (FOTOS[id]) new Image().src = `${RUTA}${GUION.id}/${FOTOS[id].a}`;
}
function terminar(p) {
  const qs = p.escenas.filter(e => e.q && e.id && st.resp[e.id]?.fin), n = notas(p);
  guardado.hecho[p.id] = n; anotar();
  if (qs.length) guardarSesion({ id: `${CLAVE}-${p.id}-${st.inicio}`, tipo: 'capsula', titulo: `Cápsula: ${p.t}`, fecha: Date.now(), segundos: Math.round((Date.now() - st.inicio) / 1000), respuestas: qs.map(e => ({ id: e.id, tema: 'chile', unidad: GUION.unidad, letra: LETRAS[st.resp[e.id].el] || 'A', ok: st.resp[e.id].ok })) });
}
const avanzar = () => { const p = parte(); if (!p) return mostrar(0, 0); if (st.i < p.escenas.length - 1) mostrar(st.p, st.i + 1); else mostrar(GUION.partes[st.p + 1] ? st.p + 1 : -1, 0); };
const volver = () => { if (st.p < 0) return; st.i ? mostrar(st.p, st.i - 1) : mostrar(-1, 0); };

/* ---------- Voz ---------- */
let leyendo = false;
function callar() { if (voz) speechSynthesis.cancel(); }
function hablar() {
  callar(); const e = parte()?.escenas[st.i]; if (!e) return;
  const u = new SpeechSynthesisUtterance([e.t, ...(e.x || [e.p])].map(plano).join('. ')), vs = speechSynthesis.getVoices().filter(v => v.lang.startsWith('es'));
  u.lang = 'es-CL'; u.voice = vs.find(v => /CL/.test(v.lang)) || vs.find(v => /MX|US|419|AR/.test(v.lang)) || vs[0] || null; u.rate = .98; speechSynthesis.speak(u);
}

/* ---------- Ventanas ---------- */
function abrir(html) { $('ventana').innerHTML = `<div>${html}<button type="button" class="btn" data-cerrar>Volver a la historia</button></div>`; $('ventana').showModal(); $('ventana').scrollTop = 0; }
const credito = f => f ? `<p class="nota">Imagen: ${esc(f.t)}${f.autor ? `, ${esc(f.autor)}` : ''}${f.anio ? `, ${esc(f.anio)}` : ''}. ${f.lic ? `${esc(f.lic)}. ` : ''}${f.u ? `<a href="${esc(f.u)}" target="_blank" rel="noopener">Ver original</a>` : ''}</p>` : '<p class="nota">No encontramos un retrato que se pueda usar libremente.</p>';
function verPersona(id) {
  const g = GENTE[id];
  abrir(`<div class="persona" style="--k:${BANDOS[g.b]}"><div class="marco">${foto(id)}</div><div><h2>${esc(g.n)}</h2><p class="rol">${esc(g.r)}</p><p>${esc(g.d)}</p>${g.ficha ? `<p><a href="/personajes/#${g.ficha}">Leer su ficha completa</a></p>` : ''}${credito(FOTOS[id])}</div></div>`);
}
function verLamina(id) { const f = FOTOS[id]; abrir(`<figure class="grande"><img src="${RUTA}${GUION.id}/${f.a}" alt="${esc(f.alt || f.t)}"></figure><h2>${esc(f.pie || f.t)}</h2>${credito(f)}`); }
function verGente() {
  const v = new Set(st.p < 0 ? [] : vistos(st.p)), ids = Object.keys(GENTE);
  abrir(`<h2>Personajes de esta historia</h2><p>${v.size ? `Ya conociste a ${v.size} de ${ids.length}.` : `Son ${ids.length}. Los irás conociendo al avanzar.`} El color del marco indica el bando: ${GUION.leyenda.map(([b, t]) => `<b style="color:${BANDOS[b]}">${esc(t)}</b>`).join(', ')}.</p><ul class="album">${ids.map(id => retrato(id, 0).replace('<li ', `<li ${v.has(id) ? '' : 'class="nuevo" '}`)).join('')}</ul>`);
}
function verFuentes() {
  abrir(`<h2>Fuentes y créditos</h2><h3>De dónde sale la historia</h3><ol>${enlaces(FUENTES.map((_, i) => i + 1))}</ol><h3>Imágenes</h3><p>${esc(GUION.imagenes)}</p>${Object.keys(FOTOS).length ? `<ul>${Object.values(FOTOS).map(f => `<li>${f.u ? `<a href="${esc(f.u)}" target="_blank" rel="noopener">${esc(f.t)}</a>` : esc(f.t)}${f.autor ? `, ${esc(f.autor)}` : ''}${f.anio ? `, ${esc(f.anio)}` : ''}. ${esc(f.lic || '')}</li>`).join('')}</ul>` : ''}
    <h3>Mapas</h3><p>Relieve dibujado con datos de elevación de Terrain Tiles (Mapzen, en AWS Open Data), que reúne SRTM, GMTED2010 y ETOPO1, entre otros. Las rutas y las posiciones de las batallas son esquemas aproximados.</p>`);
}

/* ---------- Eventos ---------- */
$('siguiente').onclick = avanzar; $('atras').onclick = volver;
$('ver-gente').onclick = verGente; $('ver-fuentes').onclick = verFuentes; $('inicio').onclick = $('partes').onclick = () => mostrar(-1, 0);
$('escuchar').onclick = () => { leyendo = !leyendo; $('escuchar').setAttribute('aria-pressed', leyendo); leyendo ? hablar() : callar(); };
document.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  if (b.dataset.op !== undefined) responder(parte().escenas[st.i], +b.dataset.op);
  else if (b.dataset.borrar !== undefined) { const e = parte().escenas[st.i]; delete st.resp[e.id]; pintarPanel(true); }
  else if (b.dataset.parte !== undefined) { st.p = -1; mostrar(+b.dataset.parte, 0); }
  else if (b.dataset.ir !== undefined) mostrar(st.p, +b.dataset.ir);
  else if (b.dataset.lamina) verLamina(b.dataset.lamina);
  else if (b.dataset.gente) verPersona(b.dataset.gente);
  else if (b.dataset.cerrar !== undefined) $('ventana').close();
});
$('ventana').addEventListener('click', ev => { if (ev.target === $('ventana')) $('ventana').close(); });
addEventListener('keydown', ev => {
  if ($('ventana').open || ev.altKey || ev.ctrlKey || ev.metaKey) return;
  if (ev.key === 'ArrowRight') { ev.preventDefault(); avanzar(); } else if (ev.key === 'ArrowLeft') { ev.preventDefault(); volver(); }
});
new ResizeObserver(() => {
  const e0 = parte()?.escenas[st.i]; if (e0?.esc?.startsWith('linea')) dibujarEscena(e0, null);
  margenes(parte()?.escenas[st.i]); mapa.medidas(); }).observe(escenario);
addEventListener('pagehide', callar);
document.fonts?.ready.then(mapa.pedir);

mapa.medidas();
const m = location.hash.match(/^#(.+)-(\d+)$/), pi = m ? GUION.partes.findIndex(p => p.id === m[1]) : -1;
mostrar(pi, pi < 0 ? 0 : Math.min(GUION.partes[pi].escenas.length, Math.max(1, +m[2])) - 1, false);
contarEstudio();
