"""Fichas específicas de Calle a calle. La publicación y el documento citado en ella son niveles distintos."""
from .fuentes11 import ficha,publicaciones

def pagina(clave,obra,url,*hojas):
    for n in hojas:
        publicaciones[clave+str(n)]=(obra,url+'#page='+str(n))

pagina('bot','Cecilio J. Venegas Fito · Boticas y boticarios en Badajoz y provincia. El Colegio Oficial de Farmacéuticos. Tesis, Universidad de Sevilla',
       'https://idus.us.es/server/api/core/bitstreams/6a977f30-cab8-4de1-b2b5-cac619412917/content',128,129,130,152,153,338,339,340,341,411,421,422,425,428)
pagina('nor','D. Peral Pacheco y T. Pérez Torralba · Las enfermedades epidémicas en el Boletín Oficial de la provincia de Badajoz en el siglo XIX. Norba, 20, 2007',
       'https://dehesa.unex.es/bitstreams/2712f71b-0407-47c5-8059-05e588961e52/download',6)
pagina('cja','Archivo de la Diputación de Badajoz · Una plaza-mercado para la ciudad de Badajoz. Documento de noviembre de 2021',
       'https://www.dip-badajoz.es/documentos/archivo/20211102141831_f.pdf',1,2)
publicaciones.update({
    'col19':('Colegio Oficial de Arquitectos de Extremadura · Visita a la rehabilitación de Las Tres Campanas, 23 de enero de 2024',
             'https://www.coade.org/noticias/ciclo-in-situ-visita-guiada-a-la-rehabilitacion-del-edificio-de-las-3-campanas-23-01-2024/'),
    'dip19':('Diputación de Badajoz · Apertura del Hotel Las Tres Campanas, 3 de abril de 2024',
             'https://www.dip-badajoz.es/agenda/index.php?agenda=21162&id=3'),
    'garb19':('Susana Gómez Martínez · La cultura material del Garb al-Andalus en el siglo XI · Universidad de Granada, Digibug',
              'https://digibug.ugr.es/bitstream/handle/10481/88108/Tawaif_PDF.pdf?isAllowed=y&sequence=4#page=145')
})
ficha('K01',3,'Antes del dominio almorávide','De un aparcamiento y un testar',
      'El estudio trata conjuntamente los materiales de las excavaciones del aparcamiento de Montesinos y los recogidos por azar en el testar de la Puerta del Pilar. En el repertorio hay ollas con revestimiento rojizo y jarras o jarros con trazos blancos, algunos en espiral. No se asigna un ejemplar a un solar concreto.',
      [('garb19','p. 145, notas 7–12. Síntesis de los trabajos de Valdés. La cronología no se extiende a todas las variantes')])
ficha('K02',5,'5 de noviembre de 1631','El hijo del tejedor y el boticario',
      'En la transcripción parcial, Simón Albarez, tejedor de paños, concierta cuatro años de servicio en casa y botica con Luis Méndez. El maestro ha de enseñar el oficio y la destilación. Se mencionan la comida, el calzado y el vestido. Hay lagunas materiales. El texto llama Blas al hijo y el pie de la figura 46 lo identifica como Manuel Gómez.',
      [('bot128','pp. 124–125, fig. 46 y transcripción. Archivo Histórico Provincial, protocolo 275, f. 225, citado por Venegas')],
      'Debatido','D19-01 · Identidad del aprendiz')
ficha('K03',6,'11 de julio de 1649','Diego Palos, unos quince años',
      'Pedro Palos y el boticario Juan Mejías acuerdan seis años de formación para Diego, con gramática durante los tres primeros. El padre debe vestirlo y calzarlo. El maestro se ocupa del sustento. Se prevé que el padre pueda buscar otro maestro si el joven no alcanza el nivel exigido para examinarse.',
      [('bot130','p. 126, convenio reproducido a continuación de la figura 47. Archivo Histórico Provincial, protocolo 315, f. 231')])
