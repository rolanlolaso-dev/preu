// Cápsula de los Gobiernos radicales. El formato está explicado en capsulas/emancipacion/guion.js.
const FUENTES = [
  ['Simon Collier y William F. Sater, Historia de Chile, 1808-2017 (Akal, 2018), capítulo 9'],
  ['Simon Collier y William F. Sater, Historia de Chile, 1808-2017 (Akal, 2018), capítulo 10'],
  ['Cristián Gazmuri, Historia de Chile 1891-1994 (RIL, 2012), secciones 3.12 a 3.26 y 3.39'],
  ['Memoria Chilena: Pedro Aguirre Cerda (1879-1941)', 'https://www.memoriachilena.gob.cl/602/w3-article-3647.html'],
  ['Memoria Chilena: El Frente Popular (1936-1941)', 'https://www.memoriachilena.gob.cl/602/w3-article-3427.html'],
  ['Memoria Chilena: Corporación de Fomento a la Producción (1939-1952)', 'https://www.memoriachilena.gob.cl/602/w3-article-3508.html'],
  ['Memoria Chilena: La migración del campo a la ciudad', 'https://www.memoriachilena.gob.cl/602/w3-article-750.html'],
  ['Memoria Chilena: Gabriela Mistral', 'https://www.memoriachilena.gob.cl/602/w3-article-3429.html'],
  ['Memoria Chilena: Un siglo de debates, la historia del voto femenino en Chile', 'https://www.memoriachilena.gob.cl/602/w3-article-686875.html'],
  ['Memoria Chilena: MEMCH (1935-1953)', 'https://www.memoriachilena.gob.cl/602/w3-article-3611.html'],
  ['Memoria Chilena: Ley de Defensa Permanente de la Democracia', 'https://www.memoriachilena.gob.cl/602/w3-article-96368.html']
];

const GENTE = {
  aguirre: { n: 'Pedro Aguirre Cerda', r: 'Presidente, 1938 a 1941', b: 'rad', ficha: 'aguirre-cerda', d: 'Profesor, abogado y dueño de una viña. Su lema era gobernar es educar.' },
  rios: { n: 'Juan Antonio Ríos', r: 'Presidente, 1942 a 1946', b: 'rad', ficha: 'rios', d: 'Rompió relaciones con el Eje en 1943. Creó la ENDESA y murió antes de terminar su gobierno.' },
  gonzalez: { n: 'Gabriel González Videla', r: 'Presidente, 1946 a 1952', b: 'rad', ficha: 'gonzalez-videla', d: 'Llegó con apoyo comunista y después puso a ese partido fuera de la ley.' },
  mistral: { n: 'Gabriela Mistral', r: 'Poeta y profesora', b: 'soc', ficha: 'mistral', d: 'Ganó el Premio Nobel de Literatura en 1945. Fue la primera persona de América Latina en recibirlo.' },
  caffarena: { n: 'Elena Caffarena', r: 'Abogada y feminista', b: 'soc', ficha: 'caffarena', d: 'Dirigente del MEMCH. Trabajó por el voto pleno y por la igualdad ante la ley.' },
  labarca: { n: 'Amanda Labarca', r: 'Profesora y feminista', b: 'soc', ficha: 'labarca', d: 'Trabajó durante décadas por la educación y el voto de las mujeres.' },
  neruda: { n: 'Pablo Neruda', r: 'Poeta y senador', b: 'izq', d: 'Era senador comunista. Perdió el fuero, se escondió y cruzó la cordillera al exilio.' },
  ibanez: { n: 'Carlos Ibáñez del Campo', r: 'Ganador de 1952', b: 'mil', ficha: 'ibanez', d: 'El antiguo dictador volvió por votos, con una escoba como símbolo.' }
};

