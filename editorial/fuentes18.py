"""Fichas de la crónica. Los topónimos del índice sirven para leer, sin deducir domicilios."""
from .fuentes11 import publicaciones, ficha

publicaciones.update({
    'menacho18': ('Francisco Pilo Ortiz · Sitio de Badajoz. Defensa del general Menacho. Mendizábal es derrotado en la batalla del Gévora · Revista de Estudios Extremeños, 2020',
        'https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXVI/2020/T.%20LXXVI%20numero%20extraordinario%202020/00111881.pdf#page=26'),
    'godoy18': ('Godoy, el Príncipe de la Paz, su vida. Paso por el Seminario Metropolitano San Atón de Badajoz. Revista de Estudios Extremeños, 2014',
        'https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXX/2014/T.%20LXX%20numero%20extraordinario%202014/67936.pdf#page=599'),
    'sid': ("Juan Antonio Pacheco Paniagua · Ibn al-Sid de Badajoz (I). Boletín de la Real Academia de Extremadura",
        'https://www.raex.es/images/boletin/XXVII/Boletin19.pdf#page=418'),
    'parias': ("Adrián Elías Negro Cortés · Las parias pagadas a Castilla por la taifa aftasí de Badajoz. Revista de Estudios Extremeños, 2020",
        'https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXVI/2020/T.%20LXXVI%20numero%20extraordinario%202020/00111817.pdf#page=7'),
    'vieok': ("Bruno Franco Moreno · El solar de los Aftásidas. Casi medio siglo de una publicación imprescindible, Revista de Estudios Extremeños, 2019",
        'https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXV/2019/T.%20LXXV%20n.%203%202019%20sept.-dic/00106547.pdf#page=641'),
    'med': ("Domingo Domené Sánchez · Fueros y privilegios del Badajoz medieval. Revista de Estudios Extremeños, 2009",
        'https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXV/2009/T.%20LXV%20n.%201%202009%20en.-abr/RV12677.pdf#page=4'),
    'muro17': ("María Cruz Villalón · Las murallas de Badajoz en el siglo XVII. Universidad de Extremadura",
        'https://dehesa.unex.es/server/api/core/bitstreams/1b50aa14-f585-4e2b-94ea-8e9b0dc1b452/content#page=6'),
    'nar1': ("Moisés Cayetano Rosado · El corredor de invasión Madrid-Lisboa en los conflictos peninsulares. Revista de Estudios Extremeños, 2015",
        'https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXXI/2015/T.%20LXXI%20n.%201%202015%20en.-abr/75689.pdf#page=14'),
    'men': ("Archivo de la Diputación de Badajoz · El general Menacho, corregidor de la ciudad de Badajoz. Documento del mes, febrero de 2015",
        'https://www.dip-badajoz.es/documentos/archivo/20150202102634_f.pdf#page=1'),
    'saq3': ("Historia de Badajoz. Un paseo por el tiempo · Los cuatro asedios de Badajoz (1811-1812). 4 Gatos",
        'https://publicaciones.4gatos.es/historiabadajoz/chapter/los-cuatro-asedios-de-badajoz-1811-1812/'),
    'saq2': ("Fernando Ortiz · Civilian Casualties during the Sack of Badajoz 1812. The Napoleon Series, 2019",
        'https://www.napoleon-series.org/military-info/battles/1812/Peninsula/Badajoz/CivilianCasualtiesBadajoz/c_civiliancasuatiessackofBadajoz.html'),
    '4a': ("Diario Aranjuez · Crónica Badajoz última hora. Divulgación sin respaldo documental identificado para la estimación",
        'https://diarioaranjuez.com/internacional/cronica-badajoz-ultima-hora/'),
    'tren1': ("Antonio Blanch Sánchez · La llegada del ferrocarril a Extremadura. Revista de Estudios Extremeños, 2013",
        'https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_LXIX/2013/T.%20LXIX%20n.%201%202013%20en.-abr/63044.pdf#page=1'),
    'damas': ("Carmen Araya Iglesias · Las damas de la Económica de Badajoz. BRAC 171, 2022",
        'https://storage.e.jimdo.com/file/a697c529-645a-4fc4-bf07-7334187bddc1/BRAC-171-10.pdf#page=10'),
    'alumna': ("Ángel Zamoro Madera · Y, tras su presencia en el Instituto de Badajoz, ¿qué hicieron? Fundación CB, 2021",
        'https://cdiex.es/storage/files/2023_11/7fjvXAWg2yzhqUlQ3S2EQ529zCZNtECeKqY62HSA.pdf#page=71'),
    'tiendas': ("Roberto Alonso Asensio · Cambio social y comercio minorista en una ciudad de frontera. Universidad de Extremadura, 2017",
        'https://dehesa.unex.es/bitstreams/b96dac0f-e312-448b-8410-96c85db14bbd/download#page=53'),
    'boletin': ('Diputación de Badajoz · Boletín Oficial de Badajoz n.º 133, sábado 8 de noviembre de 1845',
        'https://www.dip-badajoz.es/bop/bops_antiguos/boletines_pdf/1845/11/18451108.pdf#page=2'),
    'gestora': ('Francisco J. Olivares del Valle · La Facultad de Ciencias de Extremadura. Medio siglo de esperanzas y realidades. Lección inaugural de la UEx, curso 2018/2019',
        'https://dehesa.unex.es/bitstreams/21d1f02b-34c3-4c55-a0ee-269d7a40dde9/download#page=23'),
    'rectorado': ('BOE 190 de 10 de agosto de 1977 · Real Decreto 2046/1977, de 11 de julio',
        'https://www.boe.es/boe/dias/1977/08/10/pdfs/A17855-17856.pdf#page=2'),
    'escuela': ('Felicidad Sánchez Pascua · El Instituto de Segunda Enseñanza de Badajoz en el siglo XIX (1845–1900). Diputación de Badajoz, ISBN 84-505-1465-7',
        'https://www.cervantesvirtual.com/descargaPdf/el-instituto-de-segunda-ensenanza-de-badajoz-en-el-siglo-xix-1845-1900--origenes-tratamiento-estadistico-del-alumnado-y-bibliometrico-de-los-profesores/#page=45'),
    'ciencias': ('Facultad de Ciencias de Badajoz · Presentación del centro',
        'https://ciencias.unex.es/centro/presentacion/'),
    'pinilla': ('Alfonso Pinilla García · Medio siglo de la UEx. Un vuelo de reconocimiento. 50 Aniversario de la Universidad de Extremadura, 1973–2023. Servicio de Publicaciones de la UEx',
        'https://publicauex.unex.es/media/unex/files/sample-150193.pdf#page=37'),
    'medicina': ('BOE 261 de 31 de octubre de 1973 · Decreto 2713/1973, de 11 de octubre',
        'https://www.boe.es/boe/dias/1973/10/31/pdfs/A21030-21031.pdf#page=2'),
    'univ': ("Universidad de Extremadura · Historia de la UEx",
        'https://www.unex.es/conoce-la-uex/presentacion-de-la-uex/historia-de-la-uex/'),
    'decreto': ("BOE 119 de 18 de mayo de 1973 · Decreto 991/1973, de 10 de mayo",
        'https://www.boe.es/boe/dias/1973/05/18/pdfs/A09959-09959.pdf#page=1'),
    'mov2': ("El País · Los independientes favorecen a UCD, 20 de abril de 1979",
        'https://elpais.com/diario/1979/04/20/espana/293407218_850215.html'),
    'lm2': ("Ayuntamiento de Badajoz · Badajoz decreta tres días de luto oficial por el fallecimiento de D. Luis Movilla",
        'https://www.aytobadajoz.es/es/ayto/noticias/noticia/57055/badajoz-decreta-tres-das-de-luto-oficial-por-el-fallecimiento-de-d-luis-movilla/'),
    'camp': ("Ayuntamiento de Badajoz · Balance de la transformación urbana, 28 de diciembre de 2026",
        'https://www.aytobadajoz.es/es/ayto/noticias/noticia/60648/el-alcalde-ignacio-gragera-destaca-la-transformacin-y-el-crecimiento-de-badajoz-que-supera-por-primera-vez-los-155000-habitantes'),
    'rv': ("Eladio Méndez Venegas · Datos para un estudio de la Guerra de la Independencia en Badajoz. Revista de Estudios Extremeños XXXIX, 1983",
        'https://www.dip-badajoz.es/cultura/ceex/reex_digital/reex_XXXIX/1983/T.%20XXXIX%20n.%201%201983%20en.-abr/RV10767.pdf#page=2'),
    'd12': ("Badajozistoria · Registro público anterior, D12. Pista de investigación",
        'https://github.com/antoniourutz-dev/badajozistoria/blob/e70c89ec01e3b25535d7a20c5c3937e8d1bf93f6/documentacion/historial.md#L656'),
    'sagra': ("Batalla de Sagrajas · Síntesis secundaria en Wikipedia, revisión 171838315",
        'https://es.wikipedia.org/w/index.php?title=Batalla_de_Sagrajas&oldid=171838315'),
})

