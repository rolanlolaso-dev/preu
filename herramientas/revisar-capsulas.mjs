// Revisa que las cápsulas no apunten a mapas, personajes, fuentes, escenas o imágenes que no existen.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const raiz = new URL('..', import.meta.url).pathname, errores = [], leer = f => readFileSync(raiz + f, 'utf8');
const escenas = new Set([...leer('assets/js/capsula-escenas.js').matchAll(/^ {2}(\w+): /gm)].map(m => m[1]));
const fichas = new Set([...leer('personajes/datos-personajes.js').matchAll(/id: '([\w-]+)'/g), ...leer('personajes/datos-presidentes.js').matchAll(/id: '([\w-]+)'/g)].map(m => m[1]));
const ids = new Set();
for (const c of readdirSync(raiz + 'capsulas')) {
  const ctx = { window: {} }; vm.createContext(ctx);
  vm.runInContext(`${leer(`capsulas/${c}/guion.js`)}\n${leer(`capsulas/${c}/imagenes.js`)}\n;globalThis.R = { GUION, MAPA, GENTE, FUENTES, IMAGENES: window.IMAGENES };`, ctx);
  const { GUION, MAPA, GENTE, FUENTES, IMAGENES } = ctx.R, mal = (d, t) => errores.push(`${c} ${d}: ${t}`), usadas = new Set(), vistos = new Set();
  let n = 0, pr = 0;
  for (const p of GUION.partes) p.escenas.forEach((e, i) => {
    const d = `${p.id}-${i + 1}`; n++;
    for (const v of [...(e.ver || []), ...(e.mas || [])]) if (!MAPA[v.split(':')[0]]) mal(d, `falta «${v}» en MAPA`);
    for (const g of e.gente || []) { vistos.add(g); if (!GENTE[g]) mal(d, `falta el personaje «${g}»`); }
    for (const f of e.c || []) { usadas.add(f); if (!FUENTES[f - 1]) mal(d, `no existe la fuente ${f}`); }
    if (!e.c?.length && !e.fin && e.q !== 'decide') mal(d, 'sin fuente');
    if (e.esc && !escenas.has(e.esc.split(':')[0]) && !GUION.escenas?.[e.esc.split(':')[0]]) mal(d, `no existe la escena «${e.esc}»`);
    if (!e.q && (e.x || []).join(' ').length > 420) mal(d, `texto largo: ${e.x.join(' ').length} caracteres`);
    if (e.q) {
      pr++;
      if (e.id) { if (ids.has(e.id)) mal(d, `id repetido ${e.id}`); ids.add(e.id); } else if (e.q !== 'decide') mal(d, 'pregunta sin id');
      if ((e.q === 'alt' || e.q === 'mapa') && (e.a.filter(a => a.ok).length !== 1 || e.a.length !== 4 || e.a.some(a => !a.e))) mal(d, 'debe tener 4 alternativas explicadas y una correcta');
    }
  });
  for (const [k, g] of Object.entries(GENTE)) { if (!vistos.has(k)) mal(k, 'personaje que nunca aparece'); if (g.ficha && !fichas.has(g.ficha)) mal(k, `no existe la ficha «${g.ficha}»`); }
  FUENTES.forEach((f, i) => { if (!usadas.has(i + 1)) mal('fuentes', `nadie usa la ${i + 1}: ${f[0]}`); });
  for (const [k, f] of Object.entries(IMAGENES)) { if (!existsSync(`${raiz}assets/capsulas/${c}/${f.a}`)) mal(k, `falta el archivo ${f.a}`); if (!f.t || !f.lic || !f.u) mal(k, 'imagen sin título, licencia o enlace'); }
  const sin = Object.keys(GENTE).filter(k => !IMAGENES[k]);
  console.log(`${c}: ${n} pantallas, ${pr} preguntas, ${Object.keys(IMAGENES).length} imágenes${sin.length ? `, sin retrato: ${sin.join(', ')}` : ''}.`);
}
if (errores.length) { console.log(errores.join('\n')); process.exit(1); }
console.log('Sin errores.');