ficha('K04',6,'Siglos XVII y XVIII','La esquina de Sandoval',
      'Venegas sitúa la botica en el encuentro de Bravo Murillo con la prolongación de San Juan, camino de las Ollerías. La esquina servía para difundir pregones por la concurrencia de gente. Se conserva la referencia al cruce, sin atribuir la botica a un inmueble actual.',
      [('bot152','p. 148, fig. 51, notas 52 y 53. Localización propuesta por el autor, que remite a Guerra y Castón')],'Probable','Emplazamiento aproximado')
ficha('K05',6,'13 de mayo de 1679','Tres paradas para anunciar una obra',
      'Las condiciones para reparar el fuerte de Pardaleras se anunciaron en la plaza de San Juan, la esquina de las Carnicerías y la de la botica de Sandoval. El pliego, por instrucción de Francisco Domingo, preveía cimientos de piedra y cal y tapias de hormigón. Venegas atribuye la adjudicación a Francisco González Rabanales y da una tasación de 7.000 reales.',
      [('bot153','p. 149, nota 54. Archivo Histórico Provincial, protocolo 1764, f. 416. Referencia indirecta')])
ficha('K06',6,'1672 y 1700','Una dirección tomada de otra casa',
      'Entre las noticias del archivo episcopal hay casas situadas en la bajada desde Sandoval a las Ollerías. En 1700, Francisco Mejías figura como pastelero en una operación a censo de 24 ducados sobre casas de las Carnicerías frente a la botica. El asiento no dice dónde cocinaba.',
      [('bot153','p. 149, notas 56 y 57. Archivo del Obispado de Badajoz, leg. 380, n.º 5229 y leg. 112, n.º 2699, citados por Venegas')])
def relacion(k,via,hecho):
    ficha(k,6,'6–8 de abril de 1812',via,hecho+' La numeración es la del documento publicado. No hay equivalencia establecida con los portales actuales.',
          [('rv','pp. 164–165, relación de Bances, parroquia de San Juan. '+via+'. Nombres según la edición impresa')])
relacion('K07','Calle del Río','Además de muertos con y sin nombre, la lista registra en el 8 a Jerónimo Sánchez, de Badajoz, de 68 años, herido grave. Cuenta otros nueve heridos en la calle. En el 27 recoge la muerte de José Campos, casado, de Valencia de Alcántara, de 63 años.')
relacion('K08','Calle de los Cavios','En el 12 figuran Vicente Sosa, soltero, de 36 años, muerto, y Abelino Morales, casado, de 30, herido grave. En el 27 figura Antonio Botello, soltero, de 33, muerto. Los tres aparecen como de Badajoz. La lista no explica la relación entre ellos.')
relacion('K09','Calle de Puerta Nueva','En el 40 se recoge la muerte de Isidoro Méndez, casado, de Badajoz, de 20 años. El listado incluye un fallecido sin identificar de unos 40 años. Francisco Gragera, de Badajoz, de 63, y Manuel Jorge, natural de Astorga, de 49, figuran como heridos graves en el 17 y el 18.')
relacion('K10','Calle de la Sal','En el 13 figura Teresa Osuvia, casada, de Badajoz, de 64 años, muerta. En el 50 se registra a Antonio Medina, de 40, muerto bajo las ruinas de su casa. Constan también un fallecido sin nombre y seis heridos.')
ficha('K11',7,'Septiembre y octubre de 1833','El cólera y el recuento imposible',
      'Peral y Pérez dan el 15 de septiembre y el 20 de octubre como referencias de las circulares de Badajoz. La escasez de médicos impidió contar a todos los enfermos. Se habilitó el Hospital Militar para atender a enfermos e indigentes, y se pidió la ayuda de médicos de la provincia. Hubo un recuento de 119 muertos en tres días en la capital.',
      [('nor6','p. 148, notas 21 y 27–30. BOP de Badajoz, n.º 87, 25 de septiembre de 1833, pp. 1–2, según el estudio')])
