// Revisa los bancos de preguntas antes de publicar. Uso: node herramientas/revisar-preguntas.mjs
import { existsSync, readFileSync } from 'node:fs';

const raiz = new URL('..', import.meta.url);
const leer = r => readFileSync(new URL(r, raiz), 'utf8');
const { UNIVERSAL, CHILE } = new Function(leer('lineas-de-tiempo/datos-universal.js') + leer('lineas-de-tiempo/datos-chile.js') + ';return { UNIVERSAL, CHILE };')();
const hitos = new Set([...CHILE.hitos.map(h => 'chile-' + h.id), ...UNIVERSAL.hitos.map(h => 'universal-' + h.id)]);
const TEMAS = ['chile', 'mundo', 'ciudadania', 'economia'];
const UNIDADES = [
  'Estado, democracia y ciudadanía', 'Institucionalidad democrática en Chile', 'Acceso a la justicia', 'Democracia en la sociedad de la información',
  'Estado-nación en América y Europa, siglo XIX', 'Chile durante el siglo XIX', 'Primera mitad del siglo XX',
  'Segunda mitad del siglo XX y nuevo orden internacional', 'Chile a mediados del siglo XX', 'Dictadura militar y retorno a la democracia',
  'Formación económica: mercado y Estado', 'Modelos de desarrollo y política económica', 'Derechos laborales'
];
const indice = JSON.parse(leer('datos/preguntas/indice.json')), errores = [], vistos = new Set(), cuenta = {};
for (const banco of indice.bancos) {
  const { proceso, titulo, preguntas } = JSON.parse(leer('datos/preguntas/' + banco));
  if (proceso && (!titulo || !existsSync(new URL(`procesos/${proceso}/index.html`, raiz)))) errores.push(`${banco}: falta el título o el proceso "${proceso}" no existe`);
  for (const q of preguntas) {
    const mal = t => errores.push(`${banco}, ${q.id}: ${t}`);
    if (!q.id || vistos.has(q.id)) mal('el id falta o está repetido');
    vistos.add(q.id);
    if (!TEMAS.includes(q.tema)) mal(`tema desconocido "${q.tema}"`);
    if (!UNIDADES.includes(q.unidad)) mal(`unidad desconocida "${q.unidad}"`);
    if (!q.enunciado) mal('falta el enunciado');
    if (q.alternativas?.map(a => a.letra).join('') !== 'ABCD') mal('las alternativas deben ser A, B, C y D');
    if (q.alternativas?.filter(a => a.correcta).length !== 1) mal('debe haber una sola correcta');
    if (q.alternativas?.some(a => !a.texto || !a.explicacion)) mal('hay una alternativa sin texto o sin explicación');
    for (const f of q.fuentes) if (f.tipo === 'tabla' ? !(f.filas?.length > 1) : !f.texto) mal('hay una fuente vacía');
    if (proceso && !q.respaldo?.length) mal('falta el respaldo');
    for (const [t, u] of q.respaldo || []) if (!t || (u && !u.startsWith('https://'))) mal('hay un respaldo mal escrito');
    for (const h of q.hitos || []) if (!hitos.has(h)) mal(`el hito "${h}" no existe`);
    cuenta[q.tema] = (cuenta[q.tema] || 0) + 1;
  }
}
for (const e of indice.ensayos) {
  if (!e.preguntas) { if (!indice.bancos.includes(e.banco)) errores.push(`${e.titulo}: su banco no está en "bancos"`); continue; }
  if (e.preguntas.length !== 65) errores.push(`${e.titulo}: tiene ${e.preguntas.length} preguntas y no 65`);
  if (new Set(e.preguntas).size !== e.preguntas.length) errores.push(`${e.titulo}: repite una pregunta`);
  for (const id of e.preguntas) if (!vistos.has(id)) errores.push(`${e.titulo}: la pregunta "${id}" no existe`);
}
console.log(`${vistos.size} preguntas:`, cuenta);
if (errores.length) { console.error(errores.join('\n')); process.exit(1); }
console.log('Sin errores.');
