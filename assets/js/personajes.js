import { $, esc, contarEstudio } from './comun.js';
import { mandatos, mandatosLargos, aniosProceso, persona, hito, fuentes, cita, sinCitas, enlacesPersonas, enlacesTemas } from './historia.js';

const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const main = document.getElementById('contenido');
const titulo = document.title;
const procesosDe = p => PROCESOS.filter(x => p.m ? x.pr.includes(p.id) : p.e.includes(x.id));
for (const p of [...PRESIDENTES, ...PERSONAJES]) p.busca = norm(sinCitas([p.n, p.pt, p.o, p.r, p.q, ...p.h.map(h => h[1]), ...(p.l || []).flat(), ...(VIDAS[p.id]?.l || []).flat(2)].join(' ')));
const st = { q: '', tipo: 'todos' };

const tarjeta = p => `<li><a href="#${p.id}"><b>${esc(p.n)}</b><span>${p.m ? mandatos(p) : esc(p.o)}</span></a></li>`;

function resultados() {
  const ok = p => norm(st.q).split(/\s+/).every(w => p.busca.includes(w));
  // Cada persona aparece una sola vez: en el proceso donde empezó a actuar.
  const pres = st.tipo === 'personajes' ? [] : PRESIDENTES.filter(ok), otros = st.tipo === 'presidentes' ? [] : PERSONAJES.filter(ok);
  const inicio = p => p.m ? PROCESOS.findLastIndex(x => +p.m[0][0].slice(0, 4) >= x.a && x.pr.includes(p.id)) : PROCESOS.findIndex(x => x.id === p.e[0]);
  const total = pres.length + otros.length;
  $('cuenta').textContent = total === 1 ? '1 ficha' : `${total} fichas`;
  $('fichas').innerHTML = total ? PROCESOS.map((x, i) => {
    const a = pres.filter(p => inicio(p) === i), b = otros.filter(p => inicio(p) === i);
    if (!a.length && !b.length) return '';
    return `<section class="tramo"><div><h2>${esc(x.t)}</h2><p>${aniosProceso(x)}</p><a href="/procesos/${x.id}/">Qué pasó en este período</a></div><div>
      ${a.length ? `<h3>Presidentes</h3><ul class="gente">${a.map(tarjeta).join('')}</ul>` : ''}
      ${b.length ? `<h3>Otros personajes</h3><ul class="gente">${b.map(tarjeta).join('')}</ul>` : ''}</div></section>`;
  }).join('') : '<div class="vacio"><p>No hay fichas con esa búsqueda. Prueba con un apellido, una ley o un año.</p></div>';
}