ficha('K12',7,'1833 y 1854','San Agustín y San Juan, dos preguntas distintas',
      'Peral y Pérez distinguen la noticia del Boletín sobre la extensión de la enfermedad en San Agustín y la mayor incidencia de muerte en San Juan en 1833 según Rodríguez Flores. En 1854, su estudio sitúa en primer lugar a San Agustín en mortalidad. Morbilidad y mortalidad miden cosas diferentes.',
      [('nor6','p. 148, notas 31–33. BOP 43, 30 de mayo de 1835, pp. 1–2. Cita de Rodríguez Flores, 1991, pp. 106–107 y 1996, p. 110. Consulta indirecta')])
ficha('K13',7,'1854, referido en 1865','Una familia entre Badajoz y Montijo',
      'Un anexo a la solicitud de Ignacio Ordóñez de Adrián relata que envió a su esposa y a sus hijos a Montijo para protegerlos del cólera. Allí murió ella. A él le atribuye visitas a los hospitales provisionales extramuros y vigilancia nocturna de entierros. Es una relación de méritos posterior a la epidemia, sin diagnóstico de la esposa en ese pasaje.',
      [('bot338','p. 334, instancia de Ignacio Ordóñez de Adrián de 29 de noviembre de 1865 y relato del anexo')])
pagina('bop','Boletín Oficial de la Provincia de Badajoz · N.º 43, sábado 30 de mayo de 1835',
       'https://www.dip-badajoz.es/bop/bops_antiguos/boletines_pdf/1835/05/18350530.pdf',4)
ficha('K14',7,'30 de mayo de 1835','La tapia del atrio de San Agustín',
      'El Boletín pide demoler la tapia, abrir una plazoleta y mejorar la ventilación de las casas contiguas y del convento. Invoca los estragos del cólera. Es una petición publicada dos años después del brote de 1833. No demuestra el derribo ni establece una causa de contagio.',
      [('bop4','p. impresa 204, columna izquierda, segundo párrafo. Facsímil, hoja 4 del PDF'),('nor6','p. 148, n. 31. Remite a las pp. 1–2. El pasaje está en la hoja 4 del ejemplar digital')],nota='D19-02 · Paginación de la referencia')
ficha('K15',7,'30 de mayo de 1835','Dos horas de luz en la plaza',
      'Una queja impresa lamenta que hayan desaparecido los faroles del paseo de la plaza principal, que se encendían unas dos horas en noches oscuras. Antes, los propios redactores habían criticado lo poco que alumbraban. La voz de la publicación no representa necesariamente a todos los vecinos.',
      [('bop4','pp. impresas 203–204. Final de la columna derecha de la p. 203 y principio de la izquierda de la p. 204')])
ficha('K16',7,'1836 y 1850','De una petición a una escritura',
      'El Archivo Provincial desconoce el resultado de una petición de mercado semanal de 1836. Sí describe la escritura del Ayuntamiento de 18 de julio de 1850 para la Plaza Alta. La adjudicación recayó en Antonio Castro y Benito Rincón en segundo remate. Las obras comenzaron el último trimestre de ese año.',
      [('cja1','pp. 1–2. Fondo Esteban Rodríguez Amaya. ES.06015.ADPBA/ERA.03.02.03.01.01//C30559.016. Descripción de la escritura')])
ficha('K17',7,'Desde 1850','Qué cabía en un cajón',
      'A los seis cajones municipales se añadieron 84. Hubo además dos puestos corridos o cuarteladas. Se preveía la venta de pan, carne, pescado, fruta, aves, leche, quesos y cacharros, entre otros géneros. El reglamento de la sociedad de propietarios preveía 92 acciones de 2.000 reales y un celador encargado de la revisión diaria.',
      [('cja1','p. 1, ordenanza y puestos'),('cja2','p. 2, obras, capital y celador. Reglamento resumido por el Archivo')])
ficha('K18',7,'1892','La obligación de dar aviso',
      'Las ordenanzas recogen la visita a domicilio, la inspección sanitaria de distritos y la vacunación. El artículo 165 exige que los médicos municipales avisen a la alcaldía en cuanto adviertan síntomas de enfermedad contagiosa. La disposición no acredita el cumplimiento en cada casa.',
      [('bot339','pp. 335–336, título VII, capítulo XXXVII, arts. 163–166. Ordenanzas de 1892, edición de 1894, nota 85')])
