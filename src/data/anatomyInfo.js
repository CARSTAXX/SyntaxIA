// ==========================================================
// SYNTAXIA — ATLAS HUMANO 3D
// BASE CENTRAL DE CONOCIMIENTO ANATÓMICO
// ==========================================================
//
// Todas las fichas educativas se mantienen en este archivo.
//
// NOTAS:
// - Los valores anatómicos son generales y pueden variar.
// - La información clínica tiene finalidad educativa.
// - Los identificadores BodyParts3D permiten relacionar
//   cada ficha con su modelo tridimensional.
// - Los identificadores FMA específicos se conservan en
//   catalogo.json, salvo cuando se verifiquen aquí.
// - No sustituye la evaluación de profesionales de salud.
//
// ==========================================================

export const ANATOMY_INFO = {
  // ========================================================
  // RIÑÓN IZQUIERDO
  // ========================================================

  FJ3145: {
    id: "FJ3145",
    nombre: "Riñón izquierdo",
    nombreCientifico: "Ren sinister",
    nombreIngles: "Left kidney",
    sistema: "Sistema urinario",
    tipo: "Órgano",
    region: "Abdomen posterior",
    lateralidad: "Izquierda",

    descripcion:
      "Órgano parenquimatoso retroperitoneal, con forma aproximada de frijol, que filtra el plasma sanguíneo y contribuye a mantener la homeostasis del organismo.",

    ubicacion:
      "Se encuentra en la región posterior izquierda del abdomen, a ambos lados de la columna vertebral junto con el riñón derecho. Generalmente se proyecta aproximadamente entre T12 y L3, con variaciones individuales.",

    forma:
      "Tiene forma reniforme, con borde lateral convexo y borde medial cóncavo donde se encuentra el hilio renal.",

    dimensiones:
      "En adultos, suele medir aproximadamente 10 a 12 cm de longitud, aunque el tamaño varía con la constitución corporal, la edad y otros factores.",

    partes: [
      "Cápsula fibrosa",
      "Corteza renal",
      "Médula renal",
      "Pirámides renales",
      "Papilas renales",
      "Cálices menores",
      "Cálices mayores",
      "Pelvis renal",
      "Hilio renal",
      "Seno renal"
    ],

    funcion:
      "Filtrar la sangre, excretar productos metabólicos, regular el volumen de líquidos y la composición de electrolitos, contribuir al equilibrio ácido-base y participar en funciones endocrinas.",

    funciones: [
      "Filtración glomerular",
      "Reabsorción tubular de agua y solutos",
      "Secreción tubular de determinadas sustancias",
      "Formación y concentración de orina",
      "Regulación del equilibrio hidroelectrolítico",
      "Regulación del equilibrio ácido-base",
      "Participación en el control de la presión arterial",
      "Producción de eritropoyetina",
      "Liberación de renina",
      "Activación de vitamina D"
    ],

    relacionesAnatomicas: [
      "Glándula suprarrenal izquierda",
      "Diafragma",
      "Bazo",
      "Estómago",
      "Páncreas",
      "Colon descendente",
      "Músculo psoas mayor",
      "Músculo cuadrado lumbar"
    ],

    irrigacion:
      "Principalmente por la arteria renal izquierda, rama de la aorta abdominal.",

    drenajeVenoso:
      "La sangre sale por la vena renal izquierda hacia la vena cava inferior.",

    drenajeLinfatico:
      "Principalmente hacia ganglios linfáticos lumbares, incluidos los lateroaórticos.",

    inervacion:
      "Fibras autónomas del plexo renal, con componentes simpáticos y parasimpáticos.",

    histologia:
      "Contiene nefronas y túbulos colectores. Las nefronas incluyen corpúsculos renales y segmentos tubulares especializados. La corteza contiene corpúsculos renales y túbulos; la médula contiene asas de Henle y conductos colectores.",

    desarrolloEmbrionario:
      "Se desarrolla a partir del metanefros, con contribuciones de la yema ureteral y el mesénquima metanéfrico.",

    importanciaClinica:
      "Puede presentar litiasis, pielonefritis, obstrucción urinaria, enfermedad renal crónica, quistes, tumores y alteraciones vasculares.",

    enfermedades: [
      "Litiasis renal",
      "Pielonefritis",
      "Hidronefrosis",
      "Enfermedad renal crónica",
      "Lesión renal aguda",
      "Quistes renales",
      "Tumores renales"
    ],

    sintomasRelacionados: [
      "Dolor en flanco",
      "Hematuria",
      "Alteraciones en el volumen de orina",
      "Edema",
      "Fiebre en determinados procesos infecciosos",
      "Hipertensión arterial en algunas enfermedades renales"
    ],

    estudiosDiagnosticos: [
      "Análisis de orina",
      "Creatinina sérica y estimación del filtrado glomerular",
      "Ecografía renal",
      "Tomografía computarizada según indicación",
      "Resonancia magnética en casos seleccionados"
    ],

    tratamientosGenerales:
      "Dependen de la enfermedad e incluyen medidas médicas, tratamiento de infecciones, control de factores de riesgo, procedimientos urológicos y, en insuficiencia renal avanzada, terapias de reemplazo renal cuando están indicadas.",

    datosInteresantes: [
      "Los riñones reciben una proporción elevada del gasto cardíaco en reposo.",
      "Cada riñón contiene habitualmente cientos de miles a más de un millón de nefronas, con amplia variabilidad individual.",
      "El riñón izquierdo suele estar situado algo más alto que el derecho."
    ],

    terminosClave: [
      "Nefrona",
      "Glomérulo",
      "Filtración glomerular",
      "Homeostasis",
      "Hilio renal",
      "Pelvis renal"
    ]
  },

  // ========================================================
  // RIÑÓN DERECHO
  // ========================================================

  FJ3147: {
    id: "FJ3147",
    nombre: "Riñón derecho",
    nombreCientifico: "Ren dexter",
    nombreIngles: "Right kidney",
    sistema: "Sistema urinario",
    tipo: "Órgano",
    region: "Abdomen posterior",
    lateralidad: "Derecha",

    descripcion:
      "Órgano retroperitoneal que filtra la sangre, produce orina y participa en la regulación de líquidos, electrolitos, presión arterial y funciones endocrinas.",

    ubicacion:
      "Se localiza en el abdomen posterior derecho. Habitualmente está ligeramente más bajo que el izquierdo por su relación con el hígado.",

    forma:
      "Reniforme, con una superficie lateral convexa y un hilio medial.",

    dimensiones:
      "En adultos, generalmente mide alrededor de 10 a 12 cm de longitud, con variaciones normales.",

    partes: [
      "Cápsula renal",
      "Corteza renal",
      "Médula renal",
      "Pirámides renales",
      "Papilas renales",
      "Cálices renales",
      "Pelvis renal",
      "Hilio renal",
      "Seno renal"
    ],

    funcion:
      "Mantener la composición del medio interno mediante filtración, reabsorción, secreción y excreción urinaria.",

    funciones: [
      "Eliminar productos de desecho",
      "Regular agua y electrolitos",
      "Participar en el equilibrio ácido-base",
      "Contribuir al control de la presión arterial",
      "Producir eritropoyetina",
      "Participar en la activación de vitamina D",
      "Formar y concentrar orina"
    ],

    relacionesAnatomicas: [
      "Hígado",
      "Glándula suprarrenal derecha",
      "Duodeno",
      "Colon ascendente",
      "Diafragma",
      "Músculo psoas mayor",
      "Músculo cuadrado lumbar"
    ],

    irrigacion:
      "Arteria renal derecha, rama de la aorta abdominal.",

    drenajeVenoso:
      "Vena renal derecha hacia la vena cava inferior.",

    drenajeLinfatico:
      "Ganglios linfáticos lumbares, especialmente laterocavos e interaortocavos.",

    inervacion:
      "Plexo renal con fibras nerviosas autónomas.",

    histologia:
      "Presenta corteza y médula, con nefronas, vasos sanguíneos y sistema tubular colector.",

    desarrolloEmbrionario:
      "Deriva del metanefros. Durante el desarrollo fetal los riñones cambian de posición desde la pelvis hacia la región lumbar.",

    importanciaClinica:
      "Es relevante en enfermedades renales obstructivas, infecciosas, inflamatorias, vasculares y tumorales.",

    enfermedades: [
      "Cálculos renales",
      "Pielonefritis",
      "Hidronefrosis",
      "Lesión renal aguda",
      "Enfermedad renal crónica",
      "Tumores renales"
    ],

    sintomasRelacionados: [
      "Dolor lumbar o en flanco derecho",
      "Hematuria",
      "Fiebre asociada a infección",
      "Cambios urinarios",
      "Edema en determinadas enfermedades"
    ],

    estudiosDiagnosticos: [
      "Análisis de orina",
      "Pruebas de función renal",
      "Ecografía",
      "Tomografía computarizada",
      "Estudios vasculares según indicación"
    ],

    tratamientosGenerales:
      "Se individualizan según la causa y pueden incluir medicamentos, control metabólico, tratamiento de infecciones y procedimientos urológicos.",

    datosInteresantes: [
      "El riñón derecho suele estar algo más bajo que el izquierdo.",
      "La vena renal derecha suele ser más corta que la izquierda.",
      "Ambos riñones trabajan conjuntamente para mantener la homeostasis."
    ],

    terminosClave: [
      "Nefrona",
      "Diuresis",
      "Filtrado glomerular",
      "Pelvis renal",
      "Homeostasis"
    ]
  },

  // ========================================================
  // FÉMUR IZQUIERDO
  // ========================================================

  FJ3259: {
    id: "FJ3259",
    nombre: "Fémur izquierdo",
    nombreCientifico: "Femur sinistrum",
    nombreIngles: "Left femur",
    sistema: "Sistema esquelético",
    tipo: "Hueso largo",
    region: "Muslo",
    lateralidad: "Izquierda",

    descripcion:
      "Hueso largo del muslo izquierdo y principal elemento óseo entre la cadera y la rodilla.",

    ubicacion:
      "Entre el acetábulo de la pelvis izquierda y la articulación de la rodilla izquierda.",

    forma:
      "Hueso largo con extremo proximal redondeado, diáfisis robusta y extremo distal ensanchado.",

    dimensiones:
      "La longitud varía con la talla y las características individuales. Es el hueso más largo del cuerpo humano.",

    partes: [
      "Cabeza femoral",
      "Cuello femoral",
      "Trocánter mayor",
      "Trocánter menor",
      "Diáfisis",
      "Línea áspera",
      "Cóndilo medial",
      "Cóndilo lateral",
      "Epicóndilos",
      "Superficie patelar"
    ],

    funcion:
      "Transmitir el peso corporal, sostener el miembro inferior y permitir movimientos en las articulaciones de la cadera y la rodilla.",

    funciones: [
      "Soporte del peso corporal",
      "Locomoción",
      "Transmisión de fuerzas",
      "Inserción muscular",
      "Participación en el equilibrio postural"
    ],

    relacionesAnatomicas: [
      "Acetábulo izquierdo",
      "Rótula",
      "Tibia",
      "Músculos del muslo",
      "Articulación coxofemoral",
      "Articulación de la rodilla"
    ],

    irrigacion:
      "Principalmente ramas de la arteria femoral profunda y arterias circunflejas femorales. La irrigación de la cabeza femoral depende especialmente de ramas retinaculares de la arteria circunfleja femoral medial.",

    drenajeVenoso:
      "Redes venosas óseas que drenan hacia venas regionales profundas.",

    drenajeLinfatico:
      "El hueso no presenta una red linfática convencional comparable a la de tejidos blandos; los tejidos periarticulares y vecinos drenan hacia ganglios regionales.",

    inervacion:
      "El periostio contiene terminaciones sensitivas; su inervación procede de ramas nerviosas regionales.",

    histologia:
      "Está compuesto por tejido óseo compacto y esponjoso, osteonas, osteocitos, osteoblastos, osteoclastos y médula ósea.",

    desarrolloEmbrionario:
      "Se forma principalmente mediante osificación endocondral a partir de un molde cartilaginoso.",

    importanciaClinica:
      "Las fracturas del cuello femoral pueden comprometer la irrigación de la cabeza femoral y producir necrosis avascular.",

    enfermedades: [
      "Fractura femoral",
      "Fractura del cuello femoral",
      "Osteoporosis",
      "Osteomielitis",
      "Necrosis avascular de cabeza femoral",
      "Tumores óseos"
    ],

    sintomasRelacionados: [
      "Dolor en cadera o muslo",
      "Incapacidad para apoyar el miembro",
      "Deformidad tras traumatismo",
      "Limitación de movilidad"
    ],

    estudiosDiagnosticos: [
      "Radiografía",
      "Tomografía computarizada",
      "Resonancia magnética",
      "Densitometría ósea según indicación"
    ],

    tratamientosGenerales:
      "Dependen de la lesión e incluyen inmovilización temporal, cirugía, rehabilitación y manejo de enfermedades óseas subyacentes.",

    datosInteresantes: [
      "Es el hueso más largo del cuerpo humano.",
      "Su estructura interna responde a las cargas mecánicas.",
      "La cabeza femoral participa en una articulación de tipo esferoidea."
    ],

    terminosClave: [
      "Cabeza femoral",
      "Cuello femoral",
      "Trocánter",
      "Diáfisis",
      "Cóndilo",
      "Necrosis avascular"
    ]
  },

  // ========================================================
  // FÉMUR DERECHO
  // ========================================================

  FJ3365: {
    id: "FJ3365",
    nombre: "Fémur derecho",
    nombreCientifico: "Femur dextrum",
    nombreIngles: "Right femur",
    sistema: "Sistema esquelético",
    tipo: "Hueso largo",
    region: "Muslo",
    lateralidad: "Derecha",

    descripcion:
      "Hueso largo del muslo derecho que conecta funcionalmente la cadera con la rodilla y participa en la locomoción.",

    ubicacion:
      "Entre el acetábulo derecho y la articulación de la rodilla derecha.",

    forma:
      "Hueso tubular robusto con cabeza, cuello, trocánteres, diáfisis y cóndilos.",

    dimensiones:
      "Variable según talla, sexo, edad y características individuales.",

    partes: [
      "Cabeza femoral",
      "Cuello femoral",
      "Trocánter mayor",
      "Trocánter menor",
      "Diáfisis",
      "Línea áspera",
      "Cóndilo medial",
      "Cóndilo lateral",
      "Epicóndilos",
      "Superficie patelar"
    ],

    funcion:
      "Sostener cargas y transmitir fuerzas entre la pelvis y la pierna derecha.",

    funciones: [
      "Locomoción",
      "Soporte corporal",
      "Estabilidad de cadera",
      "Participación en movimientos de rodilla",
      "Inserción muscular"
    ],

    relacionesAnatomicas: [
      "Pelvis derecha",
      "Rótula derecha",
      "Tibia derecha",
      "Músculos del muslo",
      "Articulaciones de cadera y rodilla"
    ],

    irrigacion:
      "Arterias regionales, principalmente ramas de la arteria femoral profunda y circunflejas femorales.",

    drenajeVenoso:
      "Venas profundas regionales y redes venosas intraóseas.",

    drenajeLinfatico:
      "Los tejidos blandos adyacentes drenan hacia ganglios regionales; el tejido óseo no tiene drenaje linfático convencional.",

    inervacion:
      "Terminaciones sensitivas del periostio y ramas nerviosas regionales.",

    histologia:
      "Tejido óseo compacto y trabecular con células responsables de formación, mantenimiento y remodelación ósea.",

    desarrolloEmbrionario:
      "Osificación endocondral a partir de estructuras cartilaginosas embrionarias.",

    importanciaClinica:
      "Las fracturas femorales pueden producir pérdida importante de movilidad y, en lesiones de la diáfisis, hemorragia considerable.",

    enfermedades: [
      "Fracturas",
      "Osteoporosis",
      "Osteomielitis",
      "Necrosis avascular",
      "Lesiones tumorales óseas"
    ],

    sintomasRelacionados: [
      "Dolor",
      "Inflamación",
      "Dificultad para caminar",
      "Limitación funcional",
      "Deformidad en traumatismos graves"
    ],

    estudiosDiagnosticos: [
      "Radiografías",
      "Tomografía computarizada",
      "Resonancia magnética",
      "Densitometría según indicación"
    ],

    tratamientosGenerales:
      "Pueden incluir cirugía ortopédica, rehabilitación y tratamiento de la enfermedad causal.",

    datosInteresantes: [
      "El fémur transmite grandes cargas durante la marcha.",
      "La arquitectura trabecular se adapta a fuerzas de compresión y tensión.",
      "Su extremo distal participa en la mecánica de la rodilla."
    ],

    terminosClave: [
      "Fémur",
      "Diáfisis",
      "Epífisis",
      "Cóndilos",
      "Trocánteres"
    ]
  },

  // ========================================================
  // CUERPO DEL ESTERNÓN
  // ========================================================

  FJ3178: {
    id: "FJ3178",
    nombre: "Cuerpo del esternón",
    nombreCientifico: "Corpus sterni",
    nombreIngles: "Body of sternum",
    sistema: "Sistema esquelético",
    tipo: "Hueso plano",
    region: "Tórax anterior",
    lateralidad: "Medial",

    descripcion:
      "Porción central y más extensa del esternón, situada entre el manubrio y la apófisis xifoides.",

    ubicacion:
      "Línea media de la pared torácica anterior.",

    forma:
      "Segmento óseo aplanado y alargado.",

    dimensiones:
      "Sus dimensiones varían con la edad, la constitución corporal y el desarrollo individual.",

    partes: [
      "Cara anterior",
      "Cara posterior",
      "Bordes laterales",
      "Unión manubrioesternal",
      "Unión xifoesternal",
      "Escotaduras costales"
    ],

    funcion:
      "Contribuir a la estabilidad de la caja torácica, permitir la unión de cartílagos costales y ayudar a proteger las estructuras intratorácicas.",

    funciones: [
      "Soporte de la pared torácica",
      "Inserción muscular",
      "Conexión con cartílagos costales",
      "Protección de órganos torácicos",
      "Participación en la mecánica respiratoria"
    ],

    relacionesAnatomicas: [
      "Manubrio esternal",
      "Apófisis xifoides",
      "Cartílagos costales",
      "Músculos pectorales",
      "Mediastino anterior",
      "Corazón, situado posteriormente y a cierta distancia"
    ],

    irrigacion:
      "Ramas de arterias torácicas internas y vasos intercostales relacionados.",

    drenajeVenoso:
      "Venas torácicas internas y redes venosas regionales.",

    drenajeLinfatico:
      "Los tejidos adyacentes drenan hacia ganglios paraesternales y regionales.",

    inervacion:
      "Terminaciones sensitivas periostiales procedentes de ramas nerviosas torácicas.",

    histologia:
      "Tejido óseo cortical y trabecular, con médula ósea en su interior.",

    desarrolloEmbrionario:
      "Se forma a partir de barras esternales embrionarias que se aproximan y fusionan en la línea media.",

    importanciaClinica:
      "Es una referencia anatómica importante en la exploración torácica y puede lesionarse por traumatismos.",

    enfermedades: [
      "Fractura esternal",
      "Lesiones traumáticas",
      "Alteraciones del desarrollo de la pared torácica",
      "Procesos inflamatorios poco frecuentes"
    ],

    sintomasRelacionados: [
      "Dolor torácico localizado",
      "Sensibilidad a la palpación",
      "Dolor con movimientos respiratorios tras traumatismo"
    ],

    estudiosDiagnosticos: [
      "Exploración física",
      "Radiografía en casos seleccionados",
      "Tomografía computarizada cuando está indicada"
    ],

    tratamientosGenerales:
      "Dependen de la lesión y pueden incluir analgesia, vigilancia y tratamiento de lesiones torácicas asociadas.",

    datosInteresantes: [
      "El ángulo esternal sirve como referencia para localizar la segunda costilla.",
      "El esternón forma parte del esqueleto axial.",
      "El cuerpo del esternón no equivale al esternón completo."
    ],

    terminosClave: [
      "Esternón",
      "Manubrio",
      "Ángulo esternal",
      "Apófisis xifoides",
      "Caja torácica"
    ]
  },

  // ========================================================
  // CLAVÍCULA IZQUIERDA
  // ========================================================

  FJ3237: {
    id: "FJ3237",
    nombre: "Clavícula izquierda",
    nombreCientifico: "Clavicula sinistra",
    nombreIngles: "Left clavicle",
    sistema: "Sistema esquelético",
    tipo: "Hueso largo modificado",
    region: "Cintura escapular",
    lateralidad: "Izquierda",

    descripcion:
      "Hueso alargado y curvado que conecta el miembro superior izquierdo con el esqueleto axial.",

    ubicacion:
      "Región superior izquierda del tórax, entre el manubrio esternal y el acromion de la escápula.",

    forma:
      "Tiene una curvatura característica en forma de S.",

    dimensiones:
      "Su longitud es variable; en adultos suele situarse aproximadamente entre 12 y 17 cm.",

    partes: [
      "Extremo esternal",
      "Extremo acromial",
      "Cuerpo",
      "Tubérculo conoideo",
      "Línea trapezoidea",
      "Surco del músculo subclavio"
    ],

    funcion:
      "Mantener el hombro separado del tórax, transmitir fuerzas y permitir movimientos coordinados de la cintura escapular.",

    funciones: [
      "Estabilización del hombro",
      "Transmisión de fuerzas",
      "Inserción muscular y ligamentosa",
      "Protección parcial de estructuras profundas",
      "Participación en movimientos escapulares"
    ],

    relacionesAnatomicas: [
      "Manubrio del esternón",
      "Acromion",
      "Primera costilla",
      "Músculo subclavio",
      "Músculo pectoral mayor",
      "Músculo esternocleidomastoideo",
      "Vasos subclavios y plexo braquial, situados profundamente"
    ],

    irrigacion:
      "Ramas arteriales regionales, incluidas contribuciones de vasos supraescapulares y toracoacromiales.",

    drenajeVenoso:
      "Venas regionales que acompañan a las arterias correspondientes.",

    drenajeLinfatico:
      "Los tejidos blandos relacionados drenan hacia grupos ganglionares cervicales y axilares.",

    inervacion:
      "El periostio recibe fibras sensitivas de nervios regionales.",

    histologia:
      "Tejido óseo compacto y trabecular con organización adaptada a las fuerzas de la cintura escapular.",

    desarrolloEmbrionario:
      "Es uno de los primeros huesos en iniciar su osificación; combina características particulares del desarrollo óseo.",

    importanciaClinica:
      "Las fracturas de clavícula son frecuentes tras caídas sobre el hombro.",

    enfermedades: [
      "Fractura clavicular",
      "Luxación acromioclavicular",
      "Lesiones esternoclaviculares",
      "Alteraciones congénitas poco frecuentes"
    ],

    sintomasRelacionados: [
      "Dolor sobre la clavícula",
      "Inflamación",
      "Deformidad",
      "Dificultad para mover el hombro"
    ],

    estudiosDiagnosticos: [
      "Exploración física",
      "Radiografía",
      "Tomografía en casos seleccionados"
    ],

    tratamientosGenerales:
      "Pueden incluir inmovilización temporal, rehabilitación o cirugía según el tipo y desplazamiento de la lesión.",

    datosInteresantes: [
      "La clavícula mantiene el hombro separado del tórax.",
      "Es uno de los primeros huesos en comenzar su osificación.",
      "Su forma curva contribuye a la mecánica de la cintura escapular."
    ],

    terminosClave: [
      "Clavícula",
      "Acromion",
      "Articulación esternoclavicular",
      "Articulación acromioclavicular",
      "Cintura escapular"
    ]
  },

  // ========================================================
  // CLAVÍCULA DERECHA
  // ========================================================

  FJ3362: {
    id: "FJ3362",
    nombre: "Clavícula derecha",
    nombreCientifico: "Clavicula dextra",
    nombreIngles: "Right clavicle",
    sistema: "Sistema esquelético",
    tipo: "Hueso largo modificado",
    region: "Cintura escapular",
    lateralidad: "Derecha",

    descripcion:
      "Hueso curvo de la cintura escapular derecha que conecta el miembro superior con el tronco.",

    ubicacion:
      "Entre el esternón y el acromion derechos.",

    forma:
      "Alargada, con doble curvatura aproximada en S.",

    dimensiones:
      "Longitud variable entre individuos; generalmente alrededor de 12 a 17 cm en adultos.",

    partes: [
      "Extremo esternal",
      "Extremo acromial",
      "Cuerpo",
      "Tubérculo conoideo",
      "Línea trapezoidea",
      "Surco subclavio"
    ],

    funcion:
      "Estabilizar el hombro y transmitir fuerzas desde el miembro superior hacia el esqueleto axial.",

    funciones: [
      "Soporte de la cintura escapular",
      "Transmisión de cargas",
      "Inserción de músculos y ligamentos",
      "Participación en movimientos del hombro"
    ],

    relacionesAnatomicas: [
      "Esternón",
      "Escápula derecha",
      "Primera costilla",
      "Músculos del cuello y hombro",
      "Vasos subclavios",
      "Plexo braquial"
    ],

    irrigacion:
      "Ramas de vasos arteriales regionales, con contribuciones variables.",

    drenajeVenoso:
      "Venas regionales relacionadas.",

    drenajeLinfatico:
      "Los tejidos vecinos drenan hacia ganglios cervicales y axilares.",

    inervacion:
      "Fibras sensitivas del periostio procedentes de nervios regionales.",

    histologia:
      "Tejido óseo compacto y esponjoso con remodelación continua.",

    desarrolloEmbrionario:
      "Inicia su osificación tempranamente durante el desarrollo fetal.",

    importanciaClinica:
      "Puede fracturarse por traumatismos del hombro o caídas.",

    enfermedades: [
      "Fracturas",
      "Lesiones acromioclaviculares",
      "Lesiones esternoclaviculares"
    ],

    sintomasRelacionados: [
      "Dolor",
      "Inflamación",
      "Deformidad",
      "Limitación de movimiento"
    ],

    estudiosDiagnosticos: [
      "Exploración física",
      "Radiografía",
      "Tomografía según indicación"
    ],

    tratamientosGenerales:
      "Según la lesión, pueden utilizarse medidas conservadoras, rehabilitación o intervención quirúrgica.",

    datosInteresantes: [
      "La clavícula es esencial para la posición funcional del hombro.",
      "Su curvatura contribuye a distribuir fuerzas.",
      "Las clavículas presentan variaciones individuales y asimetrías normales."
    ],

    terminosClave: [
      "Cintura escapular",
      "Acromion",
      "Esternón",
      "Ligamento coracoclavicular"
    ]
  },

  // ========================================================
  // HÚMERO IZQUIERDO
  // ========================================================

  FJ3262: {
    id: "FJ3262",
    nombre: "Húmero izquierdo",
    nombreCientifico: "Humerus sinister",
    nombreIngles: "Left humerus",
    sistema: "Sistema esquelético",
    tipo: "Hueso largo",
    region: "Brazo",
    lateralidad: "Izquierda",

    descripcion:
      "Hueso largo del brazo izquierdo que conecta el hombro con el codo.",

    ubicacion:
      "Entre la cavidad glenoidea de la escápula izquierda y los huesos del antebrazo.",

    forma:
      "Hueso alargado con cabeza proximal redondeada y extremo distal adaptado a la articulación del codo.",

    dimensiones:
      "Su longitud varía con la talla y las proporciones corporales.",

    partes: [
      "Cabeza humeral",
      "Cuello anatómico",
      "Cuello quirúrgico",
      "Tubérculo mayor",
      "Tubérculo menor",
      "Surco intertubercular",
      "Diáfisis",
      "Tuberosidad deltoidea",
      "Surco del nervio radial",
      "Tróclea",
      "Capítulo",
      "Epicóndilos"
    ],

    funcion:
      "Permitir movimientos del brazo y del codo y servir como punto de inserción muscular.",

    funciones: [
      "Movimiento del hombro",
      "Movimiento del codo",
      "Transmisión de fuerzas",
      "Inserción muscular",
      "Soporte del miembro superior"
    ],

    relacionesAnatomicas: [
      "Escápula",
      "Radio",
      "Cúbito",
      "Músculo deltoides",
      "Músculo bíceps braquial",
      "Músculo tríceps braquial",
      "Nervio radial",
      "Nervio axilar"
    ],

    irrigacion:
      "Ramas de arterias braquial, circunflejas humerales y vasos nutricios del hueso.",

    drenajeVenoso:
      "Venas profundas regionales del brazo.",

    drenajeLinfatico:
      "Los tejidos blandos circundantes drenan principalmente hacia ganglios axilares.",

    inervacion:
      "Fibras sensitivas periostiales procedentes de nervios regionales.",

    histologia:
      "Tejido óseo compacto y trabecular, médula ósea y células responsables de remodelación ósea.",

    desarrolloEmbrionario:
      "Se desarrolla por osificación endocondral.",

    importanciaClinica:
      "Las fracturas de la diáfisis humeral pueden asociarse con lesiones del nervio radial.",

    enfermedades: [
      "Fractura proximal de húmero",
      "Fractura diafisaria",
      "Fractura distal",
      "Osteoporosis",
      "Osteomielitis"
    ],

    sintomasRelacionados: [
      "Dolor en brazo",
      "Inflamación",
      "Deformidad",
      "Limitación del movimiento",
      "Alteraciones sensitivas o motoras si hay lesión nerviosa"
    ],

    estudiosDiagnosticos: [
      "Radiografía",
      "Tomografía computarizada",
      "Resonancia magnética según indicación"
    ],

    tratamientosGenerales:
      "Pueden incluir inmovilización, cirugía y rehabilitación según la fractura y las estructuras comprometidas.",

    datosInteresantes: [
      "El nervio radial se relaciona estrechamente con la diáfisis humeral.",
      "El húmero participa en dos complejos articulares de gran importancia funcional.",
      "La cabeza humeral permite una amplia movilidad del hombro."
    ],

    terminosClave: [
      "Cabeza humeral",
      "Cuello quirúrgico",
      "Diáfisis",
      "Tróclea",
      "Capítulo",
      "Nervio radial"
    ]
  },

  // ========================================================
  // HÚMERO DERECHO
  // ========================================================

  FJ3368: {
    id: "FJ3368",
    nombre: "Húmero derecho",
    nombreCientifico: "Humerus dexter",
    nombreIngles: "Right humerus",
    sistema: "Sistema esquelético",
    tipo: "Hueso largo",
    region: "Brazo",
    lateralidad: "Derecha",

    descripcion:
      "Hueso largo del brazo derecho, fundamental para la movilidad del hombro y del codo.",

    ubicacion:
      "Entre la escápula derecha y el antebrazo derecho.",

    forma:
      "Hueso tubular con cabeza proximal y superficies articulares distales.",

    dimensiones:
      "Variables según edad, talla y características individuales.",

    partes: [
      "Cabeza",
      "Cuello anatómico",
      "Cuello quirúrgico",
      "Tubérculo mayor",
      "Tubérculo menor",
      "Diáfisis",
      "Tuberosidad deltoidea",
      "Surco radial",
      "Tróclea",
      "Capítulo",
      "Epicóndilos"
    ],

    funcion:
      "Conectar funcionalmente el hombro con el codo y facilitar los movimientos del miembro superior derecho.",

    funciones: [
      "Movimiento del hombro",
      "Movimiento del codo",
      "Soporte del brazo",
      "Inserción muscular",
      "Transmisión de fuerzas"
    ],

    relacionesAnatomicas: [
      "Escápula derecha",
      "Radio derecho",
      "Cúbito derecho",
      "Músculo deltoides",
      "Bíceps braquial",
      "Tríceps braquial",
      "Nervio radial",
      "Nervio axilar"
    ],

    irrigacion:
      "Ramas arteriales regionales, incluidas ramas circunflejas humerales y nutricias.",

    drenajeVenoso:
      "Venas profundas del brazo.",

    drenajeLinfatico:
      "Los tejidos circundantes drenan hacia ganglios axilares.",

    inervacion:
      "Terminaciones sensitivas periostiales procedentes de nervios regionales.",

    histologia:
      "Tejido óseo compacto y esponjoso con remodelación continua.",

    desarrolloEmbrionario:
      "Osificación endocondral a partir de un molde cartilaginoso.",

    importanciaClinica:
      "Las fracturas del cuello quirúrgico pueden comprometer el nervio axilar y vasos circunflejos humerales.",

    enfermedades: [
      "Fracturas",
      "Osteoporosis",
      "Osteomielitis",
      "Lesiones óseas tumorales"
    ],

    sintomasRelacionados: [
      "Dolor",
      "Inflamación",
      "Limitación funcional",
      "Deformidad",
      "Déficit neurológico en determinadas lesiones"
    ],

    estudiosDiagnosticos: [
      "Radiografía",
      "Tomografía",
      "Resonancia magnética según indicación"
    ],

    tratamientosGenerales:
      "Dependen de la lesión y pueden incluir medidas conservadoras, cirugía y fisioterapia.",

    datosInteresantes: [
      "El húmero participa en la movilidad del hombro y del codo.",
      "Su extremo distal presenta superficies articulares diferentes para radio y cúbito.",
      "La relación con nervios periféricos es importante en traumatología."
    ],

    terminosClave: [
      "Húmero",
      "Cabeza humeral",
      "Cuello quirúrgico",
      "Nervio axilar",
      "Nervio radial"
    ]
  },

  // ========================================================
  // MANDÍBULA
  // ========================================================

  FJ3289: {
    id: "FJ3289",
    nombre: "Mandíbula",
    nombreCientifico: "Mandibula",
    nombreIngles: "Mandible",
    sistema: "Sistema esquelético",
    tipo: "Hueso irregular",
    region: "Cabeza y cara",
    lateralidad: "Medial",

    descripcion:
      "Hueso impar de la parte inferior de la cara que sostiene los dientes inferiores y participa en la masticación y el habla.",

    ubicacion:
      "Región inferior del macizo facial, articulándose con los huesos temporales.",

    forma:
      "Hueso en forma aproximada de U, con un cuerpo horizontal y dos ramas ascendentes.",

    dimensiones:
      "Varían según la edad, el desarrollo dental y las características individuales.",

    partes: [
      "Cuerpo mandibular",
      "Rama derecha",
      "Rama izquierda",
      "Ángulo mandibular",
      "Cóndilo mandibular",
      "Apófisis coronoides",
      "Escotadura mandibular",
      "Proceso alveolar",
      "Foramen mentoniano",
      "Foramen mandibular"
    ],

    funcion:
      "Permitir la masticación, sostener los dientes inferiores y contribuir al habla y la deglución.",

    funciones: [
      "Masticación",
      "Movimientos mandibulares",
      "Articulación del habla",
      "Soporte dental",
      "Participación en la deglución"
    ],

    relacionesAnatomicas: [
      "Huesos temporales",
      "Articulaciones temporomandibulares",
      "Músculos maseteros",
      "Músculos temporales",
      "Músculos pterigoideos",
      "Dientes inferiores",
      "Nervio alveolar inferior"
    ],

    irrigacion:
      "Principalmente ramas de la arteria maxilar, incluida la arteria alveolar inferior, además de contribuciones regionales.",

    drenajeVenoso:
      "Venas regionales relacionadas con los plexos venosos faciales y pterigoideos.",

    drenajeLinfatico:
      "Los tejidos de la región mandibular y oral drenan hacia ganglios submentonianos, submandibulares y cervicales profundos, según el territorio.",

    inervacion:
      "El nervio alveolar inferior, rama del nervio mandibular del trigémino, recorre el conducto mandibular. El periostio y tejidos vecinos reciben inervación regional.",

    histologia:
      "Tejido óseo compacto y trabecular con hueso alveolar relacionado con las raíces dentales.",

    desarrolloEmbrionario:
      "Se desarrolla principalmente mediante osificación intramembranosa asociada al primer arco faríngeo.",

    importanciaClinica:
      "Es relevante en traumatología facial, odontología, cirugía maxilofacial y trastornos temporomandibulares.",

    enfermedades: [
      "Fracturas mandibulares",
      "Trastornos temporomandibulares",
      "Osteomielitis",
      "Enfermedad periodontal con pérdida de hueso alveolar",
      "Alteraciones del desarrollo mandibular"
    ],

    sintomasRelacionados: [
      "Dolor mandibular",
      "Dificultad para masticar",
      "Alteración de la mordida",
      "Limitación para abrir la boca",
      "Chasquidos articulares en algunos trastornos"
    ],

    estudiosDiagnosticos: [
      "Exploración clínica",
      "Radiografía panorámica",
      "Tomografía computarizada",
      "Resonancia magnética para tejidos articulares según indicación"
    ],

    tratamientosGenerales:
      "Dependen de la causa y pueden incluir tratamiento odontológico, fisioterapia, férulas, medicamentos o cirugía maxilofacial.",

    datosInteresantes: [
      "Es el principal hueso móvil del cráneo, excluyendo los huesecillos del oído.",
      "Las dos articulaciones temporomandibulares funcionan coordinadamente.",
      "La mandíbula cambia de forma durante el crecimiento y con la pérdida dental."
    ],

    terminosClave: [
      "Mandíbula",
      "Cóndilo",
      "Articulación temporomandibular",
      "Proceso alveolar",
      "Nervio alveolar inferior"
    ]
  },

  // ========================================================
  // ESTÓMAGO
  // ========================================================

  FJ2564: {
    id: "FJ2564",
    nombre: "Estómago",
    nombreCientifico: "Gaster / Ventriculus",
    nombreIngles: "Stomach",
    sistema: "Sistema digestivo",
    tipo: "Órgano muscular hueco",
    region: "Abdomen superior",
    lateralidad: "Principalmente izquierda",

    descripcion:
      "Órgano muscular hueco del tubo digestivo que recibe alimentos del esófago, los almacena temporalmente, los mezcla con secreciones gástricas y regula su paso hacia el duodeno.",

    ubicacion:
      "Se encuentra en la parte superior del abdomen, principalmente en el epigastrio y el hipocondrio izquierdo, inferior al diafragma.",

    forma:
      "Tiene una forma variable, frecuentemente descrita como semejante a una J, que cambia según su contenido y posición corporal.",

    dimensiones:
      "Su tamaño y capacidad varían considerablemente con la distensión, la edad y las características individuales.",

    partes: [
      "Cardias",
      "Fondo gástrico",
      "Cuerpo gástrico",
      "Antro pilórico",
      "Canal pilórico",
      "Píloro",
      "Curvatura mayor",
      "Curvatura menor",
      "Pliegues gástricos"
    ],

    funcion:
      "Almacenar alimentos, mezclarlos mecánicamente, iniciar la digestión de proteínas y regular el vaciamiento del contenido hacia el intestino delgado.",

    funciones: [
      "Almacenamiento temporal de alimentos",
      "Mezcla y trituración mecánica",
      "Secreción de ácido clorhídrico",
      "Secreción de pepsinógeno",
      "Inicio de la digestión proteica",
      "Producción de factor intrínseco",
      "Formación del quimo",
      "Regulación del vaciamiento gástrico",
      "Participación en señales hormonales digestivas"
    ],

    relacionesAnatomicas: [
      "Esófago",
      "Duodeno",
      "Diafragma",
      "Hígado",
      "Bazo",
      "Páncreas",
      "Colon transverso",
      "Epiplón mayor",
      "Epiplón menor"
    ],

    irrigacion:
      "Ramas del tronco celíaco, principalmente arterias gástricas derecha e izquierda, gastroepiploicas derecha e izquierda y arterias gástricas cortas.",

    drenajeVenoso:
      "Venas gástricas y gastroepiploicas que drenan hacia el sistema venoso porta mediante diferentes tributarias.",

    drenajeLinfatico:
      "Ganglios gástricos, gastroepiploicos, pilóricos y finalmente grupos relacionados con el tronco celíaco.",

    inervacion:
      "Inervación parasimpática a través de los nervios vagos y simpática mediante vías esplácnicas y plexos abdominales. El sistema nervioso entérico coordina funciones locales.",

    histologia:
      "La pared contiene mucosa, submucosa, muscular externa y serosa. La mucosa posee glándulas con células mucosas, parietales, principales y enteroendocrinas.",

    tiposCelulares: [
      "Células mucosas superficiales",
      "Células mucosas del cuello",
      "Células parietales",
      "Células principales",
      "Células G",
      "Células D",
      "Células enterocromafines y otras enteroendocrinas"
    ],

    secreciones: [
      "Ácido clorhídrico",
      "Pepsinógeno",
      "Moco",
      "Bicarbonato",
      "Factor intrínseco",
      "Gastrina",
      "Otras señales hormonales y paracrinas"
    ],

    desarrolloEmbrionario:
      "Se origina del intestino anterior embrionario y experimenta crecimiento diferencial y rotaciones durante el desarrollo.",

    importanciaClinica:
      "Es relevante en gastritis, enfermedad ulcerosa péptica, infección por Helicobacter pylori, trastornos de motilidad y neoplasias gástricas.",

    enfermedades: [
      "Gastritis",
      "Úlcera gástrica",
      "Enfermedad ulcerosa péptica",
      "Infección por Helicobacter pylori",
      "Gastroparesia",
      "Cáncer gástrico",
      "Hemorragia digestiva alta"
    ],

    sintomasRelacionados: [
      "Dolor o ardor epigástrico",
      "Náuseas",
      "Vómitos",
      "Saciedad precoz",
      "Distensión abdominal",
      "Hematemesis o melena en casos de sangrado"
    ],

    estudiosDiagnosticos: [
      "Endoscopia digestiva alta",
      "Biopsia endoscópica cuando está indicada",
      "Pruebas para Helicobacter pylori",
      "Estudios de vaciamiento gástrico en casos seleccionados",
      "Tomografía cuando existe indicación clínica"
    ],

    tratamientosGenerales:
      "Dependen del diagnóstico y pueden incluir cambios dietéticos individualizados, supresión de ácido, erradicación de Helicobacter pylori cuando corresponda, tratamiento endoscópico o cirugía.",

    datosInteresantes: [
      "El estómago transforma los alimentos en una mezcla semilíquida llamada quimo.",
      "Las células parietales producen factor intrínseco, necesario para la absorción de vitamina B12 en el íleon.",
      "La mucosa gástrica dispone de mecanismos protectores frente al ambiente ácido.",
      "La forma y posición del estómago cambian con su contenido."
    ],

    terminosClave: [
      "Cardias",
      "Fondo gástrico",
      "Píloro",
      "Quimo",
      "Pepsina",
      "Gastrina",
      "Factor intrínseco",
      "Helicobacter pylori"
    ]
  },
  // ========================================================
  // LÓBULO CAUDADO DEL HÍGADO
  // ========================================================

  FJ2816: {
    id: "FJ2816",
    nombre: "Lóbulo caudado del hígado",
    nombreCientifico: "Lobus caudatus hepatis",
    nombreIngles: "Caudate lobe of liver",
    sistema: "Sistema digestivo y hepatobiliar",
    tipo: "Región anatómica de órgano",
    region: "Abdomen superior derecho",
    lateralidad: "Región posterior del hígado",

    descripcion:
      "Porción anatómica del hígado localizada en su superficie posterior. Corresponde funcionalmente al segmento I de Couinaud y presenta particularidades vasculares.",

    ubicacion:
      "Se sitúa en la superficie posterior del hígado, próximo a la vena cava inferior y al ligamento venoso.",

    forma:
      "Región hepática de morfología variable delimitada por estructuras vasculares y surcos anatómicos.",

    dimensiones:
      "Su tamaño varía entre individuos y puede modificarse en determinadas enfermedades hepáticas.",

    partes: [
      "Porción principal del lóbulo caudado",
      "Proceso caudado",
      "Proceso papilar, cuando está definido anatómicamente"
    ],

    funcion:
      "Participar en las funciones generales del hígado, incluyendo metabolismo, síntesis de proteínas plasmáticas, transformación de sustancias y producción de bilis.",

    funciones: [
      "Metabolismo de carbohidratos",
      "Metabolismo de lípidos",
      "Metabolismo de proteínas",
      "Síntesis de proteínas plasmáticas",
      "Producción de bilis",
      "Biotransformación de sustancias",
      "Almacenamiento y procesamiento de nutrientes",
      "Participación en la regulación metabólica"
    ],

    relacionesAnatomicas: [
      "Vena cava inferior",
      "Ligamento venoso",
      "Porta hepatis",
      "Regiones hepáticas adyacentes",
      "Diafragma"
    ],

    irrigacion:
      "Puede recibir ramas portales y arteriales de ambos lados del hígado, con variaciones anatómicas.",

    drenajeVenoso:
      "Presenta venas hepáticas cortas que pueden drenar directamente hacia la vena cava inferior.",

    drenajeLinfatico:
      "Participa en las vías linfáticas hepáticas, con drenaje hacia ganglios regionales y trayectos profundos.",

    inervacion:
      "Fibras autónomas procedentes de plexos hepáticos, con componentes simpáticos y parasimpáticos.",

    histologia:
      "Está compuesto por tejido hepático organizado en lobulillos, con hepatocitos, sinusoides, células de Kupffer, células estrelladas y conductillos biliares.",

    tiposCelulares: [
      "Hepatocitos",
      "Células endoteliales sinusoidales",
      "Células de Kupffer",
      "Células estrelladas hepáticas",
      "Colangiocitos"
    ],

    desarrolloEmbrionario:
      "Se desarrolla como parte del hígado a partir del divertículo hepático del intestino anterior.",

    importanciaClinica:
      "Su anatomía vascular es relevante para resecciones hepáticas, trasplantes, estudios de imagen y evaluación de enfermedades hepáticas.",

    enfermedades: [
      "Cirrosis con cambios morfológicos hepáticos",
      "Tumores hepáticos",
      "Lesiones focales hepáticas",
      "Alteraciones vasculares hepáticas",
      "Enfermedades inflamatorias hepáticas"
    ],

    sintomasRelacionados: [
      "Frecuentemente no produce síntomas específicos por sí mismo",
      "Dolor abdominal en determinadas enfermedades hepáticas",
      "Ictericia en algunas alteraciones hepatobiliares",
      "Manifestaciones sistémicas según la enfermedad causal"
    ],

    estudiosDiagnosticos: [
      "Ecografía abdominal",
      "Tomografía computarizada",
      "Resonancia magnética hepática",
      "Estudios vasculares según indicación",
      "Pruebas bioquímicas de función y lesión hepática"
    ],

    tratamientosGenerales:
      "Dependen de la enfermedad hepática subyacente y pueden incluir tratamiento médico, intervenciones radiológicas o cirugía hepatobiliar.",

    datosInteresantes: [
      "Corresponde al segmento I en la clasificación funcional de Couinaud.",
      "Puede recibir aporte vascular de ambos lados del hígado.",
      "Su drenaje venoso puede dirigirse directamente a la vena cava inferior.",
      "No debe confundirse con el hígado completo."
    ],

    terminosClave: [
      "Lóbulo caudado",
      "Segmento I",
      "Couinaud",
      "Hepatocito",
      "Vena cava inferior",
      "Porta hepatis"
    ]
  },

  // ========================================================
  // FASE 3 — SISTEMA DIGESTIVO
  // ========================================================

  // ========================================================
  // PÁNCREAS
  // ========================================================

  FJ1895: {
    id: "FJ1895",
    nombre: "Páncreas",
    nombreCientifico: "Pancreas",
    nombreIngles: "Pancreas",
    sistema: "Sistema digestivo y endocrino",
    tipo: "Órgano glandular",
    region: "Abdomen superior",
    lateralidad: "Medial",
    fma: "FMA7198",

    descripcion:
      "Órgano glandular que participa en la digestión de los alimentos y en la regulación de la glucosa sanguínea. Tiene funciones exocrinas y endocrinas.",

    ubicacion:
      "Se encuentra detrás del estómago, extendiéndose desde el duodeno hacia el bazo.",

    forma:
      "Órgano alargado, lobulado y de forma irregular.",

    dimensiones:
      "En el adulto suele medir aproximadamente entre 15 y 20 centímetros de longitud.",

    partes: [
      "Cabeza",
      "Proceso unciforme",
      "Cuello",
      "Cuerpo",
      "Cola"
    ],

    funcion:
      "Produce enzimas digestivas que llegan al duodeno y hormonas como la insulina y el glucagón, que regulan la glucosa sanguínea.",

    funciones: [
      "Producción de enzimas digestivas",
      "Secreción de bicarbonato",
      "Producción de insulina",
      "Producción de glucagón",
      "Regulación de la glucemia"
    ],

    relacionesAnatomicas: [
      "Estómago",
      "Duodeno",
      "Bazo",
      "Conducto colédoco",
      "Vena porta hepática",
      "Grandes vasos abdominales"
    ],

    irrigacion:
      "Recibe sangre de ramas de las arterias pancreatoduodenales y de la arteria esplénica.",

    drenajeVenoso:
      "Su drenaje venoso se dirige principalmente hacia el sistema venoso porta.",

    drenajeLinfatico:
      "Drena hacia ganglios pancreáticos, pancreatoduodenales y regionales.",

    inervacion:
      "Recibe fibras autónomas relacionadas con los plexos celíaco y mesentérico superior.",

    histologia:
      "Contiene acinos pancreáticos exocrinos e islotes pancreáticos endocrinos.",

    tiposCelulares: [
      "Células acinares",
      "Células ductales",
      "Células beta",
      "Células alfa",
      "Células delta"
    ],

    desarrolloEmbrionario:
      "Se desarrolla a partir de dos yemas pancreáticas, dorsal y ventral, que se fusionan durante el desarrollo embrionario.",

    importanciaClinica:
      "Puede verse afectado por pancreatitis, diabetes mellitus y tumores pancreáticos.",

    enfermedades: [
      "Pancreatitis aguda",
      "Pancreatitis crónica",
      "Diabetes mellitus",
      "Cáncer de páncreas",
      "Insuficiencia pancreática exocrina"
    ],

    sintomasRelacionados: [
      "Dolor abdominal superior",
      "Náuseas",
      "Vómitos",
      "Alteraciones digestivas",
      "Cambios en la glucosa sanguínea"
    ],

    estudiosDiagnosticos: [
      "Glucosa sanguínea",
      "Amilasa y lipasa",
      "Ecografía abdominal",
      "Tomografía computarizada",
      "Resonancia magnética"
    ],

    tratamientosGenerales:
      "Dependen de la enfermedad y pueden incluir medidas nutricionales, medicamentos, control metabólico, reemplazo de enzimas o procedimientos especializados.",

    datosInteresantes: [
      "Combina funciones digestivas y hormonales.",
      "Los islotes pancreáticos producen insulina y glucagón.",
      "La mayor parte del páncreas se encuentra en posición retroperitoneal."
    ],

    terminosClave: [
      "Páncreas",
      "Insulina",
      "Glucagón",
      "Enzimas pancreáticas",
      "Islotes pancreáticos",
      "Pancreatitis"
    ],

    resumen: {
      descripcion:
        "Órgano glandular que participa en la digestión y regula la glucosa en la sangre.",
      ubicacion:
        "Detrás del estómago, entre el duodeno y el bazo.",
      funcion:
        "Produce enzimas digestivas, insulina y glucagón.",
      importanciaClinica:
        "Es importante en enfermedades como la pancreatitis y la diabetes.",
      datoInteresante:
        "Combina funciones digestivas y hormonales."
    }
  },

  // ========================================================
  // VESÍCULA BILIAR
  // ========================================================

  FJ2817: {
    id: "FJ2817",
    nombre: "Vesícula biliar",
    nombreCientifico: "Vesica biliaris",
    nombreIngles: "Gallbladder",
    sistema: "Sistema digestivo",
    tipo: "Órgano hueco",
    region: "Abdomen superior derecho",
    lateralidad: "Derecha",
    fma: "FMA7202",

    descripcion:
      "Pequeño órgano hueco que almacena y concentra la bilis producida por el hígado.",

    ubicacion:
      "Se encuentra en la cara inferior del hígado, en el abdomen superior derecho.",

    forma:
      "Órgano hueco con forma aproximada de pera.",

    dimensiones:
      "Suele medir aproximadamente entre 7 y 10 centímetros de longitud.",

    partes: [
      "Fondo",
      "Cuerpo",
      "Infundíbulo",
      "Cuello"
    ],

    funcion:
      "Almacena, concentra y libera bilis hacia el duodeno durante la digestión, especialmente después de ingerir grasas.",

    funciones: [
      "Almacenamiento de bilis",
      "Concentración de bilis",
      "Liberación de bilis durante la digestión"
    ],

    relacionesAnatomicas: [
      "Hígado",
      "Duodeno",
      "Conducto cístico",
      "Conducto hepático común",
      "Vías biliares"
    ],

    irrigacion:
      "Recibe sangre principalmente de la arteria cística, cuyo origen puede variar.",

    drenajeVenoso:
      "Su drenaje venoso se dirige hacia el hígado y tributarias del sistema porta.",

    drenajeLinfatico:
      "Drena hacia ganglios císticos y hepáticos.",

    inervacion:
      "Recibe fibras autónomas relacionadas con los plexos hepatobiliares.",

    histologia:
      "Su pared posee mucosa con epitelio cilíndrico simple, músculo liso y tejido conectivo.",

    desarrolloEmbrionario:
      "Se desarrolla a partir del divertículo hepático del intestino anterior embrionario.",

    importanciaClinica:
      "Los cálculos biliares pueden provocar dolor, obstrucción biliar e inflamación de la vesícula.",

    enfermedades: [
      "Colelitiasis",
      "Colecistitis",
      "Pólipos vesiculares",
      "Obstrucción biliar"
    ],

    sintomasRelacionados: [
      "Dolor abdominal superior derecho",
      "Náuseas",
      "Vómitos",
      "Fiebre",
      "Ictericia en determinadas obstrucciones"
    ],

    estudiosDiagnosticos: [
      "Ecografía abdominal",
      "Pruebas de función hepática",
      "Tomografía computarizada",
      "Resonancia de vías biliares"
    ],

    tratamientosGenerales:
      "Pueden incluir observación, medicamentos, procedimientos endoscópicos o extirpación quirúrgica, según el diagnóstico.",

    datosInteresantes: [
      "La bilis se produce en el hígado.",
      "La vesícula almacena y concentra esa bilis.",
      "Es posible vivir sin vesícula biliar."
    ],

    terminosClave: [
      "Vesícula biliar",
      "Bilis",
      "Conducto cístico",
      "Colelitiasis",
      "Colecistitis"
    ],

    resumen: {
      descripcion:
        "Pequeño órgano que almacena y concentra la bilis producida por el hígado.",
      ubicacion:
        "Debajo del hígado, en el abdomen superior derecho.",
      funcion:
        "Libera bilis para facilitar la digestión de las grasas.",
      importanciaClinica:
        "Puede inflamarse o desarrollar cálculos biliares.",
      datoInteresante:
        "La vesícula almacena la bilis, pero es el hígado quien la produce."
    }
  },

  // ========================================================
  // DUODENO
  // ========================================================

  FJ2573: {
    id: "FJ2573",
    nombre: "Duodeno",
    nombreCientifico: "Duodenum",
    nombreIngles: "Duodenum",
    sistema: "Sistema digestivo",
    tipo: "Porción del intestino delgado",
    region: "Abdomen superior",
    lateralidad: "Medial",
    fma: "FMA7206",

    descripcion:
      "Primera porción del intestino delgado, donde continúa la digestión de los alimentos procedentes del estómago.",

    ubicacion:
      "Se encuentra después del estómago y rodea parcialmente la cabeza del páncreas.",

    forma:
      "Conducto intestinal con forma aproximada de C.",

    dimensiones:
      "Tiene una longitud aproximada de 25 a 30 centímetros en el adulto.",

    partes: [
      "Porción superior",
      "Porción descendente",
      "Porción horizontal",
      "Porción ascendente"
    ],

    funcion:
      "Recibe el contenido gástrico, la bilis y las secreciones pancreáticas para continuar la digestión química.",

    funciones: [
      "Recepción del contenido gástrico",
      "Neutralización parcial de la acidez",
      "Mezcla con bilis",
      "Mezcla con secreciones pancreáticas",
      "Digestión y absorción de nutrientes"
    ],

    relacionesAnatomicas: [
      "Estómago",
      "Páncreas",
      "Conducto colédoco",
      "Yeyuno",
      "Grandes vasos abdominales"
    ],

    irrigacion:
      "Recibe sangre principalmente de las arterias pancreatoduodenales superiores e inferiores.",

    drenajeVenoso:
      "Su drenaje venoso se dirige hacia el sistema porta hepático.",

    drenajeLinfatico:
      "Drena hacia ganglios pancreatoduodenales y mesentéricos superiores.",

    inervacion:
      "Recibe fibras autónomas de los plexos celíaco y mesentérico superior.",

    histologia:
      "Su mucosa presenta vellosidades intestinales y su submucosa contiene glándulas duodenales.",

    desarrolloEmbrionario:
      "Se desarrolla a partir de regiones del intestino anterior y medio embrionarios.",

    importanciaClinica:
      "Es una localización frecuente de úlceras pépticas y puede presentar inflamación u obstrucción.",

    enfermedades: [
      "Úlcera duodenal",
      "Duodenitis",
      "Obstrucción duodenal"
    ],

    sintomasRelacionados: [
      "Dolor abdominal superior",
      "Náuseas",
      "Vómitos",
      "Molestias digestivas"
    ],

    estudiosDiagnosticos: [
      "Endoscopia digestiva alta",
      "Biopsia endoscópica",
      "Tomografía computarizada"
    ],

    tratamientosGenerales:
      "Dependen de la causa y pueden incluir medicamentos, tratamiento de infecciones o procedimientos especializados.",

    datosInteresantes: [
      "Es la primera porción del intestino delgado.",
      "Tiene una forma aproximada de C.",
      "Recibe bilis y secreciones pancreáticas."
    ],

    terminosClave: [
      "Duodeno",
      "Intestino delgado",
      "Bilis",
      "Jugo pancreático",
      "Úlcera duodenal"
    ],

    resumen: {
      descripcion:
        "Primera parte del intestino delgado, donde continúa la digestión.",
      ubicacion:
        "Después del estómago, alrededor de la cabeza del páncreas.",
      funcion:
        "Recibe bilis y enzimas pancreáticas para digerir nutrientes.",
      importanciaClinica:
        "Es una localización frecuente de úlceras digestivas.",
      datoInteresante:
        "Su nombre procede de una antigua medida equivalente a unos doce dedos."
    }
  },

  // ========================================================
  // ESÓFAGO
  // ========================================================

  FJ2563: {
    id: "FJ2563",
    nombre: "Esófago",
    nombreCientifico: "Oesophagus",
    nombreIngles: "Esophagus",
    sistema: "Sistema digestivo",
    tipo: "Órgano tubular",
    region: "Cuello y tórax",
    lateralidad: "Medial",
    fma: "FMA7131",

    descripcion:
      "Conducto muscular que conecta la faringe con el estómago y transporta alimentos y líquidos.",

    ubicacion:
      "Desciende desde el cuello por el tórax, pasa detrás de la tráquea y atraviesa el diafragma hasta llegar al estómago.",

    forma:
      "Tubo muscular flexible.",

    dimensiones:
      "En el adulto suele medir aproximadamente 25 centímetros.",

    partes: [
      "Porción cervical",
      "Porción torácica",
      "Porción abdominal"
    ],

    funcion:
      "Transporta alimentos y líquidos hacia el estómago mediante contracciones musculares coordinadas llamadas peristaltismo.",

    funciones: [
      "Transporte del bolo alimenticio",
      "Coordinación de la deglución",
      "Participación en mecanismos que limitan el reflujo"
    ],

    relacionesAnatomicas: [
      "Faringe",
      "Tráquea",
      "Columna vertebral",
      "Diafragma",
      "Estómago"
    ],

    irrigacion:
      "Recibe sangre de ramas arteriales cervicales, torácicas y abdominales.",

    drenajeVenoso:
      "Su drenaje venoso se distribuye entre sistemas venosos torácicos y abdominales.",

    drenajeLinfatico:
      "Drena hacia grupos ganglionares cervicales, mediastínicos y abdominales.",

    inervacion:
      "Recibe inervación relacionada con el nervio vago y el sistema nervioso autónomo.",

    histologia:
      "Su mucosa está revestida principalmente por epitelio plano estratificado no queratinizado.",

    desarrolloEmbrionario:
      "Se origina a partir del intestino anterior embrionario.",

    importanciaClinica:
      "Puede presentar reflujo gastroesofágico, inflamación y alteraciones de la motilidad o deglución.",

    enfermedades: [
      "Reflujo gastroesofágico",
      "Esofagitis",
      "Acalasia",
      "Cáncer de esófago"
    ],

    sintomasRelacionados: [
      "Dificultad para tragar",
      "Ardor retroesternal",
      "Regurgitación",
      "Dolor al tragar"
    ],

    estudiosDiagnosticos: [
      "Endoscopia digestiva alta",
      "Manometría esofágica",
      "Estudios de deglución",
      "Monitorización del reflujo"
    ],

    tratamientosGenerales:
      "Pueden incluir cambios de hábitos, medicamentos, procedimientos endoscópicos o cirugía, según el trastorno.",

    datosInteresantes: [
      "El alimento avanza gracias al peristaltismo.",
      "Puede transportar alimentos incluso estando acostado.",
      "Atraviesa el diafragma antes de llegar al estómago."
    ],

    terminosClave: [
      "Esófago",
      "Peristaltismo",
      "Deglución",
      "Reflujo gastroesofágico",
      "Acalasia"
    ],

    resumen: {
      descripcion:
        "Tubo muscular que comunica la garganta con el estómago.",
      ubicacion:
        "Atraviesa el cuello y el tórax hasta llegar al estómago.",
      funcion:
        "Transporta alimentos y líquidos mediante movimientos musculares.",
      importanciaClinica:
        "Puede verse afectado por reflujo gastroesofágico y esofagitis.",
      datoInteresante:
        "Puede transportar alimentos incluso cuando estamos acostados."
    }
  },

  // ========================================================
  // COLON ASCENDENTE
  // ========================================================

  FJ2566: {
    id: "FJ2566",
    nombre: "Colon ascendente",
    nombreCientifico: "Colon ascendens",
    nombreIngles: "Ascending colon",
    sistema: "Sistema digestivo",
    tipo: "Porción del intestino grueso",
    region: "Abdomen derecho",
    lateralidad: "Derecha",
    fma: "FMA14545",

    descripcion:
      "Segmento del intestino grueso que asciende por el lado derecho del abdomen desde el ciego.",

    ubicacion:
      "Se extiende desde el ciego hasta la flexura cólica derecha, próxima al hígado.",

    forma:
      "Segmento tubular del intestino grueso.",

    partes: [
      "Extremo inferior",
      "Segmento ascendente",
      "Unión con la flexura cólica derecha"
    ],

    funcion:
      "Participa en la absorción de agua y electrolitos y en el transporte del contenido intestinal.",

    funciones: [
      "Absorción de agua",
      "Absorción de electrolitos",
      "Transporte del contenido intestinal",
      "Interacción con la microbiota intestinal"
    ],

    relacionesAnatomicas: [
      "Ciego",
      "Íleon terminal",
      "Flexura cólica derecha",
      "Hígado",
      "Pared abdominal posterior"
    ],

    irrigacion:
      "Recibe sangre principalmente de ramas de la arteria mesentérica superior.",

    drenajeVenoso:
      "Drena hacia tributarias de la vena mesentérica superior.",

    drenajeLinfatico:
      "Drena hacia ganglios relacionados con los vasos ileocólicos y cólicos derechos.",

    inervacion:
      "Recibe fibras autónomas relacionadas con el plexo mesentérico superior.",

    histologia:
      "Su mucosa contiene criptas intestinales con abundantes células caliciformes y carece de vellosidades.",

    desarrolloEmbrionario:
      "Se desarrolla a partir del intestino medio embrionario.",

    importanciaClinica:
      "Puede verse afectado por inflamación, pólipos y cáncer colorrectal.",

    enfermedades: [
      "Colitis",
      "Pólipos del colon",
      "Cáncer colorrectal"
    ],

    sintomasRelacionados: [
      "Dolor abdominal",
      "Cambios del hábito intestinal",
      "Sangrado digestivo",
      "Anemia en determinadas enfermedades"
    ],

    estudiosDiagnosticos: [
      "Colonoscopia",
      "Tomografía computarizada",
      "Biopsia endoscópica"
    ],

    tratamientosGenerales:
      "Pueden incluir medicamentos, seguimiento endoscópico o procedimientos quirúrgicos, según la enfermedad.",

    datosInteresantes: [
      "Es una de las primeras porciones del colon.",
      "La microbiota participa en el procesamiento del contenido intestinal."
    ],

    terminosClave: [
      "Colon ascendente",
      "Intestino grueso",
      "Absorción de agua",
      "Microbiota",
      "Ciego"
    ],

    resumen: {
      descripcion:
        "Parte del intestino grueso que asciende por el lado derecho del abdomen.",
      ubicacion:
        "Desde el ciego hasta una región cercana al hígado.",
      funcion:
        "Absorbe agua y ayuda a transportar el contenido intestinal.",
      importanciaClinica:
        "Puede desarrollar inflamación, pólipos y tumores.",
      datoInteresante:
        "La microbiota participa en el procesamiento de sustancias dentro del colon."
    }
  },

  // ========================================================
  // COLON TRANSVERSO
  // ========================================================

  FJ2572: {
    id: "FJ2572",
    nombre: "Colon transverso",
    nombreCientifico: "Colon transversum",
    nombreIngles: "Transverse colon",
    sistema: "Sistema digestivo",
    tipo: "Porción del intestino grueso",
    region: "Abdomen superior",
    lateralidad: "Medial",
    fma: "FMA14546",

    descripcion:
      "Segmento del intestino grueso que atraviesa el abdomen desde la flexura cólica derecha hasta la izquierda.",

    ubicacion:
      "Se encuentra en el abdomen superior, generalmente por debajo del estómago.",

    forma:
      "Segmento tubular curvo y relativamente móvil.",

    partes: [
      "Extremo derecho",
      "Segmento medio",
      "Extremo izquierdo"
    ],

    funcion:
      "Continúa la absorción de agua y el desplazamiento del contenido intestinal hacia las siguientes porciones del colon.",

    funciones: [
      "Absorción de agua",
      "Transporte del contenido intestinal",
      "Participación en la formación de heces"
    ],

    relacionesAnatomicas: [
      "Estómago",
      "Hígado",
      "Bazo",
      "Colon ascendente",
      "Colon descendente",
      "Mesocolon transverso"
    ],

    irrigacion:
      "Recibe sangre de ramas de las arterias mesentéricas superior e inferior, según el segmento.",

    drenajeVenoso:
      "Drena hacia tributarias de las venas mesentéricas superior e inferior.",

    drenajeLinfatico:
      "Drena hacia ganglios relacionados con los vasos cólicos.",

    inervacion:
      "Recibe fibras autónomas de los plexos mesentéricos superior e inferior, según el segmento.",

    histologia:
      "Presenta mucosa con criptas intestinales y numerosas células productoras de moco.",

    desarrolloEmbrionario:
      "Sus regiones se desarrollan a partir del intestino medio y posterior embrionarios.",

    importanciaClinica:
      "Puede presentar inflamación, obstrucciones y lesiones tumorales.",

    enfermedades: [
      "Colitis",
      "Obstrucción intestinal",
      "Pólipos",
      "Cáncer colorrectal"
    ],

    sintomasRelacionados: [
      "Dolor abdominal",
      "Distensión abdominal",
      "Cambios del hábito intestinal",
      "Sangrado digestivo"
    ],

    estudiosDiagnosticos: [
      "Colonoscopia",
      "Tomografía computarizada",
      "Biopsia endoscópica"
    ],

    tratamientosGenerales:
      "Pueden incluir tratamiento médico, endoscópico o quirúrgico, según la causa.",

    datosInteresantes: [
      "Tiene mayor movilidad que otras porciones del colon.",
      "Su posición puede variar entre personas."
    ],

    terminosClave: [
      "Colon transverso",
      "Intestino grueso",
      "Flexuras cólicas",
      "Mesocolon transverso"
    ],

    resumen: {
      descripcion:
        "Porción del intestino grueso que atraviesa el abdomen de derecha a izquierda.",
      ubicacion:
        "En el abdomen superior, por debajo del estómago.",
      funcion:
        "Continúa la absorción de agua y el transporte intestinal.",
      importanciaClinica:
        "Puede presentar inflamación, obstrucciones y tumores.",
      datoInteresante:
        "Su posición puede variar debido a su movilidad anatómica."
    }
  },

  // ========================================================
  // COLON DESCENDENTE
  // ========================================================

  FJ2567: {
    id: "FJ2567",
    nombre: "Colon descendente",
    nombreCientifico: "Colon descendens",
    nombreIngles: "Descending colon",
    sistema: "Sistema digestivo",
    tipo: "Porción del intestino grueso",
    region: "Abdomen izquierdo",
    lateralidad: "Izquierda",
    fma: "FMA14547",

    descripcion:
      "Segmento del intestino grueso que desciende por el lado izquierdo del abdomen.",

    ubicacion:
      "Se extiende desde la flexura cólica izquierda hasta el colon sigmoide.",

    forma:
      "Segmento tubular del intestino grueso.",

    partes: [
      "Extremo superior",
      "Segmento descendente",
      "Unión con el colon sigmoide"
    ],

    funcion:
      "Transporta y contribuye al almacenamiento temporal del contenido fecal antes de su paso hacia el colon sigmoide.",

    funciones: [
      "Transporte del contenido fecal",
      "Absorción residual de agua",
      "Almacenamiento temporal del contenido intestinal"
    ],

    relacionesAnatomicas: [
      "Flexura cólica izquierda",
      "Colon sigmoide",
      "Pared abdominal posterior"
    ],

    irrigacion:
      "Recibe sangre principalmente de ramas de la arteria mesentérica inferior.",

    drenajeVenoso:
      "Drena hacia tributarias de la vena mesentérica inferior.",

    drenajeLinfatico:
      "Drena hacia ganglios relacionados con los vasos cólicos izquierdos.",

    inervacion:
      "Recibe fibras autónomas relacionadas con el plexo mesentérico inferior y los nervios esplácnicos pélvicos.",

    histologia:
      "Presenta criptas intestinales y abundantes células caliciformes.",

    desarrolloEmbrionario:
      "Se desarrolla a partir del intestino posterior embrionario.",

    importanciaClinica:
      "Puede presentar divertículos, inflamación y lesiones tumorales.",

    enfermedades: [
      "Diverticulosis",
      "Diverticulitis",
      "Colitis",
      "Cáncer colorrectal"
    ],

    sintomasRelacionados: [
      "Dolor abdominal izquierdo",
      "Cambios del hábito intestinal",
      "Distensión abdominal",
      "Sangrado digestivo"
    ],

    estudiosDiagnosticos: [
      "Colonoscopia",
      "Tomografía computarizada",
      "Biopsia endoscópica"
    ],

    tratamientosGenerales:
      "Pueden incluir medidas dietéticas, medicamentos, seguimiento endoscópico o cirugía, según el diagnóstico.",

    datosInteresantes: [
      "Forma parte del recorrido final del intestino grueso.",
      "Continúa hacia el colon sigmoide."
    ],

    terminosClave: [
      "Colon descendente",
      "Colon sigmoide",
      "Intestino grueso",
      "Diverticulosis"
    ],

    resumen: {
      descripcion:
        "Porción del intestino grueso situada en el lado izquierdo del abdomen.",
      ubicacion:
        "Entre la flexura cólica izquierda y el colon sigmoide.",
      funcion:
        "Transporta y almacena temporalmente el contenido fecal.",
      importanciaClinica:
        "Puede presentar divertículos e inflamación.",
      datoInteresante:
        "Conduce el contenido intestinal hacia el colon sigmoide y el recto."
    }
  },

  // ========================================================
  // RECTO
  // ========================================================

  FJ2571: {
    id: "FJ2571",
    nombre: "Recto",
    nombreCientifico: "Rectum",
    nombreIngles: "Rectum",
    sistema: "Sistema digestivo",
    tipo: "Porción terminal del intestino grueso",
    region: "Pelvis",
    lateralidad: "Medial",
    fma: "FMA14544",

    descripcion:
      "Segmento terminal del intestino grueso que comunica el colon sigmoide con el conducto anal.",

    ubicacion:
      "Se encuentra en la pelvis, por delante del sacro.",

    forma:
      "Conducto muscular con una región dilatada denominada ampolla rectal.",

    dimensiones:
      "Su longitud suele ser aproximadamente de 12 a 15 centímetros.",

    partes: [
      "Porción superior",
      "Ampolla rectal",
      "Unión anorrectal"
    ],

    funcion:
      "Almacena temporalmente las heces y participa en la coordinación del proceso de defecación.",

    funciones: [
      "Almacenamiento temporal de heces",
      "Detección de distensión rectal",
      "Participación en el reflejo de defecación"
    ],

    relacionesAnatomicas: [
      "Colon sigmoide",
      "Conducto anal",
      "Sacro",
      "Órganos pélvicos",
      "Suelo pélvico"
    ],

    irrigacion:
      "Recibe sangre de las arterias rectales superior, media e inferior, con variaciones individuales.",

    drenajeVenoso:
      "Su drenaje venoso se relaciona con el sistema porta y el sistema venoso sistémico.",

    drenajeLinfatico:
      "El drenaje linfático varía según el nivel anatómico del recto.",

    inervacion:
      "Recibe inervación autónoma de los plexos hipogástricos y fibras relacionadas con la función pélvica.",

    histologia:
      "Su mucosa presenta criptas intestinales y células productoras de moco.",

    desarrolloEmbrionario:
      "Se desarrolla principalmente a partir del intestino posterior embrionario.",

    importanciaClinica:
      "Es importante en el diagnóstico del cáncer rectal y de los trastornos de evacuación.",

    enfermedades: [
      "Cáncer rectal",
      "Proctitis",
      "Trastornos de la evacuación"
    ],

    sintomasRelacionados: [
      "Sangrado rectal",
      "Cambios del hábito intestinal",
      "Sensación de evacuación incompleta",
      "Dolor rectal"
    ],

    estudiosDiagnosticos: [
      "Exploración rectal",
      "Rectoscopia",
      "Colonoscopia",
      "Resonancia magnética pélvica"
    ],

    tratamientosGenerales:
      "Pueden incluir medicamentos, rehabilitación del suelo pélvico, procedimientos endoscópicos o cirugía, según el diagnóstico.",

    datosInteresantes: [
      "La distensión rectal contribuye al deseo de evacuar.",
      "Su funcionamiento se coordina con los músculos del suelo pélvico."
    ],

    terminosClave: [
      "Recto",
      "Ampolla rectal",
      "Defecación",
      "Suelo pélvico",
      "Cáncer rectal"
    ],

    resumen: {
      descripcion:
        "Parte final del intestino grueso, situada antes del conducto anal.",
      ubicacion:
        "En la pelvis, por delante del sacro.",
      funcion:
        "Almacena temporalmente las heces antes de su eliminación.",
      importanciaClinica:
        "Es importante en el diagnóstico del cáncer rectal.",
      datoInteresante:
        "Su distensión contribuye a generar la sensación de necesidad de evacuar."
    }
  },

  // ========================================================
  // APÉNDICE VERMIFORME
  // ========================================================

  FJ2565: {
    id: "FJ2565",
    nombre: "Apéndice vermiforme",
    nombreCientifico: "Appendix vermiformis",
    nombreIngles: "Vermiform appendix",
    sistema: "Sistema digestivo",
    tipo: "Estructura tubular intestinal",
    region: "Abdomen inferior derecho",
    lateralidad: "Derecha",
    fma: "FMA14542",

    descripcion:
      "Pequeña prolongación tubular del ciego que contiene abundante tejido linfoide y participa en funciones relacionadas con la inmunidad intestinal.",

    ubicacion:
      "Se origina en el ciego, generalmente en la región inferior derecha del abdomen. Su posición exacta puede variar.",

    forma:
      "Estructura tubular estrecha y alargada.",

    dimensiones:
      "Su longitud es variable y suele encontrarse alrededor de varios centímetros.",

    partes: [
      "Base apendicular",
      "Cuerpo",
      "Extremo distal"
    ],

    funcion:
      "Participa en funciones inmunitarias intestinales, aunque no es indispensable para la vida.",

    funciones: [
      "Participación en la inmunidad intestinal",
      "Interacción con la microbiota intestinal"
    ],

    relacionesAnatomicas: [
      "Ciego",
      "Íleon terminal",
      "Mesoapéndice"
    ],

    irrigacion:
      "Recibe sangre principalmente de la arteria apendicular, generalmente rama de la arteria ileocólica.",

    drenajeVenoso:
      "Su drenaje venoso se dirige hacia el sistema mesentérico superior.",

    drenajeLinfatico:
      "Drena hacia ganglios relacionados con los vasos ileocólicos.",

    inervacion:
      "Recibe fibras autónomas relacionadas con el plexo mesentérico superior.",

    histologia:
      "Su pared presenta mucosa intestinal y abundantes agregados de tejido linfoide.",

    desarrolloEmbrionario:
      "Se desarrolla a partir de una prolongación del ciego durante la formación del intestino medio.",

    importanciaClinica:
      "Su inflamación produce apendicitis, una enfermedad que puede requerir tratamiento urgente.",

    enfermedades: [
      "Apendicitis aguda",
      "Tumores apendiculares"
    ],

    sintomasRelacionados: [
      "Dolor abdominal",
      "Dolor en la región inferior derecha",
      "Náuseas",
      "Vómitos",
      "Fiebre"
    ],

    estudiosDiagnosticos: [
      "Exploración clínica",
      "Ecografía abdominal",
      "Tomografía computarizada",
      "Análisis de sangre"
    ],

    tratamientosGenerales:
      "Dependen del cuadro clínico y pueden incluir antibióticos, vigilancia especializada o cirugía.",

    datosInteresantes: [
      "Su posición anatómica puede variar entre personas.",
      "Contiene tejido linfoide relacionado con la respuesta inmunitaria.",
      "Su inflamación puede producir dolor abdominal intenso."
    ],

    terminosClave: [
      "Apéndice vermiforme",
      "Ciego",
      "Apendicitis",
      "Tejido linfoide",
      "Mesoapéndice"
    ],

    resumen: {
      descripcion:
        "Pequeña prolongación del intestino grueso que contiene tejido inmunitario.",
      ubicacion:
        "Unido al ciego, generalmente en el abdomen inferior derecho.",
      funcion:
        "Participa en la actividad inmunitaria intestinal.",
      importanciaClinica:
        "Su inflamación causa apendicitis y puede requerir cirugía urgente.",
      datoInteresante:
        "Su posición varía entre personas y puede modificar los síntomas de la apendicitis."
    }
  },

  // ========================================================
  // FASE 4 — SISTEMA RESPIRATORIO
  // ========================================================

  // ========================================================
  // TRÁQUEA
  // ========================================================

  FJ2541: {
    id: "FJ2541",
    nombre: "Tráquea",
    nombreCientifico: "Trachea",
    nombreIngles: "Trachea",
    sistema: "Sistema respiratorio",
    tipo: "Conducto respiratorio",
    region: "Cuello y tórax superior",
    lateralidad: "Medial",
    fma: "FMA7394",

    descripcion:
      "Conducto fibrocartilaginoso que conecta la laringe con los bronquios principales y permite el paso del aire hacia los pulmones.",

    ubicacion:
      "Se extiende desde el borde inferior de la laringe, aproximadamente a nivel de C6, hasta la bifurcación traqueal cercana a T4-T5.",

    forma:
      "Tubo flexible sostenido por anillos de cartílago hialino incompletos posteriormente.",

    dimensiones:
      "En adultos suele medir aproximadamente entre 10 y 12 centímetros de longitud, con variaciones individuales.",

    partes: [
      "Porción cervical",
      "Porción torácica",
      "Anillos cartilaginosos",
      "Pared membranosa posterior",
      "Carina traqueal"
    ],

    funcion:
      "Conducir el aire hacia los bronquios y contribuir a su acondicionamiento y limpieza mediante el transporte mucociliar.",

    funciones: [
      "Conducción del aire",
      "Humidificación del aire inspirado",
      "Calentamiento del aire",
      "Eliminación de partículas mediante el sistema mucociliar",
      "Participación en el reflejo de la tos"
    ],

    relacionesAnatomicas: [
      "Laringe",
      "Esófago",
      "Glándula tiroides",
      "Bronquios principales",
      "Grandes vasos torácicos"
    ],

    irrigacion:
      "Recibe ramas arteriales principalmente de las arterias tiroideas inferiores y arterias bronquiales, según la región.",

    drenajeVenoso:
      "Su drenaje venoso se dirige hacia venas tiroideas y bronquiales regionales.",

    drenajeLinfatico:
      "Drena hacia ganglios cervicales profundos, paratraqueales y traqueobronquiales.",

    inervacion:
      "Recibe fibras autónomas procedentes del nervio vago y del sistema simpático.",

    histologia:
      "Está revestida principalmente por epitelio respiratorio seudoestratificado cilíndrico ciliado, con células caliciformes.",

    tiposCelulares: [
      "Células ciliadas",
      "Células caliciformes",
      "Células basales",
      "Células neuroendocrinas",
      "Células glandulares"
    ],

    desarrolloEmbrionario:
      "Se desarrolla a partir del divertículo respiratorio del intestino anterior embrionario.",

    importanciaClinica:
      "Puede presentar obstrucciones, estenosis, inflamación o lesiones que comprometan el paso del aire.",

    enfermedades: [
      "Traqueítis",
      "Estenosis traqueal",
      "Traqueomalacia",
      "Obstrucción traqueal",
      "Tumores traqueales"
    ],

    sintomasRelacionados: [
      "Dificultad respiratoria",
      "Tos",
      "Estridor",
      "Ruidos respiratorios anormales"
    ],

    estudiosDiagnosticos: [
      "Exploración clínica",
      "Radiografía de tórax",
      "Tomografía computarizada",
      "Broncoscopia"
    ],

    tratamientosGenerales:
      "Dependen de la causa y pueden incluir medicamentos, soporte respiratorio, procedimientos endoscópicos o cirugía.",

    datosInteresantes: [
      "Sus anillos cartilaginosos tienen forma aproximada de C.",
      "La pared posterior permite cierta adaptación durante la deglución.",
      "Se divide en los dos bronquios principales."
    ],

    terminosClave: [
      "Tráquea",
      "Carina",
      "Cartílago traqueal",
      "Epitelio respiratorio",
      "Transporte mucociliar"
    ],

    resumen: {
      descripcion:
        "Conducto que transporta el aire desde la laringe hacia los bronquios.",
      ubicacion:
        "En el cuello y la parte superior del tórax, delante del esófago.",
      funcion:
        "Conduce, humidifica y ayuda a limpiar el aire inspirado.",
      importanciaClinica:
        "Su obstrucción puede comprometer gravemente la respiración.",
      datoInteresante:
        "Sus anillos cartilaginosos tienen forma de C."
    }
  },

  // ========================================================
  // BRONQUIO PRINCIPAL IZQUIERDO
  // ========================================================

  FJ2450: {
    id: "FJ2450",
    nombre: "Bronquio principal izquierdo",
    nombreCientifico: "Bronchus principalis sinister",
    nombreIngles: "Left main bronchus",
    sistema: "Sistema respiratorio",
    tipo: "Conducto respiratorio",
    region: "Tórax",
    lateralidad: "Izquierda",
    fma: "FMA7396",

    descripcion:
      "Rama izquierda de la bifurcación traqueal que conduce aire hacia el pulmón izquierdo.",

    ubicacion:
      "Se origina en la carina traqueal y se dirige hacia el hilio del pulmón izquierdo.",

    forma:
      "Conducto tubular que suele ser más largo, estrecho y horizontal que el bronquio principal derecho.",

    partes: [
      "Origen traqueal",
      "Segmento principal",
      "Región de ramificación lobar"
    ],

    funcion:
      "Conducir aire hacia el pulmón izquierdo y distribuirlo hacia sus bronquios lobares.",

    funciones: [
      "Conducción del aire",
      "Distribución hacia los lóbulos pulmonares izquierdos",
      "Participación en la limpieza mucociliar"
    ],

    relacionesAnatomicas: [
      "Tráquea",
      "Carina traqueal",
      "Pulmón izquierdo",
      "Arteria pulmonar izquierda",
      "Vasos pulmonares"
    ],

    irrigacion:
      "Recibe sangre de ramas de la circulación bronquial.",

    drenajeVenoso:
      "Drena mediante venas bronquiales y conexiones venosas regionales.",

    drenajeLinfatico:
      "Drena hacia ganglios broncopulmonares y traqueobronquiales.",

    inervacion:
      "Recibe fibras autónomas de los plexos pulmonares.",

    histologia:
      "Su pared contiene epitelio respiratorio, músculo liso, glándulas y cartílago.",

    desarrolloEmbrionario:
      "Se forma durante la ramificación del divertículo respiratorio embrionario.",

    importanciaClinica:
      "Puede afectarse por inflamación, obstrucciones, cuerpos extraños o tumores.",

    enfermedades: [
      "Bronquitis",
      "Obstrucción bronquial",
      "Estenosis bronquial",
      "Tumores bronquiales"
    ],

    sintomasRelacionados: [
      "Tos",
      "Dificultad respiratoria",
      "Sibilancias",
      "Infecciones respiratorias recurrentes"
    ],

    estudiosDiagnosticos: [
      "Radiografía de tórax",
      "Tomografía computarizada",
      "Broncoscopia"
    ],

    tratamientosGenerales:
      "Dependen de la causa y pueden incluir medicamentos inhalados, tratamiento de infecciones o procedimientos broncoscópicos.",

    datosInteresantes: [
      "Generalmente es más largo que el bronquio principal derecho.",
      "Su trayecto suele ser más horizontal.",
      "Conduce aire hacia los dos lóbulos del pulmón izquierdo."
    ],

    terminosClave: [
      "Bronquio izquierdo",
      "Hilio pulmonar",
      "Carina",
      "Bronquios lobares"
    ],

    resumen: {
      descripcion:
        "Conducto que lleva aire desde la tráquea al pulmón izquierdo.",
      ubicacion:
        "En el tórax, entre la carina traqueal y el pulmón izquierdo.",
      funcion:
        "Distribuye el aire hacia los bronquios del pulmón izquierdo.",
      importanciaClinica:
        "Puede obstruirse o inflamarse y dificultar la ventilación pulmonar.",
      datoInteresante:
        "Suele ser más largo y horizontal que el bronquio derecho."
    }
  },

  // ========================================================
  // BRONQUIO PRINCIPAL DERECHO
  // ========================================================

  FJ2539: {
    id: "FJ2539",
    nombre: "Bronquio principal derecho",
    nombreCientifico: "Bronchus principalis dexter",
    nombreIngles: "Right main bronchus proper",
    sistema: "Sistema respiratorio",
    tipo: "Conducto respiratorio",
    region: "Tórax",
    lateralidad: "Derecha",
    fma: "FMA68418",

    descripcion:
      "Porción del bronquio principal derecho que conduce aire hacia las ramificaciones bronquiales del pulmón derecho. El modelo corresponde específicamente al bronquio principal derecho propiamente dicho.",

    ubicacion:
      "Se encuentra en el tórax derecho, en continuidad con la vía aérea principal y próximo al hilio pulmonar derecho.",

    forma:
      "Conducto tubular de calibre relativamente amplio.",

    partes: [
      "Segmento bronquial principal",
      "Pared cartilaginosa",
      "Mucosa respiratoria"
    ],

    funcion:
      "Conducir aire hacia las ramificaciones bronquiales derechas.",

    funciones: [
      "Conducción del aire",
      "Distribución del flujo respiratorio",
      "Participación en la limpieza mucociliar"
    ],

    relacionesAnatomicas: [
      "Tráquea",
      "Bronquios lobares derechos",
      "Pulmón derecho",
      "Vasos pulmonares derechos"
    ],

    irrigacion:
      "Recibe sangre de ramas arteriales bronquiales.",

    drenajeVenoso:
      "Drena mediante venas bronquiales y conexiones venosas regionales.",

    drenajeLinfatico:
      "Drena hacia ganglios broncopulmonares y traqueobronquiales.",

    inervacion:
      "Recibe fibras autónomas de los plexos pulmonares.",

    histologia:
      "Presenta epitelio respiratorio, músculo liso, glándulas y estructuras cartilaginosas.",

    desarrolloEmbrionario:
      "Se desarrolla mediante ramificaciones sucesivas del árbol respiratorio embrionario.",

    importanciaClinica:
      "Las obstrucciones bronquiales pueden comprometer la ventilación de regiones pulmonares derechas.",

    enfermedades: [
      "Bronquitis",
      "Obstrucción bronquial",
      "Estenosis bronquial",
      "Tumores bronquiales"
    ],

    sintomasRelacionados: [
      "Tos",
      "Dificultad respiratoria",
      "Sibilancias",
      "Infecciones respiratorias"
    ],

    estudiosDiagnosticos: [
      "Radiografía de tórax",
      "Tomografía computarizada",
      "Broncoscopia"
    ],

    tratamientosGenerales:
      "Dependen de la enfermedad y pueden incluir medicamentos, fisioterapia respiratoria o procedimientos especializados.",

    datosInteresantes: [
      "El bronquio principal derecho suele ser más corto, ancho y vertical que el izquierdo.",
      "Los cuerpos extraños aspirados tienden a dirigirse con mayor frecuencia hacia el árbol bronquial derecho.",
      "Este modelo representa una porción anatómica específica, no todo el pulmón derecho."
    ],

    terminosClave: [
      "Bronquio derecho",
      "Árbol bronquial",
      "Carina",
      "Ventilación pulmonar"
    ],

    resumen: {
      descripcion:
        "Porción del conducto principal que distribuye aire hacia el pulmón derecho.",
      ubicacion:
        "En el tórax derecho, próximo al hilio pulmonar.",
      funcion:
        "Conduce aire hacia las ramificaciones bronquiales derechas.",
      importanciaClinica:
        "Puede presentar obstrucciones que dificultan la ventilación.",
      datoInteresante:
        "El árbol bronquial derecho recibe cuerpos extraños aspirados con mayor frecuencia."
    }
  },

  // ========================================================
  // EPIGLOTIS
  // ========================================================

  FJ2770: {
    id: "FJ2770",
    nombre: "Epiglotis",
    nombreCientifico: "Epiglottis",
    nombreIngles: "Epiglottis",
    sistema: "Sistema respiratorio",
    tipo: "Estructura cartilaginosa laríngea",
    region: "Cuello",
    lateralidad: "Medial",
    fma: "FMA55130",

    descripcion:
      "Estructura de cartílago elástico situada en la entrada de la laringe que contribuye a proteger la vía aérea durante la deglución.",

    ubicacion:
      "Se encuentra detrás de la base de la lengua y por encima de la entrada laríngea.",

    forma:
      "Lámina flexible con forma aproximada de hoja.",

    partes: [
      "Cara lingual",
      "Cara laríngea",
      "Borde libre",
      "Pecíolo epiglótico"
    ],

    funcion:
      "Contribuir a proteger la entrada laríngea durante la deglución y ayudar a dirigir los alimentos hacia el esófago.",

    funciones: [
      "Protección de la vía aérea",
      "Participación en la deglución",
      "Contribución al cierre de la entrada laríngea"
    ],

    relacionesAnatomicas: [
      "Base de la lengua",
      "Laringe",
      "Hueso hioides",
      "Faringe"
    ],

    irrigacion:
      "Recibe sangre de ramas arteriales relacionadas con la irrigación laríngea.",

    drenajeVenoso:
      "Drena hacia venas regionales de la laringe.",

    drenajeLinfatico:
      "Drena hacia ganglios cervicales profundos.",

    inervacion:
      "La sensibilidad de su región laríngea depende principalmente del nervio laríngeo superior, rama del nervio vago.",

    histologia:
      "Contiene cartílago elástico y está revestida por epitelios que varían según la superficie anatómica.",

    desarrolloEmbrionario:
      "Se desarrolla como parte de las estructuras laríngeas embrionarias.",

    importanciaClinica:
      "La inflamación aguda de la epiglotis puede comprometer rápidamente la vía aérea y constituye una urgencia médica.",

    enfermedades: [
      "Epiglotitis",
      "Lesiones traumáticas",
      "Alteraciones de la deglución"
    ],

    sintomasRelacionados: [
      "Dolor intenso de garganta",
      "Dificultad para tragar",
      "Fiebre",
      "Estridor",
      "Dificultad respiratoria"
    ],

    estudiosDiagnosticos: [
      "Exploración clínica especializada",
      "Laringoscopia cuando sea segura",
      "Estudios de imagen según indicación"
    ],

    tratamientosGenerales:
      "En situaciones de compromiso respiratorio, el manejo prioritario es asegurar la vía aérea. El tratamiento específico depende de la causa.",

    datosInteresantes: [
      "Está formada principalmente por cartílago elástico.",
      "Participa en la protección de la vía aérea durante la deglución.",
      "La protección de la vía aérea depende también de otros movimientos coordinados de la laringe."
    ],

    terminosClave: [
      "Epiglotis",
      "Laringe",
      "Deglución",
      "Epiglotitis",
      "Cartílago elástico"
    ],

    resumen: {
      descripcion:
        "Estructura flexible que ayuda a proteger la entrada de la laringe.",
      ubicacion:
        "Detrás de la lengua y encima de la entrada laríngea.",
      funcion:
        "Contribuye a evitar que alimentos y líquidos entren en la vía aérea.",
      importanciaClinica:
        "Su inflamación puede causar una obstrucción respiratoria grave.",
      datoInteresante:
        "Está formada principalmente por cartílago elástico."
    }
  },

  // ========================================================
  // DIAFRAGMA
  // ========================================================

  FJ3131: {
    id: "FJ3131",
    nombre: "Diafragma",
    nombreCientifico: "Diaphragma",
    nombreIngles: "Diaphragm",
    sistema: "Sistema respiratorio y muscular",
    tipo: "Músculo esquelético",
    region: "Límite entre tórax y abdomen",
    lateralidad: "Medial",
    fma: "FMA13295",

    descripcion:
      "Músculo ancho con forma de cúpula que separa las cavidades torácica y abdominal y constituye el principal músculo de la inspiración tranquila.",

    ubicacion:
      "Se sitúa debajo de los pulmones y del corazón, formando el suelo de la cavidad torácica.",

    forma:
      "Músculo de doble cúpula con un tendón central.",

    partes: [
      "Porción esternal",
      "Porción costal",
      "Porción lumbar",
      "Tendón central",
      "Cúpula derecha",
      "Cúpula izquierda"
    ],

    funcion:
      "Al contraerse desciende y aumenta el volumen de la cavidad torácica, facilitando la entrada de aire a los pulmones.",

    funciones: [
      "Inspiración",
      "Aumento del volumen torácico",
      "Separación de las cavidades torácica y abdominal",
      "Participación en la tos",
      "Participación en maniobras de aumento de presión abdominal"
    ],

    relacionesAnatomicas: [
      "Pulmones",
      "Corazón",
      "Pleura",
      "Hígado",
      "Estómago",
      "Bazo",
      "Esófago",
      "Aorta",
      "Vena cava inferior"
    ],

    irrigacion:
      "Recibe sangre de arterias frénicas superiores e inferiores, musculofrénicas y pericardiofrénicas.",

    drenajeVenoso:
      "Su drenaje venoso se realiza por venas correspondientes a sus territorios arteriales.",

    drenajeLinfatico:
      "Drena hacia grupos ganglionares torácicos y abdominales relacionados con el diafragma.",

    inervacion:
      "Su inervación motora procede principalmente de los nervios frénicos, originados en los segmentos cervicales C3-C5.",

    histologia:
      "Está compuesto por fibras musculares esqueléticas estriadas organizadas alrededor de un tendón central.",

    tiposCelulares: [
      "Fibras musculares esqueléticas",
      "Fibroblastos",
      "Células endoteliales",
      "Células satélite musculares"
    ],

    desarrolloEmbrionario:
      "Se forma a partir de varias estructuras embrionarias, incluido el septum transversum, las membranas pleuroperitoneales y componentes musculares de la pared corporal.",

    importanciaClinica:
      "Puede verse afectado por parálisis frénica, hernias diafragmáticas y alteraciones de la mecánica respiratoria.",

    enfermedades: [
      "Parálisis diafragmática",
      "Hernia diafragmática",
      "Eventración diafragmática",
      "Disfunción diafragmática"
    ],

    sintomasRelacionados: [
      "Dificultad respiratoria",
      "Disnea al acostarse",
      "Reducción de la capacidad ventilatoria",
      "Fatiga respiratoria"
    ],

    estudiosDiagnosticos: [
      "Radiografía de tórax",
      "Ecografía diafragmática",
      "Pruebas de función respiratoria",
      "Estudios de movimiento diafragmático"
    ],

    tratamientosGenerales:
      "Dependen de la causa y pueden incluir rehabilitación respiratoria, soporte ventilatorio o intervenciones quirúrgicas seleccionadas.",

    datosInteresantes: [
      "Es el principal músculo de la inspiración tranquila.",
      "Su contracción aumenta el volumen de la cavidad torácica.",
      "Los nervios frénicos se originan principalmente en C3-C5.",
      "Separa el tórax del abdomen."
    ],

    terminosClave: [
      "Diafragma",
      "Inspiración",
      "Nervio frénico",
      "Tendón central",
      "Mecánica respiratoria"
    ],

    resumen: {
      descripcion:
        "Principal músculo de la respiración, situado debajo de los pulmones.",
      ubicacion:
        "Entre el tórax y el abdomen.",
      funcion:
        "Al contraerse aumenta el volumen torácico y facilita la inspiración.",
      importanciaClinica:
        "Su parálisis puede reducir la capacidad respiratoria.",
      datoInteresante:
        "Sus nervios motores proceden principalmente de C3-C5."
    }
  }

};

// ==========================================================
// UTILIDADES DE CONSULTA
// ==========================================================

export function getAnatomyInfo(id) {
  return ANATOMY_INFO[id] || null;
}

export function getAllAnatomyInfo() {
  return Object.values(ANATOMY_INFO);
}

export function getAnatomyBySystem(system) {
  return Object.values(ANATOMY_INFO).filter(
    (item) => item.sistema === system
  );
}

export function searchAnatomy(query) {
  const normalizedQuery = String(query || "")
    .trim()
    .toLowerCase();

  if (!normalizedQuery) {
    return getAllAnatomyInfo();
  }

  return Object.values(ANATOMY_INFO).filter((item) => {
    const searchableText = [
      item.id,
      item.nombre,
      item.nombreCientifico,
      item.nombreIngles,
      item.sistema,
      item.tipo,
      item.region,
      item.descripcion,
      ...(item.terminosClave || [])
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export default ANATOMY_INFO;