ficha('V01',1,'Siglo II d. C.','La lápida sin sepultura',
      'Franco Moreno publica una lápida de mármol blanco hallada desplazada en la Alcazaba, sin tumba inmediata. La lectura desarrolla dos veces la indicación de procedencia emeritense. Los nombres se conservan solo en parte. El lugar del hallazgo no fija un domicilio.',
      [('franco','pp. 60–61, figura 1, con referencia al estudio de J. L. Ramírez Sádaba')])

ficha('V02',2,'Siglos IX y X','Un juez que vino de Mérida',
      'Sulaymán ibn Qurayd, originario de Mérida, fue nombrado cadí de Badajoz por Ibn Marwan, según la reconstrucción de Franco Moreno. El estudio rastrea su formación posterior en Córdoba y la sucesión de gobernantes de la familia del fundador.',
      [('franco','p. 77, Nombramientos administrativos para una madīna, nota 40')])
ficha('V03',2,'Entre los siglos IX y X','Los libros de una ciudad de frontera',
      'En las biografías estudiadas aparecen especialistas en reparto de herencias y en cuestiones jurídicas. Uno conservaba libros sobre la situación de los prisioneros. No se conoce la ubicación de esos libros en la ciudad.',
      [('franco','pp. 77–78, sección 3, nota 41. Remite a Fierro y Marín')])
