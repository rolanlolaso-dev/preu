// Revisa las fichas de historiadores antes de publicar. Uso: node herramientas/revisar-historiadores.mjs
import { readFileSync } from 'node:fs';

const raiz = new URL('..', import.meta.url);
const leer = r => readFileSync(new URL(r, raiz), 'utf8');
const { PROCESOS, TEMAS, AUTORES, CORRIENTES, FUENTES_CORRIENTES, MIRADAS } = new Function(['personajes/datos-presidentes.js', 'procesos/datos-procesos.js', 'procesos/datos-temas.js', 'historiadores/datos-historiadores.js'].map(leer).join('\n') + ';return { PROCESOS, TEMAS, AUTORES, CORRIENTES, FUENTES_CORRIENTES, MIRADAS };')();
const NOMBRES = new Function(leer('assets/js/autores.js').match(/export const (NOMBRES = \{[\s\S]*?\n\});/)[1].replace('NOMBRES =', 'return'))();
const errores = [], ids = l => new Set(l.map(x => x.id));
const autores = ids(AUTORES), procesos = ids(PROCESOS), temas = ids(TEMAS), corrientes = ids(CORRIENTES);
const revisar = (de, l, validos, que) => { for (const id of l) if (!validos.has(id)) errores.push(`${de}: ${que} "${id}" no existe`); };
const citas = (de, textos, l) => {
  const usadas = new Set();
  for (const f of l) if (!f[0] || (f[1] && !f[1].startsWith('https://'))) errores.push(`${de}: fuente mal escrita`);
  for (const t of textos) {
    const n = [...t.matchAll(/\{(\d+(?:,\d+)*)\}/g)].flatMap(m => m[1].split(',').map(Number));
    if (!n.length || /[{}]/.test(t.replace(/\{\d+(?:,\d+)*\}/g, ''))) errores.push(`${de}: sin cita o mal escrita en «${t.slice(0, 60)}»`);
    for (const i of n) { usadas.add(i); if (!l[i - 1]) errores.push(`${de}: cita la fuente ${i}, que no existe`); }
  }
  l.forEach((f, i) => { if (!usadas.has(i + 1)) errores.push(`${de}: nadie cita «${f[0]}»`); });
};
if (autores.size !== AUTORES.length) errores.push('Hay ids repetidos');
for (const a of AUTORES) {
  for (const k of ['n', 'v', 'o', 'r', 'p']) if (!a[k]) errores.push(`${a.id}: falta "${k}"`);
  revisar(a.id, [a.co], corrientes, 'la corriente'); revisar(a.id, a.pr, procesos, 'el proceso'); revisar(a.id, a.g, temas, 'el tema');
  citas(a.id, [...a.b, ...a.i, ...a.cr], a.s);
  for (const t of [a.r, a.p, ...a.cl.flat(), ...a.ob.flat().map(String)]) if (/[{}]/.test(t)) errores.push(`${a.id}: cita en un campo que no las muestra`);
  a.ob.forEach((o, i) => { if (i && o[0] < a.ob[i - 1][0]) errores.push(`${a.id}: las obras no están en orden (${o[0]})`); });
  if (!NOMBRES[a.id]) errores.push(`${a.id}: falta en assets/js/autores.js`);
}
revisar('autores.js', Object.keys(NOMBRES), autores, 'el autor');
citas('corrientes', CORRIENTES.map(c => c.r), FUENTES_CORRIENTES);
for (const c of CORRIENTES) if (!AUTORES.some(a => a.co === c.id)) errores.push(`${c.id}: corriente sin autores`);
for (const m of MIRADAS) { revisar(m.id, m.l.map(x => x[0]), autores, 'el autor'); revisar(m.id, [m.pr], procesos, 'el proceso'); citas(m.id, m.l.map(x => x[1]), m.s); }
console.log(`${AUTORES.length} fichas, ${CORRIENTES.length} corrientes, ${MIRADAS.length} comparaciones.`);
if (errores.length) { console.error(errores.join('\n')); process.exit(1); }
console.log('Sin errores.');
