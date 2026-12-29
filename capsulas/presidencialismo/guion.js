// Cápsula del Presidencialismo. El formato está explicado en capsulas/emancipacion/guion.js.
const FUENTES = [
  ['Simon Collier y William F. Sater, Historia de Chile, 1808-2017 (Akal, 2018), capítulo 8'],
  ['Cristián Gazmuri, Historia de Chile 1891-1994 (RIL, 2012), secciones 2.5 a 2.8 y 3.10'],
  ['Memoria Chilena: Arturo Alessandri Palma (1868-1950)', 'https://www.memoriachilena.gob.cl/602/w3-article-3307.html'],
  ['Memoria Chilena: Carlos Ibáñez del Campo (1877-1960)', 'https://www.memoriachilena.gob.cl/602/w3-article-3323.html'],
  ['Memoria Chilena: La crisis de 1929', 'https://www.memoriachilena.gob.cl/602/w3-article-601.html'],
  ['Memoria Chilena: La República Socialista', 'https://www.memoriachilena.gob.cl/602/w3-article-3538.html'],
  ['Memoria Chilena: Voto femenino', 'https://www.memoriachilena.gob.cl/602/w3-article-686839.html'],
  ['Simon Collier y William F. Sater, Historia de Chile, 1808-2017 (Akal, 2018), capítulo 10'],
  ['Memoria Chilena: El Frente Popular (1936-1941)', 'https://www.memoriachilena.gob.cl/602/w3-article-3427.html'],
  ['Memoria Chilena: Tratado de 1929', 'https://www.memoriachilena.gob.cl/602/w3-article-92277.html']
];

const GENTE = {
  alessandri: { n: 'Arturo Alessandri', r: 'Presidente, 1920 a 1925 y 1932 a 1938', b: 'civ', ficha: 'arturo-alessandri', d: 'Impulsó la Constitución de 1925. En su segundo gobierno lo apoyó la derecha.' },
  figueroa: { n: 'Emiliano Figueroa', r: 'Presidente, 1925 a 1927', b: 'civ', ficha: 'figueroa', d: 'No pudo mandar a su propio ministro de Guerra, Carlos Ibáñez.' },
  ibanez: { n: 'Carlos Ibáñez del Campo', r: 'Presidente, 1927 a 1931', b: 'mil', ficha: 'ibanez', d: 'Gobernó con represión y obras públicas a la vez. Cayó con la crisis mundial.' },
  montero: { n: 'Juan Esteban Montero', r: 'Presidente, 1931 a 1932', b: 'civ', ficha: 'montero', d: 'Abogado radical que no logró salir de la crisis. Lo derribó un golpe.' },
  grove: { n: 'Marmaduke Grove', r: 'Coronel de aviación', b: 'soc', d: 'Encabezó la República Socialista de 1932 y fue uno de los fundadores del Partido Socialista.' },
  davila: { n: 'Carlos Dávila', r: 'Periodista y político', b: 'soc', d: 'Desplazó a Grove y gobernó por decreto unos cien días.' },
  caffarena: { n: 'Elena Caffarena', r: 'Abogada y feminista', b: 'soc', ficha: 'caffarena', d: 'Fundó en 1935 el MEMCH, que reunió a mujeres de distintas clases sociales.' },
  aguirre: { n: 'Pedro Aguirre Cerda', r: 'Candidato del Frente Popular', b: 'soc', ficha: 'aguirre-cerda', d: 'Profesor y abogado radical. Ganó la elección de 1938 por unos cuatro mil votos.' }
};