ficha('V04',3,'Siglo X · 935','La educación de Ismaíl',
      'Abu Suhula vivió en Badajoz y murió aquí en 935. Su hijo Ismaíl estudió en la ciudad con su padre y con Mundir ibn Hazm, continuó en Córdoba y fue cadí en Badajoz. El estudio no da fechas para la ida, la vuelta ni la muerte del hijo.',
      [('franco','p. 78, nota 42, pasaje sobre Abū Suhūla e Ismāʿīl. Lectura indirecta de los repertorios biográficos')])
ficha('V05',3,'1052 · siglo XI','Aprender las palabras en Badajoz',
      'El pacense Ibn al-Sid procedía de una familia de Silves. Pacheco sitúa en Badajoz su primera formación, incluida la gramática, la poesía y el estudio del léxico. Franco Moreno destaca la actividad cultural bajo al-Muzaffar y recuerda una enciclopedia perdida.',
      [('sid','pp. 418–422, Ibn al-Síd y sus primeros años en Badajoz'),('franco','p. 80, comienzo de la sección 4')])
ficha('V06',3,'1058 según el estudio','Una negociación en el agua',
      'Negro Cortés vincula la amenaza sobre Santarém al compromiso de pagar parias a Fernando I. En la narración tardía de Ibn Idari, un representante de Fernando negoció a caballo en el agua con al-Muzaffar, en barca. La suma que transmite son cinco mil dinares anuales. No se sitúa esta escena en el Guadiana.',
      [('parias','pp. 46–47. Relato de Ibn Idari a través del artículo y de Fuentes árabes de Extremadura, pp. 169–170')],nota='Escena transmitida por una crónica posterior')
ficha('V07',3,'23 de octubre de 1086','El mensajero de Sagrajas',
      'Al-Mutawakkil acogió a las tropas cerca de Badajoz. Según las memorias del rey de Granada que cita Franco Moreno, el rey aftasí transmitió al emir almorávide el desafío de Alfonso VI. El viernes 23 se produjo la derrota de Alfonso en Sagrajas o Zallaqa.',
      [('vieok','p. 1388, La presencia almorávide y el principio del fin. Testimonio de Abd Allah citado por el autor'),('parias','pp. 50–51, petición de auxilio y batalla')])
