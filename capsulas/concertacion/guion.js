// Cápsula de la Concertación y la transición. El formato está explicado en capsulas/emancipacion/guion.js.
const FUENTES = [
  ['Simon Collier y William F. Sater, Historia de Chile, 1808-2017 (Akal, 2018), capítulo 14'],
  ['Simon Collier y William F. Sater, Historia de Chile, 1808-2017 (Akal, 2018), capítulo 15'],
  ['Ascanio Cavallo, La historia oculta de la transición. Chile 1990-1998 (Uqbar, 2012)'],
  ['Biblioteca del Congreso Nacional, Historia política desde 1990', 'https://www.bcn.cl/historiapolitica/hitos_periodo/detalle_periodo.html?per=1990-2022'],
  ['Ley Chile, ley 19.585, de filiación', 'https://www.bcn.cl/leychile/navegar?idLey=19585'],
  ['Biblioteca del Congreso Nacional, Ley Fácil: reforma procesal penal', 'https://www.bcn.cl/portal/leyfacil/recurso/reforma-procesal-penal'],
  ['Ley Chile, ley 19.947, sobre matrimonio civil y divorcio', 'https://www.bcn.cl/leychile/navegar?idLey=19947'],
  ['Memoria Chilena: Decreto ley de amnistía de 1978', 'https://www.memoriachilena.gob.cl/602/w3-article-95548.html'],
  ['Biblioteca del Congreso Nacional, 50 años del golpe', 'https://www.bcn.cl/conmemoracion50-septiembre-1973/golpe_estado.html'],
  ['Ley Chile, ley 19.253, sobre pueblos indígenas', 'https://www.bcn.cl/leychile/navegar?idLey=19253'],
  ['Alberto Mayol, Big Bang. Estallido social 2019 (Catalonia, 2019)'],
  ['Ley Chile, ley 20.840, que reemplazó el sistema binominal', 'https://www.bcn.cl/leychile/navegar?idLey=20840']
];

const GENTE = {
  aylwin: { n: 'Patricio Aylwin', r: 'Presidente, 1990 a 1994', b: 'con', ficha: 'aylwin', d: 'Primer presidente después de la dictadura. Creó la Comisión Rettig.' },
  pinochet: { n: 'Augusto Pinochet', r: 'Comandante en jefe hasta 1998', b: 'mil', ficha: 'pinochet', d: 'Fue detenido en Londres en 1998. Murió en 2006, procesado y sin condena.' },
  rettig: { n: 'Raúl Rettig', r: 'Abogado', b: 'con', d: 'Presidió la Comisión de Verdad y Reconciliación, que entregó su informe en 1991.' },
  guzman: { n: 'Jaime Guzmán', r: 'Senador de la UDI', b: 'mil', ficha: 'jaime-guzman', d: 'Asesor de la dictadura y después senador. Fue asesinado el 1 de abril de 1991.' },
  freirt: { n: 'Eduardo Frei Ruiz-Tagle', r: 'Presidente, 1994 a 2000', b: 'con', ficha: 'frei-ruiz-tagle', d: 'Ingeniero e hijo de Eduardo Frei Montalva. Impulsó obras, tratados y la reforma procesal penal.' },
  lagos: { n: 'Ricardo Lagos', r: 'Presidente, 2000 a 2006', b: 'con', ficha: 'lagos', d: 'Primer socialista en La Moneda desde Allende. Impulsó el AUGE y las reformas de 2005.' }
};

