// Carga los bancos de preguntas, dibuja una pregunta y dibuja los resultados.
import { esc, pct, TEMAS, porTema, barras, duracion } from './comun.js';
import { enlacesAutores } from './autores.js';

const RUTA = '/datos/preguntas/';
const json = async u => { const r = await fetch(u); if (!r.ok) throw new Error(`${u}: ${r.status}`); return r.json(); };
export async function cargar() {
  const indice = await json(RUTA + 'indice.json');
  const bancos = await Promise.all(indice.bancos.map(b => json(RUTA + b)));
  // Los bancos de un proceso histórico marcan sus preguntas para poder practicarlo por separado.
  for (const b of bancos) if (b.proceso) for (const q of b.preguntas) q.proceso = b.proceso;
  const todas = bancos.flatMap(b => b.preguntas), porId = new Map(todas.map(q => [q.id, q]));
  // Un ensayo es un banco completo (banco) o una lista de ids tomados de cualquier banco (preguntas).
  const deEnsayo = e => e.preguntas ? e.preguntas.map(id => porId.get(id)) : bancos[indice.bancos.indexOf(e.banco)].preguntas;
  return { todas, procesos: bancos.filter(b => b.proceso).map(b => ({ id: b.proceso, t: b.titulo })), ensayos: indice.ensayos.map(e => ({ ...e, preguntas: deEnsayo(e) })) };
}
export const errorCarga = el => { el.innerHTML = '<div class="aviso"><h3>No se pudieron cargar las preguntas</h3><p>Revisa tu conexión y vuelve a cargar la página.</p></div>'; };

const clave = q => q.alternativas.find(a => a.correcta).letra;
export const evaluar = (q, letra) => ({ id: q.id, tema: q.tema, unidad: q.unidad, letra: letra || null, ok: letra === clave(q) });

// ayuda: enlaza a la ficha del historiador citado. En el ensayo con reloj se apaga hasta terminar.
function fuente(f, ayuda) {
  const cuerpo = f.tipo === 'tabla'
    ? `<div class="tabla"><table><thead><tr>${f.filas[0].map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${f.filas.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
    : `<p>${esc(f.texto)}</p>`;
  return `<figure class="fuente">${cuerpo}${f.referencia ? `<figcaption>${esc(f.referencia)}${ayuda ? enlacesAutores([f.referencia]) : ''}</figcaption>` : ''}</figure>`;
}
const respaldo = l => `<div class="respaldo"><b>De dónde sale</b><ul>${l.map(([t, u]) => `<li>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>` : esc(t)}</li>`).join('')}</ul></div>`;
// revelada: muestra la clave, la explicación de cada alternativa y las fuentes que la respaldan.
export function dibujarPregunta(q, letra, revelada, ayuda = true) {
  return q.fuentes.map(f => fuente(f, ayuda)).join('') + `<p class="enunciado">${esc(q.enunciado)}</p><div class="alts" role="group" aria-label="Alternativas">` +
    q.alternativas.map(a => {
      const mia = a.letra === letra, nota = !revelada ? '' : a.correcta ? (mia ? 'Correcta, tu respuesta' : 'Correcta') : mia ? 'Tu respuesta' : '';
      const dentro = `<i>${a.letra}</i><span>${nota ? `<strong>${nota}</strong>` : ''}${esc(a.texto)}${revelada ? `<small>${esc(a.explicacion)}</small>` : ''}</span>`;
      return revelada
        ? `<div class="alt${a.correcta ? ' si' : mia ? ' no' : ''}">${dentro}</div>`
        : `<button type="button" class="alt" data-letra="${a.letra}" aria-pressed="${mia}">${dentro}</button>`;
    }).join('') + '</div>' + (revelada && q.respaldo ? respaldo(q.respaldo) : '');
}

// Los hitos salen de los mismos datos que usan las líneas de tiempo.
function hitos(qs) {
  const veces = {};
  for (const q of qs) for (const h of q.hitos || []) veces[h] = (veces[h] || 0) + 1;
  return Object.keys(veces).sort((a, b) => veces[b] - veces[a]).slice(0, 8).flatMap(ref => {
    const [, linea, id] = ref.match(/^(chile|universal)-(.+)$/);
    const h = (linea === 'chile' ? CHILE : UNIVERSAL).hitos.find(x => x.id === id);
    return h ? [{ ref, a: h.a, t: h.t, k: linea === 'chile' ? 'chile' : 'mundo' }] : [];
  }).sort((x, y) => x.a - y.a);
}
export function dibujarResultado(preguntas, respuestas, segundos) {
  const ok = respuestas.filter(r => r.ok).length, om = respuestas.filter(r => !r.letra).length;
  const malas = preguntas.filter((q, i) => !respuestas[i].ok), hs = hitos(malas);
  const temas = porTema(respuestas).sort((a, b) => a.ok / a.n - b.ok / b.n);
  return `<div class="cifras"><div><b>${ok} de ${respuestas.length}</b>correctas</div><div><b>${pct(ok, respuestas.length)} %</b>de acierto</div><div><b>${esc(duracion(segundos))}</b>de trabajo</div>${om ? `<div><b>${om}</b>sin responder</div>` : ''}</div>
<section class="sec"><h2>Tu resultado por tema</h2>${barras(temas.map(t => ({ k: t.k, t: t.t, v: `${t.ok} de ${t.n}`, p: pct(t.ok, t.n) })))}</section>
${hs.length ? `<section class="sec"><h2>Repasa estos hitos</h2><p>Están relacionados con las preguntas que fallaste u omitiste.</p><ul class="hitos">${hs.map(h => `<li><a style="--k:var(--${h.k})" href="/lineas-de-tiempo/#${h.ref}"><b>${h.a}</b> ${esc(h.t)}</a></li>`).join('')}</ul></section>` : ''}
<section class="sec"><h2>Revisa cada pregunta</h2>${preguntas.map((q, i) => {
    const r = respuestas[i], [c, t] = r.ok ? ['si', 'Correcta'] : r.letra ? ['no', 'Incorrecta'] : ['om', 'Omitida'];
    return `<details class="rev"><summary><b class="${c}">${i + 1}. ${t}</b><span>${esc(q.enunciado.length > 120 ? q.enunciado.slice(0, 117).trimEnd() + '…' : q.enunciado)}</span></summary><div><p class="tema" style="--k:var(--${q.tema})">${TEMAS[q.tema]} · ${esc(q.unidad)}</p>${dibujarPregunta(q, r.letra, true)}</div></details>`;
  }).join('')}</section>`;
}