const MAPA = {
  ...LUGARES,
  tacnaZ: { k: 'zona', p: [[-70.45, -18.32], [-69.95, -17.6], [-69.6, -17.4], [-70.3, -17.25], [-71, -17.75]], c: 'per', t: 'Tacna,\nvuelve al Perú', tp: [-70.5, -17.55], f: 17 }, aricaZ: { k: 'zona', p: [[-70.42, -18.36], [-69.95, -17.64], [-69.5, -17.6], [-68.95, -18.9], [-70.3, -19.15]], c: 'mil', t: 'Arica,\nqueda en Chile', tp: [-69.7, -18.6], f: 17, ret: 300 },
  masafuera: { k: 'lugar', p: [-80.77, -33.76], t: 'Isla Más Afuera,\npresos políticos', c: 'mil', l: 'd', f: 17, r: 8 }, relega: { k: 'ruta', p: [[-71.7, -33.1], [-76, -33.8], [-80.3, -33.75]], c: 'mil', g: 5, icono: 'barco', dur: 1800 }, aysen: { k: 'lugar', p: [-72.7, -45.4], t: 'Aysén', c: 'mil', l: 'd', ret: 700 },
  nyork: { k: 'lugar', p: [-74, 40.7], t: 'Nueva York', c: 'neu', l: 'd', f: 18, r: 8, tipo: 'pulso' }, onda: { k: 'ruta', p: [[-74.5, 39], [-81, 18], [-83, -4], [-76, -20], [-71.5, -30]], c: 'neu', g: 7, dur: 2600, t: 'Se corta el crédito,\nse cae el cobre', l: 'i', f: 18, en: .5 }, stgoC: { k: 'lugar', p: [-70.65, -33.44], t: 'Chile', c: 'civ', l: 'd', f: 18, r: 8 },
  pampaZ: { k: 'zona', p: [[-70.05, -19.5], [-69.5, -19.4], [-69.35, -21], [-69.4, -23.6], [-69.2, -25.5], [-70, -25.5], [-70.1, -23], [-69.95, -21]], c: 'neu', t: 'Oficinas cerradas', tp: [-69.1, -22.3], l: 'd', f: 17, op: .4 }, alSur: { k: 'ruta', p: [[-69.6, -21.5], [-70.4, -25], [-71.2, -30], [-70.8, -33]], c: 'neu', g: 6, marcha: 1, dur: 2400, t: 'Cesantes', l: 'i', f: 17, en: .5 },
  coqM: { k: 'lugar', p: [-71.34, -29.95], t: 'Coquimbo: se amotina\nla Escuadra', c: 'soc', l: 'i', f: 17, r: 9 }, aviones: { k: 'ruta', p: [[-70.68, -33.4], [-70.9, -31.8], [-71.25, -30.15]], c: 'civ', g: 6, dur: 1600, t: 'Aviones', l: 'd', f: 16, en: .5, ret: 700 }, copN: { k: 'lugar', p: [-70.33, -27.37], t: 'Copiapó, diciembre', c: 'soc', tipo: 'batalla', l: 'd', f: 16, ret: 1500 },
  bosque: { k: 'lugar', p: [-70.69, -33.56], t: 'Base El Bosque', c: 'soc', l: 'b', f: 17, r: 8 }, vuelo: { k: 'ruta', p: [[-70.69, -33.55], [-70.7, -33.5], [-70.66, -33.45]], c: 'soc', g: 6, dur: 1400 }, moneda: { k: 'lugar', p: [-70.654, -33.443], t: 'La Moneda', c: 'civ', l: 'a', f: 17, r: 8 },
  pascua: { k: 'ruta', p: [[-72, -33], [-88, -31], [-108.6, -27.3]], c: 'soc', g: 5, icono: 'barco', dur: 2200 }, ipascua: { k: 'lugar', p: [-109.35, -27.12], t: 'Isla de Pascua:\ndestierro de Grove', c: 'soc', l: 'b', f: 17, ret: 1500 },
  ranquil: { k: 'lugar', p: [-71.3, -38.2], t: 'Ránquil, 1934', c: 'soc', tipo: 'batalla', l: 'd', f: 18 }
};