ficha('V08',3,'1086 · cifras','¿Cuántos combatieron en Sagrajas?',
      'La síntesis secundaria consultada considera exagerada la cifra de 60.000 combatientes y atribuye a Bernard F. Reilly unos 2.500 hombres para el ejército cristiano. No se ha identificado una crónica que permita comprobar el alcance de la primera cifra ni se ha cotejado la edición de Reilly. No se deducen bajas ni un total de ambos ejércitos.',
      [('sagra','Desarrollo y nota sobre Reilly. Solo para documentar la circulación de las dos cifras'),('vieok','p. 1388. Referencia para la batalla, no para contar los combatientes')],'Debatido','D10-02 · H76')
ficha('V09',3,'1093–1096','El aliado que acabó con la taifa',
      'Ante el avance de los almorávides, al-Mutawakkil pidió ayuda a Alfonso VI. Pacheco fecha en 1093 la entrega de Santarém, Lisboa y Sintra. Tanto Pacheco como Negro Cortés sitúan la caída aftasí en 1094. Pacheco recoge además la fecha de 1096 en Ibn Jaldún. Se conserva 1094 como referencia de navegación.',
      [('sid','pp. 417–418, antes del apartado biográfico, nota 12'),('parias','p. 51, notas 30–32'),('vieok','p. 1388, desenlace y muerte del soberano')],'Debatido','D18-01 · Fecha del final de la dinastía')
ficha('V10',4,'Mediados del siglo XII','Una breve independencia',
      'Domené sitúa tras 1145 un breve intervalo de independencia de Badajoz en tiempos de las segundas taifas y hacia 1150 el paso a los almohades. Es una fecha aproximada. El cuadro arquitectónico de Arroyo sitúa su cambio de etapa en 1148.',
      [('med','p. 103, síntesis histórica previa al estudio del fuero'),('arroyo','Cuadro 3, p. 107. Periodización de las fortificaciones')],'Probable','D18-02 · Periodización política y fases de obra')
ficha('V11',4,'Siglo XII','El arrabal que se quedó vacío',
      'En la descripción de al-Idrisi traducida y recogida por Pacheco se distingue un gran barrio al este, extramuros, que se habría despoblado en las revueltas. La comparación de su tamaño con la ciudad procede del geógrafo. No se conoce por ella su superficie.',
      [('sid','pp. 419–420, cita y comentario de al-Idrisi, nota 15')],nota='Descripción geográfica transmitida')

ficha('V12',5,'1253 y 1258','Dos indicios de cómo se gobernaba la ciudad',
      'Domené remite a la orden de Alfonso X de 1253 sobre el pago de las oncenas por los judíos de Badajoz y a la mención, en 1258, del fuero dado al concejo por su abuelo. El autor considera perdida la carta puebla. La referencia fiscal no localiza una judería.',
      [('med','pp. 104 y 119, documentos 1 y 3 en el estudio del realengo y nota 20 para las oncenas')])
ficha('V13',5,'1522 según Guevara · carta de 1526','El libro del librero de Zafra',
      'Fray Antonio de Guevara decía que compró un pergamino que un librero deshacía y que el secretario del obispo de Badajoz se lo robó. En la explicación de los supuestos fueros figuran medidas de mercado y una pena para el molinero que incumple una cita. Domené pone en duda el relato y discute el origen de las normas. Se documenta una versión escrita, sin acreditar el robo ni la imposición de una multa.',
      [('med','pp. 110–113, carta y artículos 6 y 7 del cuadro comparativo. Discusión en pp. 118–119')],'Debatido','D18-03 · Naturaleza y transmisión de los llamados fueros')
ficha('V14',6,'1646 y 1665','Soldados en casas de vecinos',
      'Las familias que recibían soldados tenían que mantenerlos. Cruz Villalón relaciona el sistema con el empobrecimiento y la marcha de vecinos. En 1646 se pedían cuarteles. El duque de San Germán volvió sobre el problema en 1665.',
      [('muro17','pp. 119–120, notas 23 y 24. Simancas, Negociado de Guerra, legajos 1641 y 1982, según la autora')])
ficha('V15',6,'1658','Cómo se preparaba el cerco',
      'Ante el asedio portugués, civiles y militares trabajaron en las defensas y en reunir provisiones. La autora relaciona la destrucción de las ermitas de San Roque y San Lázaro con el riesgo de que se usaran como posiciones. Al acercarse el socorro, las tropas portuguesas levantaron el cerco.',
      [('muro17','pp. 120–124, apartado El sitio de 1658 y notas 41 y siguientes')])
