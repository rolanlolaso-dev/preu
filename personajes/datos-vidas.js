// Historias de vida de presidentes y personajes. La clave es el id de la persona.
// l secciones [título, [párrafos]], fu fuentes. {1} dentro de un texto cita la primera fuente de «fu». Cada párrafo lleva al menos una cita.
const VIDAS = {
  portales: {
    l: [
      ['Un hijo destinado a ser cura', ['Nació en Santiago en 1793, en una familia de la aristocracia. Su padre, José Santiago Portales, dirigía la Casa de Moneda.{1,2} Diego tenía fama de bromista pesado y poco estudioso.{2,3}',
        'Fue el padre quien pensó en el sacerdocio: el puesto de capellán de la Casa de Moneda aseguraba una renta. Diego alcanzó los grados menores de la carrera eclesiástica y en 1808 recibió el nombramiento, mientras otro lo reemplazaba hasta que se ordenara. No siguió ese camino. Tampoco terminó Leyes ni hizo carrera militar.{2,3}',
        'Casi no participó en la Independencia. Sus enemigos se lo sacarían en cara años después.{2}']],
      ['Josefa, la prima con la que se casó', ['En 1817 empezó a trabajar como ensayador, revisando la pureza de los metales en la Casa de Moneda.{1} Se casó con su prima hermana Josefa Portales y Larraín. Villalobos y Salazar dan como fecha 1818. Memoria Chilena indica 1819.{1,2,3}',
        'La dicha duró poco. Los hijos murieron al nacer o en la cuna, y Josefa falleció hacia 1821, después de una larga enfermedad en que él mismo la cuidó.{1,2,3}',
        'Entonces quiso volver a la religión. Vestía de negro, pasaba el día entre iglesias y sacerdotes, y le escribió a su padre que no le quedaba otro camino que tomar el hábito en algún convento.{2} Las fuentes revisadas no dicen que haya llegado a entrar en uno. En pocos meses estaba de nuevo en los negocios.{2}']],
      ['Lima y la sociedad con Cea', ['Con dinero prestado por el abuelo de Josefa formó una compañía con su amigo José Manuel Cea. Cada uno puso 10.000 pesos. Compraron una fragata, la llamaron Hermosa Chilena y en 1821 partieron a vender sebo en una Lima recién ocupada por San Martín.{2}',
        'Salió mal. El barco quedó retenido por una deuda de su dueño anterior y el mercado se llenó de mercadería barata. A fines de 1822 volvió a Chile con pérdidas.{2} En Lima dejó escrita su carta más famosa, donde pide una república con gobierno fuerte.{2}',
        'Allá conoció también a Constanza Nordenflycht, una huérfana de 14 años que lo siguió a Chile y con la que tuvo hijos. Nunca se casó con ella.{3} En una carta reconoció que la quería y que ella sufría el desprecio social por culpa de él.{3} Hoy esa relación se juzga con mucha más dureza por la edad de ella.']],
      ['Del estanco a la política', ['En 1824 la sociedad Portales, Cea y Compañía obtuvo el monopolio estatal del tabaco a cambio de pagar la deuda externa. El contrato fracasó y se anuló en 1826.{1,2} El episodio lo llenó de enemigos, pero también le dio un grupo propio, los estanqueros. Puso dinero en una imprenta para publicar El Vigía, y en 1827 estuvo detenido por orden del coronel Enrique Campino durante un motín.{1}']],
      ['El ministro que no quiso ser presidente', ['El 6 de abril de 1830, en plena guerra civil, asumió los ministerios más importantes. Dio de baja a Ramón Freire y a oficiales liberales, reforzó la Guardia Cívica y creó comisiones de justicia contra el bandidaje.{1,4} En 1831 fue elegido vicepresidente, pero prefirió volver a sus negocios y luego gobernar Valparaíso.{1} Renunció a sus sueldos, aunque estaba endeudado.{2}',
        'Sus cartas lo muestran sarcástico, trabajador e impaciente con los abogados y las leyes.{2} Casi no intervino en la redacción de la Constitución de 1833.{4}',
        'Regresó al ministerio en septiembre de 1835 y empujó la guerra contra la Confederación Perú-Boliviana.{4}']],
      ['Quillota y el cerro Barón', ['La guerra era impopular y Portales la sostuvo con consejos de guerra y ejecuciones. El 3 de junio de 1837 fue a pasar revista al regimiento Maipú, en Quillota. Lo mandaba el coronel José Antonio Vidaurre, un hombre de su confianza, que se sublevó y lo tomó preso.{1,4}',
        'Los rebeldes avanzaron hacia Valparaíso con él engrillado. En la madrugada del 6 de junio, cuando comenzaba el combate en el Barón, lo bajaron del coche y lo mataron. Tenía 35 heridas de bayoneta.{4}',
        'Tuvo un funeral de Estado, pero no todos lo lloraron. El culto a su figura creció recién desde la década de 1850.{4}']],
      ['El Portales de Jocelyn-Holt', ['Alfredo Jocelyn-Holt le dedica dos capítulos de El peso de la noche. Lo llama «un romántico, escéptico del poder». Se apoya en sus cartas, que son cerca de seiscientas: ahí se burla de los que mandan, desconfía de las leyes y repite que lo suyo son los negocios.{5}',
        'Para él, Portales fue un dictador en el sentido clásico: alguien que toma el mando para resolver una crisis y después lo suelta. No fue un caudillo, porque le faltaba carisma y no representaba a un grupo en especial. Tampoco dejó un sistema propio. Sus ideas de fondo eran republicanas y liberales, aunque gobernara con mano dura.{5}',
        'También baja su protagonismo. Actuó junto a Egaña, Rengifo, Tocornal, Bello y Prieto, y estuvo poco tiempo en el poder. Lo que creció después fue el mito, porque cada época usó a Portales para explicar la historia de Chile: unos como fundador del orden, otros como tirano.{5}']]],
    fu: [F_MC(3358, 'Diego Portales Palazuelos (1793-1837)'), L_VILLAP, L_SALP, F_CS(3), L_PESO('III')] },
  'andres-bello': {
    l: [
      ['Caracas', ['Nació en Caracas el 29 de noviembre de 1781, hijo de un abogado. En 1797 entró a la universidad de su ciudad.{1} En 1810, cuando Caracas formó su propia junta, lo enviaron a Londres como secretario de una misión encabezada por Simón Bolívar.{1}']],
      ['Diecinueve años en Londres', ['La reconquista española de Venezuela le impidió volver. Lo que sería un viaje corto se transformó en un largo exilio. Editó revistas para lectores americanos, como La Biblioteca Americana y El Repertorio Americano, y en 1822 entró a trabajar en la legación de Chile.{1}',
        'Ahí conoció a los filósofos escoceses. De ellos tomó una idea que lo acompañaría siempre: la razón y la ciencia no tenían por qué romper con la moral ni con la religión.{2}']],
      ['Una segunda patria', ['Llegó a Valparaíso el 25 de junio de 1829, con 47 años y en vísperas de una guerra civil.{1} Terminó dirigiendo el Colegio de Santiago, opuesto al Liceo de José Joaquín de Mora. Por eso los liberales lo asociaron a Portales y a la dictadura conservadora, aunque su aporte fue más intelectual que partidista.{2}',
        'En 1832 el Congreso le dio la nacionalidad chilena.{1} Redactó El Araucano por dos décadas, trabajó en Relaciones Exteriores y fue senador durante 27 años.{1,3}']],
      ['El maestro discutido', ['En 1842 el argentino Domingo Faustino Sarmiento lo acusó de frenar a los jóvenes con el culto a la gramática. Bello respondió en El Mercurio con el seudónimo Un quidam.{4} Muchos de esos jóvenes habían sido sus alumnos.{2}',
        'Desde 1843 fue rector de la Universidad de Chile. Publicó su Gramática en 1847, y en 1855 se promulgó el Código Civil. Murió en su casa de la calle Catedral, en Santiago, el 15 de octubre de 1865, todavía como rector.{1}']]],
    fu: [F_MC(3290, 'Andrés Bello López (1781-1865)'), L_JAK, F_CS(3), F_MC(123873, 'Los orígenes del movimiento literario de 1842')] },
  lastarria: {
    l: [
      ['De Rancagua al Liceo de Mora', ['Nació en Rancagua el 22 de marzo de 1817. En 1829 entró al Liceo de Chile, del liberal José Joaquín de Mora, y vivió de cerca la derrota de ese proyecto. Se graduó en Leyes en 1836 y tres años después enseñaba en el Instituto Nacional.{1}']],
      ['El joven director de 1842', ['El 3 de mayo de 1842 pidió ante la Sociedad Literaria una literatura propia y útil al pueblo. Fundó El Crepúsculo al año siguiente.{1,2}',
        'En 1844 presentó en la Universidad un ensayo que culpaba a la conquista y a la Iglesia de los males de Chile. Andrés Bello le respondió que la historia debía partir por los documentos.{3} El debate sigue vigente: interpretar o probar primero.']],
      ['Política y destierro', ['Como diputado redactó en 1849 unas Bases de la Reforma junto a Federico Errázuriz Zañartu, futuro presidente. En enero de 1850 enfrentó a Manuel Montt en la Cámara, en uno de los duelos de oratoria más recordados del siglo.{1,4} El gobierno lo desterró a fines de ese año. Memoria Chilena anota otro destierro, a Lima, después de la revuelta de 1851.{1,4}']],
      ['Del rebelde al ministro', ['Desde 1868 encontró en el positivismo un método para su liberalismo.{3} Lo enseñó en la Academia de Bellas Letras, fundada en 1873, y en sus Lecciones de política positiva.{1}',
        'Fue ministro de Hacienda en 1862, del Interior en 1876 y llegó a la Corte Suprema en 1883. En 1878 publicó Recuerdos literarios, su versión sobre la generación de 1842. Murió en 1888.{1,2}']]],
    fu: [F_MC(31493, 'José Victorino Lastarria (1817-1888)'), F_MC(3617, 'Movimiento literario de 1842'), L_JAK, F_CS(5)] },
  bilbao: {
    l: [
      ['Hijo de un desterrado', ['Nació en Santiago en 1823. Su padre era un dirigente liberal que debió partir tras el triunfo conservador, y la familia vivió cinco años en Perú. Volvieron en 1839 y Francisco entró al Instituto Nacional.{1}']],
      ['Un ensayo quemado en público', ['A los 21 años publicó Sociabilidad chilena en El Crepúsculo. Atacaba al clero, la herencia española y la desigualdad. La justicia lo condenó por blasfemia, lo multó y ordenó quemar el texto. También fue expulsado del Instituto.{1,2}']],
      ['París y la Igualdad', ['En París asistió a las clases de Michelet y Quinet, y se hizo seguidor del pensador católico Lamennais.{1,2} Vio la revolución de 1848. De regreso fundó con Santiago Arcos la Sociedad de la Igualdad, donde usaba el apodo de Vergniaud, un orador de la Revolución francesa.{1,3}']],
      ['Exilio sin regreso', ['Después del fracaso de 1851 huyó al Perú, donde apoyó otra revolución y fue expulsado. Vivió en Europa y en Buenos Aires. En La América en peligro, de 1862, llamó a los países americanos a unirse frente a las potencias. Murió en Buenos Aires en 1865.{1}']]],
    fu: [F_MC(631, 'Francisco Bilbao y la Sociedad de la Igualdad'), L_JAK, F_CS(5)] },
  ohiggins: {
    l: [
      ['El hijo que el virrey no presentaba', ['Nació en Chillán Viejo el 20 de agosto de 1778. Era hijo natural de Isabel Riquelme y de Ambrosio O’Higgins, funcionario irlandés que llegó a gobernador de Chile y virrey del Perú.{1} Parte de la aristocracia de Santiago nunca olvidó ese origen y lo llamaba «el huacho Riquelme».{2}',
        'Estudió en Lima y en Inglaterra. En Londres, el venezolano Francisco de Miranda lo convenció de que América debía ser libre. Al morir su padre, en 1801, volvió y heredó la hacienda Las Canteras, cerca de Los Ángeles.{1}']],
      ['Un hacendado en la guerra', ['Fue diputado en el Congreso de 1811 y aliado de Juan Martínez de Rozas, el líder de Concepción.{1,2} Aprendió el oficio militar peleando. En 1814 reemplazó a José Miguel Carrera en el mando y la rivalidad entre ambos terminó en un combate entre patriotas.{1,2}',
        'Se reconciliaron muy tarde. En Rancagua, el 1 y 2 de octubre de 1814, O’Higgins resistió cercado hasta abrirse paso a caballo. Cruzó a Mendoza junto a miles de emigrados.{2}']],
      ['Director Supremo', ['Se hizo amigo de San Martín y mandó una de las divisiones que cruzaron los Andes. Gobernó desde febrero de 1817. En Maipú llegó herido al final de la batalla, y el encuentro de los dos generales quedó en la memoria como el abrazo de Maipú.{1,2}',
        'Tenía sentido práctico y paciencia corta. Creía que Chile necesitaba un mando firme y que el pueblo sería feliz aunque fuera a la fuerza.{2} Esa actitud, sus reformas contra la nobleza y la Constitución de 1822 lo dejaron sin apoyos.{2}']],
      ['El Perú y la muerte', ['Renunció el 28 de enero de 1823 para evitar una guerra civil y meses después partió al Perú.{1,2} Vivió en la hacienda Montalván, que le había regalado ese país. Murió en Lima en octubre de 1842. Sus restos volvieron en 1869.{1,2}']]],
    fu: [F_MC(562, 'Bernardo O’Higgins Riquelme (1778-1842)'), F_CS(2)] },
  'jose-miguel-carrera': {
    l: [
      ['Familia antigua, carácter difícil', ['Nació en Santiago el 15 de octubre de 1785. Su padre, Ignacio de la Carrera, integró la Junta de 1810. En 1806 viajó a Europa y desde 1808 peleó contra Napoleón en el ejército español.{1}']],
      ['Tres golpes', ['Volvió en julio de 1811. En septiembre, con sus hermanos Juan José y Luis, dio un golpe para cambiar la composición del Congreso. En noviembre dio otro para quedar él al mando y luego cerró ese mismo Congreso. En 1814 derribó otro gobierno patriota.{1,2}',
        'Tenía 26 años, popularidad y prisa. En su gobierno hubo bandera, periódico y un Reglamento Constitucional. También hubo conflicto permanente con la familia Larraín y con Concepción.{1,2}']],
      ['La derrota y la obsesión por volver', ['Perdió el mando del ejército después de fracasar en el sitio de Chillán. En Rancagua sus refuerzos no llegaron donde O’Higgins, y desde entonces se discute su responsabilidad.{2}',
        'En Mendoza chocó con San Martín, que prefirió a O’Higgins. Carrera viajó a Estados Unidos en 1815 a buscar dinero y ayuda para reconquistar Chile por su cuenta.{1,2}']],
      ['Mendoza', ['Sus hermanos Juan José y Luis fueron fusilados en Mendoza en abril de 1818. José Miguel culpó a O’Higgins y se metió de lleno en las guerras entre provincias argentinas. Capturado en 1821, fue fusilado en la misma ciudad el 4 de septiembre, exactamente diez años después de su primer golpe.{1,2}',
        'En 1828 el gobierno liberal trajo de vuelta los restos de los tres hermanos con honores solemnes, lo que molestó a los o’higginistas.{2}']]],
    fu: [F_MC(3480, 'José Miguel Carrera Verdugo (1785-1821)'), F_CS(2)] },
  'javiera-carrera': {
    l: [
      ['Antes de la revolución', ['Nació en Santiago en 1781. Era la hermana mayor de José Miguel, Juan José y Luis. Quedó viuda en 1800 y se casó otra vez con Pedro Díaz de Valdés, asesor del gobierno colonial. Su casa fue un centro de la vida social de la capital.{1}']],
      ['Elegir a los hermanos', ['Tras Rancagua dejó en Chile a su marido y a sus hijos, y cruzó la cordillera con sus hermanos. Vivió primero en Mendoza y después en Buenos Aires.{1} Desde ahí el grupo carrerino siguió buscando cómo volver al poder.{1,2}',
        'En pocos años perdió a los tres. Juan José y Luis murieron fusilados en 1818 y José Miguel en 1821.{1,2}']],
      ['El regreso', ['Volvió en 1824, cuando O’Higgins ya no gobernaba. Pasó el resto de su vida en la hacienda familiar de El Monte, dedicada a la casa y a la caridad. Murió en agosto de 1862, a los 81 años.{1}']]],
    fu: [F_MC(95478, 'Javiera Carrera'), F_CS(2)] },
  'manuel-rodriguez': {
    l: [
      ['El compañero de colegio de Carrera', ['Nació el 24 de febrero de 1785. Estudió en el Convictorio Carolino, donde conoció a José Miguel Carrera, y se tituló de abogado en 1809.{1} En 1811 fue secretario de Carrera y de Guerra. Más tarde se pelearon, y Carrera incluso ordenó arrestarlo.{1}']],
      ['El espía', ['Después de Rancagua se refugió en Mendoza. San Martín lo mandó de vuelta como agente secreto. La tradición cuenta que se disfrazaba de fraile o de huaso para cruzar controles.{1} Formó guerrillas en las que había campesinos y también bandidos, como José Miguel Neira.{2}',
        'A comienzos de 1817 asaltó Melipilla con un grupo pequeño. Las autoridades dispersaron sus fuerzas para perseguirlo justo cuando el Ejército de los Andes preparaba el cruce.{1,3}']],
      ['Dos días de mando', ['Con el triunfo, su carácter y sus lazos con los carrerinos lo volvieron incómodo para O’Higgins. En marzo de 1818, cuando se creyó que todo estaba perdido por Cancha Rayada, asumió el mando de Santiago junto a Luis de la Cruz y creó los Húsares de la Muerte.{1,3}',
        'O’Higgins volvió, retomó el gobierno y lo mandó detener. El 26 de mayo de 1818 Rodríguez fue asesinado en Til-Til. Tenía 33 años.{1}']]],
    fu: [F_MC(740, 'Manuel Rodríguez Erdoíza (1785-1818)'), L_SANM, F_CS(2)] },
  'camilo-henriquez': {
    l: [
      ['Un fraile en problemas con la Inquisición', ['Nació en Valdivia el 20 de julio de 1769. A los 14 años lo enviaron a Lima, donde entró a la orden de la Buena Muerte. Se ordenó sacerdote en 1790.{1} Leía lo que no debía. En 1809 se fue a Quito, acusado por la Inquisición, y al año siguiente estaba en Chile.{1}']],
      ['Quirino Lemáchez', ['En enero de 1811 circuló una proclama que pedía la independencia sin rodeos. La firmaba Quirino Lemáchez, un anagrama de su nombre.{1} Dirigió la Aurora de Chile desde febrero de 1812 y luego El Monitor Araucano. Participó también en la creación de la Biblioteca Nacional y del Instituto Nacional.{1,2}']],
      ['Teatro y exilio', ['Tras Rancagua se instaló en Buenos Aires. Escribió en la prensa y compuso obras de teatro, entre ellas La Camila, de 1816, porque creía que el escenario también educaba ciudadanos.{1}']],
      ['Últimos años', ['Regresó en 1820, animado por O’Higgins. Fue bibliotecario de la Biblioteca Nacional, periodista y diputado. Murió en Santiago. La cronología de Memoria Chilena fija la fecha en marzo de 1825.{1}']]],
    fu: [F_MC(564, 'Camilo Henríquez González (1769-1825)'), L_JAK] },
  'san-martin': {
    l: [
      ['Un oficial del rey', ['Nació en 1778 en Yapeyú, en el virreinato del Río de la Plata. A los siete años se fue a España, donde estudió e hizo carrera militar. Peleó contra Napoleón en Bailén.{1} En 1811 tomó contacto en Inglaterra con americanos que planeaban la independencia, y en 1812 volvió a Buenos Aires.{1}']],
      ['La paciencia de Mendoza', ['En 1814 fue nombrado gobernador de Cuyo. En poco más de dos años formó ahí un ejército y organizó una red de espías en Chile, la guerra de zapa.{2} Tras Chacabuco no aceptó gobernar. Después de la sorpresa nocturna de Cancha Rayada rehízo sus fuerzas en poco más de dos semanas y venció en Maipú.{3}']],
      ['Protector del Perú', ['Entró en Lima en julio de 1821 y proclamó la independencia, pero no pudo derrotar a los realistas de la sierra. Se enemistó con Cochrane y era partidario de una monarquía constitucional.{3} En julio de 1822 se reunió con Bolívar en Guayaquil. Después se retiró, por razones que todavía se discuten.{3}']],
      ['Lejos de América', ['Partió a Europa y murió en Francia el 17 de agosto de 1850, olvidado por muchos. En 1880 sus restos fueron llevados a Buenos Aires.{1}']]],
    fu: [F_MC(93425, 'José de San Martín (1778-1850)'), L_SANM, F_CS(2)] },
  cochrane: {
    l: [
      ['El héroe expulsado', ['Nació en Escocia el 14 de diciembre de 1775, heredero de un conde. Fue uno de los capitanes más audaces de la Marina británica y un diputado incómodo, que denunciaba los abusos contra los marineros.{1} Acusado de fraude en la bolsa de Londres, fue condenado a prisión y expulsado de la Armada y del Parlamento.{1}']],
      ['Vicealmirante de Chile', ['Un agente chileno lo contrató en Londres. En diciembre de 1818 O’Higgins lo nombró jefe de la escuadra.{1} En febrero de 1820 tomó en pocos días los fuertes de Valdivia con unos 300 hombres.{1} Esa plaza era el gran bastión realista del sur. Solo quedó Chiloé en manos españolas.{2}']],
      ['Pelea con San Martín', ['En noviembre de 1820 capturó la fragata Esmeralda dentro del Callao. Mientras él quería atacar de inmediato, San Martín esperaba y negociaba. La enemistad se volvió abierta.{1,2} Cuando empezó la rebelión contra O’Higgins no quiso tomar partido y dejó Chile en enero de 1823.{1,2}']],
      ['Después de Chile', ['Sirvió a la independencia de Brasil y a la de Grecia. En Gran Bretaña le devolvieron su rango y murió como almirante el 31 de octubre de 1860. Está enterrado en la abadía de Westminster.{1}']]],
    fu: [F_MC(726, 'Lord Thomas Cochrane (1775-1860)'), F_CS(2)] },
  infante: {
    l: [
      ['Libros prohibidos', ['Nació en Santiago en 1778. Su tío José Antonio de Rojas tenía una biblioteca con autores ilustrados que la Iglesia prohibía, y ahí se formó. Estudió Leyes en San Felipe y juró como abogado en 1806.{1}']],
      ['El discurso del 18 de septiembre', ['En 1810 era procurador del Cabildo de Santiago. En el cabildo abierto explicó por qué las leyes españolas permitían formar una junta en ausencia del rey. La sala respondió a gritos que quería junta.{1,2} Fue diputado, miembro de varias juntas y, después de Rancagua, emigrado.{1}']],
      ['Esclavitud y federalismo', ['En 1823 impulsó en el Senado la abolición de la esclavitud, promulgada el 24 de julio. En Chile quedaban unas 4.000 personas esclavizadas.{1,2} En 1826 fue el gran promotor del federalismo.{1,2}',
        'Cuando sus ideas perdieron, no se retiró. Siguió difundiéndolas en su periódico, El Valdiviano Federal y fue diputado bajo el gobierno conservador, entre 1831 y 1834. Murió en 1844.{1}']]],
    fu: [F_BCN('Jos%C3%A9_Miguel_Infante_y_Rojas', 'parlamentarias'), F_CS(2)] },
  saavedra: {
    l: [
      ['Del cuartel al comercio', ['Nació en Santiago el 26 de julio de 1821, hijo de un oficial rioplatense de la Independencia, y creció en Concepción. Entró a la Academia Militar en 1836 y dejó el Ejército en 1847 por mala salud, para dedicarse al comercio.{1}']],
      ['Rebelde en 1851', ['Apoyó la revolución del general José María de la Cruz contra Manuel Montt. En Loncomilla peleó del mismo lado que el toqui Mañil. Años después sería el rostro de la ocupación del territorio mapuche.{1}']],
      ['El plan de ocupación', ['Fue intendente de Arauco desde 1857 y volvió al Ejército en 1859. En 1861 propuso avanzar por etapas: ocupar con fuertes, que el Estado se quedara con las tierras y las vendiera, y traer colonos.{1}',
        'El plan demoró en imponerse. Con el presidente Pérez dirigió la ocupación de Angol y Lebu, pero renunció en 1865. El Congreso lo respaldó en 1867, y desde 1868 levantó fuertes también en la costa, como Cañete y Toltén.{1}',
        'Para el Estado era incorporar territorio. Para los mapuches fue invasión, quema de siembras y pérdida de tierras. Las dos cosas ocurrieron a la vez.{1,2}']],
      ['Político', ['Fue diputado, ministro de Guerra en 1878 y senador por Ñuble en 1885. Murió el 7 de abril de 1891, en plena guerra civil.{1}']]],
    fu: [F_MC(96469, 'Cornelio Saavedra Rodríguez (1821-1891)'), F_CS(4)] },
  quilapan: {
    l: [
      ['Hijo de Mañil', ['Nació en Adencul en una fecha que no se conoce. Su padre, Mañil, era el toqui de los arribanos y uno de los hombres más influyentes de la Araucanía.{1} De joven lo enviaron a las pampas argentinas, con la confederación que encabezaba Calfucurá. Ahí llegó a mandar guerreros.{1}']],
      ['Un toqui que busca aliados', ['Cuando murió su padre, a comienzos de la década de 1860, tomó su lugar. Se alió con Orélie Antoine, el francés que se proclamó rey de la Araucanía, y reunió a los arribanos con parte de los abajinos, sus antiguos rivales.{1} Los matrimonios también eran política: una de sus esposas, Juana Malen, era hija del cacique Faustino Quilahueque.{1}']],
      ['La guerra', ['En 1868 sus fuerzas vencieron en Quechereguas a una columna de Pedro Lagos. El Ejército respondió con una guerra de recursos: quemó casas y sembrados y se llevó el ganado para rendir por hambre a las familias.{1,2} Algunos longkos firmaron la paz en 1869 y Quilapán siguió peleando. La tregua llegó en 1872.{1}']],
      ['Una tumba sin lugar conocido', ['Murió hacia 1875 de una enfermedad infecciosa. Lo enterraron en Loncoche, en un sitio que hoy no se conoce. El último gran levantamiento mapuche ocurrió sin él, entre 1880 y 1883.{1}']]],
    fu: [F_MC(647161, 'Külapang'), F_CS(4)] },
  prat: {
    l: [
      ['Un niño en la Escuela Naval', ['Nació el 4 de abril de 1848 cerca de Ninhue. Estudió en Santiago con el profesor José Bernardo Suárez. Entró a la Escuela Naval en 1858, en el mismo curso que Carlos Condell y Luis Uribe.{1}']],
      ['Marino, profesor y abogado', ['En 1865 participó en la captura de la Covadonga durante la guerra con España. Después enseñó en la Escuela Naval y también en una escuela nocturna para trabajadores.{1}',
        'Estudió Leyes por su cuenta mientras seguía en la Marina. Se recibió de abogado en 1876 con una tesis sobre la ley electoral.{1} Se casó con Carmela Carvajal en 1873. Tuvieron tres hijos, y la primera murió siendo bebé.{1}']],
      ['Misión secreta', ['En noviembre de 1878, con la amenaza de una guerra con Argentina, viajó a Montevideo para reunir información sobre la escuadra de ese país.{1}']],
      ['El 21 de mayo', ['La Esmeralda y la Covadonga, dos barcos viejos de madera, quedaron bloqueando Iquique mientras la escuadra partía al Callao. Las sorprendieron dos blindados peruanos. Prat murió al saltar sobre la cubierta del Huáscar.{1,2}',
        'Su muerte valió más que una victoria. La prensa y el Estado lo convirtieron en el modelo de quien cumple con su deber sin esperar ganar. El monumento de Valparaíso se inauguró en 1886.{1,2}']]],
    fu: [F_MC(3308, 'Arturo Prat Chacón (1848-1879)'), F_CS(6)] },
  'tarrago-le-brun': {
    l: [
      ['Dos profesoras sin permiso para soñar en grande', ['Antonia Tarragó nació en 1832. Isabel Le Brun nació en San Felipe en 1845, hija de un antiguo oficial de Napoleón y de una profesora, y a los 14 años ya enseñaba.{1,2}']],
      ['Liceos propios', ['Tarragó abrió el Liceo Santa Teresa en Santiago en 1864, fuera del control de las congregaciones y con un plan parecido al de los hombres.{1} Le Brun fundó en 1875 el Liceo de la Recoleta.{2}']],
      ['La petición', ['El problema era el examen. Sin rendir pruebas válidas ante la Universidad, sus alumnas no podían seguir estudiando. Tarragó lo pidió en 1872 y no obtuvo una solución. Le Brun insistió unos años más tarde y la discusión llegó a la prensa.{1,2} En febrero de 1877 el decreto del ministro Miguel Luis Amunátegui aceptó esos exámenes.{3}']],
      ['El resultado', ['Del liceo de Le Brun salieron Eloísa Díaz y Ernestina Pérez, que se titularon como médicas en 1887. También pasó por ahí Amanda Labarca.{2,3} Los dos liceos vivieron con subvenciones escasas y terminaron cerrando. Tarragó murió en 1916 y Le Brun en 1930.{1,2}']]],
    fu: [F_MC(631424, 'Antonia Tarragó González (1832-1916)'), F_MC(636586, 'Isabel Le Brun Reyes (1845-1930)'), L_MUJERES] },
  'eloisa-diaz': {
    l: [
      ['Una estudiante acompañada', ['Nació en Santiago el 25 de junio de 1866 y estudió en el liceo de Isabel Le Brun. En 1881, con 15 años, entró a Medicina en la Universidad de Chile.{1}']],
      ['La primera médica', ['Recibió su título el 3 de enero de 1887, junto con Ernestina Pérez.{1,2} En el prólogo de su tesis habló de su admiración por la medicina y también del miedo a la responsabilidad que traía.{2} El camino siguió siendo angosto: en toda la década siguiente solo se titularon otras tres mujeres.{2}']],
      ['Curar en la escuela', ['En 1891 trabajaba en el hospital San Borja. En 1898 la nombraron médica inspectora de las escuelas de Santiago, y después dirigió el servicio médico escolar del país.{1}',
        'Vio que muchos niños no aprendían porque tenían hambre o estaban enfermos. Impulsó el desayuno escolar, la vacunación, la atención dental y las colonias de verano.{1}']],
      ['Reconocimiento', ['En 1910 un congreso médico la distinguió como mujer ilustre de América. Murió en 1950.{1}']]],
    fu: [F_MC(636811, 'Eloísa Díaz Insunza (1866-1950)'), L_MUJERES] },
  recabarren: {
    l: [
      ['El tipógrafo', ['Nació en Valparaíso el 6 de julio de 1876. Trabajó desde niño en imprentas, y ese oficio lo acompañó siempre: en cada ciudad donde vivió fundó o dirigió un periódico.{1} En 1894 entró al Partido Demócrata. Al año siguiente se casó con Guadalupe del Canto.{1}']],
      ['Un diputado sin asiento', ['En 1903 se instaló en Tocopilla para dirigir El Trabajo y estuvo preso por su actividad.{1} En 1906 lo eligieron diputado. Al jurar dijo que en su conciencia no existía Dios. La Cámara terminó dejándolo fuera y se repitió la elección.{1,2} Condenado en otro proceso, huyó a Argentina y después viajó por Europa. Al volver cumplió la pena en Los Andes.{1}']],
      ['Iquique y Teresa Flores', ['En 1910 dictó en Rengo la conferencia Ricos y pobres.{1} En Iquique fundó en 1912 El Despertar de los Trabajadores y el Partido Obrero Socialista. Ahí conoció a Teresa Flores, dirigente obrera, su compañera hasta el final. Su primer matrimonio había quedado atrás.{1,2}',
        'Juntos impulsaron cooperativas, teatro y centros femeninos. Para él la organización también era cultura, y acompañó sus conferencias con campañas contra el alcohol.{2}']],
      ['Candidato, diputado y viajero', ['Fue candidato presidencial en 1920 mientras estaba preso, y diputado por Antofagasta desde 1921. En enero de 1922 el partido pasó a llamarse Partido Comunista.{1,2} Viajó a la Rusia soviética y contó lo que vio en un folleto de 1923.{1}']],
      ['El final', ['Se quitó la vida en su casa el 19 de diciembre de 1924, a los 48 años. Venía de meses de enfermedad y desánimo, con conflictos dentro del partido. Muchos trabajadores no lo creyeron y pensaron en un crimen. Una comisión del partido y de la FOCH investigó el caso.{2}']]],
    fu: [F_MC(735, 'Luis Emilio Recabarren (1876-1924)'), L_RECA] },
  labarca: {
    l: [
      ['Un apellido elegido', ['Nació en Santiago el 5 de diciembre de 1886 como Amanda Pinto Sepúlveda. En 1905 se tituló de profesora de Castellano. Se casó con Guillermo Labarca Hubertson contra la voluntad de su familia. Rompió con ella y tomó los dos apellidos de su marido.{1}']],
      ['Estudiar afuera, organizar adentro', ['Estudió en la Universidad de Columbia y en la Sorbona. A su regreso escribió sobre la vida pública de las estadounidenses.{1} En 1915 fundó el Círculo de Lectura, donde mujeres se juntaban a leer y discutir. De ese ambiente salieron organizaciones que pidieron derechos civiles y voto.{1}']],
      ['Primera en la universidad', ['En 1922 fue nombrada profesora extraordinaria en la Universidad de Chile, y en 1923 profesora ordinaria de Filosofía.{1} Ese año también preparó un proyecto para reformar el Código Civil, que ponía a la mujer casada bajo la autoridad del marido.{1}']],
      ['La escuela como laboratorio', ['El gobierno de Ibáñez la apartó de su cargo. Volvió en 1931 a dirigir la educación secundaria, y participó en la creación del Liceo Experimental Manuel de Salas en 1932.{1} En 1939 publicó su Historia de la enseñanza en Chile.{1}']],
      ['El voto', ['En 1944 presidió la federación que reunió a las organizaciones de mujeres para conseguir el voto presidencial. Después representó a Chile en la comisión de Naciones Unidas sobre la mujer. Murió en 1975.{1}']]],
    fu: [F_MC(3393, 'Amanda Labarca (1886-1975)')] },
  caffarena: {
    l: [
      ['De Iquique a la escuela de Derecho', ['Nació en Iquique el 23 de marzo de 1903, hija de inmigrantes italianos. En Santiago estudió Derecho, participó en la federación de estudiantes y conoció a Recabarren.{1} Se tituló en 1926, cuando en Chile había apenas una quincena de abogadas. Su tesis trató sobre las mujeres que trabajaban en su casa para una fábrica.{1}']],
      ['El MEMCH', ['En 1935 participó en la fundación del Movimiento Pro Emancipación de las Mujeres de Chile y fue su secretaria general. No pedía solo el voto: quería igualdad en el trabajo y en los derechos civiles, y protección para las madres obreras.{2} Con Flor Heredia redactó un proyecto de ley de voto femenino.{1}']],
      ['La ausente de la ceremonia', ['En enero de 1949 se firmó la ley del voto presidencial femenino, y a ella no la invitaron. Pocos días después la borraron de los registros electorales por la Ley de Defensa de la Democracia, aunque no militaba en el Partido Comunista.{1}']],
      ['Defender siempre', ['Escribió libros sobre los derechos de la mujer casada y sobre el recurso de amparo. En dictadura apoyó a organizaciones que ayudaban a niños y a víctimas de la represión. Murió en 2003, a los cien años.{1}']]],
    fu: [F_MC(100606, 'Elena Caffarena (1903-2003)'), F_MC(3611, 'MEMCH (1935-1953)')] },
  mistral: {
    l: [
      ['Una maestra sin título', ['Lucila Godoy Alcayaga nació en Vicuña el 7 de abril de 1889. Su padre dejó la casa cuando era niña. La criaron su madre, que cosía, y su media hermana Emelina, que era profesora.{1} Empezó como ayudante de escuela a los quince años y obtuvo el título más tarde, rindiendo exámenes.{1}']],
      ['Recorrer Chile enseñando', ['Trabajó en Traiguén, Antofagasta, Los Andes, Punta Arenas, Temuco y Santiago. En 1914 ganó los Juegos Florales con los Sonetos de la muerte.{1} La trataron mal por no haber pasado por la universidad. En sus cartas a Pedro Aguirre Cerda, que la apoyó desde el gobierno, vuelve varias veces a esa herida.{2}']],
      ['México y el mundo', ['En 1922 el ministro José Vasconcelos la invitó a trabajar en la reforma educacional mexicana. Ese año se publicó Desolación en Nueva York.{1} Casi no volvió a vivir en Chile. Fue cónsul en Madrid, Lisboa, Niza y Brasil. Mantenía dos casas, la suya y la de su madre, y vivía también de sus artículos.{1,2}']],
      ['Campo, niños y mujeres', ['Escribió a los presidentes sobre escuelas rurales y reparto de tierras, y decía que prefería trabajar en el campo antes que en las ciudades.{2}']],
      ['Un dolor y un premio', ['En 1943 murió en Brasil Juan Miguel Godoy, Yin Yin, el niño que había criado. En 1945 recibió el Premio Nobel de Literatura, el primero para América Latina. El Premio Nacional chileno llegó recién en 1951.{1}',
        'Murió en Nueva York el 10 de enero de 1957. Está enterrada en Montegrande, el pueblo de su infancia.{1}']]],
    fu: [F_MC(3429, 'Gabriela Mistral (1889-1957)'), L_MISTRAL] },
  hurtado: {
    l: [
      ['Allegado en casa ajena', ['Nació en Viña del Mar el 22 de enero de 1901. Tenía cuatro años cuando murió su padre. La familia vendió sus tierras y vivió en casas de distintos parientes, sin una propia. Desde 1909 estudió en el colegio San Ignacio.{1,2}']],
      ['Abogado y jesuita', ['Estudió Derecho en la Universidad Católica y entró a la Compañía de Jesús en 1923. Fue ordenado sacerdote en 1933 en Lovaina, Bélgica, y volvió a Chile en 1936 con un doctorado en Pedagogía.{1,2}']],
      ['Una pregunta que molestó', ['En 1941 publicó ¿Es Chile un país católico? La respuesta era incómoda: faltaban sacerdotes y a los católicos acomodados les faltaba justicia social.{1} Era asesor nacional de la Acción Católica juvenil. Lo criticaron por sus ideas sociales y por su independencia, y renunció en noviembre de 1944.{1,2}']],
      ['El Hogar de Cristo', ['De su encuentro con personas que dormían en la calle nació el Hogar de Cristo, entre 1944 y 1945. En las noches salía en una camioneta verde a buscar niños.{1,3}']],
      ['No solo caridad', ['En 1947 fundó la ASICH para formar sindicalistas católicos, y en 1951 la revista Mensaje. Pensaba que la limosna no reemplaza al salario justo.{1,3} Murió de cáncer el 18 de agosto de 1952. Fue canonizado en 2005.{1}']]],
    fu: [F_MC(765, 'Alberto Hurtado Cruchaga (1901-1952)'), L_HURTADO, F_CS(11)] },
  blest: {
    l: [
      ['Casi sacerdote', ['Nació en Santiago el 17 de noviembre de 1899. Entró al seminario y se formó con el jesuita Fernando Vives, que enseñaba doctrina social a los obreros. Dejó esos estudios en 1920.{1}']],
      ['Empleado público', ['Desde 1922 trabajó en la Tesorería General. Los empleados fiscales tenían prohibido sindicalizarse, así que empezó con lo permitido: clubes deportivos y asociaciones de ayuda. En 1943 fundó la ANEF.{1}']],
      ['La CUT', ['El 15 de febrero de 1953 nació la Central Única de Trabajadores y Blest fue su primer presidente. La CUT quedó cada vez más ligada a los partidos de izquierda.{2} Dirigió varios paros contra el alza del costo de la vida y pasó muchas veces por la cárcel.{1}',
        'Dejó la presidencia en 1961, después de chocar con los partidos, que no compartían su idea de acción directa.{1}']],
      ['Una casa abierta', ['Después del golpe ayudó a los familiares de detenidos desaparecidos, y su propia casa sirvió de sede.{1} Vivió con muy poco y murió el 31 de mayo de 1990, cuando la dictadura llevaba menos de tres meses terminada.{1}']]],
    fu: [F_MC(572, 'Clotario Blest Riffo (1899-1990)'), F_GZ('4.2')] },
  'silva-henriquez': {
    l: [
      ['Abogado antes que cura', ['Nació en Talca en 1907. Se recibió de abogado, entró a la congregación salesiana en 1930 y fue ordenado en Turín en 1938.{1} En los años cincuenta dirigió Cáritas y creó Invica, una institución para construir viviendas.{1}']],
      ['Arzobispo de una Iglesia que cambia', ['Llegó al arzobispado de Santiago en 1961 y fue cardenal al año siguiente. La mitad de los obispados chilenos cambió de titular en esos años, y los nuevos apoyaban más las reformas.{1,2} En su casa se reunieron Allende y Aylwin en agosto de 1973, en un último intento por evitar la ruptura.{3}']],
      ['La voz que quedaba', ['Un mes después del golpe impulsó un comité de varias iglesias que daba defensa legal a los perseguidos. Pinochet exigió cerrarlo en 1975. Silva Henríquez lo cerró y creó en su lugar la Vicaría de la Solidaridad, que dependía solo de él.{1,4}',
        'Los partidos estaban prohibidos y los tribunales casi no actuaban. La Iglesia era la única institución con cierta independencia para ayudar y guardar pruebas.{4}']],
      ['Retiro', ['Dejó el arzobispado en 1983 y murió en 1999, a los 91 años.{1}']]],
    fu: [F_MC(3321, 'Raúl Silva Henríquez (1907-1999)'), F_CS(11), F_CS(12), F_CS(13)] },
  'jaime-guzman': {
    l: [
      ['Un joven de derecha católica', ['Nació en Santiago el 28 de junio de 1946. Estudió en los Sagrados Corazones y entró a Derecho en la Universidad Católica a los 16 años.{1} De adolescente colaboró con Fiducia, un grupo católico que combatía la reforma agraria.{2}']],
      ['El gremialismo', ['En agosto de 1967 los estudiantes se tomaron la Universidad Católica para pedir reformas. Guzmán encabezó a los que se oponían y formó el Movimiento Gremial.{1,2} Su idea era que cada organización debía ocuparse de lo suyo, sin partidos adentro. En 1968 ganaron la federación de estudiantes.{3}',
        'La historiadora Verónica Valdivia muestra otra cara: ese discurso apolítico también servía para movilizar gremios y jóvenes contra Allende.{2}']],
      ['Asesor de Pinochet', ['Desde septiembre de 1973 integró la comisión que preparó una nueva Constitución. Fue consejero del gobierno y escribió el discurso de Chacarillas, de 1977, que anunció una democracia protegida.{1}']],
      ['UDI y Senado', ['En 1983 fundó la UDI, que buscó apoyo en poblaciones populares.{1} En 1989 fue elegido senador por Santiago Poniente con 17% de los votos.{1}',
        'El 1 de abril de 1991 lo mataron a tiros a la salida de la Universidad Católica, donde hacía clases. El crimen fue obra de una facción del Frente Patriótico Manuel Rodríguez. Días antes había hablado en el Senado contra la facultad de indultar a los presos políticos.{1,4}']]],
    fu: [F_BCN('Jaime_Guzm%C3%A1n_Err%C3%A1zuriz', 'parlamentarias'), L_GREMIAL, F_CS(11), L_OCULTA] },
};
