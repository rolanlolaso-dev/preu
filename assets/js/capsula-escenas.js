// Escenas dibujadas de las cápsulas (no son mapa ni fotografía). Cada una recibe su fase y devuelve HTML.
const franjas = (c, extra = '') => `<svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">${c.map((k, i) => `<rect y="${i * 200 / c.length}" width="300" height="${200 / c.length + .5}" fill="${k}"/>`).join('')}${extra}</svg>`;
const AZUL = '#1f4fa8', ROJO = '#c8202f', estrella = (x, y, r) => `<path fill="#fff" d="M${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .382 : r; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L')}Z"/>`;
const VIEJA = franjas([AZUL, '#fff', '#ffcb2e']), TRANSICION = franjas([AZUL, '#fff', ROJO]);
const ACTUAL = `<svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><rect width="300" height="100" fill="#fff"/><rect y="99.5" width="300" height="100.5" fill="${ROJO}"/><rect width="100" height="100" fill="${AZUL}"/>${estrella(50, 50, 28)}</svg>`;
// La bandera se corta en tiras que suben y bajan: así flamea sin imágenes.
const flamear = svg => `<div class="flamea">${Array.from({ length: 45 }, (_, i) => `<i style="--i:${i}"><b>${svg}</b></i>`).join('')}</div>`;
const mastil = (svg, t, s) => `<figure class="mastil">${flamear(svg)}<figcaption><b>${t}</b>${s}</figcaption></figure>`;

const PATOS = [733, 743, 764, 787, 803, 814, 830, 859, 898, 946, 1009, 1103, 1240, 1412, 1586, 1752, 1917, 2093, 2287, 2453, 2530, 2517, 2437, 2340, 2271, 2237, 2223, 2212, 2204, 2198, 2198, 2221, 2286, 2359, 2412, 2456, 2486, 2504, 2529, 2564, 2576, 2495, 2328, 2157, 2075, 2150, 2326, 2521, 2770, 3141, 3727, 4399, 4696, 4412, 4029, 3844, 3564, 3292, 3073, 3045, 3166, 3388, 3419, 3531, 3498, 3520, 3304, 3365, 3088, 2904, 2792, 2054, 1623, 1577, 1778, 1858, 1831, 1581, 1228, 1001, 854, 784, 729, 689, 641, 638, 660, 689, 709, 721];

const lineas = n => Array.from({ length: n }, (_, i) => `<i style="width:${72 + (i * 37 % 28)}%"></i>`).join('');