const MAPA = {
  ...LUGARES,
  congreso: { k: 'lugar', p: [-71.61, -33.05], t: 'Valparaíso:\nCongreso', c: 'con', l: 'i', f: 18, r: 9 }, defensa: { k: 'lugar', p: [-70.65, -33.445], t: 'Santiago: soldados junto\nal Ministerio de Defensa', c: 'mil', l: 'd', f: 17, r: 9, tipo: 'pulso' }, moneda: { k: 'lugar', p: [-70.654, -33.443], t: 'La Moneda', c: 'con', l: 'a', f: 17, r: 8 }, cement: { k: 'lugar', p: [-70.648, -33.415], t: 'Cementerio General', c: 'con', l: 'd', f: 17, r: 8, ret: 1500 }, funeral: { k: 'ruta', p: [[-70.654, -33.442], [-70.66, -33.43], [-70.648, -33.416]], c: 'con', g: 6, dur: 1800 },
  lond: { k: 'lugar', p: [-.13, 51.5], t: 'Londres, 1998', c: 'mil', l: 'a', f: 18, r: 9, tipo: 'pulso' }, madrid: { k: 'lugar', p: [-3.7, 40.4], t: 'Madrid: juez Garzón', c: 'con', l: 'i', f: 17, r: 8 }, vuelta: { k: 'ruta', p: [[-2, 49], [-22, 25], [-42, -8], [-60, -28], [-69.5, -33.2]], c: 'mil', g: 6, dur: 2600, ret: 900, t: 'Vuelve en marzo\nde 2000', l: 'd', f: 17, en: .5 },
  mex: { k: 'lugar', p: [-99.1, 19.4], t: 'México, 1991', c: 'con', l: 'i', f: 17, r: 8 }, ue: { k: 'lugar', p: [4.4, 50.8], t: 'Unión Europea, 2002', c: 'con', l: 'b', f: 17, r: 8, ret: 700 }, eeuu: { k: 'lugar', p: [-77, 38.9], t: 'Estados Unidos', c: 'con', l: 'a', f: 17, r: 8, ret: 1100 }, corea: { k: 'lugar', p: [127, 37.5], t: 'Corea del Sur', c: 'con', l: 'i', f: 17, r: 8, ret: 1500 }, chileG: { k: 'lugar', p: [-70.65, -33.44], t: 'Chile', c: 'con', l: 'i', f: 18, r: 9, tipo: 'pulso' },
  t1: { k: 'ruta', p: [[-71.5, -31], [-84, -8], [-97, 17]], c: 'con', g: 5, dur: 1500 }, t2: { k: 'ruta', p: [[-69.5, -32.5], [-38, 2], [2, 48]], c: 'con', g: 5, dur: 1800, ret: 700 }, t3: { k: 'ruta', p: [[-70.8, -31], [-72, 5], [-76.5, 36]], c: 'con', g: 5, dur: 1800, ret: 1100 },
  ralco: { k: 'lugar', p: [-71.48, -38.04], t: 'Ralco', c: 'map', l: 'd', f: 20, r: 10, tipo: 'pulso' }, pangue: { k: 'lugar', p: [-71.61, -37.9], t: 'Pangue, 1997', c: 'neu', l: 'i', f: 17, r: 8 }, pehu: { k: 'zona', p: [[-71.75, -37.75], [-71.15, -37.8], [-71.05, -38.45], [-71.5, -38.4]], c: 'map', t: 'Tierras pehuenches', tp: [-71.35, -38.55], f: 17, op: .35 },
  mapZ: { k: 'zona', p: [[-73.6, -37.4], [-72.3, -37.5], [-71.9, -38.6], [-72.4, -39.4], [-73.3, -39.3]], c: 'map', t: 'Territorio en disputa', tp: [-71.6, -39], l: 'd', f: 17, op: .35 }, lum: { k: 'lugar', p: [-72.52, -37.98], t: 'Ercilla y Lumaco', c: 'map', l: 'd', f: 17, r: 8 }
};

