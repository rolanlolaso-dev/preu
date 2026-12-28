// Revisa presidentes, personajes y procesos antes de publicar. Uso: node herramientas/revisar-historia.mjs
import { existsSync, readFileSync } from 'node:fs';

const raiz = new URL('..', import.meta.url);
const leer = r => readFileSync(new URL(r, raiz), 'utf8');
const archivos = ['lineas-de-tiempo/datos-chile.js', 'personajes/datos-presidentes.js', 'personajes/datos-personajes.js', 'personajes/datos-vidas.js', 'procesos/datos-procesos.js', 'procesos/datos-temas.js'];
const { CHILE, PRESIDENTES, PERSONAJES, PROCESOS, GOBIERNOS_BREVES, VIDAS, TEMAS } = new Function(archivos.map(leer).join('\n') + ';return { CHILE, PRESIDENTES, PERSONAJES, PROCESOS, GOBIERNOS_BREVES, VIDAS, TEMAS };')();
const errores = [], ids = l => new Set(l.map(x => x.id));
const hitos = ids(CHILE.hitos), presidentes = ids(PRESIDENTES), personajes = ids(PERSONAJES), procesos = ids(PROCESOS);
const revisar = (de, lista, validos, que) => { for (const id of lista) if (!validos.has(id)) errores.push(`${de}: ${que} "${id}" no existe`); };
const fuentes = (de, l) => { if (!l?.length) errores.push(`${de}: faltan fuentes`); for (const f of l || []) if (!f[0] || (f[1] && !f[1].startsWith('https://'))) errores.push(`${de}: fuente mal escrita`); };
// Cada texto debe citar al menos una fuente de su lista, y cada fuente debe estar citada.
const citas = (de, textos, l, citadas = []) => {
  const usadas = new Set(citadas);
  for (const t of textos) {
    const marcas = [...t.matchAll(/\{(\d+(?:,\d+)*)\}/g)].flatMap(m => m[1].split(',').map(Number));
    if (!marcas.length || /[{}]/.test(t.replace(/\{\d+(?:,\d+)*\}/g, ''))) errores.push(`${de}: sin cita o mal escrita en «${t.slice(0, 60)}»`);
    for (const n of marcas) { usadas.add(n); if (!l[n - 1]) errores.push(`${de}: cita la fuente ${n}, que no existe`); }
  }
  l.forEach((f, i) => { if (!usadas.has(i + 1)) errores.push(`${de}: nadie cita «${f[0]}»`); });
};

if (presidentes.size + personajes.size !== new Set([...presidentes, ...personajes]).size || presidentes.size !== PRESIDENTES.length || personajes.size !== PERSONAJES.length) errores.push('Hay ids de personas repetidos');
for (const x of [...PRESIDENTES, ...PERSONAJES]) {
  for (const k of ['n', 'c', 'v', 'r', 'q', 'p']) if (!x[k]) errores.push(`${x.id}: falta "${k}"`);
  if (!x.h?.length) errores.push(`${x.id}: faltan hechos`);
  x.h.forEach((h, i) => { if (i && h[0] < x.h[i - 1][0]) errores.push(`${x.id}: los hechos no están en orden (${h[0]})`); });
  revisar(x.id, x.h.map(h => h[2]).filter(Boolean), hitos, 'el hito');
  fuentes(x.id, x.s);
  citas(x.id, [...x.h.map(h => h[1]), ...(x.l || []).map(l => l[2]), x.q], x.s, x.m ? [1] : []); // la ficha cita la fuente 1 junto a las fechas del mandato
}
for (const x of PRESIDENTES) for (const [a, z] of x.m) if (!/^\d{4}-\d\d-\d\d$/.test(a) || (z && z <= a)) errores.push(`${x.id}: mandato mal escrito`);
for (const x of PERSONAJES) { revisar(x.id, x.pr, presidentes, 'el presidente'); revisar(x.id, x.e, procesos, 'el proceso'); }
for (const g of GOBIERNOS_BREVES) { if (g[1] <= g[0]) errores.push(`${g[2]}: fechas al revés`); if (g[3]) revisar(g[2], [g[3]], personajes, 'el personaje'); }
for (const x of PROCESOS) {
  revisar(x.id, x.pr, new Set([...presidentes, ...personajes]), 'quien gobernó'); revisar(x.id, x.hi, hitos, 'el hito'); fuentes(x.id, x.fu);
  citas(x.id, [...x.s.flatMap(([, l]) => l), x.f], x.fu);
  if (!existsSync(new URL(`procesos/${x.id}/index.html`, raiz))) errores.push(`${x.id}: falta su página`);
}
const personas = new Set([...presidentes, ...personajes]);
if (ids(TEMAS).size !== TEMAS.length) errores.push('Hay ids de temas repetidos');
for (const x of TEMAS) {
  revisar(x.id, [x.pr], procesos, 'el proceso'); revisar(x.id, x.g, personas, 'la persona'); fuentes(x.id, x.fu); citas(`tema ${x.id}`, x.l, x.fu);
}
for (const [id, x] of Object.entries(VIDAS)) { revisar('Vidas', [id], personas, 'la persona'); fuentes(`vida ${id}`, x.fu); citas(`vida ${id}`, x.l.flatMap(([, l]) => l), x.fu); }
for (const x of PERSONAJES) if (!VIDAS[x.id]) errores.push(`${x.id}: falta su historia`);
if (PROCESOS.length !== CHILE.periodos.length) errores.push('Los procesos no calzan con los períodos de la línea de tiempo');
for (const h of CHILE.hitos) if (!PROCESOS.some(p => p.hi.includes(h.id))) errores.push(`${h.id}: este hito no está en ningún proceso`);
for (const x of PRESIDENTES) if (!PROCESOS.some(p => p.pr.includes(x.id))) errores.push(`${x.id}: no está en ningún proceso`);
console.log(`${PRESIDENTES.length} presidentes, ${PERSONAJES.length} personajes, ${PROCESOS.length} procesos, ${TEMAS.length} temas, ${Object.keys(VIDAS).length} historias.`);
if (errores.length) { console.error(errores.join('\n')); process.exit(1); }
console.log('Sin errores.');
