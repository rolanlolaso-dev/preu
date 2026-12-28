// Piezas comunes de Presidentes y personajes, y Procesos. Los datos llegan como variables globales de los datos-*.js.
import { esc } from './comun.js';

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
export const fecha = f => { const [a, m, d] = f.split('-').map(Number); return `${d === 1 ? '1º' : d} de ${MESES[m - 1]} de ${a}`; };
const tramo = ([a, z]) => { const x = a.slice(0, 4), y = z?.slice(0, 4); return !z ? `desde ${x}` : x === y ? x : `${x}–${y}`; };
const enumerar = (l, sep) => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(sep)} y ${l.at(-1)}`;
// Un regreso al cargo en el mismo año en que se dejó no se muestra aparte.
export const mandatos = p => enumerar(p.m.filter(([a, z], i) => !i || (z || '9').slice(0, 4) !== p.m[i - 1][1].slice(0, 4)).map(tramo), ', ');
export const mandatosLargos = p => p.mt || p.m.map(([a, z]) => z ? `${fecha(a)} al ${fecha(z)}` : `desde el ${fecha(a)}`).join('; ');
export const aniosProceso = p => p.z ? `${p.a}–${p.z}` : `Desde ${p.a}`;
export const persona = id => PRESIDENTES.find(p => p.id === id) || PERSONAJES.find(p => p.id === id);
export const hito = id => CHILE.hitos.find(h => h.id === id);
export const lista = l => `<ul>${l.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
// «{1,3}» dentro de un texto cita las fuentes 1 y 3 de su propia lista. `clave` distingue las listas que comparten página.
const MARCA = /\{(\d+(?:,\d+)*)\}/g;
export const sinCitas = t => t.replace(MARCA, '');
export const cita = (t, l, clave = 'f') => esc(t).replace(/(\S*)\{(\d+(?:,\d+)*)\}/g, (_, palabra, n) => `<span class="junto">${palabra}<sup class="cita">${n.split(',').map(i => `<a href="#${clave}-${i}" data-ir="${clave}-${i}" title="${esc(l[i - 1][0])}" aria-label="Fuente ${i}">${i}</a>`).join(' ')}</sup></span>`);
export const fuentes = (l, clave = 'f') => `<ol class="fuentes">${l.map(([t, u], i) => `<li id="${clave}-${i + 1}" tabindex="-1">${u ? `<a href="${esc(u)}">${esc(t)}</a>` : esc(t)}</li>`).join('')}</ol>`;
export const enlacesTemas = l => `<ul class="ahondar">${l.map(t => `<li><a href="/procesos/${t.pr}/#${t.id}"><b>${esc(t.t)}</b><span>${esc(t.b)}</span></a></li>`).join('')}</ul>`;
// En las fichas el # de la dirección indica la persona: estos enlaces se mueven dentro de la página sin cambiarlo.
document.addEventListener('click', e => {
  const a = e.target.closest('[data-ir]');
  if (!a) return;
  e.preventDefault();
  const d = document.getElementById(a.dataset.ir);
  d.scrollIntoView({ block: d.matches('li') ? 'center' : 'start' });
  d.focus({ preventScroll: true });
});
export const enlacesPersonas = l => `<ul class="gente">${l.map(p => `<li><a href="/personajes/#${p.id}"><b>${esc(p.n)}</b><span>${p.m ? mandatos(p) : esc(p.o)}</span></a></li>`).join('')}</ul>`;
export const enlacesHitos = l => `<ul class="hitos" style="--k:var(--chile)">${l.map(h => `<li><a href="/lineas-de-tiempo/#chile-${h.id}"><b>${h.a}</b> ${esc(h.t)}</a></li>`).join('')}</ul>`;