ficha('V16',6,'Siglo XVII · La Trinidad','Qué hacer con noventa casas',
      'El primer trazado que estudia Cruz Villalón dejaba fuera del recinto el convento de la Trinidad y unas noventa casas. Otra solución, de Francisco Domingo, ceñía el baluarte al convento. La cifra corresponde al riesgo que planteaba un proyecto. No se acredita el derribo de esas casas.',
      [('muro17','pp. 130–131. Comparación de trazados en la zona de la Trinidad y plano de 1679')])
ficha('V17',6,'6 de junio de 1801','De la campaña al Tratado de Badajoz',
      'La Guerra de las Naranjas enfrentó a Portugal y a la coalición franco-española. La campaña de Manuel Godoy, pacense, alcanzó Campo Maior. Cayetano Rosado fecha el Tratado de Badajoz el 6 de junio. La ficha se limita a ese episodio.',
      [('nar1','p. 308, Convulsiones del siglo XIX'),('godoy18','p. 599, procedencia de Manuel Godoy')])
ficha('V18',6,'3 y 4 de marzo de 1811','El trigo de Menacho',
      'El mayordomo Juan José Hiarte comunicó al gobernador Rafael Menacho la disponibilidad de unas treinta fanegas de trigo de las rentas municipales. El 3 de marzo Menacho ordenó al margen que se procediese como con el trigo del pósito. El gobernador, gaditano, murió al día siguiente en el baluarte de Santiago.',
      [('men','ES.06015.ADPBA/CPPA.01//C06697. Oficio del 3 de marzo de 1811, transcripción y comentario del archivo')])
ficha('V19',6,'1811–1812','Cuatro asedios y una orden de retirada',
      'La plaza capituló ante Soult en marzo de 1811. Hubo dos asedios aliados fallidos antes del definitivo, en 1812. El 6 de abril, mientras se acumulaban las bajas en las brechas, llegaron noticias de los avances en la Alcazaba y San Vicente. La guarnición francesa se rindió tras el repliegue de Philippon a San Cristóbal. Tropas británicas saquearon la ciudad y hubo agresiones contra la población civil.',
      [('nar1','p. 308, cuatro asedios y violencia contra la población'),('saq3','Capitulación en marzo de 1811 y desenlace del último asedio, apartados I a IV')])
ficha('V20',6,'Del 6 al 8 de abril de 1812','San Juan, dos nombres y dos números',
      'Méndez Venegas publica la relación del cura de la Concepción, firmada por Bances. En la calle de San Juan constan Manuel Amás, natural de Astorga, de 24 años, y Leandro Leal, de Badajoz, de 35, muertos. Se añaden dos paisanos sin nombre. La numeración 10 y 16 pertenece a la relación, sin equivalencia comprobada con los portales actuales.',
      [('rv','pp. 164 y 166. Lista de caídos, parroquia de San Juan, calle de San Juan. Nombre de Manuel según la edición impresa')])
ficha('V21',6,'Abril de 1812','Qué anota Bances y qué estima cada autor',
      'La lista abarca desde las once de la noche del día 6 hasta las diez de la mañana del 8. En la calle Nueva, Pedro Sardina figura como herido grave y se anota su muerte posterior. Ortiz cuenta 102 muertos, 23 heridos graves y otros 83 heridos, 208 en total. Propone que las bajas podrían alcanzar 250 o 280. La antigua horquilla de 200–300 muertos o heridos sigue sin obra original identificada. Diario Aranjuez difunde hasta 4.000 civiles muertos sin aportar una relación que lo respalde. No son dos estimaciones equivalentes.',
      [('rv','pp. 164–169. Intervalo, categorías y caso de Pedro Sardina en p. 169'),('saq2','Introducción y desglose de las bajas. Se distingue el recuento de la proyección del autor'),('d12','D12. Referencia al intervalo anterior, pendiente de atribución'),('4a','Pasaje sobre la guerra napoleónica. Únicamente para rastrear la cifra divulgativa')],'Debatido','D12 · H7 · Categorías distintas, alcance abierto')