def distrito(k,t,s):
    ficha(k,7,'Ordenanzas de 1892',t,s+' Es una división administrativa de la época.',
          [('bot340','pp. 336–337, apéndice de calles y plazas de los seis distritos. Edición de 1894 citada en p. 335')])
distrito('K19','De Zapatería al Campillo','En el primer distrito, la Plaza Alta, la de San José, Zapatería y El Brocense, antes Cerrajería, figuran en el primer barrio. El Castillo, Campillo y Concepción están en el segundo.')
distrito('K20','A cada lado de San Agustín','Soledad, San Agustín, Atocha y Céspedes aparecen en el primer barrio del tercer distrito. El Río, San Atón, Chapín y la Alameda están en el segundo. Bravo Murillo, antes Álamo, consta en el segundo distrito.')
distrito('K21','Menacho, antes Pozo','El cuarto distrito distingue un primer barrio con Cansado, Madre de Dios, Zurbarán, antes Lagares, y la plaza de Minayo, y un segundo con la plaza de San Francisco, Menacho, antes Pozo, y Vasco Núñez.')
distrito('K22','La Sal y las Comedias','En el quinto distrito se citan Francisco Pizarro, antes Aduana, en el primer barrio, y Arias Montano, antes Sal, y Donoso Cortés, antes Comedias, en el segundo. San Juan y Santa Ana aparecen también en este último.')
distrito('K23','Dos barrios separados por el río','El sexto distrito agrupa la estación y las viviendas de la margen derecha del Guadiana en el primer barrio. La Corchuela y las viviendas de la izquierda integran el segundo.')
ficha('K24',7,'14 de diciembre de 1892','Una receta de madrugada',
      'El reglamento municipal de Beneficencia exige atender las recetas para los pobres del distrito a cualquier hora. Deben ir firmadas por médicos del cuerpo, en castellano y sin abreviaturas. La edición de 1897 da como pie de imprenta La Minerva Extremeña, plaza de la Constitución, 21.',
      [('bot341','p. 337, Reglamento Orgánico aprobado en sesión de 14 de diciembre de 1892, capítulo VI, art. 23, apartados 2 y 3')])
ficha('K25',7,'1907 y 1917','Las dos fechas de El Globo',
      'La biografía del valenciano Vicente Domingo Sanchís sitúa en enero de 1907 la apertura de El Globo en San Juan, 31. El expediente 5 ya lo vincula a ese número el 25 de enero de 1907. El 6 fecha una solicitud de apertura allí el 16 de enero de 1917 y una inspección el 19, a las seis de la tarde. No se ha comprobado si hubo dos trámites o un error de fecha.',
      [('bot411','p. 408, voz Domingo Sanchís, Vicente'),('bot421','p. 418, expediente 5, solicitud de ingreso en Beneficencia'),('bot422','p. 419, expediente 6, croquis, inspección y licencia')],
      'Debatido','D19-03 · Apertura y licencia')
ficha('K26',7,'1908 y 1917','El traspaso de San Juan',
      'Bienvenido García Ubierna solicitó abrir en San Juan, 51 y 53, y entrar en Beneficencia en septiembre de 1908. El 25 de agosto de 1917 Sandalio Huertas Lancho declaró haber tomado por traspaso la oficina de García Ubierna en el 51. Inspección y autorización se fechan el 28. No se deduce qué pasó con el 53.',
      [('bot425','p. 422, expediente 13'),('bot428','pp. 424–425, expediente 19. Numeración de entonces')])
ficha('K27',7,'Octubre de 1915','A mediodía en Arias Montano, 7',
      'Francisco de Asís Villanueva Castellano solicitó una inspección de apertura el 2 de octubre. La visita se hizo el día 7 a las doce, con el alcalde y los subdelegados de Farmacia, Medicina y Veterinaria. Se firmó el permiso ese día. El expediente incluía un croquis y una lista de materiales.',
      [('bot428','p. 425, expediente 20. Número de la época')])
