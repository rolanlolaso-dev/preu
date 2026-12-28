// Revisa que cada hito de las líneas de tiempo tenga sus fuentes. Uso: node herramientas/revisar-hitos.mjs
import { readFileSync } from 'node:fs';

const leer = r => readFileSync(new URL('../lineas-de-tiempo/' + r, import.meta.url), 'utf8');
const { UNIVERSAL, CHILE } = new Function(leer('datos-universal.js') + leer('datos-chile.js') + ';return { UNIVERSAL, CHILE };')();
const universales = new Set(UNIVERSAL.hitos.map(h => h.id)), errores = [], pendientes = [];
for (const L of [UNIVERSAL, CHILE]) {
  const vistos = new Set();
  for (const h of L.hitos) {
    const mal = t => errores.push(`${L.nombre}, ${h.id}: ${t}`);
    if (vistos.has(h.id)) mal('el id está repetido');
    vistos.add(h.id);
    for (const k of ['a', 'f', 't', 'k', 'u', 'r', 'c', 'q', 'p']) if (!h[k]?.toString()) mal(`falta "${k}"`);
    if (!h.fu?.length) mal('faltan las fuentes');
    for (const f of h.fu || []) if (!Array.isArray(f) || !f[0] || (f[1] && !f[1].startsWith('https://'))) mal(`fuente mal escrita: ${f}`);
    for (const x of h.x || []) if (!universales.has(x)) mal(`el hito universal "${x}" no existe`);
    if (h.nc) pendientes.push(`${L.nombre}, ${h.id}: ${h.nc}`);
  }
  console.log(`${L.nombre}: ${L.hitos.length} hitos.`);
}
if (pendientes.length) console.log('Datos marcados sin confirmar:\n' + pendientes.join('\n'));
if (errores.length) { console.error(errores.join('\n')); process.exit(1); }
console.log('Sin errores.');
