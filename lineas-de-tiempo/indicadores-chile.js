// Indicadores de Chile por año: población, moneda, salario mínimo, salud y economía.
// Cada dato rige desde su año «a» hasta el dato siguiente. Toda cifra lleva su fuente en «s».
// Si no hay una cifra confiable, se dice. No se estiman valores intermedios.
{
  const mc = (n, t, h = '') => ['Memoria Chilena, ' + t, 'https://www.memoriachilena.gob.cl/602/w3-article-' + n + '.html' + h];
  const CR = '#cronologia'; // la cifra está en la cronología de esa página
  const ley = (n, t) => ['BCN, ' + t, 'https://www.bcn.cl/leychile/navegar?idLey=' + n];
  const norma = (n, t) => ['BCN, ' + t, 'https://www.bcn.cl/leychile/navegar?idNorma=' + n];
  const F = {
    censos: mc(31530, 'Los censos de población en Chile, cronología', CR),
    censosIne: ['INE, Retratos de los censos', 'https://www.ine.gob.cl/docs/default-source/ine-ciudadano/definiciones-estad%C3%ADsticas/censo/tabla-retratos-de-los-censos.pdf'],
    urbana: mc(750, 'Migración campo ciudad, cronología', CR),
    censo2002: ['INE, Síntesis del censo 2002', 'https://www.ine.gob.cl/docs/default-source/censo-de-poblacion-y-vivienda/publicaciones-y-anuarios/2002/sintesiscensal-2002.pdf'],
    censo2017: ['INE, Síntesis del censo 2017', 'https://www.ine.gob.cl/docs/default-source/censo-de-poblacion-y-vivienda/publicaciones-y-anuarios/2017/publicaci%C3%B3n-de-resultados/sintesis-de-resultados-censo2017.pdf'],
    censo2024: ['INE, Primeros resultados del censo 2024', 'https://www.ine.gob.cl/sala-de-prensa/prensa/general/noticia/2025/03/27/primeros-resultados-del-censo-2024-18.480.432-personas-fueron-censadas-en-chile-manteni%C3%A9ndose-la-tendencia-de-envejecimiento-de-la-poblaci%C3%B3n'],
    cmf: ['CMF Educa, ¿Desde cuándo el peso es la moneda nacional?', 'https://www.cmfchile.cl/educa/621/w3-article-27157.html'],
    inflacion: mc(3462, 'Inflación en Chile (1878-2002), cronología', CR),
    hacienda: ['Ministerio de Hacienda, 200 años de historia, capítulo II', 'https://biblio.hacienda.cl/200-anos-del-ministerio-de-hacienda-de-la-republica-de-chile/capitulo-ii-1880-1925-el-ministerio-de-hacienda-durante-el-periodo-parlamentario'],
    bengoa: ['José Bengoa, Historia rural de Chile central, tomo II, LOM, 2015'],
    inquilinos: ['Tancredo Pinochet, Inquilinos en la hacienda de Su Excelencia, 1916 (LOM, 2010)'],
    yanez: ['Juan Carlos Yáñez, Cuando los médicos hablaron de economía, 2019', 'https://scielo.org.mx/pdf/alhe/v26n2/2007-3496-alhe-26-02-955.pdf'],
    campesinos: ['Dirección del Trabajo, estudio sobre la sindicalización campesina', 'https://www.dt.gob.cl/portal/1629/articles-114046_recurso_1.pdf'],
    haciendaRural: mc(695, 'La hacienda (1830-1930)'),
    tablas: ['INE, Tablas abreviadas de mortalidad 2001-2002', 'https://www.ine.gob.cl/docs/default-source/demografia-y-migracion/publicaciones-y-anuarios/mortalidad/ine_tablas-abreviadas-de-mortalidad-por-sexo-pa%C3%ADs-y-regiones-2001-2002_(2004).pdf?sfvrsn=4a0929b3_4'],
    vitales: ['INE, Estadísticas vitales', 'https://www.ine.gob.cl/sala-de-prensa/prensa/general/noticia/2025/03/17/estad%C3%ADsticas-vitales-fecundidad-en-chile-sigue-bajo-del-nivel-de-reemplazo-generacional'],
    infantil: ['Llorca-Jaña y otros, Mortalidad general e infantil en Chile, Revista Médica de Chile, 2021', 'https://www.revistamedicadechile.cl/index.php/rmedica/article/download/8901/7133/113294'],
    epidemias: mc(93708, 'Epidemias'),
    vacuna: mc(545921, 'La vacunación en Chile (1805-1923), cronología', CR),
    medicina: mc(31485, 'Profesionalización de la medicina en Chile, cronología', CR),
    saludPob: mc(97698, 'Salud de la población'),
    laboral: mc(3633, 'Orígenes de la legislación laboral en Chile, cronología', CR),
    minsal: ['Ministerio de Salud, Hitos de la salud chilena', 'https://www.minsal.cl/hitos-de-la-salud-chilena/'],
    trigo: mc(94448, 'Exportación de trigo'),
    ciclos: mc(727, 'Los ciclos mineros del cobre y la plata (1820-1880)'),
    salitre: mc(3309, 'La industria del salitre en Chile (1880-1930)'),
    granMineria: mc(3632, 'Origen de la gran minería del cobre'),
    nacionalizacion: mc(3622, 'La nacionalización de la gran minería del cobre'),
    corfo: mc(3508, 'Corporación de Fomento a la Producción'),
    pinto: ['Gabriel Salazar y Julio Pinto, Historia contemporánea de Chile, tomo III, LOM, 2002'],
    bcentral: ['Banco Central, 100 años de política económica y comercio exterior', 'https://www.bcentral.cl/w/blog/100-anios-de-politica-economica-y-comercio-exterior-de-chile']
  };

  const conPag = ([t, u], n, pre = 'p. ') => [`${t}, ${pre}${n}`, u];

  const POBLACION = [
    { a: 1813, n: 823685, parcial: 1, d: 'El censo de 1813 no incluyó Santiago ni Concepción, por lo que el país tenía más habitantes que esa cifra.', s: [F.censos] },
    { a: 1835, n: 1010332, s: [F.censos] },
    { a: 1843, n: 1083801, s: [F.censosIne] },
    { a: 1854, n: 1439120, s: [F.censos] },
    { a: 1865, n: 1819223, s: [F.censos] },
    { a: 1875, n: 2075971, s: [F.censos] },
    { a: 1885, n: 2507005, u: 42, s: [F.censos, F.urbana] },
    { a: 1895, n: 2695625, u: 46, s: [F.censos, F.urbana] },
    { a: 1907, n: 3231022, u: 43, s: [F.censos, F.urbana] },
    { a: 1920, n: 3730235, u: 46, d: 'Memoria Chilena publica 3.720.235 para este censo; aquí se usa la cifra del INE.', s: [F.censosIne, F.urbana] },
    { a: 1930, n: 4287445, u: 49, s: [F.censos, F.urbana] },
    { a: 1940, n: 5023539, u: 53, d: 'Es el primer censo de esta serie con más población urbana que rural.', s: [F.censos, F.urbana] },
    { a: 1952, n: 5932995, u: 60, s: [F.censos, F.urbana] },
    { a: 1960, n: 7374115, s: [F.censos] },
    { a: 1970, n: 8884768, s: [F.censos] },
    { a: 1982, n: 11329736, s: [F.censos] },
    { a: 1992, n: 13348401, u: 83.5, s: [F.censos, F.censo2002] },
    { a: 2002, n: 15116435, u: 86.6, d: 'El censo de 2012 no se usa porque sus resultados fueron descartados por problemas técnicos.', s: [F.censos, F.censo2002] },
    { a: 2017, n: 17574003, u: 87.8, s: [F.censos, F.censo2017] },
    { a: 2024, n: 18480432, d: 'El 14% de la población tiene 65 años o más. En 1992 era el 6,6%.', s: [F.censo2024] }
  ];

  const MONEDA = [
    { a: 1810, v: 'Reales y pesos de plata', c: 'Sistema heredado de la Colonia', d: 'En 1817, durante la Independencia, se acuñaron las primeras monedas de plata de un peso.', s: [F.cmf] },
    { a: 1851, v: 'Peso decimal', c: 'Un peso se divide en 100 centavos', d: 'Desde 1860 los bancos privados también emitieron billetes, que se podían cambiar por oro o plata.', s: [F.cmf] },
    { a: 1878, v: 'Peso de papel', c: 'El billete ya no se cambia por metal', d: 'La inconvertibilidad se decretó en la crisis de 1878. Se volvió al oro en 1895, pero duró solo hasta 1898. El peso perdió valor durante el período.', s: [F.inflacion, F.hacienda] },
    { a: 1925, v: 'Peso del Banco Central', c: 'El Banco Central se creó en 1925', d: 'El patrón oro terminó en 1932. Desde mediados de los años cuarenta la inflación se volvió crónica.', s: [F.cmf, F.inflacion] },
    { a: 1960, v: 'Escudo (E°)', c: '1 escudo = 1.000 pesos antiguos', d: 'La Ley 13.305 de 1959 creó la nueva unidad y comenzó a usarse en 1960. En 1973 la inflación anual llegó a 606,1%.', s: [ley(13305, 'Ley 13.305'), F.cmf, F.inflacion] },
    { a: 1975, v: 'Peso actual ($)', c: '1 peso = 1.000 escudos', d: 'Rige desde el 29 de septiembre de 1975. Un peso actual equivale legalmente a 1.000.000 de pesos anteriores a 1960. La inflación bajó a un dígito en 1998.', s: [norma(6492, 'Decreto Ley 1.123'), F.inflacion] }
  ];

  const NO = 'No existía';
  const SALARIO = [
    { a: 1810, v: NO, c: 'Sin cifra nacional confiable de salarios', d: 'En el campo, muchos inquilinos recibían regalías, como el uso de tierra, en vez de dinero.', s: [F.haciendaRural] },
    { a: 1885, v: NO, c: 'Peón de 25 a 30 centavos al día en un fundo de Talca', d: 'Es el jornal máximo del peón que cada inquilino debía aportar a la hacienda Numpay; a otros se les podía pagar más. Es el caso de un solo fundo, no un promedio nacional.', s: [conPag(F.bengoa, 100), F.haciendaRural] },
    { a: 1892, v: NO, c: 'Peón: 65 centavos al día en Macul', d: 'Lo cuenta el viajero Octavio Velasco del Real, en un libro de 1892 sobre la hacienda Cousiño Macul. Los inquilinos ganaban 55 centavos, pero tenían vivienda y un pedazo de tierra. Es un solo fundo, no un promedio nacional.', s: [conPag(F.bengoa, 63)] },
    { a: 1910, v: NO, c: 'Peón: 70 centavos al día en Yáquil', d: 'En esa hacienda de Colchagua, el inquilino ganaba 60 centavos y tenía casa, tierra para sembrar y comida los días de trabajo. Es un solo fundo, no un promedio nacional.', s: [conPag(F.bengoa, 137)] },
    { a: 1916, v: NO, c: 'Peón: $1 al día en la hacienda del Presidente', d: 'El periodista Tancredo Pinochet visitó disfrazado la hacienda del Presidente Sanfuentes. El mayordomo le dijo que el trabajador de afuera ganaba un peso y el inquilino, 60 centavos. Es un solo fundo, no un promedio nacional.', s: [conPag(F.inquilinos, 'crónica del 17 de marzo de 1916', '')] },
    { a: 1924, v: 'En la ley, no en la práctica', c: 'Ley 4.053, primeras leyes laborales', d: 'El artículo 22 ordenaba un mínimo de entre dos tercios y tres cuartos del salario normal, fijado cada año por una comisión de obreros y patrones. No cubría la agricultura, el servicio doméstico ni el comercio, y casi no se aplicó.', s: [ley(4053, 'Ley 4.053, artículos 1 y 22'), F.yanez] },
    { a: 1934, v: '$10 al día, solo en el salitre', c: '$15 para casados y padres de familia', d: 'La Ley 5.350 fijó ese mínimo transitorio para los obreros del salitre, mientras se aplicaba el sistema de comisiones mixtas de patrones y obreros.', s: [ley(5350, 'Ley 5.350, artículo 48 y transitorio')] },
    { a: 1937, v: 'Sueldo vital', c: 'Solo para empleados particulares', d: 'La Ley 6.020 cubría a los empleados particulares, no a los obreros. El salario medio en la industria de Santiago era de $14,40 diarios en 1937.', s: [ley(6020, 'Ley 6.020, artículo 1'), F.yanez] },
    { a: 1953, v: 'Mínimo agrícola', c: 'Se suma al sueldo vital de los empleados', d: 'El DFL 244 creó un salario mínimo para los obreros agrícolas. Al menos el 25% debía pagarse en dinero.', s: [norma(5174, 'DFL 244'), F.campesinos] },
    { a: 1956, v: '$50 por hora', c: 'Monto de 1956 para obreros urbanos', d: 'Regía para la industria, el comercio y los servicios del Estado, y después se reajustó. Son pesos anteriores al escudo. Los obreros agrícolas siguieron con un mínimo aparte y más bajo.', s: [ley(12006, 'Ley 12.006'), F.campesinos] },
    { a: 1965, v: 'Igual en campo y ciudad', c: 'Obreros agrícolas e industriales', d: 'Desde el 1 de mayo de 1965, la Ley 16.250 extendió al campo el mínimo de la industria y el comercio, con al menos un 75% pagado en dinero. No incluimos el monto, porque cambiaba con frecuencia.', s: [ley(16250, 'Ley 16.250, artículo 80'), F.campesinos] },
    { a: 1974, v: 'E° 18.000 al mes', c: 'Nace el ingreso mínimo mensual', d: 'Se fijó para la jornada completa desde enero de 1974. Con el cambio de moneda de 1975, 18.000 escudos pasaron a ser 18 pesos.', s: [norma(5929, 'Decreto Ley 275')] },
    { a: 1987, m: 11335, s: [ley(18647, 'Ley 18.647')] },
    { a: 1990, m: 26000, d: 'En junio de 1990 subió de $18.000 a $26.000.', s: [['Ley 18.981', 'https://docs.chile.justia.com/nacionales/leyes/ley-n-18-981.pdf']] },
    { a: 1998, m: 80500, s: [ley(19564, 'Ley 19.564')] },
    { a: 1999, m: 90500, s: [ley(19564, 'Ley 19.564')] },
    { a: 2000, m: 100000, s: [ley(19564, 'Ley 19.564')] },
    { a: 2004, m: 120000, s: [['Dirección del Trabajo', 'https://dt.gob.cl/portal/1627/w3-article-64171.html']] },
    { a: 2010, m: 172000, s: [ley(20449, 'Ley 20.449')] },
    { a: 2014, m: 225000, s: [ley(20763, 'Ley 20.763')] },
    { a: 2015, m: 241000, s: [ley(20763, 'Ley 20.763')] },
    { a: 2016, m: 250000, s: [ley(20763, 'Ley 20.763')] },
    { a: 2023, m: 460000, s: [ley(21578, 'Ley 21.578')] },
    { a: 2024, m: 500000, s: [ley(21578, 'Ley 21.578')] },
    { a: 2025, m: 529000, s: [['Ministerio del Trabajo, Ley 21.751', 'https://www.mintrab.gob.cl/ya-es-una-realidad-diario-oficial-publica-ley-21-751-que-reajusta-el-monto-del-ingreso-minimo-mensual/']] },
    { a: 2026, m: 553553, d: 'Rige desde mayo de 2026.', s: [['Diario Oficial, Ley 21.830', 'https://www.diariooficial.interior.gob.cl/publicaciones/2026/06/22/44481-B/01/2829298.pdf']] }
  ];

  // Esperanza de vida al nacer, ambos sexos.
  const VIDA = [
    { a: 1920, n: 31.54, t: '1919-1922' }, { a: 1930, n: 40.59, t: '1929-1932' }, { a: 1940, n: 41.83, t: '1939-1942' },
    { a: 1952, n: 54.85, t: '1952-1953' }, { a: 1960, n: 57.07, t: '1960-1961' }, { a: 1969, n: 61.53, t: '1969-1970' },
    { a: 1980, n: 70.70, t: '1980-1985' }, { a: 1991, n: 74.26, t: '1991-1992' }, { a: 2001, n: 77.36, t: '2001-2002' },
    { a: 2022, n: 79.72, t: '2022' }
  ];
  // Muertes antes del primer año por cada 1.000 nacidos vivos. Promedio de cada período.
  const INFANTIL = [
    { a: 1915, z: 1919, n: 265.2 }, { a: 1920, z: 1929, n: 250.2 }, { a: 1930, z: 1939, n: 242.9 }, { a: 1940, z: 1949, n: 182.1 },
    { a: 1950, z: 1959, n: 130.2 }, { a: 1960, z: 1969, n: 108.8 }, { a: 1970, z: 1979, n: 63.4 }, { a: 1980, z: 1989, n: 23.0 },
    { a: 1990, z: 1999, n: 12.9 }, { a: 2000, z: 2009, n: 8.4 }, { a: 2010, z: 2017, n: 7.2 }, { a: 2022, z: 2022, n: 5.9 }
  ];
  const SALUD = [
    { a: 1810, d: 'La vacuna contra la viruela había llegado en 1805 y la difundían juntas de vacuna. No hay estadísticas nacionales de salud para estos años.', s: [F.vacuna] },
    { a: 1832, d: 'En 1832 se creó la Junta de Beneficencia y Salud Pública y en 1833 la Escuela de Medicina. La mayoría seguía recurriendo a meicas y curanderas.', s: [F.medicina] },
    { a: 1860, d: 'La mortalidad general superaba las 25 muertes por cada 1.000 habitantes. El cólera de 1886-1887 mató hasta al 5% de la población en las ciudades más afectadas.', s: [F.saludPob, F.epidemias] },
    { a: 1892, d: 'Se creó el Consejo Superior de Higiene Pública. Siguieron las epidemias: la viruela mató a unas 14.000 personas entre 1905 y 1906.', s: [F.medicina, F.epidemias] },
    { a: 1918, d: 'El Código Sanitario de 1918 hizo obligatoria la vacunación. En 1920 morían 34 de cada 1.000 habitantes al año.', s: [F.vacuna, F.saludPob] },
    { a: 1924, d: 'La Ley 4.054 creó el seguro obligatorio de enfermedad e invalidez. El Estado empezó a reemplazar a la caridad. Desde 1937 se repartió leche a menores de dos años.', s: [F.laboral, F.minsal] },
    { a: 1952, d: 'La Ley 10.383 creó el Servicio Nacional de Salud. La viruela se declaró erradicada de Chile en 1959.', s: [F.minsal, F.vacuna] },
    { a: 1979, d: 'Se creó Fonasa en 1979 y las isapres en 1981, con lo que el sistema quedó dividido entre público y privado.', s: [F.minsal] },
    { a: 2005, d: 'Comenzaron las garantías explícitas en salud, conocidas como plan AUGE.', s: [F.minsal] }
  ];

  const ECONOMIA = [
    { a: 1810, v: 'Agricultura y minería', c: 'Trigo para Perú y minas del Norte Chico', d: 'El comercio de trigo con Perú era inestable. La guerra de independencia dañó la economía del sur, y Perú cerró su mercado al trigo chileno en 1824.', s: [F.trigo, F.haciendaRural] },
    { a: 1825, v: 'Cobre y plata', c: 'Chañarcillo se descubre en 1832', d: 'La demanda británica impulsó los envíos de cobre. La plata de Chañarcillo enriqueció a Copiapó.', s: [F.ciclos] },
    { a: 1848, v: 'Trigo, plata y cobre', c: 'Se vende a California, Australia e Inglaterra', d: 'Tres productos concentraban la exportación. Gran Bretaña compraba entre el 50% y el 75% del total. En la década de 1870 Chile fue el primer exportador mundial de cobre.', s: [F.trigo, F.ciclos, F.pinto] },
    { a: 1874, v: 'Crisis de las exportaciones', c: 'Caen el trigo, la plata y el cobre', d: 'Bajaron los precios internacionales. Estados Unidos y Argentina producían trigo más barato.', s: [F.ciclos, F.trigo] },
    { a: 1880, v: 'Salitre', c: 'Casi la mitad de los ingresos del Estado hacia 1890', d: 'La Guerra del Pacífico entregó a Chile las provincias salitreras. Durante el gobierno de Germán Riesco (1901-1906), su ministro de Hacienda calculó que el salitre era el 76,4% de las exportaciones. El salitre sintético y la crisis de 1929 cerraron el ciclo.', s: [F.salitre, F.hacienda, F.bcentral] },
    { a: 1930, v: 'Fin del ciclo del salitre', c: 'Las exportaciones cayeron 78,3% hasta 1932', d: 'La caída se mide respecto de 1927-1929. El cobre ya era el principal producto exportado desde la segunda mitad de los años veinte.', s: [F.pinto, F.bcentral] },
    { a: 1939, v: 'Cobre e industria nacional', c: 'La Corfo se crea en 1939', d: 'El Estado impulsó la electricidad (Endesa), el acero (CAP) y el petróleo (ENAP). A mediados de los años cincuenta la gran minería del cobre aportaba cerca del 60% de las exportaciones.', s: [F.corfo, F.pinto] },
    { a: 1971, v: 'Cobre nacionalizado', c: 'Ley aprobada el 11 de julio de 1971', d: 'El Congreso aprobó por unanimidad la nacionalización de la gran minería. Los demás productos eran solo el 9,5% de las exportaciones.', s: [F.nacionalizacion, F.pinto] },
    { a: 1974, v: 'Cobre, fruta, madera y pesca', c: 'Apertura al comercio exterior', d: 'Los productos distintos del cobre pasaron del 9,5% de las exportaciones en 1971 a más del 35% en 1981. El modelo también trajo alto desempleo y quiebras, sobre todo en la crisis de 1982.', s: [F.pinto, mc(719, 'La transformación económica chilena')] },
    { a: 1990, v: 'Cobre y exportación diversa', c: 'El cobre era el 46% de lo exportado en 1990', d: 'En 2024 el cobre fue el 50% de las exportaciones, las manufacturas el 34% y los productos agropecuarios, forestales y pesqueros el 9%.', s: [F.bcentral] }
  ];
  const HOY = 2026;
  const CICLOS = [
    { t: 'Plata', r: [[1832, 1875]] },
    { t: 'Trigo', r: [[1848, 1876]] },
    { t: 'Cobre', r: [[1825, 1880], [1905, HOY]] },
    { t: 'Salitre', r: [[1880, 1930]] },
    { t: 'Industria apoyada por el Estado', r: [[1939, 1973]] },
    { t: 'Fruta, madera y pesca', r: [[1974, HOY]] }
  ];

  const num = (n, d = 0) => n.toLocaleString('es-CL', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' });
  const en = (serie, y) => serie.filter(x => x.a <= y).pop();
  const ficha = (t, v, c, x) => ({ t, v, c, d: x.d || '', s: x.s });

  // Devuelve las cinco fichas de un año. Sirve también para otras páginas.
  function datos(y) {
    const p = en(POBLACION, y) || POBLACION[0], w = en(SALARIO, y), sa = en(SALUD, y), vi = en(VIDA, y), mi = en(INFANTIL, y);
    let vida = 'Sin cifras nacionales', bebes = 'No hay registros comparables', sf = [];
    if (y >= 1850) { vida = 'Hasta 28 años de vida'; bebes = 'Sin registro exacto de muertes de bebés'; sf = [F.epidemias, F.saludPob]; }
    if (mi) { bebes = `${num(mi.n)} de cada 1.000 bebés ${mi.a === 2022 ? 'mueren' : 'morían'} antes del año`; sf.push(mi.a === 2022 ? F.vitales : F.infantil); }
    if (vi) { vida = `${num(vi.n, 1)} años de vida`; sf = mi ? sf.filter(f => f !== F.epidemias && f !== F.saludPob) : sf; sf.push(vi.a === 2022 ? F.vitales : F.tablas); }
    const medida = vi ? `Esperanza de vida al nacer de ${vi.t}. ` : y >= 1850 ? 'La esperanza de vida es la de los hombres en la segunda mitad del siglo XIX. ' : '';
    const bebesNota = mi && mi.z > mi.a ? `La mortalidad infantil es el promedio de ${mi.a}-${mi.z}. ` : mi ? `La mortalidad infantil es de ${mi.a}. ` : y >= 1850 ? 'Las muertes de menores de un año no se registraban aparte. Memoria Chilena menciona más de 300 por cada 1.000, pero en una página las refiere a nacidos vivos y en otra a menores de diez años, por eso no usamos esa cifra. ' : '';
    return [
      ficha('Población', num(p.n), `Censo de ${p.a}${p.parcial ? ', incompleto' : ''}${p.u ? `. ${num(p.u, p.u % 1 ? 1 : 0)}% urbana` : ''}`, { s: p.s, d: `La cifra es la del último censo hecho hasta ese año${p.a > y ? '; como no hay uno anterior, se muestra el de 1813' : ''}. ${p.d || ''}` }),
      ficha('Moneda', en(MONEDA, y).v, en(MONEDA, y).c, en(MONEDA, y)),
      w.m ? ficha('Salario mínimo', `$${num(w.m)} al mes`, y === w.a ? `Monto fijado en ${y}` : `Monto de ${w.a}. Después hubo reajustes`, { s: w.s, d: `${w.d ? w.d + ' ' : ''}Es el monto bruto para la jornada completa, en pesos de ese año. Para comparar su poder de compra habría que descontar la inflación.` }) : ficha('Salario mínimo', w.v, w.c, w),
      ficha('Salud', vida, bebes, { d: medida + bebesNota + sa.d, s: [...new Set([...sf, ...sa.s])] }),
      ficha('Economía', en(ECONOMIA, y).v, en(ECONOMIA, y).c, en(ECONOMIA, y))
    ];
  }
  const fuentes = s => s.map(([t, u]) => u ? `<a href="${u}">${t}</a>` : t).join('; ');

  // Cita breve bajo cada dato: «Memoria Chilena, INE». La referencia completa va en el detalle.
  const cita = s => [...new Map([...s].reverse().map(([t, u]) => [t.split(',')[0], [t, u]])).entries()].reverse()
    .map(([n, [t, u]]) => u ? `<a href="${u}" title="${t}">${n}</a>` : n).join(', ');

  const INI = 1810;
  const tira = document.getElementById('ind'), cambio = document.getElementById('cambio');
  let anio = INI, alMover = null;

  function montar() {
    tira.innerHTML = `<div class="in"><div class="ind-cab"><h2 id="ind-t">Chile en <output id="ind-y"></output></h2>
      <input id="ind-r" type="range" min="${INI}" max="${HOY}" step="1" aria-label="Año"></div>
      <dl class="ind-fichas" id="ind-f"></dl>
      <details class="ind-mas"><summary>Contexto y fuentes de estos datos</summary><div id="ind-d"></div></details></div>`;
    cambio.innerHTML = `<div class="in"><h2>Cómo ha cambiado Chile</h2>
      <p>Toca cualquier punto de los gráficos para ver ese año arriba.</p>
      <div class="graficos">
        <figure class="ancho"><figcaption><b>Qué producía y exportaba el país</b>Principales ciclos económicos. Los años de inicio y fin son aproximados.</figcaption><div class="g" data-g="ciclos"></div></figure>
        <figure><figcaption><b>Población</b>Millones de habitantes en cada censo</figcaption><div class="g" data-g="pob"></div></figure>
        <figure><figcaption><b>Esperanza de vida al nacer</b>Años, promedio de hombres y mujeres</figcaption><div class="g" data-g="vida"></div></figure>
        <figure><figcaption><b>Mortalidad infantil</b>Muertes antes del primer año por cada 1.000 nacidos vivos</figcaption><div class="g" data-g="inf"></div></figure>
      </div>
      <details class="ind-mas"><summary>Ver los datos en tablas</summary><div class="tablas">
        ${tabla('Población', ['Censo', 'Habitantes'], POBLACION.map(p => [p.a + (p.parcial ? ' (incompleto)' : ''), num(p.n)]))}
        ${tabla('Esperanza de vida', ['Período', 'Años'], VIDA.map(v => [v.t, num(v.n, 1)]))}
        ${tabla('Mortalidad infantil', ['Período', 'Por 1.000'], INFANTIL.map(m => [m.a === m.z ? m.a : `${m.a}-${m.z}`, num(m.n, 1)]))}
        ${tabla('Ciclos económicos', ['Producto', 'Años'], CICLOS.map(c => [c.t, c.r.map(([a, z]) => `${a}-${z === HOY ? 'hoy' : z}`).join(' y ')]))}
      </div></details>
      <p class="nota">Fuentes: ${fuentes([F.censos, F.censosIne, F.censo2024, F.tablas, F.infantil, F.vitales, F.ciclos, F.trigo, F.salitre, F.granMineria, F.corfo, F.pinto])}.</p></div>`;
    document.getElementById('ind-r').addEventListener('input', e => { pintar(+e.target.value); alMover?.(anio); });
    for (const g of cambio.querySelectorAll('.g')) {
      const a = e => { const r = g.getBoundingClientRect(); return Math.min(HOY, Math.max(INI, Math.round(INI + (e.clientX - r.left - M.i) / (r.width - M.i - M.d) * (HOY - INI)))); };
      g.addEventListener('pointermove', e => guia(g, a(e)));
      g.addEventListener('pointerleave', () => guia(g, null));
      g.addEventListener('click', e => { pintar(a(e)); alMover?.(anio); });
    }
    new ResizeObserver(() => graficos()).observe(cambio);
  }
  const tabla = (t, cab, filas) => `<table><caption>${t}</caption><thead><tr>${cab.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${filas.map(f => `<tr>${f.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

  const M = { i: 34, d: 14, s: 22, b: 24 }, ALTO = 210, FILA = 40;
  const px = (y, w) => M.i + (y - INI) / (HOY - INI) * (w - M.i - M.d);
  const SERIES = {
    pob: { p: POBLACION.filter(p => !p.parcial).map(p => [p.a, p.n / 1e6, `Censo de ${p.a}`]), max: 20, paso: 5, f: v => num(v, 1) + ' millones' },
    vida: { p: VIDA.map(v => [v.a, v.n, v.t]), max: 80, paso: 20, f: v => num(v, 1) + ' años' },
    inf: { p: INFANTIL.map(m => [(m.a + m.z) / 2, m.n, m.a === m.z ? m.a : `${m.a}-${m.z}`]), max: 300, paso: 100, f: v => num(v, 1) + ' por 1.000' }
  };
  function graficos() {
    for (const g of cambio.querySelectorAll('.g')) {
      const w = g.clientWidth, k = g.dataset.g;
      if (!w) continue;
      const h = k === 'ciclos' ? CICLOS.length * FILA + M.b : ALTO, base = h - M.b;
      const anios = w < 420 ? [1810, 1880, 1950, 2020] : [1810, 1840, 1870, 1900, 1930, 1960, 1990, 2020];
      let s = anios.map(y => `<line class="rej" x1="${px(y, w)}" x2="${px(y, w)}" y1="0" y2="${base}" ${k === 'ciclos' ? '' : 'visibility="hidden"'}/><text x="${px(y, w)}" y="${h - 6}" text-anchor="middle">${y}</text>`).join('');
      if (k === 'ciclos') {
        s += CICLOS.map((c, i) => `<text class="nom" x="${c.r[0][0] > 1920 ? px(c.r[0][0], w) - 8 : px(c.r[0][0], w)}" ${c.r[0][0] > 1920 ? `text-anchor="end" y="${i * FILA + 29}"` : `y="${i * FILA + 14}"`}>${c.t}</text>` +
          c.r.map(([a, z]) => `<rect class="barra${anio >= a && anio <= z ? ' on' : ''}" x="${px(a, w)}" y="${i * FILA + 19}" width="${px(z, w) - px(a, w)}" height="14" rx="4"/>`).join('')).join('');
      } else {
        const S = SERIES[k], y = v => base - v / S.max * (base - M.s), ult = S.p[S.p.length - 1];
        for (let v = 0; v <= S.max; v += S.paso) s += `<line class="rej" x1="${M.i}" x2="${w - M.d}" y1="${y(v)}" y2="${y(v)}"/><text x="${M.i - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
        s += `<polyline class="lin" points="${S.p.map(p => px(p[0], w) + ',' + y(p[1])).join(' ')}"/>` + S.p.map(p => `<circle class="pto" cx="${px(p[0], w)}" cy="${y(p[1])}" r="4"/>`).join('');
        s += `<text class="nom" x="${w - M.d}" y="${y(ult[1]) - 10}" text-anchor="end">${num(ult[1], 1)}</text>`;
      }
      g.innerHTML = `<svg width="${w}" height="${h}" role="img" aria-label="${g.parentElement.querySelector('b').textContent}. Los datos están en las tablas de abajo."><line class="sel" x1="${px(anio, w)}" x2="${px(anio, w)}" y1="0" y2="${base}"/>${s}<line class="guia" y1="0" y2="${base}" visibility="hidden"/></svg><div class="globo" hidden></div>`;
    }
  }
  function guia(g, y) {
    const l = g.querySelector('.guia'), b = g.querySelector('.globo'), w = g.clientWidth;
    if (!l) return;
    if (y === null) { l.setAttribute('visibility', 'hidden'); b.hidden = true; return; }
    let x = y, fuerte, leve;
    if (g.dataset.g === 'ciclos') {
      fuerte = CICLOS.filter(c => c.r.some(([a, z]) => y >= a && y <= z)).map(c => c.t).join(', ') || en(ECONOMIA, y).v; leve = y;
    } else {
      const S = SERIES[g.dataset.g], p = S.p.reduce((m, q) => Math.abs(q[0] - y) < Math.abs(m[0] - y) ? q : m);
      x = p[0]; fuerte = S.f(p[1]); leve = p[2];
    }
    for (const c of ['x1', 'x2']) l.setAttribute(c, px(x, w));
    l.setAttribute('visibility', 'visible');
    b.innerHTML = `<b>${fuerte}</b>${leve}`; b.hidden = false;
    b.style.left = Math.min(w - b.offsetWidth, Math.max(0, px(x, w) - b.offsetWidth / 2)) + 'px';
  }

  function pintar(y) {
    anio = Math.min(HOY, Math.max(INI, y));
    const f = datos(anio), r = document.getElementById('ind-r');
    document.getElementById('ind-y').textContent = anio;
    r.value = anio;
    document.getElementById('ind-f').innerHTML = f.map(x => `<div><dt>${x.t}</dt><dd><b>${x.v}</b><span>${x.c}</span><small>Fuente: ${cita(x.s)}</small></dd></div>`).join('');
    document.getElementById('ind-d').innerHTML = f.map(x => `<section><h3>${x.t}</h3><p>${x.d}</p><p class="nota">Fuente: ${fuentes(x.s)}.</p></section>`).join('');
    graficos();
  }

  // La página de líneas de tiempo llama a mostrar() cada vez que cambia el hito.
  window.INDICADORES = {
    datos,
    mostrar(linea, y, mover) {
      tira.hidden = cambio.hidden = linea !== 'chile';
      if (tira.hidden) return;
      if (!tira.firstChild) montar();
      alMover = mover;
      pintar(y);
    }
  };
}
