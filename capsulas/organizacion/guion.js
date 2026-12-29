// Cápsula de la Organización de la República. El formato está explicado en capsulas/emancipacion/guion.js.
const FUENTES = [
  ['Simon Collier y William F. Sater, Historia de Chile, 1808-2017 (Akal, 2018), capítulo 2'],
  ['Memoria Chilena: La construcción del Estado republicano (1823-1831)', 'https://www.memoriachilena.gob.cl/602/w3-article-3289.html'],
  ['Memoria Chilena: Batalla de Lircay', 'https://www.memoriachilena.gob.cl/602/w3-article-94938.html'],
  ['Sergio Villalobos, Portales, una falsificación histórica (Editorial Universitaria, 1989)'],
  ['Biblioteca del Congreso Nacional: reseña de José Miguel Infante y Rojas', 'https://www.bcn.cl/historiapolitica/resenas_parlamentarias/wiki/Jos%C3%A9_Miguel_Infante_y_Rojas'],
  ['Iván Jaksić, Rebeldes académicos. La filosofía chilena desde la Independencia hasta 1989 (Ediciones UDP, 2013), capítulo I'],
  ['Gabriel Salazar, Diego Portales. Monopolista, sedicioso, demoledor (Editorial Universidad de Santiago, 2010)']
];

const GENTE = {
  freire: { n: 'Ramón Freire', r: 'Director Supremo', b: 'lib', ficha: 'freire', d: 'Gobernó después de O’Higgins, incorporó Chiloé y dirigió al ejército liberal hasta su derrota en Lircay.' },
  egana: { n: 'Juan Egaña', r: 'Autor de la carta de 1823', b: 'con', d: 'Uno de los intelectuales más cultos de su época. Quiso una república que cuidara también las virtudes privadas.' },
  infante: { n: 'José Miguel Infante', r: 'Líder federalista', b: 'lib', ficha: 'infante', d: 'Defendió que cada provincia eligiera a sus autoridades. Siguió difundiendo sus ideas en El Valdiviano Federal.' },
  pinto: { n: 'Francisco Antonio Pinto', r: 'Presidente liberal', b: 'lib', ficha: 'pinto-diaz', d: 'Promulgó la Constitución de 1828. Renunció en medio de la crisis de 1829.' },
  mora: { n: 'José Joaquín de Mora', r: 'Escritor español', b: 'lib', d: 'Ayudó a redactar la Constitución de 1828 y dirigió el Liceo de Chile. Portales lo desterró.' },
  bello: { n: 'Andrés Bello', r: 'Intelectual venezolano', b: 'con', ficha: 'andres-bello', d: 'Dirigió el Colegio de Santiago, el establecimiento rival del Liceo de Mora.' },
  portales: { n: 'Diego Portales', r: 'Comerciante y ministro', b: 'con', ficha: 'portales', d: 'Del negocio del Estanco pasó a la política. En abril de 1830 asumió dos de los tres ministerios.' },
  prieto: { n: 'José Joaquín Prieto', r: 'General conservador', b: 'con', ficha: 'prieto', d: 'Marchó con el ejército desde Concepción y venció a Freire en Lircay.' }
};

