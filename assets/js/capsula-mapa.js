// Mapa animado de las cápsulas: un solo mundo con relieve real y una cámara que viaja por él.
// Cada elemento declara qué es (k) y dónde está (p, en [longitud, latitud]); la cápsula solo dice cuáles se ven.
const TAU = Math.PI * 2;
const mx = lon => (lon + 180) / 360;
const my = lat => { const s = Math.sin(lat * Math.PI / 180); return .5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI); };
const mundo = ([lon, lat]) => [mx(lon), my(lat)];
const suave = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
const azar = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

const CAPAS = [
  ['planeta', 0.00024414, 0.12744141, 0.99951172, 0.70947266],
  ['mundo', .16101074, .30114746, .62768555, .69616699],
  ['norte', .28277588, .53131104, .3171997, .58294678],
  ['austral', .2861023, .61639404, .32775879, .68957519],
  ['chile', .28471375, .57606506, .31666565, .63482667],
  ['centro', .29916382, .59292221, .31027603, .60457993],
  ['araucania', .29277039, .60868835, .30444336, .62287140],
  ['lima', .28499985, .53301048, .28722191, .53499985],
  ['chacabuco', .30327749, .59680271, .3039999, .59746504],
  ['santiago', .30291653, .59829521, .30422211, .59932709]
];
export const BANDOS = { pat: '#d41c4e', rea: '#17181c', neu: '#5a4a66', fra: '#1d3fbb' };

