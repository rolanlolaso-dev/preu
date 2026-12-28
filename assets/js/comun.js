// Funciones que comparten todas las páginas: textos, fechas, datos guardados y tiempo de estudio.
export const $ = id => document.getElementById(id);
export const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

export const TEMAS = {
  chile: 'Historia de Chile',
  mundo: 'Historia universal',
  ciudadania: 'Formación ciudadana',
  economia: 'Sistema económico'
};

export function reloj(seg) {
  seg = Math.max(0, Math.round(seg));
  const h = Math.floor(seg / 3600), m = Math.floor(seg / 60) % 60, s = seg % 60, d = n => String(n).padStart(2, '0');
  return h ? `${h}:${d(m)}:${d(s)}` : `${d(m)}:${d(s)}`;
}
export function duracion(seg) {
  const m = Math.round(seg / 60), h = Math.floor(m / 60);
  return seg > 0 && m < 1 ? 'menos de 1 min' : h ? `${h} h${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`;
}
export const dia = (f = new Date()) => `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}-${String(f.getDate()).padStart(2, '0')}`;
export const fechaCorta = f => new Date(f).toLocaleDateString('es-CL', { day: 'numeric', month: 'short', year: 'numeric' });
export const barras = filas => `<ul class="barras">${filas.map(f => `<li${f.k ? ` style="--k:var(--${f.k})"` : ''}><div><span>${esc(f.t)}</span><b>${esc(f.v)}</b></div><i><u style="width:${f.p}%"></u></i></li>`).join('')}</ul>`;

// Los datos viven solo en el navegador del estudiante (localStorage).
// Cuando haya cuentas, basta con reemplazar leer() y guardar() por llamadas al servidor.
const CLAVE = 'preu-historia-v1';
const VACIO = () => ({ sesiones: [], oficiales: [], estudio: {}, ensayo: null, crono: null });
export function leer() {
  try { return { ...VACIO(), ...JSON.parse(localStorage.getItem(CLAVE) || '{}') }; } catch { return VACIO(); }
}
export function guardar(cambio) {
  const d = leer();
  cambio(d);
  try { localStorage.setItem(CLAVE, JSON.stringify(d)); return true; } catch { return false; }
}
export const borrarTodo = () => localStorage.removeItem(CLAVE);

export function guardarSesion(s) {
  return guardar(d => {
    const i = d.sesiones.findIndex(x => x.id === s.id);
    if (i < 0) d.sesiones.push(s); else d.sesiones[i] = s;
    d.sesiones = d.sesiones.slice(-400);
  });
}
export const sumarEstudio = seg => guardar(d => { d.estudio[dia()] = (d.estudio[dia()] || 0) + Math.round(seg); });

// Suma tiempo de estudio mientras la página esté a la vista y haya habido actividad en los últimos 2 minutos.
export function contarEstudio(activo = () => true) {
  const PASO = 5;
  let ultima = Date.now();
  for (const e of ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart']) addEventListener(e, () => { ultima = Date.now(); }, { passive: true, capture: true });
  setInterval(() => { if (!document.hidden && Date.now() - ultima < 120000 && activo()) sumarEstudio(PASO); }, PASO * 1000);
}

// Última respuesta de cada pregunta: true si estuvo bien, false si falló u omitió.
export function ultimas(d = leer()) {
  const r = {};
  for (const s of d.sesiones) for (const x of s.respuestas) r[x.id] = x.ok;
  return r;
}
export function porTema(respuestas) {
  return Object.keys(TEMAS).map(k => {
    const rs = respuestas.filter(r => r.tema === k);
    return { k, t: TEMAS[k], ok: rs.filter(r => r.ok).length, n: rs.length };
  }).filter(x => x.n);
}