const GUION = {
  id: 'presidencialismo', t: 'Presidencialismo', a: '1925-1938', volver: '/procesos/presidencialismo/', practicar: '/practica/?proceso=presidencialismo',
  lema: 'Una nueva constitución devuelve la fuerza al presidente. Antes de que funcione habrá una dictadura, la peor crisis del siglo y una república de doce días.',
  unidad: 'Chile en la primera mitad del siglo XX', capas: ['chile', 'centro', 'norte', 'araucania', 'santiago'], portada: { cam: [-79.5, -40, -65, -17.5], ver: ['stgo', 'arica', 'coquimbo', 'temuco'] },
  bandos: { civ: '#1d3fbb', mil: '#4b5a2a', soc: '#d41c4e', per: '#a04a1c' }, leyenda: [['civ', 'gobiernos civiles'], ['mil', 'Ibáñez'], ['soc', 'izquierda y movimientos sociales']],
  imagenes: 'Casi todas las imágenes son fotografías de la época. Cada una indica su autor, si se conoce, y de dónde viene.',
  partes: [
    { id: 'constitucion', t: 'Una constitución y un coronel', a: '1925-1931', b: 'La Constitución de 1925 y el gobierno de Ibáñez', mar: '#ffcb2e', escenas: [
      { f: 'Marzo de 1925', t: 'Vuelve Alessandri', x: ['Miles lo reciben en Santiago. Se había hablado de una *asamblea constituyente*, pero el texto lo prepara una comisión nombrada por él.', 'Los partidos quieren conservar el poder del Congreso. El apoyo del *Ejército* al presidente termina la discusión.'], c: [1], cam: [-71.3, -33.85, -70, -33.05], ver: ['stgoP'], gente: ['alessandri'] },
      { f: 'Agosto y septiembre de 1925', t: 'La Constitución de 1925', x: ['Se aprueba en un *plebiscito* donde vota menos de la mitad de los inscritos. Se promulga el 18 de septiembre.', 'El centro vuelve a ser el *presidente*.'], c: [1, 2], esc: 'documento', d: { t: 'Constitución de 1925', s: 'República presidencial', l: ['Presidente elegido por voto directo, por seis años', 'El Congreso ya no puede botar ministros', 'La Iglesia se separa del Estado', 'La propiedad puede limitarse por interés social'] } },
      { q: 'clas', id: 'cap-pr-01', t: '¿1833 o 1925?', p: 'Decide a qué constitución corresponde cada regla.', c: [1], g: ['1833', '1925'], a: [
        { t: 'El catolicismo es la religión del Estado', g: 0, e: 'La Constitución de 1925 separó a la Iglesia del Estado.' },
        { t: 'El presidente se elige por votación directa', g: 1, e: 'Antes votaban electores.' },
        { t: 'El mandato presidencial dura seis años', g: 1, e: 'En la de 1833 duraba cinco.' },
        { t: 'El presidente podía reelegirse de inmediato, en su texto original', g: 0, e: 'De ahí salieron los decenios. Se prohibió en 1871.' }] },
      { f: '1925 a 1927', t: 'El ministro que manda más', x: ['Alessandri choca con su ministro de Guerra, el coronel *Carlos Ibáñez*, y renuncia en octubre. Gana *Emiliano Figueroa*, candidato de casi todos los partidos.', 'Ibáñez sigue de ministro. En 1927 Figueroa también se va.'], c: [1], esc: 'pasos', d: { t: 'El camino de Ibáñez', l: [['1925', 'Ministro de Guerra'], ['Febrero de 1927', 'Ministro del Interior'], ['Mayo de 1927', 'Presidente, con 98% y sin competencia real', 1]] }, gente: ['figueroa', 'ibanez'] },
      { f: '1927 a 1931', t: 'Relegados', x: ['Unos doscientos políticos son relegados o expulsados. El *Partido Comunista* queda prohibido. Hay presos en la isla *Más Afuera*.', 'En 1930 los partidos se reparten el Congreso sin elección popular: es el *Congreso termal*, acordado en las termas de Chillán.'], c: [1, 4], cam: [-84, -46.5, -68, -30.5], ver: ['stgo', 'chillan', 'relega', 'masafuera', 'aysen'], gente: ['ibanez'] },
      { f: '1927 a 1931', t: 'El Estado que construyó', x: ['Con ese mismo puño ordena el Estado. Crea *Carabineros*, la *Contraloría*, la *Fuerza Aérea* y cajas de crédito. Reúne las leyes laborales en un *Código del Trabajo*.', 'Construye caminos, puertos y escuelas, con *préstamos extranjeros*.'], c: [1, 4], esc: 'dos', d: { a: { t: 'Represión', l: ['Destierros y censura', 'Congreso sin elección', 'Sindicatos vigilados'] }, b: { t: 'Construcción', l: ['Carabineros y Contraloría', 'Código del Trabajo', 'Obras públicas con dinero prestado'] } } },
      { f: '3 de junio de 1929', t: 'La frontera se cierra', x: ['Casi medio siglo después de la guerra, Chile y Perú firman el *Tratado de Lima*. *Tacna* vuelve al Perú y *Arica* queda en Chile.', 'El plebiscito prometido en 1883 nunca se hizo.'], c: [10], cam: [-72.2, -19.8, -68.2, -16.7], ver: ['tacnaZ', 'aricaZ', 'arica', 'tacna'] },
      { q: 'alt', id: 'cap-pr-02', t: 'Dos caras de Ibáñez', p: '¿Qué característica resume mejor el gobierno de Ibáñez entre 1927 y 1931?', c: [1, 4], a: [
        { t: 'Un gobierno débil, dominado por los partidos', e: 'Los partidos fueron los dominados. Él armó hasta el Congreso.' },
        { t: 'Un gobierno autoritario que amplió las funciones del Estado', ok: 1, e: 'Persiguió opositores y a la vez creó instituciones que siguen existiendo.' },
        { t: 'Un gobierno socialista que expropió las grandes industrias', e: 'Prohibió al Partido Comunista y se apoyó en créditos externos.' },
        { t: 'Un gobierno que redujo el Estado para pagar la deuda', e: 'Al revés: gastó y se endeudó para hacer obras.' }] },
      { fin: 1, t: 'Fin de la primera parte', x: ['La *Constitución de 1925* fortaleció al presidente y separó a la *Iglesia del Estado*.', '*Ibáñez* gobernó con represión y, a la vez, construyó instituciones estatales.', 'Todo dependía del *crédito extranjero*. En 1929 se corta.'], cam: VISTAS.centro, ver: ['stgo', 'valpo'] }
    ] },
    { id: 'crisis29', t: 'La peor crisis del mundo', a: '1929-1932', b: 'La Gran Depresión, la caída de Ibáñez y la República Socialista', mar: '#2c2440', escenas: [
      { f: 'Octubre de 1929', t: 'Se cae la bolsa', x: ['Quiebra la bolsa de *Nueva York*. El mundo deja de comprar y los bancos dejan de prestar.', 'Chile vivía justamente de eso: vender *salitre y cobre* y pedir prestado.'], c: [1, 5], cam: [-124, -44, -30, 50], ver: ['nyork', 'onda', 'stgoC'] },
      { f: '1929 a 1932', t: 'El país más golpeado', x: ['Las exportaciones de cobre caen de *111 a 33 millones de dólares*. La Sociedad de las Naciones considera a Chile el país más afectado del mundo.', 'Chile deja de pagar su deuda externa.'], c: [1], esc: 'barras', d: { t: 'Exportaciones de cobre', l: [['Antes de la crisis', 111, '111 millones de dólares'], ['En la crisis', 33, '33 millones', 1]], n: 'Valor anual en dólares de la época.', max: 150 } },
      { f: '1930 a 1932', t: 'La pampa se vacía', x: ['De unos 60.000 trabajadores salitreros quedan cerca de *8.000*. Las familias bajan al sur buscando comida.', 'En Santiago hay *albergues y ollas comunes*. Ahí se cruzan la miseria y la rabia.'], c: [1, 5], cam: [-79, -36.5, -65.5, -18], ver: ['pampaZ', 'stgo', 'alSur'], gente: ['ollas'] },
      { f: '26 de julio de 1931', t: 'Cae Ibáñez', x: ['Paran los estudiantes, los *médicos*, los abogados y los profesores. La represión deja cerca de una docena de muertos.', 'El 26 de julio Ibáñez deja el poder y cruza a Argentina.'], c: [1], cam: [-71.3, -33.85, -70, -33.05], ver: ['stgoP'], gente: ['ibanez', 'caida'] },
      { q: 'alt', id: 'cap-pr-03', t: 'Por qué a Chile le dolió más', p: '¿Qué característica de la economía chilena explica que la crisis de 1929 la golpeara tan fuerte?', c: [1, 5], a: [
        { t: 'Tenía demasiadas industrias que competían con Europa', e: 'La industria chilena era pequeña y vendía dentro del país.' },
        { t: 'Había cerrado su comercio con el exterior', e: 'Estaba muy abierta, y ese fue el problema.' },
        { t: 'Vivía de exportar pocos minerales y de créditos externos', ok: 1, e: 'Cuando se cortaron las ventas y los préstamos al mismo tiempo, el Estado se quedó sin ingresos.' },
        { t: 'Su población dependía solo de la agricultura de exportación', e: 'La base de las exportaciones era minera.' }] },
      { f: 'Septiembre de 1931', t: 'Se subleva la Escuadra', x: ['La marinería se amotina en *Coquimbo* contra una rebaja de sueldos y pide reformas sociales. La aviación ataca sus barcos.', 'El presidente *Juan Esteban Montero* resiste, pero queda débil.'], c: [1], cam: [-75.6, -34.4, -67.6, -26.2], ver: ['stgo', 'coqM', 'aviones', 'copN'], gente: ['montero'] },
      { f: '4 de junio de 1932', t: 'La República Socialista', x: ['Aviones de El Bosque vuelan sobre *La Moneda*. *Marmaduke Grove*, Eugenio Matte y *Carlos Dávila* toman el poder.', 'Ordenan devolver las herramientas y la ropa que la gente había *empeñado*, y suspenden los desalojos.'], c: [1, 6], cam: [-70.8, -33.6, -70.55, -33.39], ver: ['bosque', 'vuelo', 'moneda'], gente: ['grove', 'davila', 'republica'] },
      { f: '16 de junio de 1932', t: 'Doce días', x: ['Dávila desplaza a Grove y lo manda a *Isla de Pascua*. Gobierna unos cien días por decreto.', 'En octubre hay elecciones: gana Alessandri con 54%. Grove, recién vuelto del destierro, saca *18%*. En 1933 nace el *Partido Socialista*.'], c: [1, 9], cam: [-116, -44, -62, -16], ver: ['stgo', 'pascua', 'ipascua'], gente: ['grove'] },
      { q: 'orden', id: 'cap-pr-04', t: 'Tres años de vértigo', p: 'Toca los hechos del más antiguo al más reciente.', c: [1], a: ['Quiebra la bolsa de Nueva York', 'Caída de Ibáñez', 'Sublevación de la Escuadra', 'República Socialista'], e: 'Bolsa de Nueva York (octubre de 1929), caída de Ibáñez (julio de 1931), sublevación (septiembre de 1931) y República Socialista (junio de 1932).' },
      { fin: 1, t: 'Fin de la crisis', x: ['La crisis fue *económica* y también *política*: en 1931 y 1932 cayeron varios gobiernos.', 'Mostró el riesgo de depender de *pocas exportaciones* y de préstamos.', 'La *República Socialista* duró poco, pero de ahí surgió el Partido Socialista.'], cam: VISTAS.chile, ver: ['stgo', 'coquimbo', 'copiapo'] }
    ] },
    { id: 'segundo-alessandri', t: 'Orden, industria y sangre', a: '1932-1938', b: 'El segundo Alessandri, el voto municipal femenino y el Seguro Obrero', mar: '#1f8f86', escenas: [
      { f: '1932', t: 'El León vuelve distinto', x: ['*Alessandri* regresa, ahora con apoyo de la derecha. Quiere a los militares en los cuarteles y tolera a las *Milicias Republicanas*, un ejército de civiles.', 'Desde aquí el régimen presidencial de 1925 funciona de verdad.'], c: [1, 3], cam: [-71.3, -33.85, -70, -33.05], ver: ['stgoP'], gente: ['alessandri'] },
      { f: '1932 a 1938', t: 'Hacer aquí lo que no llega', x: ['Sin dólares y con *aranceles* altos, importar es carísimo. Conviene fabricar en Chile telas, zapatos y alimentos.', 'Es la *industrialización por sustitución de importaciones*. Empieza antes de la CORFO.'], c: [8, 1], esc: 'pasos', d: { t: 'Por qué crece la industria', l: [['1929', 'La crisis deja al país sin dólares'], ['Después', 'Aranceles altos encarecen lo importado'], ['Resultado', 'Fabricar en Chile se vuelve negocio', 1]] } },
      { q: 'alt', id: 'cap-pr-05', t: 'Antes de la CORFO', p: '¿Cuál de estas afirmaciones sobre la industrialización chilena es correcta?', c: [8, 1], a: [
        { t: 'Creció desde los años treinta, como respuesta a la crisis', ok: 1, e: 'La CORFO, creada en 1939, la profundizó con planes y créditos del Estado.' },
        { t: 'Comenzó con la CORFO, porque antes no había industrias', e: 'Había fábricas desde el siglo XIX y crecieron mucho tras la crisis.' },
        { t: 'Fue posible porque se eliminaron los aranceles', e: 'Los aranceles subieron. Eso protegió a la producción local.' },
        { t: 'Se basó en exportar productos industriales a Europa', e: 'Su meta era el mercado interno.' }] },
      { f: '1934 y 1935', t: 'Ellas votan, a medias', x: ['Una ley de 1934 permite que las mujeres voten en elecciones *municipales*. Lo hacen por primera vez en 1935.', 'Ese año *Elena Caffarena* y otras fundan el *MEMCH*. El voto presidencial llegará recién en 1949.'], c: [7], esc: 'pasos', d: { t: 'El voto femenino', l: [['1935', 'Primera votación municipal con mujeres', 1], ['1949', 'Ley del voto pleno'], ['1952', 'Votan por primera vez para presidente']] }, gente: ['caffarena', 'sufragio'] },
      { f: '1934', t: 'Ránquil', x: ['En la cordillera al interior de Cautín, campesinos expulsados de sus tierras se *levantan*.', 'La policía mata al menos a cien. En el campo la ley laboral casi no existe.'], c: [1], cam: [-74.4, -39.8, -69.6, -36.4], ver: ['temuco', 'conce', 'ranquil'] },
      { f: '5 de septiembre de 1938', t: 'El Seguro Obrero', x: ['Jóvenes *nacistas* que apoyan a Ibáñez se toman la Universidad y el edificio del *Seguro Obrero*, a pasos de La Moneda.', 'Se rinden y los *fusilan*. Mueren unos sesenta: 59 según Memoria Chilena, 61 según Collier y Sater.'], c: [1, 9], cam: [-70.72, -33.49, -70.59, -33.4], ver: ['moneda', 'seguro'], gente: ['seguroF'] },
      { f: '25 de octubre de 1938', t: 'Cuatro mil votos', x: ['Ibáñez retira su candidatura y sus seguidores votan contra la derecha. Gana *Pedro Aguirre Cerda*, del *Frente Popular*.', 'La diferencia es mínima: unos cuatro mil votos.'], c: [1, 9], esc: 'numero', d: { n: '4.000', t: 'Votos de diferencia, aproximadamente', s: 'Aguirre Cerda contra Gustavo Ross, 1938' }, gente: ['aguirre'] },
      { q: 'alt', id: 'cap-pr-06', t: 'De la matanza a la urna', p: '¿Cómo influyó la matanza del Seguro Obrero en la elección de 1938?', c: [1, 9], a: [
        { t: 'Provocó que se suspendiera la votación', e: 'La elección se hizo en octubre, según lo previsto.' },
        { t: 'Hizo que el Ejército tomara el poder antes de votar', e: 'No hubo golpe. El sistema presidencial siguió funcionando.' },
        { t: 'Aumentó el apoyo al candidato del gobierno', e: 'Gustavo Ross perdió apoyo: el gobierno quedó como responsable.' },
        { t: 'Llevó a los seguidores de Ibáñez a votar por Aguirre Cerda', ok: 1, e: 'Con una diferencia tan estrecha, ese apoyo fue decisivo.' }] },
      { q: 'mapa', id: 'cap-pr-07', t: 'Ubícate', p: '¿En qué puerto se sublevó la Escuadra en septiembre de 1931?', c: [1], cam: [-76.5, -39.5, -66.5, -17.6], ver: [], a: [
        { p: [-70.32, -18.48], t: 'Arica', e: 'Arica había quedado en Chile por el tratado de 1929.' },
        { p: [-71.34, -29.95], t: 'Coquimbo', ok: 1, e: 'Ahí estaba fondeada la Escuadra. La aviación la atacó el 6 de septiembre.' },
        { p: [-71.63, -33.04], t: 'Valparaíso', e: 'Es el puerto principal de la Armada, pero el motín partió más al norte.' },
        { p: [-73.11, -36.72], t: 'Talcahuano', e: 'El movimiento se extendió a la base de Talcahuano, pero no comenzó ahí.' }] },
      { q: 'clas', id: 'cap-pr-08', t: '¿Cambió o siguió igual?', p: 'Compara 1925 con 1938.', c: [1, 7], g: ['Cambió', 'Siguió igual'], a: [
        { t: 'El peso de la industria en la economía', g: 0, e: 'Creció al reemplazar importaciones.' },
        { t: 'Campesinos sin sindicatos efectivos', g: 1, e: 'Habrá que esperar hasta 1967.' },
        { t: 'Voto femenino municipal', g: 0, e: 'Existe desde 1935.' },
        { t: 'Dependencia de las exportaciones mineras', g: 1, e: 'El cobre ocupó el lugar del salitre.' }] },
      { fin: 1, t: 'Fin del Presidencialismo', x: ['El régimen de 1925 se estabilizó recién en *1932*.', 'La *industrialización* partió como respuesta a la crisis. La CORFO la profundizó después.', 'La matanza del *Seguro Obrero* ayudó a que ganara el *Frente Popular* en 1938.'], cam: VISTAS.chile, ver: ['stgo', 'coquimbo', 'temuco'] }
    ] }
  ]
};
MAPA.seguro = { k: 'lugar', p: [-70.6525, -33.4395], t: 'Seguro Obrero', c: 'soc', tipo: 'batalla', l: 'd', f: 17, ret: 500 };
