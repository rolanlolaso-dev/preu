// Cápsula del Chile actual. El formato está explicado en capsulas/emancipacion/guion.js.
// Es un proceso en curso: se cuentan hechos con fuente y no se hace balance de los gobiernos recientes.
const FUENTES = [
  ['Simon Collier y William F. Sater, Historia de Chile, 1808-2017 (Akal, 2018), capítulo 15'],
  ['Biblioteca del Congreso Nacional, Historia política desde 1990', 'https://www.bcn.cl/historiapolitica/hitos_periodo/detalle_periodo.html?per=1990-2022'],
  ['Alberto Mayol, Big Bang. Estallido social 2019 (Catalonia, 2019)'],
  ['Mauricio Folchi (editor), Chile despertó. Lecturas desde la Historia del estallido social de octubre (Universidad de Chile, 2019)'],
  ['Biblioteca del Congreso Nacional, Acuerdo por la Paz Social y la Nueva Constitución', 'https://www.bcn.cl/procesoconstituyente/detalle_cronograma?id=f_cronograma-1'],
  ['Biblioteca del Congreso Nacional, plebiscito nacional de 2020', 'https://www.bcn.cl/procesoconstituyente/plebiscito2020'],
  ['Biblioteca del Congreso Nacional, plebiscito constitucional de 2022', 'https://www.bcn.cl/procesoconstituyente/plebiscito2022'],
  ['La Tercera, 17 de diciembre de 2023: segundo rechazo a una propuesta constitucional', 'https://www.latercera.com/politica/noticia/gano-el-en-contra-chile-rechaza-por-segunda-vez-una-propuesta-constitucional/SQJKND5XNBFGTG5RY7OAN2VQTE/'],
  ['Instituto Nacional de Derechos Humanos, informe sobre la crisis social de 2019', 'https://bibliotecadigital.indh.cl/items/aee76b2b-9f30-45fb-a661-d94144b17304'],
  ['Historia de la Ley 20.845, de inclusión escolar', 'https://www.bcn.cl/historiadelaley/nc/historia-de-la-ley/4020/'],
  ['Historia de la Ley 21.091, sobre educación superior', 'https://www.bcn.cl/historiadelaley/nc/historia-de-la-ley/7543/'],
  ['Ley Chile, ley 21.524, sobre voto obligatorio', 'https://www.bcn.cl/leychile/navegar?idNorma=1187324'],
  ['Ley Chile, ley 21.561, jornada de 40 horas', 'https://www.bcn.cl/leychile/navegar?idLey=21561'],
  ['Ley Chile, ley 21.419, Pensión Garantizada Universal', 'https://www.bcn.cl/leychile/navegar?idLey=21419'],
  ['Ley Chile, ley 21.735, reforma de pensiones', 'https://www.bcn.cl/leychile/navegar?idNorma=1212060'],
  ['Biblioteca del Congreso Nacional, reseña de Gabriel Boric', 'https://www.bcn.cl/historiapolitica/resenas_biograficas/wiki/Gabriel_Boric_Font'],
  ['Biblioteca del Congreso Nacional, reseña de José Antonio Kast', 'https://www.bcn.cl/historiapolitica/resenas_biograficas/wiki/Jos%C3%A9_Antonio_Kast_Rist'],
  ['Radio Universidad de Chile, 5 de mayo de 2018: por qué las estudiantes se toman las universidades', 'https://radio.uchile.cl/2018/05/05/feminismo-en-toma-por-que-las-mujeres-estan-paralizando-las-universidades/'],
  ['Radio Universidad de Chile, 28 de noviembre de 2016: la propuesta de No+AFP', 'https://radio.uchile.cl/2016/11/28/noafp-presenta-propuesta-de-sistema-de-pensiones-tripartito/']
];