const MAPA = {
  ...LUGARES,
  quintanilla: { k: 'lugar', p: [-73.83, -41.87], t: 'Chiloé, último\nbastión del rey', c: 'rea', l: 'i', f: 17, tipo: 'pulso' },
  aChiloe: { k: 'ruta', p: [[-71.7, -33.05], [-74.4, -35.6], [-75.2, -39.6], [-74.1, -41.7]], c: 'lib', g: 6, icono: 'barco', dur: 2600, t: 'Expedición\nde Freire', l: 'i', en: .5 },
  // Provincias enfrentadas a Santiago
  zConce: { k: 'zona', p: [[-73.6, -37.9], [-71.3, -37.9], [-71.1, -36.1], [-72.8, -35.9]], c: 'lib', t: 'Concepción', tp: [-72.3, -37.3], f: 18 },
  zStgo: { k: 'zona', p: [[-71.9, -34.8], [-70.1, -34.9], [-70, -32.4], [-71.5, -32.3]], c: 'con', t: 'Santiago', tp: [-70.8, -34.2], f: 18 },
  zCoq: { k: 'zona', p: [[-71.7, -32], [-70.2, -31.9], [-69.9, -28.9], [-71.4, -28.9]], c: 'lib', t: 'Coquimbo', tp: [-70.8, -30.6], f: 18 },
  quejaS: { k: 'ruta', p: [[-72.2, -36.1], [-71.3, -35.1]], c: 'lib', g: 6, ret: 900 }, quejaN: { k: 'ruta', p: [[-70.9, -31.6], [-70.8, -32.6]], c: 'lib', g: 6, ret: 1100 },
  // Ocho provincias de 1826
  v1: { k: 'lugar', p: [-70.6, -29.6], t: 'Coquimbo', num: '1', r: 13, c: 'lib' }, v2: { k: 'lugar', p: [-70.7, -32.7], t: 'Aconcagua', num: '2', r: 13, c: 'lib', ret: 200 }, v3: { k: 'lugar', p: [-70.65, -33.6], t: 'Santiago', num: '3', r: 13, c: 'lib', ret: 400 }, v4: { k: 'lugar', p: [-71, -34.6], t: 'Colchagua', num: '4', r: 13, c: 'lib', ret: 600 },
  v5: { k: 'lugar', p: [-71.7, -35.7], t: 'Maule', num: '5', r: 13, c: 'lib', ret: 800 }, v6: { k: 'lugar', p: [-72.6, -37], t: 'Concepción', num: '6', r: 13, c: 'lib', ret: 1000 }, v7: { k: 'lugar', p: [-73, -39.8], t: 'Valdivia', num: '7', r: 13, c: 'lib', ret: 1200 }, v8: { k: 'lugar', p: [-73.8, -42.5], t: 'Chiloé', num: '8', r: 13, c: 'lib', ret: 1400 },
  // Préstamo y Estanco
  londres: { k: 'lugar', p: [-.12, 51.5], t: 'Londres', l: 'd', f: 18, r: 7 }, valpo0: { k: 'lugar', p: [-71.63, -33.04], t: 'Valparaíso', l: 'i', f: 18, r: 7, c: 'pat' },
  prestamo: { k: 'ruta', p: [[-1, 50.5], [-20, 38], [-32, 5], [-45, -30], [-66, -56], [-76, -48], [-72.4, -33.4]], c: 'con', g: 5, dur: 3000, icono: 'barco', t: 'Un millón de\nlibras prestadas', l: 'i', f: 18, en: .4 },
  // Guerra civil
  prietoN: { k: 'ruta', p: [[-73, -36.7], [-72, -36.2], [-71.5, -35.2], [-70.85, -34], [-70.7, -33.6]], c: 'con', g: 8, dur: 2600, t: 'Prieto marcha\nal norte', l: 'd', f: 17, en: .45 },
  ochagavia: { k: 'lugar', p: [-70.69, -33.5], t: 'Ochagavía', c: 'neu', tipo: 'batalla', l: 'i', f: 17, ret: 2200 },
  freireV: { k: 'ruta', p: [[-70.75, -33.42], [-71.2, -33.25], [-71.55, -33.08]], c: 'lib', g: 6, t: 'Freire', l: 'a', en: .4, dur: 1200 },
  freireS: { k: 'ruta', p: [[-71.7, -33.1], [-72.5, -33.9], [-72.55, -35.1], [-71.85, -35.38]], c: 'lib', g: 7, dur: 2300, t: 'Freire busca\nel sur', l: 'i', f: 17, en: .5, ret: 0 },
  prietoS: { k: 'ruta', p: [[-70.7, -33.6], [-70.9, -34.3], [-71.4, -35.1], [-71.66, -35.36]], c: 'con', g: 7, dur: 2300, t: 'Prieto', l: 'd', f: 17, en: .5 },
  lircay: { k: 'lugar', p: [-71.74, -35.39], t: 'Lircay', c: 'con', tipo: 'batalla', l: 'b', f: 20, ret: 2100 }, lircayF: { k: 'fuego', p: [-71.74, -35.39], r: 34, ret: 2000 }
};

