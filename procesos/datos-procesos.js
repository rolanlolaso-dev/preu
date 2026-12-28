// Procesos de la historia de Chile, uno por período. Cada uno tiene su página en procesos/<id>/index.html.
// Campos: id, t título, a y z años, x idea central, r resumen, s secciones [título, párrafos], c causas, k cambios, m lo que continuó,
// f cómo termina, d conceptos [término, definición], pr quienes gobernaron (ids de datos-presidentes.js o datos-personajes.js), hi hitos de datos-chile.js,
// p consejo para la PAES, u unidad del banco de preguntas, fu fuentes. «{1,3}» en s y f cita las fuentes 1 y 3 de fu. Los personajes se toman del campo «e» de datos-personajes.js.
const F_CEP = ['Arístides Torche, Pobreza, necesidades básicas y desigualdad (CEP), para las cifras de pobreza de 1987 y 1990', 'https://static.cepchile.cl/uploads/cepchile/2022/09/13_torche.pdf'];

const PROCESOS = [
  { id: 'emancipacion', t: 'Emancipación', a: 1810, z: 1823, x: 'De la lealtad al rey preso a un Estado independiente',
    r: 'En trece años, un grupo de criollos pasó de formar una junta en nombre de Fernando VII a jurar la Independencia. No fue un camino planeado: la guerra y la represión cambiaron lo que parecía posible.',
    s: [
      ['La crisis del rey', ['En 1808 Napoleón invadió España y tomó prisionero a Fernando VII. En América surgió una pregunta: si no hay rey, ¿quién gobierna? Los criollos respondieron que la soberanía volvía al pueblo, representado por los cabildos.{1,5}', 'El 18 de septiembre de 1810 se formó en Santiago una junta que juró guardar el territorio para el rey. Ese juramento era sincero para muchos y una estrategia para otros.{1,4,6}']],
      ['Patria Vieja, 1810 a 1814', ['El primer Congreso, reunido en 1811, avanzó con reformas como la libertad de vientres. José Miguel Carrera tomó el poder ese mismo año y aceleró los cambios: imprenta, símbolos propios y un reglamento que rechazaba órdenes de fuera del país.{1,2}', 'El virrey del Perú envió tropas en 1813. La rivalidad entre Carrera y O’Higgins debilitó a los patriotas, derrotados en Rancagua en octubre de 1814.{1,2}']],
      ['Reconquista, 1814 a 1817', ['Las autoridades realistas persiguieron, encarcelaron y desterraron a sospechosos. La dureza convenció a muchos indecisos de que ya no bastaba con reformar la monarquía. Manuel Rodríguez mantuvo la resistencia mientras San Martín preparaba un ejército en Mendoza.{1}']],
      ['Patria Nueva, 1817 a 1823', ['La victoria de Chacabuco devolvió el poder a los patriotas y O’Higgins asumió como Director Supremo. La Independencia se juró en febrero de 1818 y se aseguró en Maipú. Chile financió además la expedición que atacó al Perú.{1,3}', 'La guerra dejó campos destruidos, deudas y bandidaje. O’Higgins chocó con la aristocracia, la Iglesia y las provincias, y abdicó en enero de 1823.{1,3}']]
    ],
    c: ['Invasión napoleónica y prisión del rey en 1808', 'Criollos con poder económico que querían más influencia política', 'Ideas ilustradas y ejemplos de Estados Unidos y Francia', 'Represión de la Reconquista, que radicalizó a los patriotas'],
    k: ['Fin del dominio español y nacimiento de una república', 'Libertad de comercio con otras naciones desde 1811', 'Prensa, símbolos e instituciones nacionales'],
    m: ['La hacienda, el inquilinaje y la jerarquía social', 'El predominio político de la aristocracia', 'El peso de la Iglesia católica'],
    f: 'La caída de O’Higgins cerró la etapa militar y abrió otra pregunta: cómo organizar el nuevo Estado.{1}',
    d: [['Criollos', 'Descendientes de españoles nacidos en América. Dirigieron el proceso.'], ['Soberanía popular', 'Idea de que el poder reside en el pueblo y no en el rey.'], ['Patriotas y realistas', 'Partidarios de la autonomía o independencia y defensores de la Corona.']],
    pr: ['jose-miguel-carrera', 'ohiggins'], hi: ['junta', 'patria-vieja', 'reconquista', 'independencia'],
    p: 'La Independencia fue un cambio político profundo con mucha continuidad social. Esa combinación se pregunta seguido.', u: 'Chile durante el siglo XIX',
    fu: [F_CS(2), F_MC(3480, 'José Miguel Carrera'), F_MC(562, 'Bernardo O’Higgins'), F_MC(593, 'Primera Junta de Gobierno'), L_INDEP, L_VILLA10] },

  { id: 'organizacion', t: 'Organización de la República', a: 1823, z: 1830, x: 'Distintos proyectos de país compiten sin que ninguno se imponga',
    r: 'Después de O’Higgins, la élite probó varias constituciones y formas de gobierno. Hubo inestabilidad, pero también un intenso aprendizaje político.',
    s: [
      ['Un Estado con poco dinero', ['La guerra había golpeado la agricultura y el comercio. El Estado debía un préstamo inglés, pagaba tarde a los soldados y apenas controlaba el territorio. En 1824 entregó el monopolio del tabaco a la casa Portales, Cea y Compañía a cambio de pagar la deuda. El negocio fracasó.{1,4}']],
      ['Los bandos', ['Los pipiolos, liberales, querían más libertades y un Ejecutivo limitado. Los pelucones, conservadores, defendían el orden y la Iglesia. Los federalistas pedían autonomía para las provincias, los o’higginistas querían el regreso de su líder y los estanqueros exigían un gobierno fuerte.{1,2}']],
      ['Constituciones a prueba', ['La carta moralista de 1823 quiso regular hasta las virtudes privadas y duró poco. En 1826 se crearon asambleas provinciales y se discutió una constitución federal, que no llegó a aprobarse. La Constitución liberal de 1828 buscó equilibrio entre el gobierno central y las provincias.{1,2}', 'También hubo cambios duraderos: se abolió la esclavitud en 1823 y Chiloé se incorporó en 1826.{1,2}']],
      ['Guerra civil', ['En 1829 el Congreso eligió un vicepresidente que había salido cuarto en la votación. Pelucones, o’higginistas y estanqueros se levantaron. El 17 de abril de 1830 vencieron a Freire en Lircay.{1,2,3}']]
    ],
    c: ['Vacío de poder tras la abdicación de O’Higgins', 'Falta de experiencia y de acuerdos sobre cómo gobernar', 'Crisis económica después de la guerra', 'Rivalidad entre Santiago, Concepción y Coquimbo'],
    k: ['Abolición de la esclavitud', 'Incorporación de Chiloé', 'Aparición de bandos políticos y prensa de debate'],
    m: ['Una élite pequeña sigue tomando las decisiones', 'Economía agraria y minera ligada al comercio exterior'],
    f: 'La derrota liberal en Lircay permitió a los conservadores imponer su proyecto por treinta años.{1,2}',
    d: [['Federalismo', 'Sistema que entrega autonomía de gobierno a las provincias o estados.'], ['Pipiolos y pelucones', 'Apodos de liberales y conservadores en los años veinte.'], ['Estanqueros', 'Grupo de Diego Portales, llamado así por el estanco o monopolio del tabaco.']],
    pr: ['freire', 'blanco-encalada', 'pinto-diaz'], hi: ['esclavitud', 'ensayos', 'lircay'],
    p: 'Antes se llamaba anarquía a esta etapa. Hoy muchos autores prefieren ensayos o aprendizaje político. Reconoce esa diferencia de interpretación.', u: 'Chile durante el siglo XIX',
    fu: [F_CS(2), F_MC(3289, 'La construcción del Estado republicano (1823-1831)'), F_MC(94938, 'Batalla de Lircay'), L_VILLAP] },

  { id: 'conservador', t: 'Período conservador', a: 1830, z: 1861, x: 'Orden, autoridad presidencial y expansión económica',
    r: 'Los vencedores de Lircay construyeron un Estado centralizado con presidentes muy poderosos. El país creció y se modernizó, mientras la oposición exigía libertades.',
    s: [
      ['El orden portaliano', ['Diego Portales controló el ejército, formó milicias civiles y persiguió a los opositores. La Constitución de 1833 dio al presidente un mandato de cinco años con reelección, amplias facultades y la posibilidad de gobernar con estados de sitio. Solo votaban hombres con propiedad o ingresos y que supieran leer.{1,2}']],
      ['Guerra y prestigio', ['La Confederación Perú-Boliviana parecía una amenaza política y comercial. La guerra comenzó en 1836. El asesinato de Portales en 1837 aumentó el apoyo al conflicto, y la victoria de Yungay en 1839 fortaleció al gobierno.{1,6}']],
      ['Plata, trigo y ferrocarriles', ['Chañarcillo dio plata desde 1832 y el cobre del Norte Chico se vendió en Europa. El trigo llegó a California y Australia. En 1851 comenzó a operar el tren de Caldera a Copiapó. Valparaíso se convirtió en un gran puerto del Pacífico.{1}']],
      ['Educación, leyes y territorio', ['La Universidad de Chile y la Escuela Normal nacieron en 1842. El Código Civil se aprobó en 1855 y la ley de instrucción primaria en 1860. El Estado se instaló en Magallanes y llevó colonos alemanes a Valdivia y Llanquihue, en tierras que a menudo ya estaban habitadas.{1,5}']],
      ['Se rompe la unidad', ['La generación de 1842, la Sociedad de la Igualdad y las provincias mineras cuestionaron el autoritarismo. Montt derrotó dos guerras civiles, en 1851 y 1859. La cuestión del sacristán dividió además a los conservadores entre partidarios de la Iglesia y del Estado.{3,4}']]
    ],
    c: ['Triunfo militar en Lircay', 'Deseo de la élite de recuperar orden y crédito', 'Demanda externa por plata, cobre y trigo'],
    k: ['Estado más fuerte y presente en el territorio', 'Nuevas instituciones educativas y jurídicas', 'Integración a la economía mundial como exportador de materias primas'],
    m: ['Voto censitario y poder de los terratenientes', 'Inquilinaje en las haciendas', 'Religión católica oficial'],
    f: 'La división conservadora impidió que Antonio Varas sucediera a Montt. José Joaquín Pérez abrió el gobierno a sus rivales en 1861.{3}',
    d: [['Autoritarismo presidencial', 'Predominio del presidente sobre el Congreso, las provincias y las elecciones.'], ['Voto censitario', 'Derecho a voto condicionado a propiedad o renta.'], ['Patronato', 'Facultad que el Estado reclamaba para intervenir en nombramientos de la Iglesia.']],
    pr: ['prieto', 'bulnes', 'manuel-montt'], hi: ['plata', 'const1833', 'confederacion', 'uch', 'colonizacion', 'trigo', 'ferrocarril', 'guerras-montt', 'cod-civil', 'sacristan', 'instr1860'],
    p: 'Combina siempre las dos caras: estabilidad y crecimiento junto a exclusión política y represión.', u: 'Chile durante el siglo XIX',
    fu: [F_CS('3 y 4'), F_MC(3358, 'Diego Portales'), F_CS(5), F_MC(3591, 'Manuel Montt'), F_MC(676, 'La colonización alemana'), L_CONFED] },

  { id: 'liberal', t: 'Período liberal', a: 1861, z: 1891, x: 'Más libertades, un Estado laico en formación y un territorio que se expande',
    r: 'Los liberales redujeron el poder presidencial y el de la Iglesia. Al mismo tiempo, Chile ocupó la Araucanía y conquistó el norte salitrero en la Guerra del Pacífico.',
    s: [
      ['Las reformas', ['La Fusión Liberal-Conservadora gobernó desde los años de Pérez y se rompió en 1873 por la educación. En 1871 se prohibió la reelección inmediata, y en 1874 se amplió en la práctica el voto masculino y se limitaron atribuciones del Ejecutivo.{1,2}']],
      ['Iglesia y Estado', ['Los liberales y radicales querían que las leyes no dependieran de la religión. Entre 1883 y 1884 aprobaron cementerios sin distinción de credo, matrimonio civil y registro civil. La separación definitiva llegaría recién en 1925.{1,6}']],
      ['Ocupación de la Araucanía', ['El Estado avanzó desde 1861 con fuertes, telégrafos y ferrocarriles. Quilapán encabezó una larga resistencia. Al terminar la campaña en 1883, los mapuches fueron radicados en reducciones que abarcaban una pequeña parte de su antiguo territorio. El resto se remató o se entregó a colonos.{3,7}']],
      ['Guerra del Pacífico', ['La crisis económica de los años setenta aumentó el valor del salitre. Bolivia aplicó en 1878 un impuesto que Chile consideró contrario al tratado de 1874. La guerra con Perú y Bolivia dejó a Chile con Tarapacá y Antofagasta.{1,4}', 'La victoria dio enormes ingresos al Estado y unió a sectores sociales distintos bajo un discurso nacional. También dejó muertes, ocupación y conflictos diplomáticos con los países vecinos.{1,4}']],
      ['Balmaceda y la guerra civil', ['Balmaceda usó los impuestos del salitre en ferrocarriles, puentes y escuelas. El Congreso quería controlar los gabinetes y el presupuesto. Cuando el presidente gobernó sin su aprobación, la Marina se sublevó. La guerra civil de 1891 terminó con la derrota presidencial.{1,5}']]
    ],
    c: ['División del bando conservador', 'Fuerza creciente de liberales y radicales', 'Necesidad de tierras y de nuevas riquezas exportables', 'Presión de colegios de mujeres y de grupos laicos'],
    k: ['Mayores libertades políticas y religiosas', 'Mujeres admitidas en la universidad desde 1877', 'Incorporación del norte salitrero y de la Araucanía', 'Ingresos fiscales dependientes del salitre'],
    m: ['Intervención del gobierno en las elecciones', 'Exclusión política de mujeres y sectores populares', 'Gran propiedad agrícola'],
    f: 'El Congreso venció en 1891 e impuso una lectura parlamentaria de la Constitución de 1833.{1,5}',
    d: [['Secularización', 'Traspaso de funciones de la Iglesia al Estado o a la sociedad civil.'], ['Reducciones', 'Tierras limitadas donde el Estado radicó a las comunidades mapuches.'], ['Intervención electoral', 'Uso del poder del gobierno para asegurar el triunfo de sus candidatos.']],
    pr: ['perez', 'errazuriz-zanartu', 'anibal-pinto', 'santa-maria', 'balmaceda'], hi: ['araucania', 'reformas-lib', 'amunategui', 'pacifico', 'salitre', 'laicas', 'cuestion-social', 'guerra1891'],
    p: 'No supongas que liberal significa igualdad para todos. Pregunta quién ganó derechos y quién perdió tierras o autonomía.', u: 'Chile durante el siglo XIX',
    fu: [F_CS('5 a 7'), F_MC(3382, 'Reformas liberales'), F_MC(3630, 'Ocupación militar y colonización de la Araucanía (1851-1883)'), F_MC(693, 'La Guerra del Pacífico (1879-1884)'), F_MC(662, 'José Manuel Balmaceda'), F_MC(96618, 'Leyes laicas'), L_PUEBLOS] },

  { id: 'parlamentarismo', t: 'Parlamentarismo', a: 1891, z: 1925, x: 'Riqueza salitrera, gabinetes inestables y cuestión social',
    r: 'La élite gobernó desde el Congreso en una época de riqueza fiscal. La vida de obreros y pobres urbanos era muy dura, y las respuestas del Estado llegaron tarde.',
    s: [
      ['Parlamentarismo a la chilena', ['No se escribió una nueva Constitución. El Congreso presionaba con interpelaciones, censuras y demoras al presupuesto para cambiar ministros. A diferencia de un régimen parlamentario europeo, el presidente no podía disolver la Cámara. El promedio de los gabinetes no llegó a cuatro meses.{1,2,3}', 'El cohecho reemplazó en parte la antigua intervención presidencial. Los terratenientes aseguraban votos de sus inquilinos.{1,3}']],
      ['La economía del salitre', ['El impuesto a la exportación del salitre financió escuelas, ferrocarriles y edificios públicos sin cobrar más a la élite. La inversión extranjera, sobre todo británica, era muy alta. La demanda cayó con la guerra de 1914, se recuperó y se desplomó después de 1918, con la competencia del salitre sintético.{1}']],
      ['La cuestión social', ['En las oficinas salitreras se pagaba con fichas y se compraba en pulperías de la misma empresa. En las ciudades, familias completas vivían en una pieza de conventillo. La mortalidad infantil era altísima: para la época se señala cerca de 30%.{1,2,6}', 'Trabajadores crearon mutuales, mancomunales y sociedades de resistencia. El Estado reprimió huelgas en Valparaíso, Santiago e Iquique. En 1907 el Ejército mató a obreros y familias en la Escuela Santa María.{1,2,4}']],
      ['La crisis del régimen', ['La FOCh, el Partido Obrero Socialista, los estudiantes y la clase media exigieron cambios. Arturo Alessandri ganó en 1920 con esa promesa, pero el Congreso frenó sus leyes. En septiembre de 1924 oficiales jóvenes hicieron sonar sus sables en el Senado, y las leyes sociales se aprobaron en pocas horas.{1,5}']]
    ],
    c: ['Victoria del Congreso en la guerra civil', 'Ingresos salitreros que permitían gobernar sin grandes acuerdos', 'Crecimiento de obreros, empleados y ciudades'],
    k: ['Movimiento obrero organizado', 'Mayor peso de la clase media', 'Primaria obligatoria desde 1920 y primeras leyes laborales'],
    m: ['Dominio de la oligarquía hasta 1920', 'Dependencia de una sola exportación', 'Constitución de 1833 formalmente vigente'],
    f: 'La intervención militar de 1924 y la Constitución de 1925 terminaron con las prácticas parlamentarias.{1,3}',
    d: [['Cuestión social', 'Problemas de vida y trabajo de los sectores populares y el debate que provocaron.'], ['Rotativa ministerial', 'Cambio continuo de gabinetes por presión del Congreso.'], ['Cohecho', 'Compra de votos.'], ['Oligarquía', 'Grupo pequeño que concentra poder político, económico y social.']],
    pr: ['jorge-montt', 'errazuriz-echaurren', 'riesco', 'pedro-montt', 'barros-luco', 'sanfuentes', 'arturo-alessandri'], hi: ['parlamentarismo', 'salitre', 'cuestion-social', 'santa-maria', 'organizacion', 'instr1920', 'leyes1924', 'const1925'],
    p: 'Relaciona tres elementos: riqueza fiscal, desigualdad y falta de respuesta política. Juntos explican el fin del régimen.', u: 'Primera mitad del siglo XX',
    fu: [F_CS('7 y 8'), F_GZ('1.2, 1.12, 1.34, 1.35 y 1.37'), F_MC(3537, 'La república parlamentaria (1891-1925)'), F_MC(3604, 'Matanza de la Escuela Santa María de Iquique'), F_MC(3633, 'Orígenes de la legislación laboral en Chile (1924-1931)'), F_MC(742, 'La cuestión social')] },

  { id: 'presidencialismo', t: 'Presidencialismo', a: 1925, z: 1938, x: 'Un nuevo régimen nace entre militares, crisis y reformas',
    r: 'La Constitución de 1925 devolvió fuerza al presidente. El sistema solo se estabilizó desde 1932, después de una dictadura y de la mayor crisis económica del siglo.',
    s: [
      ['La Constitución de 1925', ['El presidente pasó a elegirse por votación directa para seis años, sin reelección inmediata. El Congreso ya no podía censurar gabinetes. La Iglesia se separó del Estado y la propiedad quedó sujeta a límites por interés social.{1,2}']],
      ['El gobierno de Ibáñez', ['Carlos Ibáñez dominó la política desde 1927. Persiguió a comunistas, anarquistas y opositores, censuró diarios y en 1930 armó un Congreso sin elección popular. También creó o reorganizó servicios públicos, hizo obras y reunió las leyes laborales en un Código. Pagó buena parte de ese gasto con préstamos extranjeros.{1,4}']],
      ['La Gran Depresión', ['La crisis de 1929 cerró el crédito y hundió las ventas de cobre y salitre. Chile fue uno de los países más golpeados del mundo. Hubo cesantía, ollas comunes y albergues. Estudiantes y profesionales protestaron hasta la renuncia de Ibáñez en julio de 1931.{1,5}', 'Siguieron una sublevación de la Escuadra, el breve gobierno de Montero y la República Socialista de junio de 1932, cuya primera etapa duró menos de dos semanas.{1,2,6}']],
      ['El segundo Alessandri', ['Alessandri restauró el gobierno civil y Gustavo Ross ordenó las finanzas. La industria creció al reemplazar productos importados. Las mujeres votaron en elecciones municipales desde 1935. A la vez, hubo facultades extraordinarias y represión, como en Ránquil en 1934 y el Seguro Obrero en 1938.{1,3,7}']]
    ],
    c: ['Desprestigio del parlamentarismo', 'Presión de militares, clase media y trabajadores', 'Derrumbe del comercio mundial desde 1929'],
    k: ['Separación de Iglesia y Estado', 'Estado con más funciones económicas y sociales', 'Partidos de izquierda, como el Socialista, fundado en 1933'],
    m: ['Trabajo campesino sin sindicatos efectivos', 'Cohecho y exclusión de mujeres del voto presidencial', 'Dependencia de exportaciones mineras'],
    f: 'La matanza del Seguro Obrero quitó apoyo a la derecha. En octubre de 1938 el Frente Popular ganó por estrecho margen.{1}',
    d: [['Presidencialismo', 'Régimen en que el presidente dirige el gobierno sin depender de la confianza del Congreso.'], ['Congreso Termal', 'Parlamento de 1930 repartido entre partidos por Ibáñez, negociado en las termas de Chillán.'], ['Crecimiento hacia adentro', 'Estrategia que promueve la industria nacional para el mercado interno.']],
    pr: ['figueroa', 'ibanez', 'montero', 'arturo-alessandri'], hi: ['const1925', 'crisis1929cl', 'codigo1931', 'voto1934', 'frente-popular'],
    p: 'Explica la industrialización como respuesta a la crisis de 1929. La CORFO la profundizó, pero no la inició de cero.', u: 'Primera mitad del siglo XX',
    fu: [F_CS(8), F_GZ('2.5 a 2.8 y 3.10'), F_MC(3307, 'Arturo Alessandri Palma (1868-1950)'), F_MC(3323, 'Carlos Ibáñez del Campo (1877-1960)'), F_MC(601, 'La crisis de 1929'), F_MC(3538, 'La República Socialista'), F_MC(686839, 'Voto femenino')] },

  { id: 'radicales', t: 'Gobiernos radicales', a: 1938, z: 1952, x: 'El Estado educa, construye industrias y amplía derechos, con contradicciones',
    r: 'Tres presidentes radicales gobernaron con alianzas cambiantes. El Estado impulsó la industria, la educación y la clase media, mientras el campo quedó casi intacto.',
    s: [
      ['El Frente Popular', ['Radicales, socialistas, comunistas y otros grupos se unieron contra la derecha y el fascismo. Pedro Aguirre Cerda ganó en 1938 con la educación como bandera. La alianza duró poco como organización, pero el Partido Radical siguió en el centro de los gobiernos.{1,2,3}']],
      ['Industrializar desde el Estado', ['El terremoto de Chillán de enero de 1939 dio urgencia a un plan de reconstrucción y desarrollo. La CORFO entregó créditos y creó empresas de electricidad, acero y petróleo: ENDESA, CAP y ENAP. A esta política se la llama industrialización por sustitución de importaciones.{1,4}', 'Los límites aparecieron pronto: había que importar máquinas y combustibles, el mercado interno era pequeño y la inflación subía.{1}']],
      ['Una sociedad más urbana', ['Miles de familias dejaron el campo. Las ciudades ofrecían trabajo y escuelas, pero no viviendas suficientes, y crecieron las poblaciones callampas. Los empleados públicos, profesores y técnicos ampliaron la clase media. Gabriela Mistral ganó el Nobel en 1945.{1,2,5,6}']],
      ['Guerra Fría y ciudadanía', ['González Videla llegó en 1946 con votos comunistas y tuvo ministros de ese partido. En 1947 rompió con ellos, en medio de huelgas, elecciones y presión de Estados Unidos. La ley de 1948 proscribió al Partido Comunista y borró a miles de votantes.{1,8}', 'En enero de 1949 las mujeres ganaron el sufragio pleno, tras años de trabajo del MEMCh y la FECHIF. Votaron por un presidente en 1952.{2,7}']]
    ],
    c: ['Efectos de la crisis de 1929', 'Alianza de clase media y trabajadores', 'Escasez de importaciones durante la Segunda Guerra Mundial'],
    k: ['Empresas estatales estratégicas', 'Más matrícula escolar y universitaria', 'Sufragio femenino pleno', 'Creación del Servicio Nacional de Salud en 1952'],
    m: ['Latifundio y sindicalización campesina bloqueada', 'Dependencia del cobre', 'Inflación'],
    f: 'El desgaste de los partidos y el alza de precios llevaron en 1952 al triunfo de Ibáñez, que prometía barrer con la politiquería.{1,2}',
    d: [['ISI', 'Industrialización por sustitución de importaciones: fabricar en el país lo que antes se compraba fuera.'], ['Estado de bienestar', 'Estado que asegura derechos sociales. En Chile avanzó de forma parcial.'], ['Mesocracia', 'Predominio de la clase media en la política y la administración.']],
    pr: ['aguirre-cerda', 'rios', 'gonzalez-videla'], hi: ['frente-popular', 'corfo', 'migracion', 'ley-maldita', 'voto1949'],
    p: 'Une el terremoto, la CORFO y la ISI, pero recuerda que el desastre fue un impulso y no la única causa.', u: 'Primera mitad del siglo XX',
    fu: [F_CS('9 y 10'), F_GZ('3.12 a 3.26 y 3.39'), F_MC(3647, 'Pedro Aguirre Cerda (1879-1941)'), F_MC(3508, 'Corporación de Fomento a la Producción (1939-1952)'), F_MC(750, 'La migración del campo a la ciudad'), F_MC(3429, 'Gabriela Mistral'), F_MC(686875, 'Un siglo de debates: la historia del voto femenino en Chile'), F_MC(96368, 'Ley de Defensa Permanente de la Democracia')] },

  { id: 'proyectos', t: 'Proyectos de cambio', a: 1952, z: 1973, x: 'Más votantes, más demandas y tres proyectos de transformación',
    r: 'La democracia incorporó a mujeres, campesinos, jóvenes y pobladores. La derecha, el centro y la izquierda ofrecieron modelos opuestos de desarrollo, en un país cada vez más polarizado.',
    s: [
      ['Los límites del modelo', ['La industria crecía con lentitud, los precios subían cada año y faltaban viviendas. La CUT se fundó en 1953 y los pobladores organizaron la toma de La Victoria en 1957. La cédula única de 1958 redujo el control de patrones y partidos sobre el voto.{1,2,7}']],
      ['Alessandri: la empresa privada', ['Jorge Alessandri intentó frenar la inflación y dar protagonismo a los empresarios. La estabilización no duró. El terremoto de 1960 obligó a gastar en reconstrucción. En 1962 se dictó una reforma agraria muy limitada.{1,3}']],
      ['Frei: Revolución en libertad', ['La Democracia Cristiana quiso cambiar las estructuras sin romper la democracia. Compró parte de las minas de cobre, expropió latifundios, permitió sindicatos campesinos y promovió juntas de vecinos y centros de madres. Estados Unidos apoyó estas reformas como alternativa a Cuba.{1,3,4}']],
      ['Allende: la vía chilena al socialismo', ['La Unidad Popular quería avanzar al socialismo dentro de la ley. El primer año aumentaron los salarios, el consumo y la producción. El cobre se nacionalizó por unanimidad.{1,5,6}', 'Desde 1972 dominaron la escasez, el mercado negro y una inflación altísima. La oposición controlaba el Congreso, la izquierda discutía sobre el ritmo de los cambios y grupos de ambos extremos usaron la violencia. Estados Unidos financió a opositores y restringió créditos.{1,5}']],
      ['El quiebre', ['El diálogo con la Democracia Cristiana fracasó en 1973. El 11 de septiembre las Fuerzas Armadas y Carabineros dieron un golpe de Estado, bombardearon La Moneda y derrocaron al presidente.{1,8}']]
    ],
    c: ['Agotamiento de la industrialización y alta inflación', 'Migración, pobreza urbana y desigualdad en el campo', 'Ampliación del electorado', 'Guerra Fría y Revolución cubana'],
    k: ['Fin del latifundio tradicional', 'Cobre en manos del Estado', 'Voto secreto efectivo, desde los 18 años y sin exigir saber leer', 'Organización de campesinos y pobladores'],
    m: ['Dependencia de la exportación de cobre', 'Conflictos por vivienda y precios'],
    f: 'El golpe de 1973 terminó con la democracia vigente y abrió diecisiete años de dictadura.{1,8}',
    d: [['Reforma agraria', 'Expropiación y reparto de grandes propiedades para cambiar la estructura del campo.'], ['Polarización', 'Alejamiento de las posiciones políticas hasta impedir acuerdos.'], ['Área de propiedad social', 'Empresas que la Unidad Popular quería dejar en manos del Estado.']],
    pr: ['ibanez', 'jorge-alessandri', 'frei-montalva', 'allende'], hi: ['cut', 'la-victoria', 'cedula', 'agraria', 'frei', 'sind-campesina', 'voto1970', 'up', 'cobre', 'golpe'],
    p: 'El temario pide comparar visiones sobre el quiebre democrático. Ordena los factores en políticos, económicos, sociales e internacionales.', u: 'Chile a mediados del siglo XX',
    fu: [F_CS('9 a 12'), F_GZ('4.2, 4.14, 5.1, 5.2, 5.16 y 6.3'), F_MC(3536, 'La Reforma Agraria (1962-1973)'), F_MC(3366, 'Eduardo Frei Montalva (1911-1982)'), F_MC(31433, 'El gobierno de la Unidad Popular (1970-1973)'), F_MC(3622, 'La nacionalización de la gran minería del cobre (1964-1971)'), L_TOMANDO, F_GOLPE] },

  { id: 'dictadura', t: 'Dictadura militar', a: 1973, z: 1990, x: 'Terrorismo de Estado, modelo neoliberal y lucha por la democracia',
    r: 'Una Junta concentró el poder, suprimió libertades y violó los derechos humanos. También cambió el papel del Estado en la economía y dictó una Constitución que condicionó la transición.',
    s: [
      ['Concentración del poder', ['La Junta cerró el Congreso, prohibió partidos, intervino universidades y quemó los registros electorales. Pinochet se impuso a los otros comandantes y tomó el título de presidente en 1974. La Corte Suprema no protegió a la mayoría de los perseguidos.{1,2,3}']],
      ['Violaciones a los derechos humanos', ['Agentes del Estado detuvieron, torturaron, ejecutaron e hicieron desaparecer a personas, y obligaron a muchas al exilio. La DINA actuó entre 1974 y 1977, y la CNI después. La Comisión Rettig documentó más de 2.000 muertes y la Comisión Valech reunió más de 35.000 testimonios de prisión política y tortura.{1,2,3}', 'El Comité Pro Paz, la Vicaría de la Solidaridad y las agrupaciones de familiares ayudaron a las víctimas y reunieron pruebas.{2,4}']],
      ['El modelo neoliberal', ['Economistas formados en Chicago aplicaron desde 1975 recortes, liberación de precios, baja de aranceles y privatizaciones. En los años siguientes el Plan Laboral debilitó a los sindicatos, y las AFP y las isapres dieron un papel central a los privados.{1,2}', 'La economía creció a fines de los setenta y cayó con fuerza en 1982, con cesantía masiva y bancos intervenidos.{1,5} La recuperación llegó desde mediados de los ochenta, con mucha desigualdad. En 1987 cerca de 45% de la población era pobre.{6}']],
      ['La Constitución de 1980', ['Se aprobó en un plebiscito sin registros electorales ni garantías para la oposición. Dio poder de tutela a las Fuerzas Armadas y creó senadores designados. También fijó un plebiscito para decidir la continuidad de Pinochet.{1,3}']],
      ['Protesta y plebiscito', ['Desde mayo de 1983 los trabajadores y pobladores encabezaron jornadas nacionales de protesta. Parte de la izquierda eligió la vía armada, y otros partidos optaron por competir dentro de las reglas. El 5 de octubre de 1988 ganó el No con 54,7% del total de votos.{1,7,8}', 'En 1989 se reformó la Constitución y Patricio Aylwin ganó la presidencia.{1}']]
    ],
    c: ['Crisis política y económica de 1973', 'Doctrina de seguridad nacional y Guerra Fría', 'Apoyo civil y de Estados Unidos al golpe'],
    k: ['Estado subsidiario y economía abierta', 'Debilitamiento de sindicatos y partidos', 'Exportación de fruta, madera y pescado junto al cobre'],
    m: ['Cobre como principal exportación y CODELCO en manos del Estado', 'Pobreza extendida y mucha desigualdad'],
    f: 'Pinochet entregó la presidencia el 11 de marzo de 1990, pero siguió al mando del Ejército hasta 1998.{1}',
    d: [['Terrorismo de Estado', 'Uso ilegal y sistemático de la violencia por el Estado contra la población.'], ['Estado subsidiario', 'Estado que interviene en la economía solo donde los privados no pueden o no quieren actuar.'], ['Democracia protegida', 'Régimen con límites a la decisión de la mayoría y tutela de ciertas instituciones.']],
    pr: ['pinochet'], hi: ['golpe', 'ddhh', 'neoliberal', 'plan-laboral', 'const1980', 'afp', 'crisis1982', 'protestas', 'plebiscito88', 'reformas89'],
    p: 'Distingue la dimensión política, económica y de derechos humanos. Un resultado económico no explica ni justifica los crímenes.', u: 'Dictadura militar y retorno a la democracia',
    fu: [F_CS('13, 14 y 15'), F_GZ('7.2, 7.9, 7.10, 7.19, 8.9 y 8.13'), F_GOLPE, F_MC(3547, 'La Vicaría de la Solidaridad (1973-1992)'), F_MC(98012, 'La crisis de 1982'), F_CEP, F_MC(92412, 'El plebiscito de 1988'), F_MC(92408, 'Protestas nacionales')] },

  { id: 'concertacion', t: 'Concertación y transición', a: 1990, z: 2004, x: 'Democracia, crecimiento y verdad, con amarras del régimen anterior',
    r: 'Una coalición de centro e izquierda gobernó con acuerdos. Bajó la pobreza y se investigaron crímenes, pero siguieron vigentes la Constitución de 1980 y las bases del modelo económico.',
    s: [
      ['Una transición pactada', ['Pinochet seguía al mando del Ejército. Los senadores designados y el sistema binominal daban a la derecha capacidad de bloquear reformas. Aylwin buscó acuerdos y evitó un enfrentamiento abierto, incluso ante movimientos militares como el ejercicio de enlace de 1990 y el boinazo de 1993.{1,2}']],
      ['Verdad y justicia', ['El Informe Rettig documentó en 1991 muertes y desapariciones. La detención de Pinochet en Londres, en 1998, cambió el escenario y dio impulso a las causas en Chile. El Informe Valech reconoció en 2004 a sobrevivientes de prisión política y tortura.{1,3}']],
      ['Crecimiento con equidad', ['La Concertación mantuvo la apertura económica y aumentó el gasto social. En 1990 era pobre 38,6% de la población y en 2000, 20,6%. La desigualdad cambió poco. La crisis asiática de 1998 frenó el crecimiento.{1}', 'Los acuerdos con la Unión Europea, Estados Unidos y Corea del Sur ampliaron los mercados desde 2003.{1}']],
      ['Nuevos derechos y reformas', ['Se crearon el SERNAM y la CONADI. En 1998 los hijos nacidos fuera del matrimonio obtuvieron igualdad legal.{4} La reforma procesal penal separó la investigación del juicio.{5} En 2004 se aprobaron el divorcio y las garantías de salud del AUGE.{1,6}']]
    ],
    c: ['Triunfo del No y acuerdos de 1989', 'Rechazo a la violencia y deseo de estabilidad', 'Fin de la Guerra Fría'],
    k: ['Libertades públicas y elecciones periódicas', 'Fuerte baja de la pobreza', 'Apertura al mundo y más consumo', 'Reforma de la justicia'],
    m: ['Constitución de 1980 y sistema binominal', 'AFP, isapres y educación con copago', 'Conflictos por tierras mapuches'],
    f: 'Hacia 2005 las reformas constitucionales eliminaron varios enclaves autoritarios. Nuevas generaciones comenzaron a cuestionar lo pendiente.{1}',
    d: [['Enclaves autoritarios', 'Normas e instituciones heredadas de la dictadura que limitaban la democracia.'], ['Democracia de los acuerdos', 'Forma de gobernar basada en negociar entre gobierno y oposición.'], ['Sistema binominal', 'Elección de dos cargos por distrito, que favorecía a las dos mayores coaliciones.']],
    pr: ['aylwin', 'frei-ruiz-tagle', 'lagos'], hi: ['aylwin', 'rettig', 'justicia', 'tlc'],
    p: 'Identifica cambios y continuidades respecto de la dictadura. Casi toda pregunta de transición se puede ordenar así.', u: 'Dictadura militar y retorno a la democracia',
    fu: [F_CS('14 y 15'), L_OCULTA, F_PER90, ['Ley Chile, ley 19.585, de filiación', 'https://www.bcn.cl/leychile/navegar?idLey=19585'], F_PENAL, F_LEY('19.947')] },

  { id: 'actual', t: 'Chile actual', a: 2004, z: null, x: 'Movilización social, reformas y una discusión constitucional abierta',
    r: 'La alternancia en el poder se volvió habitual. Estudiantes, mujeres y otros movimientos pusieron nuevas demandas, mientras bajaba la confianza en las instituciones.',
    s: [
      ['Reformas y alternancia', ['La reforma de 2005 eliminó senadores designados y vitalicios y devolvió al presidente la facultad de remover a los comandantes en jefe. Michelle Bachelet fue en 2006 la primera presidenta. En 2010 ganó Sebastián Piñera, y desde entonces el gobierno cambió de sector en cada elección presidencial.{1,2,3}']],
      ['La fuerza de los movimientos', ['Los secundarios se movilizaron en 2006 y los universitarios en 2011 contra el lucro y el endeudamiento. Sus demandas influyeron en la Ley de Inclusión y la gratuidad.{1} En 2016 crecieron las marchas contra las AFP y en 2018 las tomas feministas.{4}']],
      ['El estallido y la pandemia', ['El alza del metro en octubre de 2019 desató protestas masivas por pensiones, salud, educación y costo de la vida. Hubo saqueos e incendios.{4,5} También hubo lesiones y otras violaciones de derechos humanos cometidas por agentes del Estado.{10}', 'En noviembre, la mayoría de los partidos acordó consultar por una nueva Constitución.{6}']],
      ['Dos propuestas rechazadas', ['En 2020 un 78% apoyó escribir una nueva Constitución.{7} La ciudadanía rechazó la propuesta de 2022, elaborada por una Convención, y la de 2023, escrita por un Consejo con mayoría de derecha. Sigue vigente la Constitución de 1980 con todas sus reformas.{8,9}']],
      ['Cambios recientes', ['Se aprobaron el voto obligatorio en 2023, la jornada gradual de 40 horas ese mismo año y una reforma de pensiones en 2025.{11,12,13} José Antonio Kast asumió la presidencia en marzo de 2026.{14}']]
    ],
    c: ['Desigualdad y endeudamiento, junto con mayores expectativas', 'Desconfianza en partidos, empresas e instituciones', 'Nuevas formas de comunicarse y organizarse'],
    k: ['Fin del binominal y cuotas de género', 'Gratuidad universitaria y Pensión Garantizada Universal', 'Matrimonio igualitario y otros derechos'],
    m: ['Constitución de 1980 reformada', 'Economía abierta y basada en exportaciones', 'Debate sobre pensiones, salud y desigualdad'],
    f: 'Es un proceso en curso. Por eso conviene separar hechos comprobados de opiniones y evitar conclusiones definitivas.{2}',
    d: [['Alternancia', 'Cambio pacífico de coalición gobernante mediante elecciones.'], ['Movimiento social', 'Acción colectiva sostenida para conseguir o impedir un cambio.'], ['Plebiscito', 'Consulta en que la ciudadanía aprueba o rechaza una propuesta.']],
    pr: ['lagos', 'bachelet', 'pinera', 'boric', 'kast'], hi: ['reformas2005', 'estudiantes', 'voto-actual', 'estallido', 'laboral-hoy'],
    p: 'Aprovecha estos temas para formación ciudadana: participación, instituciones, derechos y mecanismos de cambio constitucional.', u: 'Estado, democracia y ciudadanía',
    fu: [F_CS(15), F_BCN('Gabriel_Boric_Font'), F_PER90, L_MAYOL, L_DESPERTO, F_ACUERDO, F_PLEB2020, F_PLEB2022, F_PLEB2023, ['Instituto Nacional de Derechos Humanos, informe sobre la crisis social de 2019', 'https://bibliotecadigital.indh.cl/items/aee76b2b-9f30-45fb-a661-d94144b17304'], ['Ley Chile, ley 21.524, sobre voto obligatorio', 'https://www.bcn.cl/leychile/navegar?idNorma=1187324'], F_LEY('21.561'), ['Ley Chile, ley 21.735, reforma de pensiones', 'https://www.bcn.cl/leychile/navegar?idNorma=1212060'], F_BCN('Jos%C3%A9_Antonio_Kast_Rist')] }
];