const MAPA = {
  ...LUGARES,
  sismo: { k: 'zona', p: [[-72.7, -35.3], [-71.4, -35.4], [-71, -36.6], [-71.4, -37.7], [-73, -37.7], [-73.4, -36.6]], c: 'izq', t: 'Zona devastada', tp: [-71.9, -35.65], f: 17 },
  chillanX: { k: 'lugar', p: [-72.1, -36.61], t: 'Chillán', c: 'izq', l: 'd', f: 20, r: 10, tipo: 'batalla' },
  huachi: { k: 'lugar', p: [-73.13, -36.77], t: 'Huachipato:\nacero, 1950', c: 'rad', l: 'i', f: 17, r: 8, ret: 1200 },
  abanico: { k: 'lugar', p: [-71.4, -37.35], t: 'Abanico:\nelectricidad, 1948', c: 'civ', l: 'd', f: 17, r: 8, ret: 700 },
  pilma: { k: 'lugar', p: [-72.7, -40.65], t: 'Pilmaiquén:\nelectricidad, 1946', c: 'civ', l: 'd', f: 17, r: 8 },
  sauzal: { k: 'lugar', p: [-70.62, -34.25], t: 'Sauzal: electricidad, 1948', c: 'civ', l: 'd', f: 17, r: 8, ret: 400 },
  petro: { k: 'lugar', p: [-69.3, -52.65], t: 'Petróleo\nen Magallanes,\n1945', c: 'izq', l: 'i', f: 17, r: 9, tipo: 'pulso' },
  concon: { k: 'lugar', p: [-71.51, -32.92], t: 'Refinería\nde Concón', c: 'izq', l: 'i', f: 17, r: 8, ret: 2000 },
  barcoP: { k: 'ruta', p: [[-70.5, -52.8], [-74.8, -53], [-76.8, -48], [-75, -40], [-72.6, -33.6]], c: 'izq', g: 6, icono: 'barco', dur: 2400 },
  mig1: { k: 'ruta', p: [[-72.4, -38.4], [-71.9, -36.8], [-71.1, -34.8], [-70.7, -33.7]], c: 'soc', g: 7, marcha: 1, dur: 2200, t: 'Del campo\na la ciudad', l: 'i', f: 18, en: .4 },
  mig2: { k: 'ruta', p: [[-70, -26.5], [-71, -29.8], [-71, -32], [-70.7, -33.2]], c: 'soc', g: 6, marcha: 1, dur: 2200, ret: 400, t: 'Desde el norte\nminero', l: 'i', f: 17, en: .35 },
  callN: { k: 'zona', p: [[-70.74, -33.415], [-70.66, -33.405], [-70.65, -33.425], [-70.73, -33.435]], c: 'soc', t: 'Orillas del Mapocho', tp: [-70.695, -33.4], f: 17, op: .45 },
  callS: { k: 'zona', p: [[-70.7, -33.475], [-70.63, -33.478], [-70.632, -33.505], [-70.7, -33.502]], c: 'soc', t: 'Zona sur', tp: [-70.665, -33.515], f: 17, op: .45, ret: 400 },
  wash: { k: 'lugar', p: [-77, 38.9], t: 'Estados Unidos', c: 'civ', l: 'd', f: 18, r: 9 }, moscu: { k: 'lugar', p: [37.6, 55.75], t: 'Unión Soviética', c: 'izq', l: 'i', f: 18, r: 9 }, chileG: { k: 'lugar', p: [-70.65, -33.44], t: 'Chile', c: 'rad', l: 'i', f: 18, r: 9, tipo: 'pulso' },
  acerca: { k: 'ruta', p: [[-76, 36], [-80, 15], [-81, -5], [-76, -20], [-71.5, -30.5]], c: 'civ', g: 6, dur: 2200, t: 'Créditos\ny presión', l: 'i', f: 17, en: .55 },
  carbon: { k: 'lugar', p: [-73.16, -37.09], t: 'Lota y Coronel:\nhuelga del carbón', c: 'izq', l: 'i', f: 18, r: 9, tipo: 'pulso' }, pisaguaR: { k: 'lugar', p: [-70.21, -19.6], t: 'Pisagua:\ncampo de detención', c: 'mil', l: 'i', f: 18, r: 9 },
  relega: { k: 'ruta', p: [[-73.3, -36.9], [-74, -33], [-72.6, -26], [-70.7, -20.2]], c: 'mil', g: 6, icono: 'barco', dur: 2400, t: 'Relegados', l: 'i', f: 17, en: .55 },
  exilio: { k: 'ruta', p: [[-70.75, -33.6], [-71.8, -36.5], [-72.4, -39.2], [-72, -40.15], [-71.4, -40.15]], c: 'izq', g: 6, guion: 1, marcha: 1, dur: 2600, t: 'Neruda escapa\npor el sur', l: 'i', f: 18, en: .55 }
};