function indice() {
  document.title = titulo;
  main.innerHTML = `<section class="banda rosa"><div class="in">
    <h1>Presidentes y personajes</h1>
    <p class="entrada">Qué hizo cada uno, qué leyes dejó y por qué importa para la PAES. Cada ficha se conecta con la línea de tiempo.</p>
    <div class="campos buscar"><label>Buscar<input id="q" type="search" placeholder="Ej.: Balmaceda, CORFO, voto femenino" value="${esc(st.q)}"></label></div>
    <div class="opciones" role="group" aria-label="Mostrar">${[['todos', 'Todos'], ['presidentes', 'Presidentes'], ['personajes', 'Otros personajes']].map(([k, t]) => `<label class="op" style="--k:var(--chile)"><input type="radio" name="tipo" value="${k}"${st.tipo === k ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>
  </div></section><section class="banda"><div class="in"><p class="nota" id="cuenta" aria-live="polite"></p><div id="fichas"></div></div></section>`;
  $('q').addEventListener('input', e => { st.q = e.target.value; resultados(); });
  main.querySelector('.opciones').addEventListener('change', e => { st.tipo = e.target.value; resultados(); });
  resultados();
}

function ficha(p) {
  document.title = `${p.n} | ${titulo}`;
  const grupo = p.m ? PRESIDENTES : PERSONAJES, i = grupo.indexOf(p), ant = grupo[i - 1], sig = grupo[i + 1];
  const relacionados = p.m ? PERSONAJES.filter(x => x.pr.includes(p.id)) : p.pr.map(persona);
  const vida = VIDAS[p.id], temas = TEMAS.filter(t => t.g.includes(p.id));
  main.innerHTML = `<section class="banda rosa cabeza"><div class="in">
    <p><a href="#">Todas las fichas</a></p>
    <h1>${esc(p.n)}</h1>
    <dl class="datos">${p.m ? `<div><dt>Gobierno</dt><dd>${cita(`${mandatosLargos(p)}{1}`, p.s)}</dd></div><div><dt>Sector</dt><dd>${esc(p.pt)}</dd></div>` : `<div><dt>Quién fue</dt><dd>${esc(p.o)}</dd></div>`}<div><dt>Vida</dt><dd>${esc(p.v)}</dd></div></dl>
    <p class="entrada">${esc(p.r)}</p>
    ${vida ? '<p><a class="btn" href="#historia" data-ir="historia">Leer su historia</a></p>' : ''}
  </div></section>
  <section class="banda"><div class="in ficha-cuerpo">
    <div>
      <h2>${p.m ? 'Principales hitos' : 'Qué hizo'}</h2>
      <ol class="hechos">${p.h.map(([a, t, id]) => `<li><b>${a}</b><div><p>${cita(t, p.s)}</p>${id ? `<a href="/lineas-de-tiempo/#chile-${id}">${esc(hito(id).t)} en la línea de tiempo</a>` : ''}</div></li>`).join('')}</ol>
      ${p.l?.length ? `<h2>Leyes y normas</h2><dl class="leyes">${p.l.map(([a, n, t]) => `<div><dt><span>${a}</span> ${esc(n)}</dt><dd>${cita(t, p.s)}</dd></div>`).join('')}</dl>` : ''}
    </div>
    <div>
      <h2>${p.m ? 'Para entender su gobierno' : 'Por qué importa'}</h2><p>${cita(p.q, p.s)}</p>
      <div class="aviso"><h3>Para la PAES</h3><p>${esc(p.p)}</p></div>
      <h3>${procesosDe(p).length > 1 ? 'Sus procesos' : 'Su proceso'}</h3><ul class="gente">${procesosDe(p).map(x => `<li><a href="/procesos/${x.id}/"><b>${esc(x.t)}</b><span>${aniosProceso(x)}</span></a></li>`).join('')}</ul>
      ${relacionados.length ? `<h3>${p.m ? 'Personajes relacionados' : 'Presidentes relacionados'}</h3>${enlacesPersonas(relacionados)}` : ''}
      ${temas.length ? `<h3>Para profundizar</h3>${enlacesTemas(temas)}` : ''}
      <h3>Fuentes</h3>${fuentes(p.s)}
    </div>
  </div></section>
  ${vida ? `<section class="banda rosa" id="historia" tabindex="-1"><div class="in relato vida"><h2>Su historia</h2>${vida.l.map(([t, l]) => `<h3>${esc(t)}</h3>${l.map(x => `<p>${cita(x, vida.fu, 'v')}</p>`).join('')}`).join('')}
    <h3>Fuentes de esta historia</h3>${fuentes(vida.fu, 'v')}</div></section>` : ''}
  <nav class="in vecinos" aria-label="Más fichas">${ant ? `<a href="#${ant.id}"><small>Anterior</small>${esc(ant.n)}</a>` : '<span></span>'}${sig ? `<a href="#${sig.id}"><small>Siguiente</small>${esc(sig.n)}</a>` : ''}</nav>`;
}

function ruta(e) {
  const p = persona(location.hash.slice(1));
  if (p) ficha(p); else indice();
  if (p || e) scrollTo({ top: 0, behavior: 'instant' });
}
addEventListener('hashchange', ruta);
ruta();
contarEstudio();