const GUION = {
  id: 'organizacion', t: 'Organización de la República', a: '1823-1830', volver: '/procesos/organizacion/', practicar: '/practica/?proceso=organizacion',
  lema: 'El rey ya no manda. ¿Y ahora quién, y con qué reglas? Siete años de pruebas, discusiones y una guerra civil.',
  unidad: 'Chile durante el siglo XIX', capas: ['chile', 'centro'], portada: { cam: [-79.5, -41.5, -66.5, -28.5], ver: ['stgo', 'conce', 'coquimbo', 'ancud'] },
  bandos: { lib: '#d41c4e', con: '#1d3fbb' }, leyenda: [['lib', 'liberales'], ['con', 'conservadores'], ['rea', 'realistas']],
  imagenes: 'La fotografía aún no llegaba a Chile. Las imágenes son retratos y grabados, varios hechos décadas después.',
  partes: [
    { id: 'ensayos', t: 'Ensayos constitucionales', a: '1823-1828', b: 'Tres constituciones, un Estado sin dinero y provincias que reclaman', mar: '#ffcb2e', escenas: [
      { f: '1823', t: 'La silla vacía', x: ['O’Higgins renunció y se fue al Perú. Lo reemplaza *Ramón Freire*, un militar tolerante y de ideas liberales.', 'Todos quieren una república. Nadie se pone de acuerdo en cómo debe funcionar.'], c: [1], cam: VISTAS.centro, ver: ['stgoP', 'valpo'], gente: ['freire'] },
      { f: '1823 a 1830', t: 'Tres zonas, tres miradas', x: ['*Concepción* quedó arrasada por la guerra y *Coquimbo* crece con sus minas. Ambas ayudaron a derribar a O’Higgins.', 'Desconfían de *Santiago*, que concentra las decisiones. En 1825 incluso boicotean el Congreso.'], c: [1], cam: [-75.4, -38.6, -68.6, -28.4], ver: ['zStgo', 'zConce', 'zCoq', 'quejaS', 'quejaN'] },
      { q: 'decide', f: '1823', t: '¿Por dónde partirías?', p: 'Eres diputado en 1823. El Estado no tiene plata, el rey todavía controla Chiloé y no hay constitución. ¿Qué harías primero?', cam: VISTAS.centro, ver: ['stgoP'], a: [
        { t: 'Escribir una constitución', e: 'Fue la gran apuesta de la década. El Congreso confió en que una buena ley ordenaría el país.' },
        { t: 'Pagar las deudas', e: 'Lo intentaron en 1824 entregando un monopolio a comerciantes privados. Salió mal.' },
        { t: 'Expulsar a los últimos realistas', e: 'Freire lo logró recién en su segundo intento, en 1826.' }] },
      { f: '1823', t: 'La Constitución moralista', x: ['*Juan Egaña* admira la antigua Roma, a los incas y a la China imperial. Escribe una carta que quiere regular hasta las virtudes de las personas.', 'Era demasiado compleja para aplicarse. El Congreso la anula en diciembre de 1824.'], c: [1, 2], esc: 'documento', d: { t: 'Constitución de 1823', s: 'Autor: Juan Egaña', l: ['El Estado vigila las costumbres', 'Premia las virtudes cívicas y privadas', 'Un sistema complicado de instituciones', 'Duró cerca de un año'] }, gente: ['egana'] },
      { f: '1823', t: 'Nadie puede ser esclavo', x: ['No todo fracasa. En 1823 Chile *abole la esclavitud*, un paso que completa la libertad de vientres de 1811.', 'Fue uno de los primeros países de América en hacerlo.'], c: [1, 2], esc: 'pasos', d: { t: 'El fin de la esclavitud', l: [['1811', 'Libertad de vientres: los hijos de esclavas nacen libres'], ['1823', 'Abolición: nadie puede ser esclavo en Chile', 1]] } },
      { q: 'alt', id: 'cap-or-01', t: 'Una carta que duró poco', p: '¿Qué dificultad explica mejor el fracaso de la Constitución de 1823?', c: [1, 2], a: [
        { t: 'Entregaba el poder a las provincias', e: 'Esa idea ganó fuerza en 1826, con el federalismo.' },
        { t: 'Mantenía la obediencia al rey de España', e: 'Chile ya era una república independiente.' },
        { t: 'Era difícil de aplicar en la práctica', ok: 1, e: 'Buscaba moldear la conducta privada con instituciones complejas, en un país pobre y recién salido de la guerra.' },
        { t: 'Permitía a O’Higgins gobernar diez años más', e: 'Eso fue lo que provocó el rechazo a la Constitución de 1822.' }] },
      { f: '1822 a 1824', t: 'La deuda', x: ['O’Higgins había pedido un *préstamo de un millón de libras* en Londres. Parte de esa plata se la prestó Chile al Perú.', 'El comercio baja, entran menos impuestos de aduana y en 1824 no hay cómo pagar.'], c: [1], cam: [-88, -58, 14, 57], ver: ['londres', 'valpo0', 'prestamo'] },
      { f: '20 de agosto de 1824', t: 'El Estanco', x: ['El gobierno entrega a la casa *Portales, Cea y Compañía* el monopolio del tabaco, los naipes, los licores extranjeros y el té. A cambio, ella pagará la deuda.', 'Para hacerlo cumplir registran casas y queman plantaciones. Ganan odio, no plata.'], c: [4, 1], esc: 'dos', d: { a: { t: 'La compañía recibe', l: ['Venta exclusiva por diez años', '500.000 pesos sin intereses'] }, b: { t: 'La compañía promete', l: ['Pagar 355.250 pesos al año en Londres'] } }, gente: ['portales'] },
      { f: 'Septiembre de 1826', t: 'Un fracaso con consecuencias', x: ['El Congreso termina el contrato. Portales y sus socios salen convencidos de que hace falta un *gobierno fuerte*.', 'Así nace un grupo político: los *estanqueros*.'], c: [1, 4], esc: 'pasos', d: { t: 'Del negocio a la política', l: [['1824', 'Reciben el monopolio'], ['1825', 'Contrabando, pocas ventas y pagos atrasados'], ['1826', 'El Congreso anula el contrato'], ['Después', 'Los estanqueros exigen orden y autoridad', 1]] } },
      { q: 'alt', id: 'cap-or-02', t: 'Del tabaco al poder', p: '¿Qué relación hubo entre el Estanco y la política de la época?', c: [1, 4], a: [
        { t: 'El fracaso del negocio unió a un grupo que pedía mano firme', ok: 1, e: 'Los estanqueros, encabezados por Portales, se sumaron después a la alianza contra los liberales.' },
        { t: 'Las ganancias del negocio financiaron las campañas liberales', e: 'El negocio no dio ganancias y sus dueños terminaron contra los liberales.' },
        { t: 'El monopolio terminó con la deuda y dio estabilidad al Estado', e: 'La compañía no logró pagar lo prometido.' },
        { t: 'El gobierno creó el monopolio para castigar a los comerciantes', e: 'Lo entregó a una casa comercial porque no tenía con qué pagar.' }] },
      { f: 'Enero de 1826', t: 'Chiloé se suma a la república', x: ['El coronel realista *Antonio de Quintanilla* resiste en la isla y ya había rechazado a Freire en 1824.', 'En el segundo intento Freire vence. Se rinden las últimas fuerzas españolas en suelo chileno.'], c: [1], cam: VISTAS.chile, ver: ['valpo', 'quintanilla', 'aChiloe'], gente: ['freire'] },
      { f: '1826', t: 'La fiebre federal', x: ['*José Miguel Infante* propone una república *federal*: que cada provincia elija a sus propias autoridades.', 'El Congreso crea ocho provincias con asambleas. La constitución federal, en cambio, nunca se aprueba.'], c: [1, 5], cam: [-76.5, -43.6, -68, -28.2], ver: ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8'], gente: ['infante'] },
      { f: 'Enero de 1827', t: 'Un caballo en el Congreso', x: ['Los soldados cobran tarde y hay motines. El coronel *Enrique Campino* entra a caballo a la sala para asustar a los diputados.', 'El ensayo federal se abandona ese mismo año. Freire vuelve por un tiempo a poner orden.'], c: [1], esc: 'cambio', d: { ta: 'Lo que no resultó', tb: 'Lo que quedó', a: ['Constitución federal', 'Disciplina militar', 'Dinero en caja'], b: ['Asambleas provinciales', 'Desconfianza hacia Santiago'] } },
      { q: 'mapa', id: 'cap-or-03', t: 'Ubícate', p: '¿Qué territorio seguía en manos del rey de España hasta enero de 1826?', c: [1], cam: [-76, -43.6, -69, -28.6], ver: [], a: [
        { p: [-71.3, -29.95], t: 'Coquimbo', e: 'Coquimbo se sumó pronto a la Independencia y rivalizaba con Santiago, no con España.' },
        { p: [-73.05, -36.83], t: 'Concepción', e: 'Concepción sufrió la guerra a muerte, pero ya no estaba bajo control del rey.' },
        { p: [-73.24, -39.81], t: 'Valdivia', e: 'Valdivia había caído en 1820, cuando la tomó Cochrane.' },
        { p: [-73.83, -42.2], t: 'Chiloé', ok: 1, e: 'Su población fue muy leal al rey. Freire necesitó dos expediciones.' }] },
      { f: 'Agosto de 1828', t: 'Una constitución liberal', x: ['Con el presidente *Francisco Antonio Pinto* se promulga la Constitución de 1828. La redacta con ayuda del español *José Joaquín de Mora*.', 'Busca un equilibrio: ni todo a Santiago, ni todo a las provincias. Los liberales la admiraron por décadas.'], c: [1, 2], esc: 'documento', d: { t: 'Constitución de 1828', s: 'Promulgada por Francisco Antonio Pinto', l: ['Más libertades individuales', 'Un Ejecutivo con límites', 'Mantiene las asambleas provinciales'] }, gente: ['pinto', 'mora'] },
      { f: '1828 a 1830', t: 'La pelea llega a la sala de clases', x: ['El gobierno pone a Mora a cargo del *Liceo de Chile*, para formar jóvenes liberales. José Victorino Lastarria estudió ahí.', 'Los conservadores responden con el *Colegio de Santiago*, que dirige *Andrés Bello*.'], c: [6], esc: 'dos', d: { a: { t: 'Liceo de Chile', l: ['Director: José Joaquín de Mora', 'Apoyo del gobierno liberal'] }, b: { t: 'Colegio de Santiago', l: ['Director: Andrés Bello', 'Apoyo de los conservadores'] } }, gente: ['mora', 'bello'], versus: 1 },
      { q: 'orden', id: 'cap-or-04', t: 'Pon en orden los ensayos', p: 'Toca los hechos del más antiguo al más reciente.', c: [1], a: ['Constitución moralista', 'Contrato del Estanco', 'Asambleas provinciales y proyecto federal', 'Constitución liberal'], e: 'Constitución de Egaña (1823), Estanco (1824), proyecto federal (1826) y constitución liberal (1828).' },
      { fin: 1, t: 'Fin de los ensayos', x: ['La carta de *1823* fue moralista, el proyecto de *1826* fue federal y la constitución de *1828* fue liberal.', 'Detrás de las leyes había problemas concretos: *deuda*, militares sin sueldo y provincias que desconfiaban de Santiago.', 'Quedaron cambios duraderos: fin de la *esclavitud* e incorporación de *Chiloé*.'], cam: VISTAS.chile, ver: ['stgo', 'ancud', 'conce', 'coquimbo'] }
    ] },
    { id: 'guerra-civil', t: 'Pipiolos contra pelucones', a: '1828-1830', b: 'Bandos, una elección discutida y la batalla de Lircay', mar: '#3f78d8', escenas: [
      { f: 'Década de 1820', t: 'Todos opinan, y por escrito', x: ['Entre 1823 y 1830 se imprimen *más de cien periódicos*. La mayoría dura poco y casi todos pelean con alguien.', 'La política es cosa de pocos, pero esos pocos discuten todo.'], c: [1], esc: 'numero', d: { n: '100', t: 'Más de cien periódicos entre 1823 y 1830', s: 'En 1812 había uno solo: la Aurora de Chile' } },
      { f: 'Década de 1820', t: 'Los bandos', x: ['Los *pipiolos*, liberales, quieren más libertades y un Ejecutivo limitado. Los *pelucones*, conservadores, defienden el orden y la Iglesia.', 'Todavía no son partidos como los de hoy. Son grupos de una misma élite.'], c: [1, 2], esc: 'dos', d: { a: { t: 'Pipiolos', l: ['Más libertades', 'Presidente con poderes limitados', 'Menos influencia de la Iglesia'] }, b: { t: 'Pelucones', l: ['Orden y autoridad', 'Respeto por la tradición', 'Defensa de la Iglesia'] } } },
      { f: '1828 y 1829', t: 'Tres enojos se juntan', x: ['A los pelucones se suman los *o’higginistas*, que sueñan con el regreso de su líder, y los *estanqueros* de Portales.', 'Quieren cosas distintas, pero comparten un enemigo: el gobierno liberal.'], c: [1], esc: 'pasos', d: { t: 'La alianza contra los liberales', l: [['Pelucones', 'Temen a las ideas antiaristocráticas y anticlericales'], ['O’higginistas', 'Quieren de vuelta a O’Higgins. Prieto es uno de ellos'], ['Estanqueros', 'Piden un gobierno fuerte. Los dirige Portales', 1]] }, gente: ['portales', 'prieto'] },
      { q: 'clas', id: 'cap-or-05', t: '¿Quién lo diría?', p: 'Decide si cada idea era propia de pipiolos o de pelucones.', c: [1, 2], g: ['Pipiolos', 'Pelucones'], a: [
        { t: 'Hay que limitar los poderes del presidente', g: 0, e: 'Los liberales veían el control del Ejecutivo casi como un deber.' },
        { t: 'La Iglesia debe conservar su lugar en la sociedad', g: 1, e: 'Las críticas al clero ofendían a los conservadores.' },
        { t: 'Lo urgente es terminar con el desorden', g: 1, e: 'Los estanqueros compartían esta idea, y por eso se aliaron.' },
        { t: 'Las provincias deben tener asambleas propias', g: 0, e: 'La Constitución liberal de 1828 las mantuvo.' }] },
      { f: 'Septiembre de 1829', t: 'La elección de la discordia', x: ['Hay que elegir vicepresidente. El Congreso, de mayoría liberal, nombra a Joaquín Vicuña, que había salido *cuarto* en la votación.', 'Para la oposición es la prueba de que los liberales no respetan ni su propia constitución.'], c: [1, 2], esc: 'numero', d: { n: '4º', t: 'El lugar que sacó en la votación el vicepresidente elegido', s: 'El Congreso se saltó a los que tenían más votos' } },
      { f: 'Fines de 1829', t: 'Prieto marcha a Santiago', x: ['El general *José Joaquín Prieto* parte desde Concepción con su ejército. El presidente Pinto renuncia y el gobierno se deshace.', 'En diciembre chocan en *Ochagavía*, cerca de Santiago. Nadie gana con claridad.'], c: [1], cam: [-74.6, -37.6, -69, -32.6], ver: ['conce', 'stgo', 'prietoN', 'ochagavia'], gente: ['prieto', 'pinto'], versus: 1 },
      { f: 'Enero de 1830', t: 'Una tregua muy corta', x: ['Acuerdan que *Freire* mande los dos ejércitos. Pronto ve que los conservadores están copando el gobierno.', 'Rompe con Prieto y reúne a las tropas liberales en Valparaíso.'], c: [1], cam: [-72.6, -34.4, -69.8, -32.4], ver: ['stgo', 'valpo', 'freireV'], gente: ['freire'] },
      { f: '6 de abril de 1830', t: 'Entra Portales', x: ['*Diego Portales* asume dos de los tres ministerios. No es presidente, pero es la figura más poderosa del nuevo gobierno.', 'La guerra todavía no termina.'], c: [1], cam: [-71.3, -33.85, -70, -33.05], ver: ['stgoP'], gente: ['portales'] },
      { f: '17 de abril de 1830', t: 'Lircay', x: ['Cerca de Talca, los 1.700 hombres de Freire enfrentan a un ejército mayor, el de Prieto. Pierden.', 'Mueren unos 200. Es la batalla que cierra la década liberal.'], c: [1, 3], cam: [-73.8, -36.2, -69.6, -32.6], ver: ['stgo', 'talca', 'valpo', 'freireS', 'prietoS', 'lircay', 'lircayF'], nota: 'Recorridos aproximados', gente: ['freire', 'prieto'], versus: 1 },
      { q: 'alt', id: 'cap-or-06', t: 'Por qué importa Lircay', p: '¿Cuál fue la principal consecuencia política de la batalla de Lircay?', c: [1, 2], a: [
        { t: 'Las provincias consiguieron gobernarse solas', e: 'Ocurrió lo contrario: el nuevo orden fue más centralista.' },
        { t: 'Los conservadores pudieron imponer su proyecto', ok: 1, e: 'Pasaron más de treinta años antes de que los liberales volvieran, y solo en parte, al poder.' },
        { t: 'O’Higgins regresó para gobernar el país', e: 'Sus seguidores lo esperaban, pero murió en el Perú en 1842.' },
        { t: 'España perdió sus últimas tropas en Chile', e: 'Eso había pasado en Chiloé, en 1826.' }] },
      { f: 'Hoy', t: '¿Anarquía o aprendizaje?', x: ['Durante mucho tiempo a estos años se les llamó *anarquía*. Hoy muchos autores hablan de *ensayos* o aprendizaje político.', 'Para *Gabriel Salazar*, lo derrotado en 1830 fue un proyecto democrático de los pueblos. Otros ponen el acento en el cansancio frente al desorden.'], c: [7, 1, 2], esc: 'dos', d: { a: { t: 'Anarquía', l: ['Destaca motines y gobiernos cortos', 'El orden de 1830 aparece como solución'] }, b: { t: 'Aprendizaje', l: ['Destaca la búsqueda de reglas nuevas', 'El orden de 1830 aparece como corte'] } } },
      { q: 'alt', id: 'cap-or-07', t: 'Leer una interpretación', p: 'Un historiador escribe que entre 1823 y 1830 Chile «ensayó» formas de gobierno, y otro, que vivió «en anarquía». ¿En qué se diferencian?', c: [2, 7], a: [
        { t: 'En las fechas en que ubican el período', e: 'Los dos hablan de los mismos años.' },
        { t: 'En los países que comparan con Chile', e: 'Ninguna de las dos palabras compara países.' },
        { t: 'En si reconocen que hubo constituciones', e: 'Ambos saben que las hubo. No discuten ese dato.' },
        { t: 'En la valoración que hacen de los mismos hechos', ok: 1, e: '«Ensayo» ve búsqueda y aprendizaje. «Anarquía» ve desorden. El hecho es igual, cambia la mirada.' }] },
      { q: 'clas', id: 'cap-or-08', t: '¿Cambió o siguió igual?', p: 'Compara 1823 con 1830.', c: [1, 2], g: ['Cambió', 'Siguió igual'], a: [
        { t: 'La esclavitud', g: 0, e: 'Se abolió en 1823.' },
        { t: 'Una élite pequeña toma las decisiones', g: 1, e: 'Liberales y conservadores salían del mismo grupo social.' },
        { t: 'El control sobre Chiloé', g: 0, e: 'Pasó a la república en 1826.' },
        { t: 'La economía agraria y minera ligada al comercio exterior', g: 1, e: 'Las guerras la golpearon, pero no cambiaron su base.' }] },
      { fin: 1, t: 'Fin de la organización', x: ['*Pipiolos* y *pelucones* discutían cuánto poder debía tener el Ejecutivo y qué lugar darles a la Iglesia y a las provincias.', 'La elección de vicepresidente de *1829* fue el pretexto. *Lircay*, en abril de 1830, fue el final.', 'Lo que viene es la respuesta conservadora: la *Constitución de 1833* y un presidente muy fuerte.'], cam: VISTAS.centro, ver: ['stgo', 'talca', 'lircay'] }
    ] }
  ]
};