ficha('V22',7,'1863','Un tren desde Elvas',
      'Blanch sitúa en 1863 la llegada a Badajoz del primer tren de viajeros procedente de Elvas. Distingue la unión de los raíles y la apertura a la circulación. El acuerdo de 1855 preveía unir Lisboa y Madrid por Elvas y Badajoz.',
      [('tren1','p. 437, resumen, y pp. 446–447, acuerdo y cuadro de apertura de tramos')])
ficha('V23',7,'1890–1904','La tienda en la que se comía',
      'El comedor de la calle del Río, cerca de Santa Ana, abrió el 8 de septiembre de 1890. El precio de la ración dependía de los recursos de la persona. La Junta de Damas de la Económica lo apoyó con bazares, novilladas y bailes. Cerró en septiembre de 1904.',
      [('damas','pp. 161–162, proyecto y funcionamiento de la tienda-asilo')])
ficha('V24',7,'1890–1895','El expediente 5638',
      'Ángel Zamoro identifica a la pacense Felisa Juana de Dios Acedo Guerra como la primera alumna titulada de bachiller en el Instituto de Badajoz. Cursó los estudios por libre, superó el ingreso el 2 de junio de 1890 y las pruebas de grado el 30 de septiembre de 1895. La fecha del título es el 30 de diciembre.',
      [('alumna','p. 71, ficha 4, expediente del Instituto 5638, fuente AHPBA. No confundir con la primera matriculada')])
ficha('V25',7,'1897–1903','Lo que anota el reverso de una solicitud',
      'Felisa pidió en mayo de 1897 el reconocimiento de materias por su bachillerato. Una nota al dorso acredita la presentación del título. En el horario sellado en mayo de 1898 hay labores, lectura y escritura, y la historia y la geografía se alternan por la mañana. En 1903 firmó la recepción de su título superior de maestra expedido en 1900.',
      [('alumna','pp. 71–73, ficha de Felisa Acedo. Solicitud, recibí y reproducción del horario con sello de la Normal')])
ficha('V26',8,'Siglo XX','Ir de compras hasta el puente',
      'Alonso Asensio sigue el desplazamiento del comercio de la Plaza Alta hacia la plaza de España pasando por Moreno Zancudo, Concepción y San Juan. Recuerda el pago aplazado o dita, los tejidos de La Giralda, los juguetes y el ascensor para clientes de Las Tres Campanas, y los negocios de Puerta de Palmas orientados a compradores portugueses.',
      [('tiendas','pp. 44–46 de la tesis, hojas 52–54 del PDF. Reconstrucción del comercio urbano')])
ficha('V27',8,'1968–1977','Una facultad antes que la universidad',
      'La Facultad de Ciencias de Badajoz, entonces de la Universidad de Sevilla, inauguró su primer curso el 4 de noviembre de 1968. En el Colegio Salesiano, la fotografía del archivo municipal muestra al decano comisario José María Viguera Lobo en el atril. El pie de foto lo llama primer rector. Olivares distingue la presidencia inicial de la Comisión Gestora, a cargo de Viguera, y la elección de Andrés Chordi Corvo en 1977. El BOE confirma el nombramiento de Chordi el 11 de julio. La nota 19 de Olivares da el 22 de septiembre para ese decreto. El Decreto 991/1973 creó la Universidad de Extremadura e integró en ella la Facultad y la Escuela Universitaria del Profesorado de Badajoz. En octubre de 1973 se creó la Facultad de Medicina en Badajoz.',
      [('ciencias','Historia del centro, fundación y primer curso'),('pinilla','pp. 35–36, discurso y pie de fotografía. Fondo fotográfico del Archivo Histórico Municipal de Badajoz, ES-B-AHMB'),
       ('decreto','p. 9959, artículos 1 a 3. Creación, integración y autorización'),('medicina','pp. 21030–21031. Artículo primero'),('gestora','p. 21, párrafos sobre la comisión y nota 19. Distinguir la presidencia de la elección'),
       ('rectorado','pp. 17855–17856, preámbulo y disposición de nombramiento'),('univ','Antecedentes institucionales, consultados en extracto. La página puede restringir el acceso')],nota='D18-05 · La presidencia de la gestora y el rectorado')