const GENTE = {
  lagos: { n: 'Ricardo Lagos', r: 'Presidente, 2000 a 2006', b: 'gob', ficha: 'lagos', d: 'En 2005 promulgó las reformas que eliminaron los senadores designados.' },
  bachelet: { n: 'Michelle Bachelet', r: 'Presidenta, 2006 a 2010 y 2014 a 2018', b: 'gob', ficha: 'bachelet', d: 'Médica y primera mujer en la presidencia de Chile.' },
  pinera: { n: 'Sebastián Piñera', r: 'Presidente, 2010 a 2014 y 2018 a 2022', b: 'gob', ficha: 'pinera', d: 'Empresario. Encabezó los primeros gobiernos de derecha elegidos desde 1958.' },
  boric: { n: 'Gabriel Boric', r: 'Presidente, 2022 a 2026', b: 'gob', ficha: 'boric', d: 'Fue dirigente de las movilizaciones estudiantiles de 2011 y diputado por Magallanes.' },
  kast: { n: 'José Antonio Kast', r: 'Presidente desde marzo de 2026', b: 'gob', ficha: 'kast', d: 'Su gobierno está en curso, por eso aquí no se hace un balance.' }
};

const MAPA = {
  ...LUGARES,
  sismoZ: { k: 'zona', p: [[-72.4, -33.4], [-71.2, -33.6], [-71.8, -36], [-72.6, -38.2], [-74.2, -38.2], [-73.6, -35.6]], c: 'mov', t: 'Terremoto y\ntsunami', tp: [-70.4, -36.4], l: 'd', f: 18, op: .35 }, consti: { k: 'lugar', p: [-72.41, -35.33], t: 'Constitución', c: 'mov', l: 'i', f: 17, r: 9, tipo: 'pulso' }, talcaT: { k: 'lugar', p: [-73.11, -36.72], t: 'Talcahuano', c: 'mov', l: 'i', f: 17, r: 9, tipo: 'pulso', ret: 500 },
  italia: { k: 'lugar', p: [-70.634, -33.437], t: 'Plaza Italia', c: 'mov', l: 'd', f: 18, r: 10, tipo: 'pulso' }, moneda: { k: 'lugar', p: [-70.654, -33.443], t: 'La Moneda', c: 'gob', l: 'a', f: 17, r: 8 }, marcha: { k: 'ruta', p: [[-70.61, -33.42], [-70.634, -33.437], [-70.653, -33.444]], c: 'mov', g: 8, marcha: 1, dur: 2000 },
  m1: { k: 'lugar', p: [-70.4, -23.65], t: 'Antofagasta', c: 'mov', l: 'd', f: 17, r: 8, tipo: 'pulso', ret: 600 }, m2: { k: 'lugar', p: [-71.63, -33.04], t: 'Valparaíso', c: 'mov', l: 'i', f: 17, r: 8, tipo: 'pulso', ret: 300 }, m3: { k: 'lugar', p: [-70.65, -33.44], t: 'Santiago', c: 'mov', l: 'd', f: 18, r: 10, tipo: 'pulso' }, m4: { k: 'lugar', p: [-73.05, -36.83], t: 'Concepción', c: 'mov', l: 'd', f: 17, r: 8, tipo: 'pulso', ret: 900 }, m5: { k: 'lugar', p: [-70.91, -53.16], t: 'Punta Arenas', c: 'mov', l: 'i', f: 17, r: 8, tipo: 'pulso', ret: 1200 },
  mapZ: { k: 'zona', p: [[-73.6, -37.4], [-72.3, -37.5], [-71.9, -38.6], [-72.4, -39.4], [-73.3, -39.3]], c: 'map', t: 'Demandas de tierra', tp: [-71.6, -39], l: 'd', f: 17, op: .35 }
};