export const ESCENAS = {
  congreso: () => `<div class="esc-congreso"><ol aria-label="Lo que aprobó o discutió el Congreso de 1811"><li><b>4 de julio</b>Se instala el Congreso</li><li><b>Septiembre</b>Se crea la provincia de Coquimbo</li><li><b>Octubre</b>Libertad de vientres</li></ol></div>`,

  // Una prensa que baja, un ejemplar que sale y, en la fase 2, ejemplares con las palabras que cambiaron la conversación.
  aurora: () => `<div class="esc-aurora"><div class="prensa" aria-hidden="true"><i class="viga"></i><i class="tornillo"></i><i class="plancha"></i><i class="mesa"></i><i class="pata"></i><i class="pata"></i></div>
    <article class="diario"><header><small>Periódico ministerial y político</small><h3>Aurora de Chile</h3><p><span>N.º 1</span><span>Santiago</span><span>Jueves 13 de febrero de 1812</span></p></header><div>${lineas(9)}</div><div>${lineas(9)}</div></article>
    <ul class="ideas">${['Soberanía del pueblo', 'Derechos', 'Constitución', 'Educación'].map((t, i) => `<li style="--i:${i}">${t}</li>`).join('')}</ul></div>`,

  bandera: f => f === 1
    ? `<div class="esc-bandera una">${mastil(VIEJA, 'Patria Vieja, 1812', 'Azul, blanca y amarilla')}</div>`
    : `<div class="esc-bandera">${mastil(VIEJA, 'Patria Vieja', '1812 a 1814')}${mastil(TRANSICION, 'De transición', 'Algunos meses de 1817')}${mastil(ACTUAL, 'La actual', 'Desde octubre de 1817')}</div>`,

  nombres: () => `<div class="esc-nombres"><div><b>Reconquista</b><p>¿Qué destaca? La toma militar de Chile.</p><p>¿Desde dónde mira? Desde los patriotas derrotados.</p><blockquote><strong>Alfredo Jocelyn-Holt</strong>Un gobierno represivo, con carácter de invasión.</blockquote></div>
    <div><b>Restauración</b><p>¿Qué destaca? El regreso del rey y sus instituciones.</p><p>¿Desde dónde mira? Desde la monarquía.</p><blockquote><strong>Cristián Guerrero Lira</strong>Hubo rigor, pero no un plan de castigo indiscriminado.</blockquote></div></div>`,

  medidas: () => `<div class="esc-medidas"><ul>${['Instituto Nacional', 'Biblioteca Nacional', 'Prensa patriota', 'Bandera de 1812'].map((t, i) => `<li style="--i:${i}"><span>${t}</span></li>`).join('')}</ul><ul class="vuelve">${['Real Audiencia', 'Toque de queda', 'Pasaporte para viajar', 'Gaceta del Rey'].map((t, i) => `<li style="--i:${i + 4}">${t}</li>`).join('')}</ul></div>`,

  acta: () => `<div class="esc-acta"><article><h3>Proclamación de la Independencia de Chile</h3><p>«…el territorio continental de Chile y sus islas adyacentes, forman de hecho y por derecho un Estado libre, independiente y soberano…»</p><div aria-hidden="true">${lineas(5)}</div>
    <svg viewBox="0 0 240 70" class="firma" role="img" aria-label="Firma dibujada, no es la original"><path pathLength="1" d="M12 46c10-34 26-36 22-14s-24 26-20 10 26-16 32-6 10 8 14-2 8-10 10 0 8 8 12-2 6-14 12-26c-2 16-6 30-2 34s10-14 16-14 2 14 10 14 8-16 16-16 0 16 10 16 12-22 24-20-8 22 4 20 14-12 30-14M20 62c60-8 130-10 200-6"/></svg></article></div>`,

  // Perfil del paso de Los Patos, con altitudes tomadas del mismo relieve del mapa. El punto avanza junto con la ruta (7 s).
  perfil: () => {
    const W = 600, H = 130, n = PATOS.length, x = i => 8 + i * (W - 16) / (n - 1), y = h => H - 14 - h / 4700 * (H - 40), L = PATOS.map((h, i) => `${x(i).toFixed(1)} ${y(h).toFixed(1)}`).join('L');
    return `<figure class="esc-perfil"><figcaption>Altura del camino por Los Patos <output>730 m</output></figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Perfil del camino: sube desde los 730 metros de Mendoza hasta pasar los 4.000 y baja al valle de Aconcagua"><path class="cerro" d="M8 ${H - 14}L${L}L${W - 8} ${H - 14}Z"/><path class="linea" d="M${L}"/><circle r="7"/><text x="8" y="${H - 1}">Mendoza</text><text x="${W - 8}" y="${H - 1}" text-anchor="end">Chacabuco</text></svg></figure>`;
  }
};
// Animaciones que necesitan números, cuadro a cuadro.
export const CUADRO = {
  perfil(el, t) {
    const p = Math.min(1, Math.max(0, t / 7000)), f = p * p * (3 - 2 * p) * (PATOS.length - 1), i = Math.min(PATOS.length - 2, Math.floor(f)), h = PATOS[i] + (PATOS[i + 1] - PATOS[i]) * (f - i);
    const c = el.querySelector('circle'); c.setAttribute('cx', 8 + f * 584 / (PATOS.length - 1)); c.setAttribute('cy', 116 - h / 4700 * 90);
    el.querySelector('output').textContent = `${(Math.round(h / 10) * 10).toLocaleString('es-CL')} m`;
    return p < 1;
  }
};