ficha('K28',8,'Siglo XX','La compra al otro lado de la puerta',
      'Alonso Asensio recuerda la alimentación en la Plaza Chica, la salida de San Andrés hacia la Trinidad y San Roque y las tiendas de conveniencia en Puerta de Palmas orientadas a los compradores portugueses. Describe también la importancia comercial de Virgen de la Soledad y Meléndez Valdés hacia la estación.',
      [('tiendas','pp. 45–46, hojas 53–54 del PDF. Reconstrucción comercial, sin padrón de compradores')])
ficha('K29',8,'1970 y década de 1970','Del cuartel al mostrador',
      'La tesis de Alonso Asensio sitúa en 1970 la instalación de Simago en el lugar del cuartel de ingenieros, con entrada principal de este último al paseo de San Francisco. Menciona bazar, comestibles, cafetería y palomitas. Relaciona el auge de Menacho con la apertura de nuevas vías y la implantación de Galerías Preciados.',
      [('tiendas','p. 46, hoja 54 del PDF. Cuartel de ingenieros, Simago y desplazamiento del comercio')])
ficha('K30',7,'1889 o 1899','Dos comienzos para Las Tres Campanas',
      'La Diputación sitúa en 1889 el origen como almacén de telas de Luis Ramallo. El Colegio de Arquitectos fecha en 1899 la construcción por encargo de Ramallo en la plaza de la Soledad, 2. No se ha establecido que ambos textos se refieran al mismo hito. El Colegio distingue el incendio de 1912 y la reconstrucción entre 1916 y 1921.',
      [('dip19','Descripción del conjunto y del almacén de telas'),('col19','Reseña histórica, párrafos sobre el encargo y la reconstrucción')],
      'Debatido','D19-04 · Negocio y edificio')
ficha('K31',8,'2003–2024','La juguetería y la entrada del hotel',
      'El Colegio de Arquitectos recuerda la sastrería, la carpintería, la imprenta, los muebles y la juguetería. Fecha el cierre al público en 2003. En la rehabilitación se mantuvieron las plantas diáfanas del edificio de la plaza y las habitaciones se hicieron en el nuevo edificio del fondo. La Diputación documenta la inauguración el 3 de abril de 2024 y la entrada por Duque de San Germán.',
      [('col19','Uso comercial, cierre y apartado sobre la rehabilitación. Almacén posterior y edificio nuevo'),('dip19','Inauguración y descripción de los dos edificios')])
publicaciones['vasco19']=('Manuel Cuerpo Rocha · Calle Vasco Núñez, Calles del Badajoz histórico, 30 de noviembre de 2023',
                          'https://manuelcuerporochacallesdebadajoz.blogspot.com/2023/11/')
ficha('K32',6,'1812 y cambios de nombre posteriores','De Cavios a Vasco Núñez',
      'Bances escribe Cavios en la relación impresa por Méndez Venegas. La reseña de Cuerpo Rocha identifica Cabios como uno de los tramos que pasaron a llamarse Vasco Núñez en 1860 hasta la plaza de Portugal. La calle actual es una referencia de paseo. Faltan las actas y la concordancia de portales.',
      [('rv','p. 165, grafía del encabezamiento en la edición de 1983'),('vasco19','Entrada del 30 de noviembre, párrafo sobre los distintos tramos')],'Probable','H5 · Correspondencia de tramos')
ficha('K33',8,'Recuerdo publicado en 2023','Los rótulos de Vasco Núñez',
      'Cuerpo Rocha recuerda en la calle la Pastelería Lusitana, Ultramarinos Jiménez, la Perfumería Lisboa y Calzados Alonso y El Barato. Faltan matrículas industriales o anuncios para fijar las fechas, los números, la coexistencia y los posibles traspasos.',
      [('vasco19','Entrada Calle Vasco Núñez, párrafo sobre la actividad comercial junto al paseo de San Francisco')],'Probable','Memoria local · H5')