// Curva suave que pasa por todos los puntos.
function curva(pts) {
  const P = pts.map(mundo);
  if (P.length < 3) return P;
  const r = [];
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c;
    for (let j = 0; j < 14; j++) {
      const t = j / 14, t2 = t * t, t3 = t2 * t;
      r.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3)));
    }
  }
  r.push(P.at(-1));
  return r;
}
function medir(L) { const d = [0]; for (let i = 1; i < L.length; i++) d.push(d[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); return d; }
function enLinea(L, D, f) {
  if (L.length < 2) return [...L[0], 1];
  const x = D.at(-1) * Math.min(1, Math.max(0, f)); let i = 1;
  while (i < D.length - 1 && D[i] < x) i++;
  const t = D[i] === D[i - 1] ? 1 : (x - D[i - 1]) / (D[i] - D[i - 1]);
  return [L[i - 1][0] + (L[i][0] - L[i - 1][0]) * t, L[i - 1][1] + (L[i][1] - L[i - 1][1]) * t, i];
}

export function crearMapa(lienzo, ELEMENTOS, base, alPintar = () => {}, capas = ['chile', 'centro']) {
  const g = lienzo.getContext('2d'), quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const fotos = CAPAS.filter(([n]) => n === 'planeta' || n === 'mundo' || capas.includes(n)).map(([n, ...c]) => { const i = new Image(); i.src = `${base}${n}.webp`; i.onload = () => pedir(); return { n, i, c }; });
  let W = 1, H = 1, K = 1, dpr = 1, margenes = [{ l: 0, t: 0, r: 0, b: 0 }], caja = [-76, -44, -66, -26], cam = null, viaje = null, tinte = null, mar = '#ffcb2e', marDesde = mar, marT = 0, pend = 0;
  const vivos = new Map(); // id -> { e, t0, sale, fase, desde }

  // Cámara: centro (x, y) y ancho visible (w), en unidades del mundo.
  function encuadre(c) {
    const [x0, y1] = mundo([c[0], c[1]]), [x1, y0] = mundo([c[2], c[3]]);
    // De los márgenes posibles se queda con el que deja el mapa más grande.
    const { m, aw, ah, s } = margenes.map(m => { const aw = Math.max(60, W - m.l - m.r), ah = Math.max(60, H - m.t - m.b); return { m, aw, ah, s: Math.min(aw / (x1 - x0), ah / (y1 - y0)) }; }).reduce((a, b) => b.s > a.s * 1.02 ? b : a);
    const w = W / s, h = H / s, [, bx0, by0, bx1, by1] = CAPAS[0], dentro = (v, a, b) => a > b ? (a + b) / 2 : Math.min(b, Math.max(a, v));
    return { x: dentro((x0 + x1) / 2 + (W / 2 - m.l - aw / 2) / s, bx0 + w / 2, bx1 - w / 2), y: dentro((y0 + y1) / 2 + (H / 2 - m.t - ah / 2) / s, by0 + h / 2, by1 - h / 2), w };
  }
  // Trayecto de van Wijk y Nuij: aleja, avanza y acerca en un solo movimiento.
  function trayecto(a, b) {
    const R = 1.3, dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
    if (d < a.w * 1e-4) { const S = Math.log(b.w / a.w) / R; return { S: Math.abs(S), f: t => ({ x: a.x + t * dx, y: a.y + t * dy, w: a.w * Math.exp(R * t * S) }) }; }
    const b0 = (b.w * b.w - a.w * a.w + R ** 4 * d * d) / (2 * a.w * R * R * d), b1 = (b.w * b.w - a.w * a.w - R ** 4 * d * d) / (2 * b.w * R * R * d);
    const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1), S = (r1 - r0) / R;
    return { S, f: t => { const s = t * S, c = Math.cosh(r0), u = a.w / (R * R * d) * (c * Math.tanh(R * s + r0) - Math.sinh(r0)); return { x: a.x + u * dx, y: a.y + u * dy, w: a.w * c / Math.cosh(R * s + r0) }; } };
  }
  const px = ([x, y]) => [(x - cam.x) * W / cam.w + W / 2, (y - cam.y) * W / cam.w + H / 2];

  function fondo() {
    const s = W / cam.w, vx = cam.x - W / 2 / s, vy = cam.y - H / 2 / s, vw = W / s, vh = H / s;
    let desde = 0;
    fotos.forEach((f, i) => { const [a, b, c, d] = f.c, m = (c - a) * .05; if (f.i.complete && f.i.naturalWidth && vx > a + m && vx + vw < c - m && vy > b + m && vy + vh < d - m) desde = i; });
    for (const { i, c: [a, b, c, d] } of fotos.slice(desde)) {
      if (!i.complete || !i.naturalWidth || (c - a) * s < 90) continue;
      const x0 = Math.max(a, vx), x1 = Math.min(c, vx + vw), y0 = Math.max(b, vy), y1 = Math.min(d, vy + vh);
      if (x1 <= x0 || y1 <= y0) continue;
      const kx = i.naturalWidth / (c - a), ky = i.naturalHeight / (d - b);
      g.drawImage(i, (x0 - a) * kx, (y0 - b) * ky, (x1 - x0) * kx, (y1 - y0) * ky, (x0 - vx) * s, (y0 - vy) * s, (x1 - x0) * s, (y1 - y0) * s);
    }
  }
  function texto(t, x, y, o = {}) {
    const f = Math.max(12, Math.round((o.f || 15) * K));
    g.font = `${o.p || 750} ${f}px Archivo, sans-serif`; g.textAlign = o.al || 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    String(t).split('\n').forEach((l, i, L) => {
      const yy = y + (i - (o.arriba ? L.length - 1 : o.abajo ? 0 : (L.length - 1) / 2)) * (f + 3);
      g.strokeStyle = o.borde || '#fffaf3'; g.lineWidth = 4.5 * K; g.strokeText(l, x, yy); g.fillStyle = o.c || '#17181c'; g.fillText(l, x, yy);
    });
  }
  // Los rótulos se juntan y se escriben al final: si uno choca con otro, con un marcador o con lo que tapa el mapa, prueba otro lado.
  let rotulos = [], marcas = [], tapado = [];
  const rotulo = (e, x, y, r, a) => { if (e.t && a > 0) rotulos.push({ e, x, y, r, a }); };
  const LADOS = { d: 'daib', i: 'iabd', a: 'adib', b: 'bdia' };
  function escribirRotulos() {
    const puestos = [], choca = (A, B) => A[0] < B[2] && A[2] > B[0] && A[1] < B[3] && A[3] > B[1];
    rotulos.sort((p, q) => (q.e.tipo === 'pulso') - (p.e.tipo === 'pulso') || (q.e.f || 15) - (p.e.f || 15));
    for (const { e, x, y, r, a } of rotulos) {
      const f = Math.max(12, Math.round((e.f || 15) * K)), L = String(e.t).split('\n'), h = L.length * (f + 3);
      g.font = `${e.pe || 750} ${f}px Archivo, sans-serif`; const w = Math.max(...L.map(t => g.measureText(t).width));
      const caja = l => l === 'd' ? [x + r + 6, y - h / 2, x + r + 6 + w, y + h / 2] : l === 'i' ? [x - r - 6 - w, y - h / 2, x - r - 6, y + h / 2] : l === 'a' ? [x - w / 2, y - r - 3 - h, x + w / 2, y - r - 3] : [x - w / 2, y + r + 3, x + w / 2, y + r + 3 + h];
      const libre = B => B[0] > 3 && B[2] < W - 3 && B[1] > 2 && B[3] < H - 2 && !puestos.some(P => choca(B, P)) && !tapado.some(P => choca(B, P)) && !marcas.some(m => m[4] !== e.id && choca(B, m));
      const pide = e.l || 'd', orden = [...new Set([...(viaje ? '' : lados.get(e.id) || ''), ...LADOS[pide]])];
      let l = orden.find(q => libre(caja(q)));
      if (l) lados.set(e.id, l); else if (K < 1) continue; else l = pide;
      const B = caja(l); puestos.push(B); g.globalAlpha = a;
      texto(e.t, l === 'd' ? B[0] : l === 'i' ? B[2] : x, (B[1] + B[3]) / 2, { f: e.f, c: e.ct, p: e.pe, al: l === 'd' ? 'left' : l === 'i' ? 'right' : 'center' });
    }
    g.globalAlpha = 1; rotulos = []; marcas = [];
  }
  const lados = new Map();
  function barco(x, y, dir, k = 1, c = '#17181c', t = 0) {
    g.save(); g.translate(x, y + Math.sin(t / 420) * 1.6); g.scale(k * (dir < 0 ? -1 : 1), k);
    g.lineWidth = 3; g.strokeStyle = '#fffaf3'; g.fillStyle = c; g.beginPath();
    g.moveTo(-15, 5); g.lineTo(15, 5); g.lineTo(10, 12); g.lineTo(-11, 12); g.closePath(); g.stroke(); g.fill();
    g.fillStyle = '#fff'; g.strokeStyle = c; g.lineWidth = 1.6; g.beginPath();
    g.moveTo(-9, 3); g.quadraticCurveTo(-1, -5, -8, -14); g.lineTo(-1, -14); g.quadraticCurveTo(5, -5, -1, 3); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(3, 3); g.quadraticCurveTo(10, -4, 4, -11); g.lineTo(9, -10); g.quadraticCurveTo(15, -3, 10, 3); g.closePath(); g.fill(); g.stroke(); g.restore();
  }

  const PINTAR = {
    lugar(e, v, a, t) {
      const [x, y] = px(e.w), c = BANDOS[e.c] || BANDOS.neu, p = suave((t - v.t0 - (e.ret || 0)) / 380); if (p <= 0) return; a *= Math.min(1, p * 2);
      const r = K * (e.tipo === 'batalla' ? 10 : e.r || 6) * (e.tipo === 'batalla' ? 1.6 - .6 * p : p);
      g.globalAlpha = a; g.fillStyle = c; g.strokeStyle = '#fffaf3'; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke();
      if (e.num) { g.font = `800 ${Math.max(11, r * .72 | 0)}px Archivo,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(e.num, x, y + 1); }
      if (e.tipo === 'batalla') { g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 4.5, y - 4.5); g.lineTo(x + 4.5, y + 4.5); g.moveTo(x + 4.5, y - 4.5); g.lineTo(x - 4.5, y + 4.5); g.stroke(); }
      if (e.tipo === 'pulso' && !quieto) { const f = (t / 1700) % 1; g.globalAlpha = a * (1 - f) * .8; g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r + f * 24, 0, TAU); g.stroke(); }
      g.globalAlpha = 1; marcas.push([x - r, y - r, x + r, y + r, e.id]); rotulo(e, x, y, r, a);
    },
    ruta(e, v, a, t) {
      const p = suave((t - v.t0 - (e.ret || 0)) / (e.dur || 1500)); if (p <= 0) return;
      const c = e.color || BANDOS[e.c] || BANDOS.neu, [ex, ey, n] = enLinea(e.L, e.D, p), g0 = (e.g || 4) * K;
      const L = e.L.slice(0, n).concat([[ex, ey]]).map(px), fin = L.at(-1); let i = L.length - 2; while (i > 0 && Math.hypot(fin[0] - L[i][0], fin[1] - L[i][1]) < 9) i--;
      const ang = Math.atan2(fin[1] - L[i][1], fin[0] - L[i][0]);
      const linea = () => { g.beginPath(); L.forEach(([x, y], j) => j ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
      g.globalAlpha = a; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#fffaf3'; g.lineWidth = g0 + 4; linea();
      g.strokeStyle = c; g.lineWidth = g0; if (e.guion) g.setLineDash([2, g0 + 7]); if (e.marcha) { g.setLineDash([.1, g0 + 4.5]); g.lineDashOffset = quieto ? 0 : -t / 55; } linea(); g.setLineDash([]); g.lineDashOffset = 0;
      if (e.icono === 'barco') barco(fin[0], fin[1] - 4, Math.cos(ang), 1.05 * K, c, t);
      else if (e.fl !== 0 && L.length > 1) { const s = g0 + 7; g.fillStyle = c; g.strokeStyle = '#fffaf3'; g.lineWidth = 2; g.beginPath(); g.moveTo(fin[0] + Math.cos(ang) * s, fin[1] + Math.sin(ang) * s); g.lineTo(fin[0] + Math.cos(ang + 2.3) * s, fin[1] + Math.sin(ang + 2.3) * s); g.lineTo(fin[0] + Math.cos(ang - 2.3) * s, fin[1] + Math.sin(ang - 2.3) * s); g.closePath(); g.stroke(); g.fill(); }
      if (e.t) { const [x, y] = px(enLinea(e.L, e.D, e.en ?? .5)); if (p > (e.en ?? .5)) rotulo({ ...e, ct: e.ct || c }, x, y, 6, a * Math.min(1, (p - (e.en ?? .5)) * 6 + .2)); }
      g.globalAlpha = 1;
    },
    zona(e, v, a, t) {
      const p = suave((t - v.t0 - (e.ret || 0)) / 700); g.globalAlpha = a * p * (e.op || .32); g.fillStyle = BANDOS[e.c]; g.beginPath();
      e.L.map(px).forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); g.globalAlpha = a * p; g.strokeStyle = BANDOS[e.c]; g.lineWidth = 2; g.setLineDash([6, 5]); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
      if (e.t) { const [x, y] = px(e.tp ? mundo(e.tp) : e.w); rotulo({ l: 'b', ...e }, x, y - (e.l ? 0 : 12), 0, a * p); }
    },
    // Unidad de una batalla. Recorre el tramo de su fase y se queda al final.
    tropa(e, v, a, t) {
      const f = e.F[Math.min(v.fase, e.F.length - 1)], p = suave((t - v.tf - (e.ret || 0)) / (f.dur || e.dur || 1900)), [wx, wy] = v.fijo ? [...f.L.at(-1)] : enLinea(f.L, f.D, p), [x, y] = px([wx, wy]);
      const w = (e.an || 50) * (K < 1 ? .6 : 1), h = (e.al || 24) * (K < 1 ? .62 : 1), c = BANDOS[e.c]; g.globalAlpha = a; g.save(); g.translate(x, y);
      g.fillStyle = c; g.strokeStyle = '#fffaf3'; g.lineWidth = 3; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 4); g.stroke(); g.fill();
      if (e.cab) { g.strokeStyle = '#fffaf3'; g.lineWidth = 2; g.beginPath(); g.moveTo(-w / 2 + 2, h / 2 - 2); g.lineTo(w / 2 - 2, -h / 2 + 2); g.stroke(); }
      if (e.num) { g.font = `750 ${K < 1 ? 11 : 13}px Archivo,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(e.num, 0, 1); }
      g.restore(); marcas.push([x - w / 2, y - h / 2, x + w / 2, y + h / 2, e.id]); rotulo({ l: 'b', f: 14, ...e }, x, y, (e.l === 'd' || e.l === 'i' ? w : h) / 2, a);
    },
    fuego(e, v, a, t) {
      if (t < v.t0 + (e.ret || 0)) return;
      const [x, y] = px(e.w), R = (e.r || 40) * K;
      for (let i = 0; i < (e.n || 9); i++) {
        const f = quieto ? .45 : (t / 1700 + azar(i + 3)) % 1, q = i + Math.floor(quieto ? 0 : t / 1700 + azar(i + 3)) * 13, qx = x + (azar(q) - .5) * R * 2, qy = y + (azar(q + 50) - .5) * (e.ry || R) * 2;
        if (f < .14) { g.globalAlpha = a; g.fillStyle = '#ff8a1f'; g.beginPath(); g.arc(qx, qy, 6 - f * 20, 0, TAU); g.fill(); }
        g.globalAlpha = a * (1 - f) * .7; g.fillStyle = e.humo || '#f4eef0'; g.beginPath(); g.arc(qx + f * 9, qy - f * 16, 4 + f * 15, 0, TAU); g.fill();
      }
      g.globalAlpha = 1;
    },
    noche(e, v, a, t) { g.globalAlpha = a * suave((t - v.t0) / 900) * (e.op || .55); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#3c3f7c'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; },
    // Plano esquemático de una villa: manzanas, plaza con calles que entran por el medio de cada lado y cuatro trincheras.
    villa(e, v, a, t) {
      const m = 1 / (40075016 * Math.cos(e.p[1] * Math.PI / 180)), [ox, oy] = e.w, B = 116, C = 14, en = (x, y) => px([ox + x * m, oy - y * m]), k = m * W / cam.w;
      if (B * k < 3) return;
      a *= Math.min(1, (B * k - 3) / 12); g.globalAlpha = a;
      const rect = (x, y, w, h, c, r = 2) => { const [X, Y] = en(x, y); g.fillStyle = c; g.beginPath(); g.roundRect(X, Y, w * k, h * k, r); g.fill(); };
      const [cx, cy] = en(0, 0), R = 900 * k, gr = g.createRadialGradient(cx, cy, R * .5, cx, cy, R); gr.addColorStop(0, '#efdcbf'); gr.addColorStop(1, '#efdcbf00'); g.fillStyle = gr; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      for (let i = -4; i < 4; i++) for (let j = -4; j < 4; j++) {
        const x = i * (B + C) + C / 2, y = (j + 1) * (B + C) - C / 2;
        rect(x, y, B, B, '#c99a7c'); rect(x + 14, y - 14, B - 28, B - 28, '#dfbf9b');
        if (e.fuego && v.fase >= 1 && azar(i * 9 + j) > .3 && Math.max(Math.abs(i + .5), Math.abs(j + .5)) === 1.5) { const f = quieto ? .6 : .5 + .5 * Math.sin(t / 170 + i * 3 + j); rect(x, y, B, B, `rgba(255,${110 + f * 60 | 0},20,${.45 + f * .3})`); }
      }
      rect(-52, 52, 104, 104, '#f8ecd4', 3);
      if (B * k > 40) texto('Plaza', cx, cy, { f: 15 });
      const T = B + C, L = e.trincheras || [[0, -T], [0, T], [T, 0], [-T, 0]], p = suave((t - v.t0 - 700) / 700);
      L.forEach(([x, y]) => { const h = Math.abs(x) > Math.abs(y), w = h ? 9 : 46 * p, l = h ? 46 * p : 9; rect(x - w / 2, y + l / 2, w, l, BANDOS.pat, 2); });
      g.globalAlpha = 1;
    }
  };
  const ORDEN = ['villa', 'zona', 'noche', 'ruta', 'fuego', 'tropa', 'lugar'];
  const SIEMPRE = e => e.k === 'fuego' || e.icono === 'barco' || e.marcha || e.tipo === 'pulso' || (e.k === 'villa' && e.fuego);

  function preparar(id) {
    const e = { id, ...ELEMENTOS[id] };
    if (!e.k) throw new Error(`Falta el elemento «${id}» en el mapa`);
    if (e.k === 'ruta') { e.L = curva(e.p); e.D = medir(e.L); }
    else if (e.k === 'zona') { e.L = e.p.map(mundo); e.w = [0, 1].map(i => e.L.reduce((s, q) => s + q[i], 0) / e.L.length); }
    else if (e.k === 'tropa') e.F = e.fases.map((f, i) => { const p = f.p || f, L = curva(i ? [e.fases[i - 1].p?.at(-1) || e.fases[i - 1].at(-1), ...p] : p); return { L, D: medir(L), dur: f.dur }; });
    else if (e.p) e.w = mundo(e.p);
    return e;
  }

  function pintar(ahora) {
    pend = 0; if (!cam) return;
    let sigue = false;
    if (viaje) { const p = (ahora - viaje.t0) / viaje.dur; cam = p >= 1 ? viaje.a : viaje.f(suave(p)); if (p >= 1) viaje = null; else sigue = true; }
    const mt = Math.min(1, (ahora - marT) / 900); if (mt < 1) sigue = true;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalAlpha = 1; g.fillStyle = marDesde; g.fillRect(0, 0, W, H); g.globalAlpha = mt; g.fillStyle = mar; g.fillRect(0, 0, W, H); g.globalAlpha = 1;
    fondo();
    if (tinte) { g.globalCompositeOperation = 'multiply'; g.fillStyle = tinte; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
    const L = [...vivos.values()].sort((a, b) => ORDEN.indexOf(a.e.k) - ORDEN.indexOf(b.e.k));
    for (const v of L) {
      let a = 1;
      if (v.sale) { a = 1 - (ahora - v.sale) / 350; if (a <= 0) { vivos.delete(v.e.id); continue; } sigue = true; }
      PINTAR[v.e.k](v.e, v, a, ahora);
      if (ahora - Math.max(v.t0, v.tf) < (v.e.ret || 0) + (v.e.dur || 2000) + 900 || SIEMPRE(v.e)) sigue = true;
    }
    escribirRotulos();
    alPintar(px);
    if (sigue && !document.hidden) pedir();
  }
  const pedir = () => { if (!pend) pend = requestAnimationFrame(pintar); };
  document.addEventListener('visibilitychange', () => pedir());

  return {
    medidas() { const r = lienzo.getBoundingClientRect(); if (!r.width) return; W = r.width; H = r.height; K = W < 620 ? .8 : 1; dpr = Math.min(2, devicePixelRatio || 1); lienzo.width = W * dpr; lienzo.height = H * dpr; viaje = null; cam = encuadre(caja); pedir(); },
    margen(...l) { margenes = l; },
    // Rectángulos de pantalla donde no conviene escribir (fecha, retratos).
    tapar(l) { tapado = l; lados.clear(); },
    color(c, tono) { marDesde = mar; mar = c; marT = performance.now(); tinte = tono; pedir(); },
    ir(c, seco) {
      caja = c; const a = encuadre(c); if (!cam || seco || quieto) { cam = a; viaje = null; return pedir(); }
      const { S, f } = trayecto(cam, a); viaje = { f, a, t0: performance.now(), dur: Math.min(3000, Math.max(700, S * 850)) }; pedir();
    },
    // Lista de ids visibles. «id:2» muestra la fase 2 de una tropa o de una villa.
    ver(lista, fijo) {
      const ahora = performance.now(), quiero = new Map(lista.map(s => { const [id, f] = s.split(':'); return [id, f ? f - 1 : 0]; }));
      for (const [id, v] of vivos) if (!quiero.has(id) && !v.sale) v.sale = ahora;
      const espera = viaje ? viaje.dur * .55 : 0;
      for (const [id, fase] of quiero) {
        const v = vivos.get(id);
        if (v && !v.sale) { if (v.fase !== fase) { v.fijo = fijo || fase < v.fase; v.fase = fase; v.tf = ahora + espera; } continue; }
        const t0 = quieto || fijo ? -1e6 : ahora + espera; vivos.set(id, { e: preparar(id), t0, tf: t0, fase, fijo: fijo && fase > 0 });
      }
      pedir();
    },
    punto: p => cam && px(mundo(p)),
    pedir
  };
}