const GUION = {
  id: 'radicales', t: 'Gobiernos radicales', a: '1938-1952', volver: '/procesos/radicales/', practicar: '/practica/?proceso=radicales',
  lema: 'Tres presidentes radicales, un terremoto y un Estado que se pone a fabricar. En la ciudad cambia todo. En el campo, casi nada.',
  unidad: 'Chile en la primera mitad del siglo XX', capas: ['chile', 'centro', 'norte', 'araucania', 'austral', 'santiago'], portada: { cam: [-80, -56, -62, -17.5], ver: ['stgo', 'chillan', 'antofagasta', 'parenas'] },
  bandos: { rad: '#d41c4e', izq: '#c23b22', civ: '#1d3fbb', mil: '#4b5a2a', soc: '#6b3fa0' }, leyenda: [['rad', 'gobiernos radicales'], ['civ', 'energía y Estados Unidos'], ['izq', 'izquierda'], ['soc', 'movimientos sociales']],
  imagenes: 'Casi todas las imágenes son fotografías de la época. Cada una indica su autor, si se conoce, y de dónde viene.',
  partes: [
    { id: 'frente', t: 'El Frente Popular', a: '1938-1941', b: 'Aguirre Cerda, las escuelas y el terremoto de Chillán', mar: '#ffcb2e', escenas: [
      { f: 'Diciembre de 1938', t: 'Llega don Tinto', x: ['*Pedro Aguirre Cerda* asume tras ganar por muy poco. Es profesor, abogado y dueño de una viña: le dicen don Tinto.', 'Lo apoya el *Frente Popular*: radicales, socialistas, comunistas y la confederación de trabajadores.'], c: [1, 4, 5], cam: [-71.3, -33.85, -70, -33.05], ver: ['stgoP'], gente: ['aguirre'] },
      { f: '1936 a 1938', t: 'Unidos contra algo', x: ['La idea viene de *Francia y España*, donde la izquierda y el centro se aliaron contra el fascismo.', 'A estos partidos los une más el *rechazo a la derecha* que un programa común. Eso va a pesar.'], c: [1, 5], esc: 'dos', d: { a: { t: 'Frente Popular', l: ['Partido Radical, el más grande', 'Partido Socialista', 'Partido Comunista', 'Confederación de trabajadores'] }, b: { t: 'Oposición', l: ['Partido Conservador', 'Partido Liberal', 'Mayoría en el Congreso'] } } },
      { f: '1938 a 1941', t: 'Gobernar es educar', x: ['El gobierno levanta más de *mil escuelas* y crea *3.000 plazas* de profesores.', 'Para los radicales, la educación pública es la escalera de la *clase media*.'], c: [4, 5], esc: 'numero', d: { n: '1.000', t: 'Escuelas nuevas, y algunas más', s: 'Gobierno de Pedro Aguirre Cerda' }, gente: ['aguirre', 'escuela'] },
      { f: '24 de enero de 1939', t: 'Se cae Chillán', x: ['Un *terremoto* destruye Chillán y gran parte de la zona entre los ríos Maule y Biobío.', 'Mueren al menos *5.600 personas* y 70.000 quedan sin casa. Otras cifras son mucho más altas.'], c: [1], cam: [-75, -38.6, -69.6, -34.2], ver: ['sismo', 'chillanX', 'conce', 'talca'], gente: ['terremoto'] },
      { q: 'decide', f: 'Febrero de 1939', t: 'Un plan difícil', p: 'Quieres que el Estado impulse la industria, pero la oposición tiene mayoría en el Congreso. Después del terremoto, ¿qué haces?', cam: [-75, -38.6, -69.6, -34.2], ver: ['sismo', 'chillanX'], a: [
        { t: 'Reconstruir primero y dejar la industria para otro año', e: 'Así se perdía el impulso del momento para el plan industrial.' },
        { t: 'Unir la reconstrucción y el fomento industrial en un solo plan', ok: 1, e: 'Fue lo que hizo. La ley de la CORFO se aprobó en abril por un margen mínimo.' },
        { t: 'Cerrar el Congreso y gobernar por decreto', e: 'No fue lo que pasó: el gobierno negoció los votos en el Congreso.' }] },
      { f: 'Abril de 1939', t: 'Nace la CORFO', x: ['La *Corporación de Fomento de la Producción* debe planificar, prestar dinero y crear empresas.', 'Se financia con *préstamos extranjeros* y un impuesto extra al *cobre*.'], c: [1, 6], esc: 'pasos', d: { t: 'Cómo funciona la CORFO', l: [['1', 'El Estado consigue dinero: créditos y cobre'], ['2', 'Presta a empresas privadas o crea las propias'], ['3', 'Se produce en Chile lo que antes se importaba', 1]] } },
      { q: 'alt', id: 'cap-ra-01', t: 'Terremoto y CORFO', p: '¿Qué relación hay entre el terremoto de 1939 y la creación de la CORFO?', c: [1, 6], a: [
        { t: 'El terremoto dio urgencia a un plan industrial que ya se quería impulsar', ok: 1, e: 'Fue un impulso político. La crisis de 1929 ya había mostrado la necesidad de producir en Chile.' },
        { t: 'El terremoto fue la única razón para crear la CORFO', e: 'La reconstrucción ayudó a aprobar la ley, pero la industria era una meta anterior y más amplia.' },
        { t: 'La CORFO se creó antes y tuvo que cambiar de planes por el terremoto', e: 'El orden es al revés: terremoto en enero, ley en abril.' },
        { t: 'No tienen relación, porque la CORFO solo se dedicó al petróleo', e: 'La CORFO se encargó de la reconstrucción y de muchas industrias.' }] },
      { f: '1938 a 1941', t: 'Lo que queda afuera', x: ['El gobierno frena los *sindicatos campesinos* y deja de lado la *reforma agraria*.', 'A cambio, los terratenientes no bloquean del todo sus planes. La ciudad avanza y el campo espera.'], c: [1], esc: 'cambio', d: { ta: 'Se posterga', tb: 'Se impulsa', a: ['Reforma agraria', 'Sindicatos campesinos'], b: ['Industria', 'Escuelas', 'Empleo público'] }, gente: ['aguirre'] },
      { q: 'alt', id: 'cap-ra-02', t: 'El trato del campo', p: '¿Por qué el Frente Popular no permitió los sindicatos campesinos que había prometido?', c: [1], a: [
        { t: 'Porque ya no quedaban grandes haciendas en Chile', e: 'El latifundio seguía intacto y duraría casi treinta años más.' },
        { t: 'Porque los campesinos no trabajaban para un patrón', e: 'La mayoría eran inquilinos o peones de una hacienda.' },
        { t: 'Para que los terratenientes toleraran sus planes en la ciudad', ok: 1, e: 'También temía que subiera el precio de los alimentos. El costo lo pagaron los más pobres.' },
        { t: 'Porque la Constitución de 1925 lo prohibía', e: 'No lo prohibía. Fue una decisión política.' }] },
      { f: 'Noviembre de 1941', t: 'Una pena profunda', x: ['Los socialistas dejan la alianza en 1941 y el Frente termina. El presidente está enfermo de *tuberculosis*.', 'Muere en noviembre. Antes lamenta que el pueblo «pudiera pensar que lo he engañado».'], c: [1], esc: 'cita', d: { q: 'Le prometimos al pueblo sacarlo de la miseria', a: 'Pedro Aguirre Cerda', s: 'citado por Collier y Sater' }, gente: ['aguirre'] },
      { fin: 1, t: 'Fin de la primera parte', x: ['El *Frente Popular* unió al centro y la izquierda contra la derecha.', 'La *CORFO* nació en 1939, con el terremoto como impulso, pero no como única causa.', 'El *campo* quedó fuera de las reformas.'], cam: VISTAS.centro, ver: ['stgo', 'chillan', 'talca'] }
    ] },
    { id: 'industria', t: 'El Estado fabrica', a: '1942-1952', b: 'Luz, acero, petróleo y una ciudad que no da abasto', mar: '#1f8f86', escenas: [
      { f: '1942 a 1946', t: 'Ríos y la guerra', x: ['*Juan Antonio Ríos* gobierna en plena *Segunda Guerra Mundial*. Rompe relaciones con el Eje en enero de *1943*.', 'Estados Unidos necesita cobre y casi no llegan productos de afuera. Las fábricas chilenas trabajan sin competencia.'], c: [1, 2], cam: [-124, -44, -30, 50], ver: ['wash', 'acerca', 'chileG'], gente: ['rios'] },
      { f: '1944 a 1948', t: 'Se prende la luz', x: ['Muchas casas todavía cocinan y se calientan con *leña*. En 1944 nace la *ENDESA*.', 'Sus centrales aprovechan los ríos y empiezan a formar una red eléctrica nacional.'], c: [2, 6], cam: [-77, -41.8, -66, -32.6], ver: ['stgo', 'pilma', 'sauzal', 'abanico'], gente: ['central'] },
      { f: '1945 a 1950', t: 'Petróleo en el fin del mundo', x: ['En diciembre de 1945 la CORFO encuentra *petróleo* en Magallanes. En 1950 nace la *ENAP*.', 'En la década de 1960 cubre tres cuartos del consumo nacional.'], c: [2, 6], cam: [-82, -56, -62, -30.5], ver: ['petro', 'barcoP', 'concon', 'parenas'], gente: ['petroleo'] },
      { f: '1950', t: 'Acero en Huachipato', x: ['La *CAP* abre su siderúrgica junto a Concepción. Hay carbón cerca, energía barata y puerto para recibir el hierro del Norte Chico.', 'La zona se vuelve uno de los mayores centros industriales del país.'], c: [2, 6], cam: [-75.6, -38.2, -69.8, -35.4], ver: ['conce', 'lota', 'huachi', 'abanico'], gente: ['huachipato'] },
      { q: 'clas', id: 'cap-ra-03', t: 'Quién produce qué', p: 'Relaciona cada empresa creada con apoyo de la CORFO con lo que hacía.', c: [2, 6], g: ['Energía', 'Otros productos'], a: [
        { t: 'ENDESA', g: 0, e: 'Empresa Nacional de Electricidad, 1944.' },
        { t: 'CAP', g: 1, e: 'Compañía de Acero del Pacífico. Su planta de Huachipato abrió en 1950.' },
        { t: 'ENAP', g: 0, e: 'Empresa Nacional del Petróleo, 1950.' },
        { t: 'IANSA', g: 1, e: 'Industria Azucarera Nacional, 1952. Usa remolacha.' }] },
      { f: '1939 a 1952', t: 'Hacerlo en casa', x: ['Es la *industrialización por sustitución de importaciones*, o *ISI*: producir en Chile lo que antes se traía.', 'Los *aranceles* protegen a la industria. Pero el mercado es chico, faltan máquinas y todo se paga más caro.'], c: [2], esc: 'dos', d: { a: { t: 'Logros', l: ['Energía y acero propios', '18% más de empleo industrial entre 1940 y 1952', 'Más técnicos y universidades'] }, b: { t: 'Límites', l: ['Mercado pequeño', 'Máquinas importadas', 'Poca competencia y precios altos'] } } },
      { q: 'alt', id: 'cap-ra-04', t: 'Los límites de la ISI', p: 'A fines de los sesenta, un refrigerador chileno costaba seis veces más que uno importado. ¿Qué límite de la ISI muestra ese dato?', c: [2], a: [
        { t: 'Que en Chile no había electricidad para usarlo', e: 'La red eléctrica había crecido mucho desde 1944.' },
        { t: 'Que el Estado prohibía fabricar bienes de consumo', e: 'Al contrario: incluso les prestaba dinero.' },
        { t: 'Que los productos chilenos se exportaban casi todos', e: 'Se vendían dentro del país, protegidos por aranceles.' },
        { t: 'Que la industria protegida producía caro y para pocos', ok: 1, e: 'Sin competencia y con un mercado chico, las fábricas no bajaban sus costos.' }] },
      { f: '1930 a 1960', t: 'Todos a Santiago', x: ['Miles dejan las haciendas y los campamentos mineros. A fines de los años treinta Chile se vuelve un país *mayoritariamente urbano*.', 'Santiago pasa de medio millón de habitantes en los años veinte a más de *dos millones* a comienzos de los sesenta.'], c: [2, 7], cam: [-76.5, -39.6, -66, -26], ver: ['stgo', 'mig1', 'mig2'], gente: ['migrantes'] },
      { f: 'Década de 1940', t: 'Las callampas', x: ['Aparecen de un día para otro, como los hongos. Son casas de tablas y latas, *sin agua, luz ni médico*.', 'Quienes viven ahí trabajan en lo que pueden: comercio callejero, construcción o servicio doméstico.'], c: [2, 7], cam: [-70.78, -33.55, -70.55, -33.375], ver: ['stgo', 'callN', 'callS'], gente: ['callampa'] },
      { f: '1945', t: 'Un Nobel para la profesora', x: ['*Gabriela Mistral* recibe el *Premio Nobel de Literatura*. Es la primera persona de América Latina en ganarlo.', 'Había sido maestra rural. Escribió sobre la infancia, la tierra y las mujeres.'], c: [8], esc: 'numero', d: { n: '1945', t: 'Nobel de Literatura', s: 'Gabriela Mistral, nacida en Vicuña' }, gente: ['mistral', 'nobel'] },
      { q: 'mapa', id: 'cap-ra-05', t: 'El acero', p: 'Toca el lugar donde se instaló la siderúrgica de Huachipato.', c: [2], cam: [-77.5, -43.5, -66.5, -26], ver: [], a: [
        { p: [-70.33, -27.37], t: 'Copiapó', e: 'Del norte venía el hierro, pero no la planta.' },
        { p: [-70.65, -33.44], t: 'Santiago', e: 'Santiago concentró muchas fábricas, pero no la siderúrgica.' },
        { p: [-73.13, -36.77], t: 'Talcahuano', ok: 1, e: 'Tenía puerto, carbón cercano y electricidad barata.' },
        { p: [-72.94, -41.47], t: 'Puerto Montt', e: 'Queda mucho más al sur, lejos del carbón.' }] },
      { fin: 1, t: 'Fin de la segunda parte', x: ['*ENDESA*, *CAP* y *ENAP* fueron la base de la industria.', 'La *ISI* creó empleo y técnicos, pero dependía de máquinas importadas y de un mercado chico.', 'La *migración* llenó las ciudades más rápido de lo que se construían casas.'], cam: VISTAS.centro, ver: ['stgo', 'valpo', 'talca'] }
    ] },
    { id: 'guerra-fria', t: 'Votos y perseguidos', a: '1946-1952', b: 'González Videla, la Ley Maldita y el voto femenino', mar: '#2c2440', escenas: [
      { f: 'Septiembre de 1946', t: 'El pueblo lo llama Gabriel', x: ['*Gabriel González Videla* gana con 40% y apoyo *comunista*. *Pablo Neruda* le escribe versos de campaña.', 'Nombra a *tres ministros comunistas*. Promete que ningún poder lo separará de ese partido.'], c: [1], esc: 'pasos', d: { t: 'Dos años de vuelco', l: [['1946', 'Tres ministros comunistas en el gabinete'], ['Abril de 1947', 'Los saca del gobierno'], ['1948', 'Su partido queda fuera de la ley', 1]] }, gente: ['gonzalez', 'neruda'] },
      { f: '1947', t: 'La Guerra Fría llega a Chile', x: ['El mundo se divide entre *Estados Unidos* y la *Unión Soviética*. Washington pone problemas para dar créditos.', 'En las municipales los comunistas suben a *16,5%*. Sus socios se asustan.'], c: [1], cam: [-130, -46, 62, 66], ver: ['wash', 'moscu', 'acerca', 'chileG'], gente: ['gonzalez'] },
      { f: 'Agosto a octubre de 1947', t: 'Huelga del carbón', x: ['Los mineros de *Lota* y *Coronel* paran dos veces. El carbón mueve los trenes y las fábricas.', 'El gobierno lo trata como una maniobra comunista, manda *tropas* y rompe con la Unión Soviética.'], c: [1], cam: [-75.6, -38.4, -71, -35.8], ver: ['conce', 'carbon'], gente: ['mineros'] },
      { f: '1948', t: 'La Ley Maldita', x: ['La *Ley de Defensa Permanente de la Democracia* prohíbe al Partido Comunista.', 'Más de *20.000 personas* pierden el derecho a voto. Se purgan sindicatos y se prohíben huelgas en los servicios públicos.'], c: [1, 11], esc: 'documento', d: { t: 'Ley 8.987', s: 'Defensa Permanente de la Democracia, 1948', l: ['Prohíbe el Partido Comunista', 'Borra electores de los registros', 'Aparta dirigentes sindicales', 'Prohíbe la huelga en servicios públicos'] } },
      { f: '1947 a 1948', t: 'Pisagua', x: ['Cientos de personas son *relegadas* al norte. En el viejo puerto de *Pisagua* se abre un campo de detención.', 'No será la última vez que se use ese lugar.'], c: [1, 11], cam: [-82, -39, -65.5, -17.6], ver: ['lota', 'relega', 'pisaguaR'], gente: ['pisagua'] },
      { f: '1948 y 1949', t: 'El senador escondido', x: ['A *Neruda* le quitan el fuero de senador. Pasa meses en la *clandestinidad*, de casa en casa.', 'Cruza la cordillera por el sur y sale al exilio.'], c: [1, 11], cam: [-76.6, -42.2, -67, -32.6], ver: ['stgo', 'exilio'], gente: ['neruda'] },
      { q: 'alt', id: 'cap-ra-06', t: 'Una democracia que excluye', p: '¿Por qué la ley de 1948 se considera un retroceso democrático?', c: [1, 11], a: [
        { t: 'Porque anuló las elecciones presidenciales', e: 'Hubo elecciones en 1952. El problema fue a quiénes se dejó fuera.' },
        { t: 'Porque quitó derechos políticos por las ideas de las personas', ok: 1, e: 'Miles perdieron el voto y un partido legal quedó prohibido. La ley se derogó en 1958.' },
        { t: 'Porque devolvió el gobierno al Congreso', e: 'El sistema siguió siendo presidencial.' },
        { t: 'Porque impidió que las mujeres votaran', e: 'El voto femenino pleno llegó justo después, en 1949.' }] },
      { f: '1944 a 1949', t: 'Falta la mitad', x: ['Las mujeres votan en las municipales, pero no eligen presidente ni Congreso. El *MEMCH*, la *FECHIF* y otras organizaciones presionan.', '*Amanda Labarca* y *Elena Caffarena* llevan décadas en esto.'], c: [9, 10], esc: 'pasos', d: { t: 'Setenta años de insistir', l: [['1875', 'Un grupo intenta inscribirse para votar'], ['1884', 'La ley se los prohíbe'], ['1935', 'Votan en elecciones municipales'], ['1949', 'Ley 9.292: votan en todas', 1]] }, gente: ['labarca', 'caffarena'] },
      { f: '8 de enero de 1949', t: 'El voto es de todas', x: ['Se firma la *ley 9.292*. En 1952 las mujeres votan por primera vez para *presidente*.', 'No todo cambia: la mujer *casada* sigue con menos derechos que su marido. Y las comunistas siguen borradas de los registros.'], c: [9, 10], esc: 'dos', d: { a: { t: 'Se gana', l: ['Votar por presidente y Congreso', 'Ser candidatas a esos cargos'] }, b: { t: 'Falta', l: ['Igualdad en el matrimonio', 'Voto para quienes la ley de 1948 excluyó'] } }, gente: ['votofem'] },
      { q: 'orden', id: 'cap-ra-07', t: 'El camino al voto', p: 'Toca los hechos del más antiguo al más reciente.', c: [9], a: ['La ley prohíbe votar a las mujeres', 'Votan en elecciones municipales', 'Se aprueba el sufragio pleno', 'Votan por primera vez para presidente'], e: 'Prohibición expresa (1884), primera votación municipal (1935), ley 9.292 (1949) y elección presidencial (1952).' },
      { f: '4 de septiembre de 1952', t: 'La escoba', x: ['Catorce años de alianzas, alzas de precios y favores cansan a la gente. *Carlos Ibáñez* promete barrer con la politiquería.', 'Gana con casi *47%*. El antiguo dictador vuelve por los votos.'], c: [1, 3], cam: VISTAS.chile, ver: ['stgoP'], gente: ['ibanez'] },
      { q: 'clas', id: 'cap-ra-08', t: '¿Cambió o siguió igual?', p: 'Compara 1938 con 1952.', c: [1, 2, 9], g: ['Cambió', 'Siguió igual'], a: [
        { t: 'El latifundio domina el campo', g: 1, e: 'La reforma agraria llega en los años sesenta.' },
        { t: 'Quiénes pueden votar para presidente', g: 0, e: 'Se suman las mujeres desde 1949.' },
        { t: 'El papel del Estado en la industria', g: 0, e: 'Pasó a crear y dirigir empresas.' },
        { t: 'La dependencia del cobre', g: 1, e: 'Sus impuestos pagaban buena parte de la industrialización.' }] },
      { fin: 1, t: 'Fin de los Gobiernos radicales', x: ['El Estado se volvió *empresario y educador*, y creció la clase media.', 'La *Guerra Fría* llevó a prohibir al Partido Comunista en 1948.', 'Las *mujeres* ganaron el voto pleno en 1949. El campo siguió esperando.'], cam: VISTAS.chile, ver: ['stgo', 'conce', 'coquimbo'] }
    ] }
  ]
};