const GUION = {
  id: 'actual', t: 'Chile actual', a: '2004 en adelante', volver: '/procesos/actual/', practicar: '/practica/?proceso=actual',
  lema: 'Estudiantes en la calle, un estallido, dos constituciones rechazadas y una historia que todavía se está escribiendo.',
  unidad: 'Chile desde 1990', capas: ['chile', 'centro', 'araucania', 'santiago'], portada: { cam: [-80, -56, -62, -17.5], ver: ['stgo', 'antofagasta', 'conce', 'parenas'] },
  bandos: { gob: '#1d3fbb', mov: '#d41c4e', map: '#a04a1c' }, leyenda: [['gob', 'gobiernos'], ['mov', 'movilizaciones y emergencias'], ['map', 'pueblo mapuche']],
  imagenes: 'Las imágenes son fotografías con licencia libre. Cada una indica su autor y de dónde viene.',
  partes: [
    { id: 'demandas', t: 'Nuevas voces', a: '2005-2018', b: 'Bachelet, Piñera, los pingüinos y el 2011', mar: '#ffcb2e', escenas: [
      { f: '2005', t: 'Se sueltan amarras', x: ['Una reforma elimina a los *senadores designados y vitalicios*. El presidente vuelve a poder *remover* a los comandantes en jefe.', 'La Constitución sigue siendo la de *1980*, con muchos cambios.'], c: [1, 2], esc: 'cambio', d: { ta: 'Se va', tb: 'Queda', a: ['Senadores designados', 'Senadores vitalicios', 'Jefes militares inamovibles'], b: ['Constitución de 1980, reformada', 'Binominal, hasta 2015'] }, gente: ['lagos'] },
      { f: '11 de marzo de 2006', t: 'La primera presidenta', x: ['*Michelle Bachelet*, médica y socialista, asume la presidencia. Su padre murió preso durante la dictadura y ella vivió el exilio.', 'En 2008 crea una *pensión solidaria* para personas mayores pobres.'], c: [1, 2], cam: [-71.3, -33.85, -70, -33.05], ver: ['stgoP'], gente: ['bachelet'] },
      { f: 'Mayo y junio de 2006', t: 'Los pingüinos', x: ['Más de *800.000 secundarios* paran o se toman sus liceos. Por el uniforme les dicen *pingüinos*.', 'Parten pidiendo pase y prueba gratis. Terminan pidiendo *cambiar el sistema* educativo.'], c: [1], esc: 'numero', d: { n: '800.000', t: 'Estudiantes movilizados', s: 'Más de esa cifra, según Collier y Sater' }, gente: ['pinguinos'] },
      { f: '27 de febrero de 2010', t: '8,8', x: ['Un terremoto y un *tsunami* golpean la zona centro y sur. Mueren o desaparecen más de *500 personas*. Constitución queda casi destruida.', 'Dos semanas después asume *Sebastián Piñera*, el primer presidente de derecha elegido en más de cincuenta años.'], c: [1], cam: [-77.5, -39.6, -68.6, -32], ver: ['stgo', 'sismoZ', 'consti', 'talcaT'], gente: ['pinera', 'tsunami'] },
      { f: '2011', t: 'Contra el lucro', x: ['Los *universitarios* marchan durante meses contra el lucro y las deudas. La aprobación de Piñera cae a *27%*.', 'De ese movimiento salen dirigentes que después entran al Congreso, entre ellos *Gabriel Boric*.'], c: [1, 16], cam: [-70.7, -33.475, -70.58, -33.4], ver: ['marcha', 'italia', 'moneda'], gente: ['marcha2011'] },
      { q: 'alt', id: 'cap-ac-01', t: 'De 2006 a 2011', p: '¿Qué tuvieron en común las movilizaciones de 2006 y 2011?', c: [1], a: [
        { t: 'Las dos buscaban eliminar la educación superior', e: 'Querían más acceso, no menos.' },
        { t: 'Las dos fueron convocadas por el gobierno', e: 'Fueron movimientos de estudiantes, críticos del gobierno de turno.' },
        { t: 'Las dos cuestionaron el papel del mercado en la educación', ok: 1, e: 'Con otras palabras: municipalización y lucro en 2006, deudas y lucro en 2011.' },
        { t: 'Las dos lograron una nueva constitución', e: 'El debate constitucional se abrió después de 2019.' }] },
      { f: '2015 a 2018', t: 'De la calle a la ley', x: ['En su segundo gobierno, Bachelet promulga la *Ley de Inclusión*: termina con el lucro, el copago y la selección en colegios con aporte del Estado.', 'La *gratuidad* universitaria queda en la ley para los estudiantes de menores ingresos.'], c: [10, 11, 1], esc: 'pasos', d: { t: 'De la demanda a la ley', l: [['2006', 'Marchan los secundarios'], ['2011', 'Marchan los universitarios'], ['2015', 'Ley de Inclusión'], ['2018', 'Ley de Educación Superior', 1]] }, gente: ['bachelet'] },
      { f: '2002 en adelante', t: 'La Araucanía', x: ['Comunidades *mapuche* reclaman tierras que hoy están en manos de fundos y forestales. Hay ocupaciones, ataques incendiarios y represión.', 'Entre los muertos están *Matías Catrileo*, en 2008, y el matrimonio *Luchsinger Mackay*, en 2013. Los historiadores hablan de una *deuda histórica*.'], c: [1], cam: [-75, -40.2, -70, -36.6], ver: ['mapZ', 'temuco', 'conce'] },
      { f: '2016 y 2018', t: 'Pensiones y feminismo', x: ['En 2016 crecen las marchas *contra las AFP*. Quien ganó poco o pasó años sin contrato jubila con muy poco.', 'En 2018 estudiantes se toman universidades contra el acoso y la discriminación. Es el *mayo feminista*.'], c: [3, 4, 18, 19], esc: 'dos', d: { a: { t: 'No más AFP', l: ['Pensiones más bajas de lo prometido', 'Que el empleador también aporte'] }, b: { t: 'Tomas feministas', l: ['Protocolos que sirvan contra el acoso', 'Educación no sexista'] } }, gente: ['feminista'] },
      { fin: 1, t: 'Fin de la primera parte', x: ['La reforma de *2005* terminó con varios enclaves autoritarios.', 'Los *estudiantes* llevaron la educación al centro de la política.', 'Pensiones, género y tierras mapuche sumaron *demandas nuevas y antiguas*.'], cam: VISTAS.centro, ver: ['stgo', 'valpo', 'talca'] }
    ] },
    { id: 'estallido', t: 'Estallido y constituciones', a: '2019-2023', b: 'Octubre de 2019, la pandemia y dos propuestas rechazadas', mar: '#2c2440', escenas: [
      { f: '18 de octubre de 2019', t: 'No son treinta pesos', x: ['Sube *30 pesos* el metro. Los estudiantes llaman a evadir y el viernes 18 la protesta estalla en Santiago y luego en todo el país.', 'Lo resume una frase: «no son treinta pesos, son *treinta años*».'], c: [3, 4], cam: [-84, -56, -62, -18], ver: ['m3', 'm2', 'm1', 'm4', 'm5'], gente: ['estallidoF'] },
      { f: '2019', t: 'Lo que se acumuló', x: ['Pensiones bajas, deudas, salud y educación desiguales. A eso se suman la *colusión* de empresas y el dinero ilegal en la política.', 'Cada grupo encuentra su propio motivo para salir.'], c: [3, 4], esc: 'dos', d: { a: { t: 'La chispa', l: ['Alza del pasaje', 'Evasión masiva', 'Respuesta policial'] }, b: { t: 'Las causas', l: ['Desigualdad y deudas', 'Pensiones, salud, educación', 'Desconfianza en las instituciones'] } } },
      { q: 'alt', id: 'cap-ac-02', t: 'Chispa y causas', p: '¿Cuál de estas opciones es una causa de fondo del estallido, y no lo que lo gatilló?', c: [3, 4], a: [
        { t: 'La desconfianza acumulada en las instituciones', ok: 1, e: 'Se fue formando durante años. El alza del pasaje fue el gatillo.' },
        { t: 'El alza de treinta pesos del metro', e: 'Ese fue el detonante inmediato.' },
        { t: 'El llamado a evadir el pasaje', e: 'Fue parte de los hechos de esa semana.' },
        { t: 'El cierre de estaciones el 18 de octubre', e: 'Ocurrió ese mismo día. Ayudó a extender la protesta, pero no la explica.' }] },
      { f: 'Octubre a diciembre de 2019', t: 'Violencia y derechos humanos', x: ['Hay estado de excepción, militares en la calle, saqueos e incendios. Solo en el Metro se calculan *400 millones de dólares* en daños.', 'El INDH cuenta casi *3.000 heridos*, 241 con daño ocular, y presenta 458 querellas por tortura.'], c: [3, 4, 9], esc: 'numero', d: { n: '241', t: 'Personas con daño en los ojos', s: 'INDH, comienzos de diciembre de 2019' } },
      { f: '15 de noviembre de 2019', t: 'El acuerdo', x: ['De madrugada, la *mayoría de los partidos* firma el Acuerdo por la Paz Social y la Nueva Constitución.', 'Propone un plebiscito con dos preguntas: *si se quiere* una nueva Constitución y *quién* la escribe.'], c: [5], cam: [-72.6, -34, -69.8, -32.2], ver: ['stgo', 'valpo'], gente: ['pinera'] },
      { f: '2020 y 2021', t: 'Pandemia y urnas', x: ['El *covid* vacía las calles y posterga el plebiscito. El 25 de octubre de 2020 el *Apruebo* saca *78,27%*.', 'Vota el 50,9%. Se elige una *Convención* con paridad de género y escaños para pueblos indígenas.'], c: [6, 2], esc: 'barras', d: { t: '¿Quiere una nueva Constitución? 2020', l: [['Apruebo', 78.27, '78,27%', 1], ['Rechazo', 21.73, '21,73%']], n: 'Porcentaje de los votos válidos.', max: 105 }, gente: ['convencion'] },
      { f: '4 de septiembre de 2022', t: 'Primer rechazo', x: ['La Convención entrega su texto. Con *voto obligatorio*, gana el *Rechazo* con 61,86%.', 'Las explicaciones se discuten: el contenido, la conducta de los convencionales, la desinformación o el momento económico.'], c: [7], esc: 'barras', d: { t: 'Propuesta de 2022', l: [['Rechazo', 61.86, '61,86%', 1], ['Apruebo', 38.14, '38,14%']], n: 'Porcentaje de los votos válidos.', max: 82 } },
      { f: '17 de diciembre de 2023', t: 'Segundo rechazo', x: ['Un nuevo proceso, con expertos y un *Consejo* de mayoría de derecha, escribe otro texto. También se rechaza.', 'Sigue vigente la *Constitución de 1980* con todas sus reformas.'], c: [8], esc: 'pasos', d: { t: 'Cuatro años de debate', l: [['2019', 'Acuerdo de los partidos'], ['2020', 'Gana el Apruebo'], ['2022', 'Se rechaza la primera propuesta'], ['2023', 'Se rechaza la segunda', 1]] } },
      { q: 'alt', id: 'cap-ac-03', t: 'Qué quedó después', p: 'Después de los dos plebiscitos de salida, ¿qué Constitución rige en Chile?', c: [7, 8], a: [
        { t: 'La que escribió la Convención en 2022', e: 'Fue rechazada con casi 62% de los votos.' },
        { t: 'La de 1925, que volvió a regir', e: 'Dejó de regir con la dictadura.' },
        { t: 'Ninguna, porque el país quedó sin Constitución', e: 'Mientras no se apruebe otra, sigue vigente la anterior.' },
        { t: 'La de 1980, con las reformas que ha tenido', ok: 1, e: 'Los dos rechazos la mantuvieron vigente. Entre las reformas más importantes están las de 1989 y 2005.' }] },
      { q: 'orden', id: 'cap-ac-04', t: 'De la calle a la urna', p: 'Toca los hechos del más antiguo al más reciente.', c: [5, 6, 7], a: ['Estallido social', 'Acuerdo por la Paz Social', 'Triunfo del Apruebo', 'Rechazo de la primera propuesta'], e: 'Estallido (octubre de 2019), acuerdo (noviembre de 2019), plebiscito de entrada (2020) y rechazo (2022).' },
      { fin: 1, t: 'Fin de la segunda parte', x: ['El *estallido* tuvo un gatillo pequeño y causas largas.', 'Se intentó resolver la crisis por la vía *constitucional*: dos textos, dos rechazos.', 'Son hechos recientes: los libros que citamos se escribieron *en caliente* y sus autores toman posición.'], cam: VISTAS.centro, ver: ['stgo', 'valpo'] }
    ] },
    { id: 'curso', t: 'Historia en curso', a: '2022 en adelante', b: 'Alternancia, reformas y cómo estudiar el presente', mar: '#1f8f86', escenas: [
      { f: '2006 a 2026', t: 'El péndulo', x: ['Desde 2010 el gobierno *cambia de sector* en cada elección presidencial. *Gabriel Boric* asume en 2022 y *José Antonio Kast* en 2026.', 'Ninguno de esos gobiernos ha entregado el mando a alguien de su propio sector.'], c: [1, 16, 17], esc: 'pasos', d: { t: 'Quién gobernó', l: [['2006', 'Michelle Bachelet'], ['2010', 'Sebastián Piñera'], ['2014', 'Michelle Bachelet'], ['2018', 'Sebastián Piñera'], ['2022', 'Gabriel Boric'], ['2026', 'José Antonio Kast', 1]] }, gente: ['boric', 'kast'] },
      { f: '2022 a 2025', t: 'Leyes que te tocan', x: ['El *voto* vuelve a ser obligatorio, la jornada baja de a poco a *40 horas* y las pensiones suman un aporte del empleador.', 'La *PGU* reemplaza a la pensión solidaria de 2008. Las cuentas individuales en las AFP se mantienen.'], c: [12, 13, 14, 15], esc: 'pasos', d: { t: 'Cambios recientes', l: [['2022', 'Ley 21.419: Pensión Garantizada Universal'], ['2023', 'Ley 21.524: voto obligatorio'], ['2023', 'Ley 21.561: 40 horas'], ['2025', 'Ley 21.735: reforma de pensiones', 1]] } },
      { q: 'alt', id: 'cap-ac-05', t: 'Voto y participación', p: 'En la presidencial de 2013, con voto voluntario, no votó más del 58% del padrón. ¿Qué problema para la democracia muestra ese dato?', c: [1, 12], a: [
        { t: 'Que las elecciones se realizaban sin candidatos', e: 'Hubo nueve candidaturas en esa elección.' },
        { t: 'Que las autoridades representaban a una parte menor de la ciudadanía', ok: 1, e: 'Fue uno de los argumentos para volver al voto obligatorio. Otros prefieren mantenerlo voluntario por libertad individual.' },
        { t: 'Que solo podían votar quienes sabían leer', e: 'Ese requisito desapareció en los años setenta.' },
        { t: 'Que el Congreso elegía al presidente', e: 'La elección es directa.' }] },
      { q: 'clas', id: 'cap-ac-06', t: '¿Hecho o interpretación?', p: 'Con historia reciente hay que separar los datos de las opiniones.', c: [3, 7], g: ['Hecho', 'Interpretación'], a: [
        { t: 'El Rechazo obtuvo 61,86% en 2022', g: 0, e: 'Se puede comprobar en los resultados oficiales.' },
        { t: 'El estallido fue el fin del modelo económico', g: 1, e: 'Es una lectura posible y discutida. Hay autores que piensan lo contrario.' },
        { t: 'La Convención fracasó por culpa de la desinformación', g: 1, e: 'Es una explicación entre varias. Habría que probar cuánto pesó.' },
        { t: 'El voto volvió a ser obligatorio en 2023', g: 0, e: 'Lo establece la ley 21.524.' }] },
      { q: 'clas', id: 'cap-ac-07', t: '¿Cambió o siguió igual?', p: 'Compara 1990 con hoy.', c: [1, 8, 15], g: ['Cambió', 'Siguió igual'], a: [
        { t: 'Senadores designados', g: 0, e: 'Se eliminaron en 2005.' },
        { t: 'Constitución de 1980, con reformas', g: 1, e: 'Se propusieron dos textos nuevos y ninguno se aprobó.' },
        { t: 'Peso del cobre en las exportaciones', g: 1, e: 'Sigue siendo la principal exportación.' },
        { t: 'Sistema electoral del Congreso', g: 0, e: 'El binominal se reemplazó en 2015 por uno más proporcional.' }] },
      { fin: 1, t: 'Hasta aquí llega la historia', x: ['Desde 2010 hay *alternancia* en cada elección presidencial.', 'Hubo cambios en *voto, trabajo y pensiones*, y sigue la discusión sobre desigualdad.', 'Es un proceso abierto. Pregúntate siempre *quién lo cuenta, cuándo y con qué pruebas*.'], cam: VISTAS.chile, ver: ['stgo', 'conce', 'temuco'] }
    ] }
  ]
};