ficha('V28',8,'Abril de 1979','Catorce votos y unas caretas antigás',
      'Tras las elecciones municipales de 1979, Luis Movilla Montero fue proclamado alcalde. La crónica del 20 de abril le atribuye catorce de los veintisiete votos de la corporación y describe a jóvenes con caretas antigás que, al terminar el acto, reclamaron una postura municipal sobre Valdecaballeros.',
      [('mov2','Crónica de la constitución de ayuntamientos, dos párrafos dedicados a la capital pacense'),('lm2','Nota municipal sobre Luis Movilla Montero'),('tiendas','p. 53, evolución política de la ciudad')])
ficha('V29',8,'28 de diciembre de 2026','De El Brocense a la Plaza Alta',
      'El balance municipal sitúa la urbanización de El Campillo en fase final y menciona una nueva calle prevista para enlazar El Brocense y la Plaza Alta. Cita también las calles Campillo, Castillo, Peralillo y San Lorenzo. El anuncio no acredita una fecha de inauguración ni la apertura efectiva del paso.',
      [('camp','Balance de 2026, párrafos sobre la urbanización de El Campillo')],nota='Estado comunicado por el Ayuntamiento en esa fecha')
ficha('V30',5,'Siglo XVI','El taller de los Pajaritos',
      'La ficha municipal vincula a la ermita una obra de Luis de Morales, la Virgen del Pajarito. Las versiones populares hacen de ella su taller o su vivienda y sitúan allí una visita de Felipe II. Se separan expresamente de la relación documentada del cuadro con el lugar.',
      [('pajaritos','Apartados sobre la capilla, el cuadro y la leyenda del pintor')],'Leyenda','Versiones de la tradición local')
ficha('V31',6,'1767','La corrección de Manuel Godoy',
      'En sus memorias Godoy reivindicó que nació en Badajoz el 12 de mayo de 1767, frente al año 1764 que atribuía a sus biógrafos. El estudio sobre San Atón sitúa el nacimiento en la calle Santa Lucía. No se asigna un número de portal.',
      [('godoy18','p. 599, apartado 2 y notas 2 y 3. Cita de las memorias a través de la publicación')],nota='D18-04 · La discrepancia según Godoy')


ficha('V32',6,'Febrero de 1811','El socorro que no llegó',
      'En la batalla del Gévora, también llamada de Santa Engracia, el amanecer del 19 de febrero trajo una espesa niebla que limitó la visibilidad. Las tropas españolas acabaron dispersándose. El asedio de la plaza continuó. No se asigna a un punto exacto del visor el desarrollo de la batalla.',
      [('saq3','El asedio francés de 1811, tras la toma de Pardaleras'),('menacho18','pp. 395–397, episodio del 19 de febrero')])

ficha('V33',7,'1836–1845','El anuncio salió antes que la orden',
      'Sánchez Pascua rastrea en los escritos de la Sociedad Económica la petición de una Universidad Literaria en 1836 y el posterior proyecto para el Instituto. Se contemplaba aprovechar la dotación de la cátedra de Agricultura. La circular del 6 de noviembre de 1845, publicada el 8, anunciaba la inauguración en espacios cedidos del Seminario de San Atón. Se prorrogaba la matrícula hasta el 1 de diciembre. Las enseñanzas de ampliación incluían las matemáticas sublimes. La Real Orden es del día 13. Pedro Galbís comunicó la apertura el 15.',
      [('boletin','Circular 211. Empieza al pie de la columna derecha de la primera hoja y sigue en la segunda. Firma, fecha, matrícula y materias contrastadas en el ejemplar digital'),
       ('escuela','pp. 40–41, gestiones y recursos, y 45–47, orden y apertura. Circular 211, BOP de Badajoz 133, y oficio del 15 de noviembre, según la transcripción del estudio'),('pinilla','p. 30, proyecto de universidad en el Colegio-Seminario y papel de la Sociedad Económica. Contexto de las iniciativas del siglo XIX')])

def revisar(datos):
    t=datos['T5']
    t['titulo']='La muerte de Sabur, ¿abril o noviembre de 1022?'
    t['texto']=t['texto'].replace('Leer un texto', 'Juan Antonio Pacheco da el 8 de abril de ese año. Leer un texto')
    autor,url=publicaciones['sid']
    t['fuentes'].append([autor,url.split('#')[0]+'#page=415','p. 415, párrafo sobre el acceso de Ibn al-Aftás al poder'])