const GUION = {
  id: 'concertacion', t: 'Concertación y transición', a: '1990-2004', volver: '/procesos/concertacion/', practicar: '/practica/?proceso=concertacion',
  lema: 'La democracia vuelve con el dictador todavía al mando del Ejército. Baja la pobreza, se abre el país y quedan amarras.',
  unidad: 'Chile desde 1990', capas: ['chile', 'centro', 'araucania', 'santiago'], portada: { cam: [-79, -44, -64.5, -24], ver: ['stgo', 'valpo', 'conce', 'temuco'] },
  bandos: { con: '#1d3fbb', mil: '#4b5a2a', map: '#a04a1c', neu: '#3a3550' }, leyenda: [['con', 'gobiernos democráticos'], ['mil', 'militares y Pinochet'], ['map', 'pueblo mapuche']],
  imagenes: 'Casi todas las imágenes son fotografías de la época. Cada una indica su autor, si se conoce, y de dónde viene.',
  partes: [
    { id: 'pactada', t: 'Una transición pactada', a: '1990-1994', b: 'Aylwin, el Informe Rettig y los militares', mar: '#ffcb2e', escenas: [
      { f: '11 de marzo de 1990', t: 'Cambio de mando', x: ['En un Congreso a medio construir en *Valparaíso*, Pinochet entrega la presidencia a *Patricio Aylwin*.', 'Son diecisiete años después. Hay libertad para votar, publicar y reunirse.'], c: [1], cam: [-72.6, -34, -69.8, -32.2], ver: ['stgo', 'congreso'], gente: ['aylwin', 'mando'] },
      { f: '1990', t: 'Las amarras', x: ['Aylwin no puede sacar a Pinochet del *Ejército*. En el Senado hay *designados* que quitan la mayoría al gobierno.', 'El *sistema binominal* reparte dos cupos por distrito: la segunda lista suele llevarse la mitad con bastante menos votos.'], c: [1, 12], esc: 'dos', d: { a: { t: 'Vuelve', l: ['Elecciones libres', 'Congreso', 'Partidos y prensa'] }, b: { t: 'Queda amarrado', l: ['Pinochet en el Ejército hasta 1998', 'Senadores designados', 'Sistema binominal', 'Constitución de 1980'] } }, gente: ['pinochet'] },
      { q: 'alt', id: 'cap-ct-01', t: 'Cómo funciona el binominal', p: 'En un distrito que elige dos diputados, la lista A saca 60% y la lista B 35%. Con el sistema binominal, ¿qué ocurre?', c: [1, 12], a: [
        { t: 'La lista A gana los dos cupos por ser la más votada', e: 'Para eso tendría que duplicar los votos de la lista B, y no llega a 70%.' },
        { t: 'Se repite la votación entre las dos listas', e: 'No había segunda vuelta para el Congreso.' },
        { t: 'La lista B gana un cupo y las dos quedan empatadas', ok: 1, e: 'Una lista solo se llevaba ambos cupos si doblaba a la segunda. Por eso muchas veces 60 y 35 valían lo mismo.' },
        { t: 'El presidente nombra al segundo diputado', e: 'Los designados existían en el Senado, no en la Cámara.' }] },
      { f: '1990 y 1991', t: 'La verdad por escrito', x: ['Una comisión presidida por *Raúl Rettig* documenta más de *2.000 muertes* a manos de agentes del Estado y otros hechos de violencia política.', 'Critica a los jueces por su pasividad. Aylwin propone reparar a las familias.'], c: [1], esc: 'documento', d: { t: 'Informe Rettig', s: 'Comisión de Verdad y Reconciliación, 1991', l: ['Nombra a cada víctima', 'Explica cómo actuaron los servicios', 'Propone reparar a las familias', 'No puede juzgar ni condenar'] }, gente: ['rettig'] },
      { f: '4 de septiembre de 1990', t: 'El funeral pendiente', x: ['*Salvador Allende* había sido enterrado casi en secreto en 1973. Diecisiete años después recibe un *funeral oficial* en Santiago.', 'En esos años vuelven miles de exiliados. Una oficina ayuda a unos *65.000*.'], c: [1], cam: [-70.72, -33.48, -70.59, -33.39], ver: ['moneda', 'funeral', 'cement'], gente: ['funeralF'] },
      { f: '1 de abril de 1991', t: 'El asesinato de Guzmán', x: ['Un comando del Frente Patriótico Manuel Rodríguez mata al senador *Jaime Guzmán* a la salida de la universidad.', 'La violencia *opaca la discusión* sobre el Informe Rettig, que se había publicado semanas antes.'], c: [1, 3], cam: [-71.3, -33.85, -70, -33.05], ver: ['stgoP'], gente: ['guzman'] },
      { f: '1990 y 1993', t: 'Los militares se muestran', x: ['En diciembre de 1990 el Ejército se acuartela: el *ejercicio de enlace*. Se investigaban cheques pagados al hijo de Pinochet.', 'En mayo de 1993, el *boinazo*: soldados con ropa de combate en pleno centro.'], c: [1, 3], cam: [-71.1, -33.75, -70.2, -33.15], ver: ['defensa'], gente: ['pinochet'] },
      { q: 'alt', id: 'cap-ct-02', t: 'Justicia en la medida de lo posible', p: 'Aylwin habló de lograr justicia «en la medida de lo posible». ¿Qué situación ayuda a entender esa frase?', c: [1, 3, 8], a: [
        { t: 'El gobierno compartía el poder con militares que podían presionarlo', ok: 1, e: 'También seguía vigente la amnistía de 1978. Para muchas familias, ese límite fue inaceptable.' },
        { t: 'El Informe Rettig concluyó que no hubo víctimas', e: 'Concluyó lo contrario: documentó más de dos mil muertes.' },
        { t: 'Los familiares habían pedido olvidar los casos', e: 'Los familiares exigían verdad y justicia.' },
        { t: 'Pinochet había salido del país en 1990', e: 'Seguía en Chile, al mando del Ejército.' }] },
      { fin: 1, t: 'Fin de la primera parte', x: ['La transición fue *pactada*: hubo democracia con límites heredados.', 'El *Informe Rettig* estableció la verdad oficial de las muertes, pero no podía juzgar.', 'Los *militares* mantuvieron capacidad de presión.'], cam: VISTAS.centro, ver: ['stgo', 'valpo'] }
    ] },
    { id: 'crecer', t: 'Crecer con equidad', a: '1990-2000', b: 'La pobreza baja, el país se abre y aparece Ralco', mar: '#1f8f86', escenas: [
      { f: '1990 a 2000', t: 'La pobreza baja a la mitad', x: ['Se mantiene la economía de mercado, pero suben algunos impuestos para *gasto social*. El lema es «crecimiento con equidad».', 'Unos *dos millones* de personas salen de la pobreza.'], c: [1], esc: 'barras', d: { t: 'Población en situación de pobreza', l: [['1990', 38.6, '38,6%'], ['2000', 20.6, '20,6%', 1]], n: 'Según la medición de esos años.', max: 52 } },
      { f: '1990 a 2000', t: 'La brecha no se mueve', x: ['Hay más autos, celulares y universitarios. Pero la *distribución del ingreso* casi no cambia.', 'Muchos hogares llegan a esos bienes con *deudas*. El sociólogo Alberto Mayol ve ahí una semilla del malestar que vino después.'], c: [1, 11], esc: 'dos', d: { a: { t: 'Mejora', l: ['Pobreza', 'Salud y escolaridad', 'Acceso a bienes'] }, b: { t: 'Persiste', l: ['Desigualdad', 'Endeudamiento', 'AFP e isapres'] } }, gente: ['mall'] },
      { q: 'alt', id: 'cap-ct-03', t: 'Pobreza y desigualdad', p: 'Entre 1990 y 2000 la pobreza bajó a casi la mitad, y la desigualdad cambió poco. ¿Cómo puede ser?', c: [1], a: [
        { t: 'Es imposible: si baja la pobreza, siempre baja la desigualdad', e: 'Son dos medidas distintas y pueden moverse por separado.' },
        { t: 'Mejoraron los más pobres, pero los ingresos altos también crecieron', ok: 1, e: 'La pobreza mide si alcanza para vivir. La desigualdad mide la distancia entre grupos.' },
        { t: 'Solo mejoraron las personas que ya tenían más dinero', e: 'En ese caso la pobreza no habría bajado tanto.' },
        { t: 'La economía no creció en toda la década', e: 'Creció con fuerza hasta 1998.' }] },
      { f: '1991 a 2004', t: 'Chile firma con el mundo', x: ['Tratados con *México*, la *Unión Europea*, *Estados Unidos* y *Corea del Sur*. Salen cobre, fruta, vino y salmón.', 'Abrirse también expone: la *crisis asiática* frena el crecimiento desde 1998.'], c: [1], cam: [-128, -50, 140, 66], ver: ['chileG', 'mex', 't1', 'ue', 't2', 'eeuu', 't3', 'corea'], gente: ['freirt'] },
      { f: '1993 a 1998', t: 'Derechos que faltaban', x: ['Nacen el *SERNAM*, para las mujeres, y la *CONADI*, para los pueblos indígenas.', 'Hasta 1998 la ley distinguía entre hijos «legítimos» y nacidos fuera del matrimonio. La *ley de filiación* los iguala.'], c: [4, 5, 7, 10], esc: 'pasos', d: { t: 'Leyes que cambian la vida diaria', l: [['1991', 'SERNAM'], ['1993', 'Ley Indígena y CONADI'], ['1998', 'Igualdad entre todos los hijos'], ['2004', 'Ley de divorcio', 1]] } },
      { f: '1997 a 2004', t: 'Ralco', x: ['ENDESA quiere una segunda represa en el *Biobío*. Inundaría tierras donde viven unas *380 familias pehuenches*.', 'La Ley Indígena protege esas tierras, pero el gobierno pone por delante la energía: *570 megavatios*.'], c: [1, 10], cam: [-73.4, -38.9, -70.4, -37.1], ver: ['pehu', 'pangue', 'ralco'], gente: ['ralcoF'] },
      { f: '1998 a 2002', t: 'Tierras y conflicto', x: ['Comunidades *mapuche* demandan tierras perdidas desde el siglo XIX. Otros grupos ocupan fundos y queman camiones forestales.', 'El Estado aplica la *Ley Antiterrorista*. En 2002 muere *Edmundo Lemún*, un adolescente, durante una ocupación. La Corte Interamericana revocó después varias condenas.'], c: [1, 2], cam: [-75, -40.2, -70, -36.6], ver: ['mapZ', 'temuco', 'conce', 'lum'] },
      { q: 'alt', id: 'cap-ct-04', t: 'Dos derechos en choque', p: '¿Qué tensión muestra el caso Ralco?', c: [1, 10], a: [
        { t: 'Entre el Congreso y el presidente por el presupuesto', e: 'Ese conflicto es de 1891. Aquí se discutía una represa.' },
        { t: 'Entre dos empresas eléctricas que querían el mismo río', e: 'El conflicto fue con las familias que vivían ahí.' },
        { t: 'Entre Chile y Argentina por el agua del Biobío', e: 'El Biobío nace y termina en Chile.' },
        { t: 'Entre el desarrollo energético y los derechos del pueblo mapuche pehuenche', ok: 1, e: 'La Ley Indígena existía, pero no impidió el proyecto.' }] },
      { fin: 1, t: 'Fin de la segunda parte', x: ['La *pobreza* bajó con fuerza. La *desigualdad*, muy poco.', 'La economía quedó *más abierta* y más expuesta a las crisis del mundo.', '*Ralco* mostró que el desarrollo podía chocar con los derechos indígenas.'], cam: VISTAS.chile, ver: ['stgo', 'conce', 'temuco'] }
    ] },
    { id: 'londres', t: 'Lo pendiente', a: '1998-2004', b: 'Pinochet en Londres, Lagos y el Informe Valech', mar: '#2c2440', escenas: [
      { f: '10 y 11 de marzo de 1998', t: 'De uniforme a senador', x: ['Pinochet deja el Ejército y al día siguiente jura como *senador vitalicio*. Lo permite la Constitución que él mandó hacer.', 'Parece intocable.'], c: [1], cam: [-72.6, -34, -69.8, -32.2], ver: ['stgo', 'congreso'], gente: ['pinochet'] },
      { f: '16 de octubre de 1998', t: 'Detenido en Londres', x: ['La policía británica lo detiene por orden del juez español *Baltasar Garzón*. Es la primera vez que la justicia de otro país lo alcanza.', 'Lo sueltan por salud y vuelve en marzo de *2000*.'], c: [1], cam: [-104, -48, 46, 64], ver: ['stgo', 'madrid', 'lond', 'vuelta'], gente: ['pinochet'] },
      { f: '2000 a 2006', t: 'Algo cambió', x: ['La Corte Suprema le quita el fuero y el juez *Juan Guzmán* lo investiga por la Caravana de la Muerte.', 'Aparecen millones de dólares en cuentas del *banco Riggs*. Muere en 2006, *procesado y sin condena*.'], c: [2], esc: 'pasos', d: { t: 'De intocable a procesado', l: [['1998', 'Detención en Londres'], ['2000', 'Pierde el fuero'], ['2004', 'Se conocen las cuentas del banco Riggs'], ['2006', 'Muere sin condena', 1]] } },
      { q: 'alt', id: 'cap-ct-05', t: 'El efecto Londres', p: '¿Por qué la detención de 1998 fue importante para la justicia en Chile?', c: [1, 2], a: [
        { t: 'Porque un tribunal español lo condenó a prisión perpetua', e: 'Nunca fue condenado, ni en España ni en Chile.' },
        { t: 'Porque obligó a Chile a cambiar de presidente', e: 'Frei Ruiz-Tagle terminó su mandato con normalidad.' },
        { t: 'Porque mostró que podía ser juzgado y animó las causas dentro del país', ok: 1, e: 'Al volver, los tribunales chilenos ya no lo trataron igual.' },
        { t: 'Porque anuló la Constitución de 1980', e: 'La Constitución siguió vigente.' }] },
      { f: 'Enero de 2000', t: 'Por muy poco', x: ['*Ricardo Lagos* y Joaquín Lavín casi empatan en primera vuelta: 47,95% contra 47,51%.', 'Lagos gana la segunda. Es el primer *socialista* en La Moneda desde Allende.'], c: [1], esc: 'barras', d: { t: 'Primera vuelta, diciembre de 1999', l: [['Ricardo Lagos', 47.95, '47,95%', 1], ['Joaquín Lavín', 47.51, '47,51%']], n: 'Porcentaje de votos.', max: 65 }, gente: ['lagos'] },
      { f: '2000 a 2005', t: 'Un juez que escucha', x: ['Antes el mismo juez investigaba y condenaba, casi todo por escrito. La *reforma procesal penal* separa los papeles.', 'El *AUGE* garantiza por ley la atención de ciertas enfermedades, con plazos y costos conocidos.'], c: [6, 2], esc: 'pasos', d: { t: 'Quién hace qué en un juicio', l: [['Fiscal', 'Investiga y acusa'], ['Defensor', 'Protege los derechos del imputado'], ['Jueces', 'Escuchan y deciden en un juicio oral', 1]] }, gente: ['lagos'] },
      { f: 'Noviembre de 2004', t: 'Los sobrevivientes', x: ['El Informe Rettig hablaba de los muertos. Faltaban quienes *sobrevivieron* a la prisión y la tortura.', 'La *Comisión Valech* recibe más de *35.000 testimonios*. El Estado reconoce lo que muchos habían callado treinta años.'], c: [2, 9], esc: 'numero', d: { n: '35.000', t: 'Testimonios, y algunos más', s: 'Comisión Valech, 2004' } },
      { q: 'clas', id: 'cap-ct-06', t: 'Dos informes', p: 'Decide a qué comisión corresponde cada idea.', c: [1, 9], g: ['Rettig', 'Valech'], a: [
        { t: 'Muertos y desaparecidos', g: 0, e: 'El informe es de 1991.' },
        { t: 'Prisión política y tortura', g: 1, e: 'El informe es de 2004.' },
        { t: 'Escuchó a sobrevivientes sobre lo que vivieron', g: 1, e: 'Más de 35.000 personas dieron testimonio.' },
        { t: 'La creó Aylwin al empezar la transición', g: 0, e: 'En abril de 1990.' }] },
      { q: 'orden', id: 'cap-ct-07', t: 'La transición en orden', p: 'Toca los hechos del más antiguo al más reciente.', c: [1, 2], a: ['Aylwin asume la presidencia', 'Informe Rettig', 'Pinochet es detenido en Londres', 'Informe Valech'], e: 'Aylwin (1990), Rettig (1991), Londres (1998) y Valech (2004).' },
      { q: 'clas', id: 'cap-ct-08', t: '¿Cambió o siguió igual?', p: 'Compara la dictadura con Chile en 2004.', c: [1, 2, 12], g: ['Cambió', 'Siguió igual'], a: [
        { t: 'Sistema de AFP', g: 1, e: 'Se mantuvo sin grandes cambios en este período.' },
        { t: 'Elecciones libres y periódicas', g: 0, e: 'Hubo elecciones regulares desde 1989.' },
        { t: 'Sistema binominal', g: 1, e: 'Se reemplazó recién en 2015.' },
        { t: 'Porcentaje de personas en la pobreza', g: 0, e: 'Bajó de 38,6% en 1990 a 20,6% en 2000.' }] },
      { fin: 1, t: 'Fin de la Transición', x: ['La *verdad* avanzó con los informes Rettig y Valech. La *justicia*, más lento.', 'La detención en *Londres* cambió el escenario.', 'En 2005 se eliminaron los senadores designados, pero la Constitución de 1980 y el modelo *siguieron en pie*.'], cam: VISTAS.chile, ver: ['stgo', 'valpo', 'temuco'] }
    ] }
  ]
};
