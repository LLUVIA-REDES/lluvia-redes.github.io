/* ==========================================================
   LLUVIA REDES · script.js
   1) DATOS: edita aquí para agregar publicaciones, recursos y frases.
   2) FUNCIONES: no necesitas tocarlas.
   ========================================================== */

/* ---------- 1) DATOS ---------- */
// Publicaciones y materiales introductorios de informática y tecnología.
// Los textos son resúmenes propios, listos para que los amplíes.

// Categorías: id -> nombre, símbolo y tono (HSL) de la imagen ilustrativa.
const CATS = {
  web:   { label: 'HTML, CSS y JavaScript',     glyph: '</>', hue: 200 },
  php:   { label: 'PHP y MySQL',                glyph: '<?>', hue: 250 },
  sql:   { label: 'Bases de datos SQL',         glyph: 'SQL', hue: 170 },
  apps:  { label: 'Desarrollo de aplicaciones', glyph: '{ }', hue: 280 },
  test:  { label: 'Testing y automatización',   glyph: '✓✓',  hue: 140 },
  tools: { label: 'Herramientas informáticas',  glyph: '⚙',   hue: 40 },
  redes: { label: 'Redes y sistemas',           glyph: '⇄',   hue: 320 }
};

// PARA AGREGAR UNA PUBLICACIÓN: copia un bloque, cambia los datos y guarda.
// group: 'programacion' o 'tecnologia' (lo usa el menú). cat: una clave de CATS.
const POSTS = [
  { title: 'Programación orientada a objetos: clases, herencia y polimorfismo', cat: 'apps', group: 'programacion',
    desc: 'Piensa en objetos, no solo en instrucciones.',
    body: 'Una clase describe atributos y métodos; un objeto es una copia concreta. La herencia reutiliza código, el polimorfismo permite que un mismo método se comporte distinto y las interfaces fijan reglas comunes. Dibuja tus clases con UML antes de programarlas.' },
  { title: 'Arreglos, cadenas y programación modular', cat: 'apps', group: 'programacion',
    desc: 'Los cimientos de Programación I.',
    body: 'Los arreglos guardan varios datos juntos (vectores y matrices), las cadenas permiten trabajar con texto y los módulos dividen un programa en procedimientos y funciones. Dividir un problema grande en partes pequeñas es la mejor técnica para no perderse.' },
  { title: 'Estructuras de datos: pilas, colas y listas enlazadas', cat: 'apps', group: 'programacion',
    desc: 'Organizar la información para usarla mejor.',
    body: 'Una pila funciona como un montón de platos (último en entrar, primero en salir) y una cola como la fila del banco (primero en entrar, primero en salir). Las listas enlazadas conectan nodos y permiten insertar o borrar sin mover todo el resto.' },
  { title: 'Recursividad y árboles binarios', cat: 'apps', group: 'programacion',
    desc: 'Funciones que se llaman a sí mismas.',
    body: 'Una función recursiva resuelve un problema reduciéndolo a otro más pequeño, como el factorial o la secuencia de Fibonacci. Los árboles binarios se recorren en preorden, en orden y postorden, y se usan para buscar datos rápidamente.' },
  { title: 'Gestión de proyectos de software: tiempo, costos y calidad', cat: 'test', group: 'tecnologia',
    desc: 'Cómo llevar un proyecto a buen término.',
    body: 'Un proyecto se planifica con alcance, cronograma, costos, riesgos y equipo. La gestión de la calidad vigila que el producto cumpla lo prometido, y la verificación y validación comprueban que se construyó bien y que sirve de verdad.' },
  { title: 'Servidores en red: DHCP, DNS, Web y FTP', cat: 'redes', group: 'tecnologia',
    desc: 'Los servicios que sostienen una red.',
    body: 'DHCP reparte direcciones IP, DNS traduce nombres en direcciones, el servidor web entrega páginas y FTP transfiere archivos. Para practicar puedes montar un servidor local con WampServer o XAMPP.' },
  { title: 'Seguridad y auditoría informática', cat: 'redes', group: 'tecnologia',
    desc: 'Proteger la infraestructura y la información.',
    body: 'La seguridad informática protege los equipos y los datos frente a amenazas. Se empieza con el análisis de riesgos y las reglas básicas (copias de respaldo, contraseñas, actualizaciones). La auditoría evalúa si todo eso se cumple y emite un informe.' },
  { title: 'Bases de datos en tiempo real y en la nube', cat: 'sql', group: 'programacion',
    desc: 'Datos que se actualizan al instante y viven en internet.',
    body: 'Una base de datos en tiempo real, como Firebase, avisa a todos los usuarios apenas cambia un dato. En la nube se elige un servicio según el tamaño de los datos, la seguridad, la ubicación del almacenamiento y la facilidad de crecer.' },
  { title: 'Internet de las cosas (IoT): objetos conectados', cat: 'tools', group: 'tecnologia',
    desc: 'Sensores y dispositivos que hablan con internet.',
    body: 'IoT conecta sensores y actuadores a plataformas en la nube para monitorear y controlar cosas a distancia, desde el riego de una planta hasta una alarma. Siempre piensa en la seguridad de cada dispositivo conectado.' },
  { title: 'HTML, CSS y JavaScript: la base de toda página web', cat: 'web', group: 'programacion',
    desc: 'Estructura, estilo y comportamiento, paso a paso.',
    body: 'HTML organiza el contenido con etiquetas (títulos, imágenes, tablas y formularios). CSS le da forma: cajas, bordes, posicionamiento, Flexbox y Grid. JavaScript lo vuelve interactivo con variables, funciones, eventos y el DOM. Un buen ejercicio: crea una página con un botón y cambia una sola cosa a la vez.' },
  { title: 'Diseño web responsivo: que se vea bien en el celular', cat: 'web', group: 'programacion',
    desc: 'Menús, formularios, modales y rejillas que se adaptan.',
    body: 'Un sitio responsivo se acomoda a cualquier pantalla. Empieza pensando en el celular, usa unidades relativas, rejillas flexibles y un menú desplegable. Prueba tu página en varios navegadores y tamaños antes de publicarla.' },
  { title: 'Publica tu sitio: hosting gratuito o de pago', cat: 'tools', group: 'tecnologia',
    desc: 'Dónde alojar tu página y cómo subir los archivos.',
    body: 'Para páginas estáticas (HTML, CSS y JS) hay alojamiento gratuito suficiente. Si necesitas PHP y MySQL, normalmente se usa un hosting de pago. Los archivos se suben por el panel del servicio, por FTP o por SSH. Antes de publicar, revisa que no haya contraseñas ni datos privados en tu código.' },
  { title: 'PHP y MySQL: conexión segura con PDO', cat: 'php', group: 'programacion',
    desc: 'Conectar tu aplicación a la base de datos sin riesgos.',
    body: 'PDO permite usar consultas preparadas, que evitan la inyección SQL. Guarda los datos de conexión en un archivo aparte, usa manejo de excepciones y nunca muestres errores técnicos al usuario.' },
  { title: 'CRUD y patrón MVC: ordena tu aplicación', cat: 'php', group: 'programacion',
    desc: 'Crear, leer, actualizar y borrar, con el código bien separado.',
    body: 'El patrón Modelo-Vista-Controlador separa los datos, la pantalla y la lógica. Así es más fácil mantener un CRUD, agregar sesiones, autenticación y reportes. Los frameworks como Laravel ya traen esta estructura.' },
  { title: 'Seguridad web: inyección SQL, XSS y fuerza bruta', cat: 'tools', group: 'tecnologia',
    desc: 'Los ataques más comunes y cómo defenderte.',
    body: 'Usa consultas preparadas contra la inyección SQL, escapa lo que muestras para frenar el XSS, limita los intentos de inicio de sesión y guarda las contraseñas con hash. La seguridad se piensa desde el inicio del proyecto, no al final.' },
  { title: 'Del diagrama E-R a las tablas', cat: 'sql', group: 'programacion',
    desc: 'Convierte entidades y relaciones en un esquema real.',
    body: 'Identifica las entidades, sus atributos y claves, y dibuja las relaciones. Cada entidad pasa a ser una tabla y las relaciones se resuelven con claves foráneas. Un buen diseño inicial ahorra muchos problemas después.' },
  { title: 'Normalización: 1FN, 2FN y 3FN con ejemplos', cat: 'sql', group: 'programacion',
    desc: 'Evita datos repetidos y errores al actualizar.',
    body: 'La primera forma normal pide valores atómicos; la segunda elimina dependencias parciales de la clave; la tercera, dependencias entre columnas que no son clave. Normalizar reduce la repetición y mantiene los datos coherentes.' },
  { title: 'SQL esencial: DDL y DML', cat: 'sql', group: 'programacion',
    desc: 'Crear estructuras y consultar datos con confianza.',
    body: 'El lenguaje de definición (CREATE, ALTER) arma las tablas; el de manipulación (INSERT, UPDATE, DELETE, SELECT) trabaja con los datos. Después vienen las funciones de agregación, los JOIN, las subconsultas y las vistas.' },
  { title: 'NoSQL: JSON, MongoDB y Firebase', cat: 'sql', group: 'programacion',
    desc: 'Cuándo conviene salir del modelo relacional.',
    body: 'Las bases NoSQL guardan documentos en formato JSON y escalan con facilidad. MongoDB y Firebase son dos opciones populares, esta última con datos en tiempo real. Elige según el tipo de datos, no por moda.' },
  { title: 'Apps Android: pantallas, listas e Intents', cat: 'apps', group: 'programacion',
    desc: 'Los bloques básicos de una aplicación móvil.',
    body: 'Una app Android combina interfaces (Views y ViewGroups), listas con RecyclerView, navegación con Intents y almacenamiento local con SharedPreferences o SQLite. Empieza con una lista de elementos y ve añadiendo funciones.' },
  { title: 'Flutter y Dart: una app para varios sistemas', cat: 'apps', group: 'programacion',
    desc: 'Desarrollo multiplataforma con widgets.',
    body: 'Con Dart y Flutter escribes una sola aplicación que funciona en Android y iOS. Todo se arma con widgets, estáticos o dinámicos, y se pueden consumir servicios REST para traer datos de internet.' },
  { title: 'Planificar software: UML, RUP y SCRUM', cat: 'apps', group: 'programacion',
    desc: 'Cómo organizar un proyecto antes y durante el código.',
    body: 'UML sirve para dibujar clases, casos de uso y secuencias. RUP ordena el trabajo en fases y SCRUM lo divide en sprints cortos con revisión al final. Elegir una metodología ayuda a entregar mejor y a trabajar en equipo.' },
  { title: 'Pruebas de software: caja blanca y caja negra', cat: 'test', group: 'tecnologia',
    desc: 'Dos formas de comprobar que un programa funciona.',
    body: 'En las pruebas de caja blanca revisas la estructura interna del código; en las de caja negra solo importa que las entradas produzcan las salidas esperadas. Se complementan y se planifican desde el diseño.' },
  { title: 'Automatizar pruebas: unidad, integración y regresión', cat: 'test', group: 'tecnologia',
    desc: 'Que la máquina repita las pruebas por ti.',
    body: 'Las pruebas de unidad verifican piezas pequeñas, las de integración revisan que trabajen juntas y las de regresión comprueban que un cambio no rompa lo anterior. Existen herramientas para automatizarlas en aplicaciones web, móviles y APIs.' },
  { title: 'Redes: el modelo OSI y TCP/IP', cat: 'redes', group: 'tecnologia',
    desc: 'Las capas que hacen posible internet.',
    body: 'OSI describe siete capas, de la física a la aplicación; TCP/IP las resume en cuatro. Conocerlas ayuda a diagnosticar fallas: no es lo mismo un cable dañado que un servicio DNS que no responde.' },
  { title: 'Direccionamiento IP y subredes sin miedo', cat: 'redes', group: 'tecnologia',
    desc: 'Direcciones, máscaras y cómo dividir una red.',
    body: 'Una dirección IP tiene parte de red y parte de equipo, y la máscara indica dónde se separan. Dividir en subredes permite ordenar departamentos y mejorar la seguridad. Practica con la notación /24 y calcula cuántos equipos caben.' },
  { title: 'Máquinas virtuales, Linux y contenedores', cat: 'tools', group: 'tecnologia',
    desc: 'Practica sin arriesgar tu computadora.',
    body: 'Con una máquina virtual instalas Linux o Windows dentro de tu equipo para experimentar. Los contenedores como Docker empaquetan una aplicación con lo que necesita. Aprende primero la consola: directorios, archivos y redirecciones.' },
  { title: 'Mantenimiento de computadoras: preventivo, correctivo y adaptativo', cat: 'tools', group: 'tecnologia',
    desc: 'Cuidar el hardware y el software.',
    body: 'El mantenimiento preventivo (limpieza, revisión, copias de seguridad) evita fallas; el correctivo repara lo que ya falló; el adaptativo ajusta el equipo a nuevas necesidades. Siempre desconecta la energía y usa las normas de seguridad.' }
];

// Proyectos de robótica y electrónica (Arduino).
const ROBOTICA = [
  { ico: '⚡', glyph: '⚡', hue: 45, tag: 'Electrónica básica', title: 'Primer circuito: Ley de Ohm y LED',
    desc: 'Corriente, voltaje y resistencia en un circuito simple.',
    body: 'Materiales: protoboard, LED, resistencia y fuente de 5 V. La Ley de Ohm (V = I × R) te dice qué resistencia usar para que el LED no se queme. Mide con el multímetro el voltaje y la corriente, y compara con tu cálculo.' },
  { ico: '🔘', glyph: '◉', hue: 200, tag: 'Arduino', title: 'Botón y LED con Arduino',
    desc: 'Entradas y salidas digitales, el «hola mundo» de la robótica.',
    body: 'Conecta un botón a una entrada digital y un LED a una salida. Con una condición «si el botón está presionado, enciende el LED» ya programaste tu primer sistema que reacciona al mundo.' },
  { ico: '🚦', glyph: '▲', hue: 130, tag: 'Arduino', title: 'Semáforo inteligente',
    desc: 'Tres LED, tiempos y secuencias.',
    body: 'Usa tres LED (rojo, amarillo y verde) y una función por cada estado. Después agrega un botón para peatones. Practicas variables, funciones y estructuras repetitivas.' },
  { ico: '🌀', glyph: '↻', hue: 260, tag: 'Arduino', title: 'Servomotor y control de velocidad',
    desc: 'Mueve brazos y regula motores.',
    body: 'Un servomotor gira a un ángulo exacto y un motor de corriente continua se regula con señal PWM. Con un potenciómetro (conversión análoga a digital) controlas ambos en tiempo real.' },
  { ico: '📟', glyph: 'LCD', hue: 190, tag: 'Arduino', title: 'Pantalla LCD y puerto serial',
    desc: 'Muestra mensajes y datos de sensores.',
    body: 'Con una pantalla LCD muestras la temperatura, un contador o un mensaje de bienvenida. El monitor serial te permite ver los datos en la computadora y depurar tus programas.' },
  { ico: '📡', glyph: 'IoT', hue: 300, tag: 'Internet de las cosas', title: 'IoT con ESP8266',
    desc: 'Conecta un sensor a internet.',
    body: 'El módulo ESP8266 agrega wifi a tus proyectos. Puedes enviar la lectura de un sensor a una página web o a una base de datos en la nube y verla desde el celular.' }
];

// Recursos de educación.
const EDUCACION = [
  { ico: '🧠', glyph: 'if', hue: 215, tag: 'Pensamiento computacional', title: 'Algoritmos, pseudocódigo y diagramas de flujo',
    desc: 'Aprende a pensar antes de programar.',
    body: 'Un algoritmo es una receta con pasos claros. Se puede escribir en lenguaje natural, en pseudocódigo o dibujar como diagrama de flujo. Practica con problemas cotidianos, como preparar un té o calcular un descuento.' },
  { ico: '🔢', glyph: '101', hue: 185, tag: 'Matemática para la informática', title: 'Sistemas de numeración y lógica',
    desc: 'Binario, tablas de verdad y álgebra booleana.',
    body: 'Las computadoras trabajan en binario. Aprende a convertir entre decimal, binario, octal y hexadecimal (prueba el mini laboratorio de esta página), y a usar tablas de verdad y compuertas lógicas.' },
  { ico: '🌐', glyph: 'EN', hue: 230, tag: 'Inglés técnico', title: 'Inglés técnico para informática',
    desc: 'Vocabulario para leer manuales y documentación.',
    body: 'Casi toda la documentación está en inglés. Empieza por el verbo to be, el presente simple y el vocabulario de máquinas, mantenimiento y especificaciones técnicas. Leer manuales cada semana acelera el aprendizaje.' },
  { ico: '📊', glyph: 'Σ', hue: 150, tag: 'Ofimática y estadística', title: 'Hojas de cálculo y presentaciones útiles',
    desc: 'Fórmulas, gráficos y estadística descriptiva.',
    body: 'Domina funciones, filtros, tablas y gráficos en la hoja de cálculo. Con ella practicas media, mediana, moda y desviación estándar. Para presentar, menos texto y más imágenes claras.' },
  { ico: '💡', glyph: '💡', hue: 50, tag: 'Emprendimiento', title: 'Emprendimiento TIC y modelo CANVAS',
    desc: 'De una idea a un proyecto productivo.',
    body: 'El modelo CANVAS resume en una hoja tu idea: clientes, propuesta de valor, canales, ingresos y costos. Úsalo para validar si tu proyecto tecnológico tiene sentido antes de invertir tiempo y dinero.' },
  { ico: '♻️', glyph: '♻', hue: 140, tag: 'Medio ambiente', title: 'Reciclaje tecnológico y cuidado de la Madre Tierra',
    desc: 'Qué hacer con los residuos electrónicos.',
    body: 'Un equipo viejo no es basura común. Puedes renovarlo, donarlo, reutilizar sus partes o llevarlo a un punto de reciclaje. Ser un usuario de tecnología responsable también es cuidar el planeta.' },
  { ico: '📝', glyph: '✎', hue: 20, tag: 'Metodología', title: 'Cómo plantear un proyecto de investigación',
    desc: 'Título, problema, objetivos y justificación.',
    body: 'Un buen proyecto empieza con un título claro, el planteamiento del problema, los objetivos, la justificación y los alcances. Escribir y exponer bien tus ideas es tan importante como programar.' }
];

// Competencias que se desarrollan en Sistemas Informáticos.
const COMPETENCIAS = [
  { ico: '🛠️', t: 'Soporte técnico', d: 'Instalar, configurar y reparar software y hardware.' },
  { ico: '🌐', t: 'Redes', d: 'Diseñar, implementar y administrar redes y servidores.' },
  { ico: '💻', t: 'Aplicaciones web', d: 'Crear sitios y sistemas con HTML, PHP, bases de datos y frameworks.' },
  { ico: '📱', t: 'Apps y Arduino', d: 'Desarrollar aplicaciones móviles y proyectos con microcontroladores.' },
  { ico: '🎨', t: 'Diseño y multimedia', d: 'Trabajar imágenes, sonido, video y contenido gráfico.' },
  { ico: '🌱', t: 'Ética y Madre Tierra', d: 'Usar la tecnología con responsabilidad, innovación y visión emprendedora.' }
];

// Plan de estudios: [código, materia, horas por semana, unidades temáticas, palabra para buscar publicaciones]
const PLAN = [
  { t: 'Primer año', m: [
    ['MPI-101', 'Matemática para la informática', 4, ['Teoría de números racionales', 'Sistemas de numeración', 'Lógica formal y simbólica', 'Sucesiones y series numéricas', 'Álgebra booleana', 'Teoría de conjuntos', 'Relaciones y funciones', 'Matrices y determinantes'], ''],
    ['PRG-102', 'Programación I', 8, ['Creatividad', 'Diseño de algoritmos', 'Introducción al lenguaje de programación', 'Estructuras básicas de programación', 'Programación modular', 'Arreglos unidimensionales y bidimensionales', 'Manejo de cadenas', 'Introducción a la programación orientada a objetos'], 'arreglos'],
    ['INT-103', 'Inglés técnico', 2, ['Personal information and occupation', 'Measurement units', 'At work (simple present)', 'Industrial security', 'Present progressive', 'Materials', 'Past tense', 'Machines and equipment (maintenance)', 'Future tense', 'Technical specifications and manuals', 'Modal verbs', 'Translation and interpretation'], ''],
    ['HDC-104', 'Hardware de computadoras', 4, ['Principios de electrónica', 'Arquitectura de computadoras', 'Base de una computadora', 'Mantenimiento de computadoras', 'Internet de las cosas (IoT)', 'Introducción a Arduino', 'Manejo de desechos y conservación del medio ambiente'], 'mantenimiento'],
    ['TSO-105', 'Taller de sistemas operativos', 4, ['Introducción a los sistemas operativos', 'Máquinas virtuales', 'Administración de recursos', 'Administración de la plataforma Windows', 'Administración de la plataforma Linux', 'Contenedores', 'Utilitarios'], 'Linux'],
    ['OTM-106', 'Ofimática y tecnología multimedia', 4, ['Procesador de texto avanzado', 'Hoja de cálculo avanzada', 'Presentaciones', 'Tratamiento de imágenes', 'Producción multimedia'], ''],
    ['DPW-107', 'Diseño y programación web I', 4, ['Fundamentos del desarrollo de aplicaciones web', 'Lenguaje de etiquetas (HTML)', 'Hojas de estilo (CSS)', 'Lenguaje JavaScript', 'Publicación de sitios'], 'HTML']
  ] },
  { t: 'Segundo año', m: [
    ['EST-201', 'Estadística', 2, ['Introducción a la estadística descriptiva', 'Distribución de frecuencias', 'Medidas de posición', 'Medidas de dispersión', 'Distribuciones bidimensionales', 'Probabilidades'], ''],
    ['PRG-202', 'Programación II', 6, ['Programación orientada a objetos', 'Persistencia de datos en archivos', 'Diseño de interfaz de usuario', 'Aplicación con base de datos', 'Reportes', 'Autenticación y autorización'], 'objetos'],
    ['EDD-203', 'Estructura de datos', 2, ['Pilas y colas', 'Listas enlazadas', 'Recursividad', 'Árboles'], 'estructuras'],
    ['RDC-204', 'Redes de computadoras I', 4, ['Tipos de redes y topología', 'Medios de transmisión y dispositivos', 'Modelo de referencia OSI', 'Modelo TCP/IP', 'Direccionamiento IP y subredes', 'Servicios en TCP/IP', 'Cableado estructurado', 'Redes inalámbricas', 'Multiplexación'], 'OSI'],
    ['PDM-205', 'Programación para dispositivos móviles I', 4, ['Introducción a la programación móvil', 'Componentes para el desarrollo de aplicaciones', 'Desarrollo de aplicación', 'Aplicación práctica con microcontroladores (Arduino, ESP8266)'], 'Android'],
    ['ADS-206', 'Análisis y diseño de sistemas I', 4, ['Fundamentos de análisis de sistemas', 'Análisis de los requerimientos de información', 'Metodologías de desarrollo de software', 'Lenguaje unificado de modelado (UML)', 'Perfil de proyecto'], 'UML'],
    ['DPW-207', 'Diseño y programación web II', 4, ['Framework para diseño front-end', 'Framework para JavaScript', 'Introducción al desarrollo de aplicaciones con PHP', 'Desarrollo de aplicación con MVC'], 'MVC'],
    ['BDD-208', 'Base de datos I', 4, ['Fundamentos de bases de datos', 'Modelo entidad-relación', 'Modelo relacional', 'Normalización', 'Lenguaje SQL', 'Gestores de bases de datos'], 'SQL']
  ] },
  { t: 'Tercer año', m: [
    ['EMP-301', 'Emprendimiento productivo', 4, ['Creatividad e innovación para el emprendimiento', 'El significado de emprender', 'Tipos de emprendedores', 'Metodología para generar un emprendimiento', 'Planes de negocio', 'Estructura de un plan de negocios', 'Creación de empresas y estrategias de crecimiento'], ''],
    ['DPW-302', 'Diseño y programación web III', 4, ['Desarrollo de aplicaciones con frameworks (Laravel)', 'Seguridad en aplicaciones web', 'APIs', 'Desarrollo y publicación de proyecto'], 'Seguridad'],
    ['GMC-303', 'Gestión y mejoramiento de la calidad de software', 2, ['Fundamentos de software', 'Gestión de la calidad', 'Costos de software', 'Verificación y validación', 'Automatización de pruebas web, móviles y API', 'Herramientas de automatización'], 'pruebas'],
    ['RDC-304', 'Redes de computadoras II', 4, ['Direccionamiento IP sin clases', 'Enrutamiento IP', 'Redes de switches, puntos de acceso y VLAN', 'Enlaces WAN', 'Conexiones a internet (firewalls, proxies y NAT)', 'Instalación y administración de servidores', 'Seguridad informática', 'Auditoría informática'], 'servidores'],
    ['TMG-305', 'Taller de modalidad de graduación', 4, ['Modalidades de graduación', 'Técnicas de redacción y exposición', 'Presentación y sustentación del perfil', 'Desarrollo de la modalidad de graduación', 'Elaboración del documento final', 'Presentación del producto final', 'Defensa interna'], ''],
    ['ADS-306', 'Análisis y diseño de sistemas II', 4, ['Herramienta CASE orientada a objetos', 'Metodología AUP', 'Metodología SCRUM', 'Metodología OOHDM', 'Seguimiento al marco aplicativo de los proyectos de grado'], 'SCRUM'],
    ['PDM-307', 'Programación para dispositivos móviles II', 4, ['Lenguaje de programación móvil multiplataforma', 'Frameworks multiplataforma (Flutter y Dart)', 'Servicios en aplicaciones móviles', 'Publicación de aplicación'], 'Flutter'],
    ['BDD-308', 'Base de datos II', 4, ['SQL avanzado', 'Bases de datos NoSQL', 'Bases de datos en tiempo real', 'Bases de datos y almacenamiento en la nube'], 'NoSQL']
  ] }
];


// Computación práctica: explicaciones propias sobre herramientas de uso diario.
const COMPUTACION = [
  { ico: '📝', glyph: 'W', hue: 215, tag: 'Tema 1 · Procesador de texto', title: 'Word: organizar la información',
    desc: 'Tablas, filas, columnas, celdas combinadas y letra capital.',
    body: 'Un documento bien organizado se lee mejor. Las tablas ordenan datos en filas y columnas, y las columnas con letra capital dan aspecto de revista. Reto: crea una tabla de horarios y luego conviértela en una agenda con colores.',
    list: ['Insertar una tabla: Insertar > Tabla, y elige cuántas filas y columnas necesitas o dibújala con el lápiz.', 'Filas y columnas: en Herramientas de tabla > Presentación puedes agregar o eliminar filas y columnas arriba, abajo, a la izquierda o a la derecha.', 'Combinar y dividir celdas: une varias celdas para un título grande o divide una en partes para separar datos.', 'Diseño de la tabla: elige estilos, sombreados y bordes desde la pestaña Diseño.', 'Columnas y letra capital: en Diseño de página > Columnas divide el texto como un periódico; en Insertar > Letra capital destaca la primera letra de un párrafo.'] },
  { ico: '📊', glyph: 'X', hue: 145, tag: 'Tema 2 · Hoja de cálculo', title: 'Excel: funciones y gráficos de datos',
    desc: 'Operaciones, autosuma, funciones y gráficos.',
    body: 'La hoja de cálculo hace las cuentas por ti. Toda fórmula empieza con el signo = y se recalcula sola cuando cambias un dato. Reto: registra tus gastos de una semana, súmalos y preséntalos en un gráfico circular.',
    list: ['Operadores aritméticos: + suma, - resta, * multiplica, / divide y ^ eleva a una potencia. Ejemplo: =B2*C2.', 'Suma automática: selecciona las celdas y usa Autosuma para obtener el total sin escribir la fórmula.', 'Funciones básicas: SUMA, PROMEDIO, MAX, MIN, CONTAR y SI. Ejemplo: =PROMEDIO(B2:B10).', 'Gráficos: selecciona tus datos y elige Insertar > Gráfico. Usa columnas para comparar, líneas para ver cambios en el tiempo y circular para partes de un total.'] },
  { ico: '🎞️', glyph: 'P', hue: 15, tag: 'Tema 3 · Presentaciones', title: 'PowerPoint: animar una presentación',
    desc: 'SmartArt, diseño de diapositivas, animaciones, video y sonido.',
    body: 'Una buena presentación apoya lo que dices, no lo reemplaza. Pocas palabras, imágenes claras y animaciones al servicio del mensaje. Reto: prepara cinco diapositivas sobre un tema que te guste.',
    list: ['SmartArt: convierte listas en esquemas, ciclos y organigramas con un par de clics.', 'Diseño de diapositivas: usa temas y diseños para que todas se vean coherentes.', 'Animaciones y transiciones: haz que los elementos entren en orden y que el cambio entre diapositivas sea suave, sin exagerar.', 'Video y sonido: inserta archivos desde Insertar > Video o Audio y ajusta si empiezan solos o al hacer clic.'] },
  { ico: '🐱', glyph: 'S1', hue: 35, tag: 'Tema 4 · Programación con bloques', title: 'Scratch: mover, girar y animar',
    desc: 'Movimiento, animación, condicionales y preguntas.',
    body: 'Scratch enseña a programar arrastrando bloques. Cada bloque es una orden y, al unirlos, tu personaje cobra vida. Reto: haz que un personaje camine, cambie de disfraz y salude al llegar al borde.',
    list: ['Mover y girar: los bloques de movimiento avanzan pasos y giran grados; el escenario tiene coordenadas x e y.', 'Animaciones: alterna disfraces con una pequeña espera para simular que camina.', 'Si–entonces: el programa decide. Ejemplo: si toca el borde, entonces rebota.', 'Preguntas y respuestas: con el bloque «preguntar» y la variable «respuesta» tu proyecto conversa con quien lo usa.'] },
  { ico: '🔷', glyph: 'S2', hue: 175, tag: 'Tema 5 · Programación con bloques', title: 'Scratch: dibujar figuras',
    desc: 'Lápiz, repeticiones, disfraces y diálogos.',
    body: 'Con la extensión Lápiz tu personaje dibuja por donde pasa. Las repeticiones evitan copiar el mismo bloque muchas veces. Reto: dibuja un cuadrado, luego un triángulo y por último una estrella.',
    list: ['Dibujar figuras: baja el lápiz y avanza; un cuadrado necesita girar 90 grados, un triángulo equilátero 120.', 'Repetición de movimientos: «repetir 4 veces» con mover y girar dibuja un cuadrado con solo tres bloques.', 'Disfrazar al personaje: dibuja o importa nuevos disfraces en el editor de pintura.', 'Diálogos: los bloques «decir» y «pensar» dan voz a tus personajes y ayudan a contar una historia.'] },
  { ico: '🎨', glyph: 'C1', hue: 100, tag: 'Tema 6 · Diseño gráfico vectorial', title: 'CorelDRAW: primeros pasos',
    desc: 'Conceptos básicos, formas y color.',
    body: 'El dibujo vectorial usa trazos matemáticos, por eso puedes agrandar una imagen sin que pierda calidad. Reto: arma un logotipo sencillo con un círculo, un rectángulo y dos colores.',
    list: ['Conceptos básicos: conoce el área de trabajo, la hoja, la caja de herramientas y las barras de propiedades.', 'Rectángulo y cuadrado: dibuja con la herramienta correspondiente; mantener presionada la tecla Ctrl conserva las proporciones.', 'Elipse, arcos y círculos: crea óvalos perfectos y recorta una parte para formar arcos y sectores.', 'Color, contorno y relleno: cambia el color del interior, el grosor y el estilo del borde de cada objeto.'] },
  { ico: '⭐', glyph: 'C2', hue: 330, tag: 'Tema 7 · Diseño gráfico vectorial', title: 'CorelDRAW: crear nuevas formas',
    desc: 'Polígonos, estrellas, texto y operaciones con objetos.',
    body: 'Combinando figuras simples se crean diseños complejos. Reto: forma una insignia con una estrella, un círculo y un texto que siga su borde.',
    list: ['Polígonos, estrellas y formas básicas: define el número de lados y puntas para variar el diseño.', 'Texto y trayectoria: escribe texto artístico y haz que siga una curva o un círculo.', 'Operaciones con objetos: soldar une figuras, recortar quita una parte e intersección conserva solo la zona compartida.'] },
  { ico: '🧩', glyph: 'MM', hue: 290, tag: 'Tema 8 · Organizadores gráficos', title: 'CmapTools: mapas mentales y conceptuales',
    desc: 'Crear mapas con conceptos, enlaces e imágenes.',
    body: 'Un mapa ordena las ideas de forma visual y ayuda a estudiar. Reto: resume una clase en un mapa con un concepto central y cuatro ramas.',
    list: ['Conocer el entorno: la ventana principal, las vistas y la barra de herramientas.', 'Crear un mapa: empieza por el concepto principal y conecta ideas con palabras de enlace que expliquen la relación.', 'Ventana de estilos: cambia colores, formas y tipos de letra para darle orden y claridad.', 'Imágenes y recursos: agrega fotos, enlaces o archivos a cada concepto para completar tu estudio.'] }
];


// ===== Ampliación v2: categorías nuevas, publicaciones, tutoriales, proyectos y malla =====
Object.assign(CATS, {
  digital:  { label: 'Tecnología y mundo digital',  glyph: 'AI',  hue: 215 },
  ciencia:  { label: 'Ciencia y descubrimientos',   glyph: '⚛',   hue: 190 },
  creativa: { label: 'Creatividad y diseño',        glyph: '✎',   hue: 45 },
  cultura:  { label: 'Cultura y conocimientos',     glyph: 'Aa',  hue: 20 },
  vida:     { label: 'Vida cotidiana',              glyph: '☀',   hue: 95 },
  educ:     { label: 'Educación y aprendizaje',     glyph: '✦',   hue: 260 }
});
// Enlaces de referencia por categoría (solo sitios oficiales o educativos reconocidos).
const REFS = {
  web: [['MDN Web Docs', 'https://developer.mozilla.org/es/']], php: [['Manual de PHP', 'https://www.php.net/manual/es/']],
  sql: [['SQLBolt', 'https://sqlbolt.com/'], ['Documentación de MySQL', 'https://dev.mysql.com/doc/']],
  apps: [['Android Developers', 'https://developer.android.com/'], ['Flutter', 'https://docs.flutter.dev/']],
  redes: [['Cisco Networking Academy', 'https://www.netacad.com/']], tools: [['Git: el libro oficial', 'https://git-scm.com/book/es/v2']],
  digital: [['Cisco Networking Academy', 'https://www.netacad.com/']],
  ciencia: [['PhET Simulaciones', 'https://phet.colorado.edu/es/'], ['Khan Academy: ciencias', 'https://es.khanacademy.org/science']],
  creativa: [['GIMP', 'https://www.gimp.org/'], ['Krita', 'https://krita.org/es/']],
  cultura: [['Biblioteca Virtual Miguel de Cervantes', 'https://www.cervantesvirtual.com/']],
  educ: [['Khan Academy', 'https://es.khanacademy.org/']]
};
// Publicaciones nuevas (introducciones generales; se amplían con el tiempo).
const NEW_POSTS = [
  { title: 'Inteligencia artificial: qué es y cómo usarla con criterio', cat: 'digital', group: 'tecnologia', featured: true, tags: ['IA', 'cultura digital'],
    desc: 'Una herramienta poderosa que también se equivoca.',
    body: 'La inteligencia artificial reúne sistemas capaces de reconocer patrones, generar texto o imágenes y ayudar en tareas que antes requerían personas. Puede equivocarse, inventar datos o reflejar sesgos, así que conviene verificar lo importante en fuentes confiables y no compartir información privada. Úsala como apoyo para aprender y crear, no para reemplazar tu criterio.' },
  { title: 'Phishing: cómo reconocer mensajes falsos', cat: 'digital', group: 'tecnologia', tags: ['seguridad digital', 'correo'],
    desc: 'Señales de alerta antes de hacer clic.',
    body: 'El phishing intenta engañarte para que entregues contraseñas o datos. Desconfía de mensajes con urgencia, amenazas, premios inesperados, remitentes extraños, errores de redacción o enlaces que no coinciden con el sitio oficial. Ante la duda, no abras el enlace: entra por tu cuenta al sitio oficial o consulta por otro canal.' },
  { title: 'El método científico en cinco pasos', cat: 'ciencia', group: 'ciencia', featured: true, tags: ['método científico', 'curiosidad'],
    desc: 'Cómo la ciencia convierte preguntas en conocimiento.',
    body: 'Una versión habitual del método parte de observar, formular una pregunta y proponer una hipótesis. Luego se hace un experimento o una medición, se analizan los resultados y se concluye si la hipótesis se sostiene. Lo importante es que otras personas puedan repetir el procedimiento y obtener resultados comparables.' },
  { title: 'Por qué existen las estaciones del año', cat: 'ciencia', group: 'ciencia', tags: ['astronomía', 'Tierra'],
    desc: 'No depende de qué tan cerca está la Tierra del Sol.',
    body: 'Las estaciones se producen porque el eje de la Tierra está inclinado unos 23,5 grados. Según la época del año, cada hemisferio recibe la luz solar de forma más directa o más inclinada, y por eso cambian la duración de los días y las temperaturas. La distancia al Sol varía poco y no es la causa.' },
  { title: 'El ciclo del agua', cat: 'ciencia', group: 'ciencia', tags: ['medioambiente', 'agua'],
    desc: 'El viaje continuo del agua por el planeta.',
    body: 'El calor del Sol evapora el agua de mares, ríos y suelos; el vapor sube, se enfría y se condensa en nubes; después cae como lluvia, nieve o granizo. Parte escurre hacia ríos, parte se infiltra y alimenta las aguas subterráneas, y el ciclo vuelve a empezar. Cuidar el agua es cuidar este ciclo.' },
  { title: 'El círculo cromático y las combinaciones de color', cat: 'creativa', group: 'creatividad', tags: ['diseño', 'color'],
    desc: 'Una guía rápida para elegir colores que funcionan juntos.',
    body: 'El círculo cromático ordena los colores en una rueda. Los colores opuestos (complementarios) generan contraste, los vecinos (análogos) dan armonía y suavidad. Para un diseño equilibrado, usa un color dominante, uno secundario y un acento, y revisa que el texto tenga suficiente contraste con el fondo.' },
  { title: 'La regla de los tercios en fotografía', cat: 'creativa', group: 'creatividad', tags: ['fotografía', 'composición'],
    desc: 'Una forma sencilla de componer mejores fotos.',
    body: 'Imagina la foto dividida por dos líneas horizontales y dos verticales. Colocar el sujeto en una de las intersecciones, o el horizonte sobre una de las líneas, suele dar una imagen más dinámica que centrarlo todo. Es una guía, no una ley: puedes romperla cuando tengas una buena razón.' },
  { title: 'Los idiomas de Bolivia', cat: 'cultura', group: 'cultura', tags: ['Bolivia', 'lengua', 'tradiciones'],
    desc: 'Una riqueza lingüística reconocida por la Constitución.',
    body: 'La Constitución Política del Estado de 2009 reconoce como idiomas oficiales el castellano y los idiomas de las naciones y pueblos indígena originario campesinos, que enumera en su artículo 5: son 36. Entre los más hablados están el quechua, el aymara y el guaraní. Conocerlos y respetarlos es parte de conocer el país.' },
  { title: 'Cómo hacer un buen resumen', cat: 'cultura', group: 'cultura', tags: ['lengua', 'comunicación'],
    desc: 'Entender un texto y contarlo con tus palabras.',
    body: 'Lee primero completo, subraya la idea principal y las ideas secundarias, y luego escribe el resumen con tus propias palabras, sin copiar frases. Un buen resumen es más corto que el original, conserva el sentido y mantiene el orden de las ideas.' },
  { title: 'La técnica Pomodoro para organizar el tiempo', cat: 'vida', group: 'vida', featured: true, tags: ['organización', 'hábitos'],
    desc: 'Trabajar con intervalos cortos y descansos.',
    body: 'Se trabaja 25 minutos concentrado en una sola tarea y se descansa 5. Después de cuatro rondas, se toma un descanso más largo. Los intervalos cortos ayudan a empezar y a mantener la atención. Si 25 minutos no te sirven, ajusta la duración a lo que mejor te funcione.' },
  { title: 'Presupuesto personal: la regla 50/30/20', cat: 'vida', group: 'vida', tags: ['finanzas personales', 'ahorro'],
    desc: 'Una guía sencilla para ordenar tus ingresos.',
    body: 'Es una guía aproximada: destinar cerca del 50 % de los ingresos a necesidades (vivienda, comida, transporte), 30 % a gustos y 20 % a ahorro o a pagar deudas. Cada persona tiene una realidad distinta, así que úsala como punto de partida y ajústala; lo esencial es saber en qué se va el dinero.' },
  { title: 'Técnicas de estudio: recuperación activa y repaso espaciado', cat: 'educ', group: 'educacion', tags: ['estudio', 'aprendizaje'],
    desc: 'Estudiar mejor, no solo más tiempo.',
    body: 'En vez de releer, intenta recordar sin mirar (recuperación activa) y explica el tema con tus palabras. Reparte los repasos en el tiempo (repaso espaciado) en lugar de estudiar todo la víspera. Dormir bien y hacer pausas también forman parte de aprender.' }
];
POSTS.unshift(...NEW_POSTS);
POSTS.forEach(p => { p.date = p.date || '2026-12-06'; p.tags = p.tags || [CATS[p.cat].label.toLowerCase()]; });
const _f = POSTS.find(p => p.title.startsWith('HTML, CSS')); if (_f) _f.featured = true;
const fmtDate = d => d ? new Date(d + 'T12:00:00').toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' }) : '';

// Áreas del conocimiento (cats = categorías de publicaciones; href = sección propia).
const AREAS = [
  { ico: '💻', t: 'Tecnología y mundo digital', d: 'Innovación, herramientas digitales, inteligencia artificial y seguridad.', cats: ['digital', 'redes', 'tools', 'test'], sub: ['IA', 'Seguridad digital', 'Internet y redes'] },
  { ico: '⌨️', t: 'Programación y desarrollo', d: 'Web, bases de datos, aplicaciones, Git y pruebas.', cats: ['web', 'php', 'sql', 'apps'], sub: ['HTML, CSS y JS', 'PHP y SQL', 'Apps'] },
  { ico: '📚', t: 'Educación y aprendizaje', d: 'Técnicas de estudio, recursos y actividades interactivas.', cats: ['educ'], href: '#educacion', sub: ['Estudio', 'Recursos', 'Juegos'] },
  { ico: '🔭', t: 'Ciencia y descubrimientos', d: 'Curiosidades científicas, astronomía, medioambiente e inventos.', cats: ['ciencia'], sub: ['Astronomía', 'Medioambiente', 'Inventos'] },
  { ico: '🤖', t: 'Robótica y electrónica', d: 'Arduino, sensores, automatización y proyectos paso a paso.', cats: [], href: '#robotica', sub: ['Arduino', 'Sensores', 'IoT'] },
  { ico: '🎨', t: 'Creatividad y diseño', d: 'Diseño gráfico, fotografía, dibujo y herramientas de edición.', cats: ['creativa'], sub: ['Color', 'Fotografía', 'Ilustración'] },
  { ico: '🌍', t: 'Cultura y conocimientos generales', d: 'Historia, geografía, literatura, lengua y tradiciones.', cats: ['cultura'], sub: ['Lengua', 'Tradiciones', 'Mundo'] },
  { ico: '🌱', t: 'Vida cotidiana y aprendizaje personal', d: 'Organización, hábitos, finanzas básicas y emprendimiento.', cats: ['vida'], sub: ['Hábitos', 'Tiempo', 'Finanzas'] },
  { ico: '💭', t: 'Reflexiones e inspiración', d: 'Pensamientos, frases y aprendizajes para seguir creciendo.', cats: [], href: '#reflexiones', sub: ['Frases', 'Reflexiones'] }
];

// Tutoriales de computación nuevos (los anteriores se conservan).
const NEW_COMPU = [
  { ico: '🗂️', glyph: 'WIN', hue: 205, tag: 'Tutorial · Windows', title: 'Windows y administración de archivos', desc: 'Carpetas, copiar, mover y encontrar tus archivos.',
    body: 'Los archivos se guardan dentro de carpetas, como documentos en un archivador. Saber crear carpetas con nombres claros y mantenerlas ordenadas ahorra mucho tiempo.',
    listTitle: 'Procedimiento paso a paso',
    list: ['Abre el Explorador de archivos con las teclas Windows + E.', 'Entra a la carpeta donde quieres trabajar, por ejemplo Documentos.', 'Crea una carpeta: clic derecho > Nuevo > Carpeta (o Ctrl + Mayús + N) y escribe su nombre.', 'Copia (Ctrl + C) o corta (Ctrl + X) un archivo y pégalo (Ctrl + V) en otra carpeta.', 'Cambia un nombre con F2. Lo que borres va a la Papelera de reciclaje, de donde puedes restaurarlo.', 'Usa el cuadro de búsqueda del Explorador para encontrar un archivo por su nombre.'],
    sections: [['Objetivo', 'Organizar y encontrar tus archivos sin perderlos.'], ['Ejemplo práctico', 'Crea la carpeta «Tareas» con las subcarpetas «Matemática» y «Computación» y guarda en ellas un archivo de cada materia.'], ['Actividad para practicar', 'Ordena tu carpeta Descargas: crea tres carpetas por tipo (documentos, imágenes, otros) y mueve cada archivo donde corresponda.'], ['Recomendaciones', 'Usa nombres claros, evita guardar todo en el escritorio y haz copias de seguridad de lo importante.']] },
  { ico: '🌐', glyph: 'WEB', hue: 160, tag: 'Tutorial · Internet', title: 'Internet y navegadores', desc: 'Buscar bien, guardar marcadores y navegar con seguridad.',
    body: 'El navegador es el programa que te permite visitar páginas web. Aprender a buscar con palabras precisas y a reconocer sitios seguros hace la diferencia.',
    listTitle: 'Procedimiento paso a paso',
    list: ['Escribe la dirección en la barra superior o tu búsqueda con palabras clave concretas.', 'Abre una pestaña nueva con Ctrl + T para no perder la página actual.', 'Guarda una página que te interesa como marcador con Ctrl + D.', 'Revisa el historial con Ctrl + H si quieres volver a algo que viste.', 'Comprueba que la dirección empiece con https y que el nombre del sitio sea el correcto antes de ingresar datos.', 'Para navegar sin guardar historial usa una ventana privada (Ctrl + Mayús + N en Chrome y Edge).'],
    sections: [['Objetivo', 'Buscar información útil y navegar con seguridad.'], ['Ejemplo práctico', 'Busca «ciclo del agua para niños» y compara dos resultados: ¿quién lo publica y cuándo?'], ['Actividad para practicar', 'Encuentra la misma información en tres sitios distintos y decide cuál es el más confiable y por qué.'], ['Recomendaciones', 'Contrasta datos importantes, desconfía de ofertas increíbles y mantén el navegador actualizado.']] },
  { ico: '✉️', glyph: '@', hue: 25, tag: 'Tutorial · Correo', title: 'Correo electrónico', desc: 'Escribir, adjuntar y reconocer correos sospechosos.',
    body: 'El correo electrónico sirve para comunicarte de forma formal y enviar archivos. Un buen mensaje tiene asunto claro, saludo, contenido breve y despedida.',
    listTitle: 'Procedimiento paso a paso',
    list: ['Pulsa «Redactar» o «Nuevo mensaje».', 'En «Para» escribe el destinatario; usa CCO (copia oculta) si no quieres mostrar las direcciones de otras personas.', 'Escribe un asunto claro, por ejemplo «Entrega de tarea de Computación».', 'Redacta el mensaje con saludo, el contenido y una despedida.', 'Adjunta archivos con el clip y revisa que sea el archivo correcto.', 'Relee el mensaje y envía.'],
    sections: [['Objetivo', 'Comunicarte por correo de forma clara y segura.'], ['Ejemplo práctico', 'Escribe un correo a un compañero pidiéndole una guía de estudio, con asunto, saludo y agradecimiento.'], ['Actividad para practicar', 'Identifica en tu bandeja un mensaje de publicidad y uno importante, y explica cómo los distingues.'], ['Recomendaciones', 'No abras adjuntos inesperados, no compartas contraseñas y revisa el remitente real antes de responder.']] },
  { ico: '☁️', glyph: 'G', hue: 215, tag: 'Tutorial · Google', title: 'Herramientas de Google', desc: 'Drive, Documentos, Hojas, Presentaciones y Formularios.',
    body: 'Las herramientas de Google funcionan en el navegador y guardan tu trabajo en la nube, de modo que puedes seguir desde cualquier dispositivo y colaborar con otras personas.',
    listTitle: 'Procedimiento paso a paso',
    list: ['Inicia sesión con tu cuenta de Google y entra a Drive.', 'Crea un archivo con «Nuevo»: Documentos (texto), Hojas de cálculo, Presentaciones o Formularios.', 'Escribe o diseña; el trabajo se guarda automáticamente.', 'Pulsa «Compartir» y elige si cada persona podrá ver, comentar o editar.', 'Descarga tu archivo en otro formato desde Archivo > Descargar, si lo necesitas.'],
    sections: [['Objetivo', 'Crear y compartir documentos en la nube trabajando en equipo.'], ['Ejemplo práctico', 'Crea un formulario de tres preguntas para elegir el tema de un trabajo grupal y comparte el enlace.'], ['Actividad para practicar', 'Escribe un texto en Documentos, compártelo con permiso de comentar y pide a alguien que te deje una sugerencia.'], ['Recomendaciones', 'Elige el permiso mínimo necesario, no compartas enlaces con datos personales y revisa quién tiene acceso.']] },
  { ico: '🧘', glyph: '♥', hue: 120, tag: 'Tutorial · Hábitos digitales', title: 'Uso responsable de dispositivos', desc: 'Tiempo de pantalla, postura, privacidad y respeto en línea.',
    body: 'Usar bien la tecnología significa cuidar el cuerpo, la privacidad y a los demás. Pequeños hábitos hacen mucha diferencia a lo largo del tiempo.',
    listTitle: 'Buenos hábitos',
    list: ['Haz pausas: cada 20 minutos mira algo lejano durante 20 segundos (regla 20-20-20).', 'Cuida la postura: espalda apoyada, pantalla a la altura de los ojos.', 'Usa contraseñas largas y distintas, y activa la verificación en dos pasos.', 'Piensa antes de publicar: lo que subes puede quedarse mucho tiempo en internet.', 'Respeta a las demás personas y no compartas fotos o datos ajenos sin permiso.', 'Fija horarios sin pantallas, sobre todo antes de dormir.'],
    sections: [['Objetivo', 'Desarrollar hábitos sanos y seguros con la tecnología.'], ['Ejemplo práctico', 'Programa una alarma cada 45 minutos para levantarte y estirarte durante un trabajo largo en la computadora.'], ['Actividad para practicar', 'Revisa la configuración de privacidad de una de tus cuentas y anota tres cambios que harías.'], ['Recomendaciones', 'Si algo en línea te incomoda o te hace daño, cuéntaselo a una persona de confianza.']] },
  { ico: '🛟', glyph: '?!', hue: 5, tag: 'Tutorial · Soporte', title: 'Solución de problemas frecuentes', desc: 'Qué hacer cuando la computadora o internet fallan.',
    body: 'Muchos problemas tienen solución sencilla si se revisan en orden: primero lo más simple y después lo más complejo.',
    listTitle: 'Procedimiento paso a paso',
    list: ['Equipo lento o congelado: guarda tu trabajo y reinicia. Si un programa no responde, ciérralo desde el Administrador de tareas (Ctrl + Mayús + Esc).', 'Poco espacio: borra lo que no uses, vacía la papelera y pasa archivos pesados a un disco externo o a la nube.', 'Sin internet: comprueba que el wifi esté activado, reinicia el módem o router y vuelve a conectarte a la red.', 'Un programa falla: actualízalo o reinstálalo.', 'Comportamiento extraño: ejecuta un análisis con el antivirus.', 'Antes de reparar algo importante, haz una copia de seguridad de tus archivos.'],
    sections: [['Objetivo', 'Resolver fallas comunes con calma y método.'], ['Ejemplo práctico', 'Tu computadora va lenta: revisa en el Administrador de tareas qué programa usa más memoria y ciérralo.'], ['Actividad para practicar', 'Escribe una lista de cinco pasos que seguirías si de pronto no tuvieras internet.'], ['Recomendaciones', 'Anota el mensaje de error exacto: te ayudará a encontrar la solución o a pedir ayuda.']] }
];

// Proyectos y experiencias reales documentados en el sitio.
const PROYECTOS = [
  { ico: '🌧️', glyph: 'LR', hue: 160, tag: 'Tecnología y programación', title: 'LLUVIA REDES: este sitio web', desc: 'Un espacio multidisciplinario hecho con HTML, CSS y JavaScript.',
    body: 'Este sitio nació como un lugar personal para reunir y compartir conocimientos de diferentes áreas.',
    sections: [['Objetivo', 'Crear un espacio claro, accesible y ampliable donde publicar tutoriales, recursos, proyectos y reflexiones.'], ['Herramientas utilizadas', 'HTML5, CSS3, JavaScript sin frameworks y GitHub Pages para la publicación.'], ['Proceso de desarrollo', 'Primero se definió la estructura y la identidad visual; luego se fue ampliando el contenido por áreas y se probaron los botones y el diseño en distintos tamaños de pantalla antes de publicar.'], ['Resultados', 'Un sitio estático, sin dependencias, con buscador general, filtros, modo claro y oscuro y contenido organizado por áreas.'], ['Aprendizajes', 'Probar cada función en un navegador real evita errores; conservar copias de respaldo permite mejorar sin miedo; y un buen contenido necesita una estructura simple para crecer.']] },
  { ico: '🎄', glyph: '🎄', hue: 140, tag: 'Creatividad y diseño', title: 'Tarjeta navideña ilustrada', desc: 'Un dibujo hecho a mano convertido en tarjeta digital.',
    img: 'tarjeta-navidena.jpg',
    body: 'Un dibujo navideño hecho a mano, con una mano verde que sostiene un adorno rojo sobre un árbol en zigzag, se transformó en una tarjeta para compartir.',
    sections: [['Objetivo', 'Convertir un dibujo en una tarjeta de felicitación digital, con dedicatoria, lista para enviar.'], ['Herramientas utilizadas', 'Dibujo a mano con colores y marcadores, fotografía del dibujo y edición de imagen para limpiar el fondo y avivar los colores.'], ['Proceso de desarrollo', 'Se fotografió el dibujo, se limpiaron el fondo y los bordes, se aumentó la intensidad del color y se añadieron un marco decorativo, luces y una dedicatoria.'], ['Resultados', 'Una tarjeta lista para compartir por mensaje o redes, disponible para descargar en la sección de Navidad.'], ['Aprendizajes', 'Un buen fondo limpio y una composición con espacio para el texto hacen que un dibujo funcione como diseño.']] }
];

// Contenidos de aprendizaje de Redes y Telecomunicaciones. Formato: código|materia|requisito|E si es electiva|descripción|temas.
const MALLA_RAW = [
`MAT-101|Cálculo I|||Estudia límites, derivadas e integrales de funciones de una variable, base de toda la ingeniería.|Límites y continuidad;Derivadas;Aplicaciones de la derivada;Integrales
INF-119|Estructuras Discretas|||Matemática de lo contable: lógica, conjuntos y relaciones que sustentan la informática.|Lógica proposicional;Conjuntos;Relaciones y funciones;Grafos básicos
INF-110|Introducción a la Informática|||Panorama de los sistemas de cómputo y primeros pasos en algoritmos y herramientas.|Componentes de un computador;Sistemas de numeración;Algoritmos;Herramientas de oficina
FIS-100|Física I|||Mecánica clásica: describe el movimiento y las fuerzas.|Cinemática;Leyes de Newton;Trabajo y energía;Cantidad de movimiento
LIN-100|Inglés Técnico I|||Vocabulario y lectura de textos técnicos en inglés.|Vocabulario técnico;Lectura de manuales;Tiempos verbales básicos`,
`MAT-102|Cálculo II|MAT-101||Continúa con técnicas de integración, series y funciones de varias variables.|Técnicas de integración;Series;Funciones de varias variables
MAT-103|Álgebra Lineal|INF-119||Vectores, matrices y sistemas de ecuaciones, esenciales para gráficos, señales y datos.|Matrices y determinantes;Sistemas lineales;Espacios vectoriales;Valores propios
INF-120|Programación I|INF-110||Primeros programas: lógica, variables, control de flujo y funciones.|Algoritmos;Estructuras de control;Funciones;Arreglos
FIS-102|Física II|FIS-100||Electricidad y magnetismo, base de la electrónica y las telecomunicaciones.|Campo eléctrico;Circuitos de corriente continua;Campos magnéticos;Inducción
LIN-101|Inglés Técnico II|LIN-100||Amplía la lectura y la escritura técnicas en inglés.|Documentación técnica;Redacción de informes;Vocabulario de redes`,
`INF-211|Arquitectura de Computadores|INF-120, FIS-102||Cómo está organizado un computador por dentro: procesador, memoria y entrada/salida.|Procesador y registros;Jerarquía de memoria;Buses;Entrada y salida
INF-210|Programación II|INF-120, MAT-103||Programación orientada a objetos y estructuras más complejas.|Clases y objetos;Herencia y polimorfismo;Manejo de excepciones;Archivos
RDS-210|Análisis de Circuitos|FIS-102||Métodos para calcular voltajes y corrientes en circuitos eléctricos.|Leyes de Kirchhoff;Teoremas de Thévenin y Norton;Circuitos RC y RL;Corriente alterna
MAT-207|Ecuaciones Diferenciales|MAT-102||Ecuaciones que describen cómo cambian los sistemas; clave para circuitos y señales.|Primer orden;Orden superior;Transformada de Laplace
ELT-241|Teoría de Campos|FIS-102||Campos eléctricos y magnéticos, base de la propagación de ondas.|Campos vectoriales;Electrostática;Magnetostática;Introducción a las ecuaciones de Maxwell`,
`MAT-202|Probabilidades y Estadísticas I|MAT-102||Medir y modelar la incertidumbre en los datos.|Probabilidad;Variables aleatorias;Distribuciones;Estadística descriptiva
INF-221|Programación Ensamblador|INF-211||Programación a muy bajo nivel, cercana al hardware.|Registros e instrucciones;Direccionamiento;Subrutinas;Interrupciones
MAT-205|Métodos Numéricos|MAT-207||Resolver con computadora problemas matemáticos de forma aproximada.|Errores numéricos;Raíces de ecuaciones;Interpolación;Integración numérica
INF-220|Estructura de Datos I|INF-210, MAT-101||Organizar los datos para usarlos de forma eficiente.|Pilas y colas;Listas enlazadas;Árboles;Complejidad de algoritmos
RDS-220|Análisis de Circuitos Electrónicos|RDS-210||Componentes semiconductores y circuitos electrónicos básicos.|Diodos;Transistores;Amplificadores;Fuentes de alimentación`,
`MAT-302|Probabilidades y Estadísticas II|MAT-202||Inferencia: sacar conclusiones a partir de muestras.|Estimación;Pruebas de hipótesis;Regresión;Correlación
INF-312|Base de Datos I|INF-220||Diseño de bases de datos relacionales y consultas con SQL.|Modelo entidad-relación;Modelo relacional;Normalización;SQL
ELT-354|Señales y Sistemas|MAT-207, ELT-241||Cómo se representan y procesan las señales que viajan por una red.|Señales continuas y discretas;Sistemas lineales;Series y transformada de Fourier;Convolución
RDS-310|Electrónica Aplicada a Redes|RDS-220||Circuitos y dispositivos electrónicos que usan los equipos de comunicación.|Amplificadores;Osciladores;Filtros;Fuentes conmutadas
ELT-352|Sistemas Lógicos y Digitales I|||Diseño de circuitos digitales combinacionales.|Álgebra booleana;Compuertas;Mapas de Karnaugh;Codificadores y multiplexores
ELC-201|Diseño de Circuitos Integrados||E|Introducción a cómo se diseñan los chips.|Tecnología CMOS;Diseño de compuertas;Lenguajes de descripción de hardware
ELC-202|Instrumentación||E|Medir magnitudes físicas y convertirlas en señales eléctricas.|Sensores;Acondicionamiento de señales;Conversión analógica-digital`,
`INF-323|Sistemas Operativos I|INF-310||Cómo un sistema operativo administra procesos, memoria y archivos.|Procesos e hilos;Planificación;Gestión de memoria;Sistemas de archivos
INF-322|Base de Datos II|INF-312||SQL avanzado y administración de bases de datos.|Procedimientos y triggers;Transacciones;Índices y optimización;Seguridad
MAT-329|Investigación Operativa I|MAT-302||Optimizar decisiones con modelos matemáticos.|Programación lineal;Método simplex;Dualidad;Transporte y asignación
RDS-320|Interpretación de Sistemas y Señales|ELT-354, MAT-205||Análisis práctico de señales y sistemas con herramientas numéricas.|Análisis en frecuencia;Filtrado;Muestreo;Simulación
ELT-362|Sistemas Lógicos y Digitales II|ELT-352||Circuitos digitales secuenciales y máquinas de estados.|Flip-flops;Contadores y registros;Máquinas de estados;Memorias
ELC-203|Sistemas de Comunicación SCADA||E|Supervisión y control remoto de procesos industriales.|Arquitectura SCADA;PLC y sensores;Protocolos industriales
ELC-204|Televisión Digital||E|Cómo se codifica y se transmite el video digital.|Compresión de video;Modulación digital;Estándares de transmisión`,
`INF-423|Redes I|INF-323, ELT-354||Fundamentos de las redes de datos.|Modelos OSI y TCP/IP;Ethernet;Direccionamiento IP;Enrutamiento básico
INF-413|Sistemas Operativos II|INF-323||Temas avanzados: concurrencia, sistemas distribuidos y seguridad.|Concurrencia y sincronización;Interbloqueos;Sistemas distribuidos;Seguridad
MAT-419|Investigación Operativa II|MAT-329||Modelos para decidir en situaciones más complejas.|Programación entera;Redes y flujos;Teoría de colas;Simulación
ELT-374|Sistemas de Comunicación I|ELT-354, RDS-320||Principios para transmitir información mediante señales.|Modulación AM y FM;Ruido;Ancho de banda;Muestreo y PCM
RDS-410|Aplicación con Microprocesadores|INF-221, ELT-362||Sistemas basados en microprocesadores y microcontroladores.|Arquitectura de microcontroladores;Puertos y temporizadores;Interrupciones;Comunicación serial
ELC-205|Domótica||E|Automatización de viviendas y edificios.|Sensores y actuadores;Protocolos domóticos;Control remoto
ELC-206|Líneas de Transmisión y Antenas||E|Cómo se guían y se radian las ondas.|Líneas de transmisión;Adaptación de impedancias;Tipos de antenas;Propagación`,
`INF-423|Redes II|INF-423||Redes avanzadas: enrutamiento, conmutación y servicios.|Enrutamiento dinámico;VLAN;Calidad de servicio;Servicios de red
ECO-449|Preparación y Evaluación de Proyectos|MAT-419||Planificar y evaluar si un proyecto es viable.|Estudio de mercado y técnico;Flujo de caja;VAN y TIR;Evaluación social
ELT-384|Sistemas de Comunicación II|ELT-374||Comunicaciones digitales y sistemas de mayor complejidad.|Modulación digital;Detección de errores;Multiplexación;Enlaces de microondas y satélite
RDS-421|Taller de Análisis y Diseño de Redes|INF-433||Diseñar una red completa para un caso real.|Levantamiento de requisitos;Diseño lógico y físico;Direccionamiento;Documentación
RDS-429|Legislación en Redes y Comunicaciones|INF-433, ELT-374||Normas que regulan las telecomunicaciones y el uso de las redes.|Marco legal de las telecomunicaciones;Espectro radioeléctrico;Protección de datos;Delitos informáticos
ELC-207|Técnicas de Preparación para Ingeniería||E|Habilidades para estudiar y desempeñarse en ingeniería.|Métodos de estudio;Resolución de problemas;Redacción técnica
ELC-208|Redes Ad Hoc||E|Redes inalámbricas que se forman sin infraestructura fija.|Topologías móviles;Enrutamiento ad hoc;Redes de sensores`,
`RDS-511|Gestión y Administración de Redes|8.º semestre||Operar y vigilar una red en funcionamiento.|Monitoreo y SNMP;Gestión de fallas y rendimiento;Gestión de configuraciones;Documentación
RDS-512|Redes Inalámbricas y Comunicaciones Móviles|||Wi-Fi y redes móviles.|Estándares Wi-Fi;Cobertura y propagación;Redes celulares;Seguridad inalámbrica
RDS-519|Seguridad en Redes y Transmisión de Datos|||Proteger la información que circula por las redes.|Criptografía;Firewalls y VPN;Detección de intrusiones;Amenazas y buenas prácticas
INF-511|Taller de Grado I|||Preparación del proyecto de grado.|Perfil del proyecto;Metodología;Plan de trabajo
INF-513|Tecnología Web|||Cómo funcionan y se construyen las aplicaciones web.|HTML, CSS y JavaScript;Servidores web;Bases de datos en la web;Servicios y APIs`,
`INF-521|Taller de Grado II|9.º semestre||Desarrollo y defensa del trabajo de grado.|Desarrollo del proyecto;Redacción del documento;Defensa
GDI-522|Graduación Directa|||Modalidad de graduación de la carrera; los requisitos se consultan en la propia universidad.|`
];
const MALLA = MALLA_RAW.map(s => s.split('\n').map(l => { const [code, name, req, el, desc, topics] = l.split('|'); return { code, name, req, el: el === 'E', desc, topics: topics ? topics.split(';') : [] }; }));

// Biblioteca en internet: solo enlaces; el contenido se ve en el sitio original.
const LIB_CATS = ['Programación web', 'Bases de datos', 'Apps y software', 'Robótica y electrónica', 'Redes y sistemas', 'Computación básica', 'Ciencia', 'Creatividad y diseño', 'Lectura y cultura', 'Descargas'];
const LIBRERIA = [
  [0, 'MDN Web Docs', 'developer.mozilla.org', 'La referencia más completa de HTML, CSS y JavaScript, con guías para aprender.', 'https://developer.mozilla.org/es/'],
  [0, 'freeCodeCamp en español', 'freecodecamp.org', 'Artículos y cursos gratuitos para aprender a programar.', 'https://www.freecodecamp.org/espanol/'],
  [0, 'W3Schools HTML', 'w3schools.com', 'Tutoriales cortos con ejemplos para probar en el navegador.', 'https://www.w3schools.com/html/'],
  [0, 'Manual de PHP', 'php.net', 'Documentación oficial del lenguaje PHP en español.', 'https://www.php.net/manual/es/'],
  [0, 'Git: el libro oficial', 'git-scm.com', 'Aprende control de versiones desde cero, en español.', 'https://git-scm.com/book/es/v2'],
  [0, 'Roadmap.sh', 'roadmap.sh', 'Mapas de ruta para decidir qué estudiar en cada área de programación.', 'https://roadmap.sh/'],
  [1, 'SQLBolt', 'sqlbolt.com', 'Lecciones interactivas de SQL, en inglés, para practicar consultas.', 'https://sqlbolt.com/'],
  [1, 'Documentación de MySQL', 'dev.mysql.com', 'Manual oficial del gestor de bases de datos MySQL.', 'https://dev.mysql.com/doc/'],
  [1, 'Documentación de MongoDB', 'mongodb.com', 'Guías oficiales de la base de datos NoSQL MongoDB.', 'https://www.mongodb.com/docs/'],
  [1, 'Firebase', 'firebase.google.com', 'Bases de datos en tiempo real y servicios en la nube.', 'https://firebase.google.com/docs'],
  [2, 'Android Developers', 'developer.android.com', 'Guías y herramientas oficiales para crear apps Android.', 'https://developer.android.com/'],
  [2, 'Flutter', 'docs.flutter.dev', 'Documentación para crear apps multiplataforma con Flutter.', 'https://docs.flutter.dev/'],
  [2, 'Dart', 'dart.dev', 'El lenguaje que usa Flutter, con tutoriales oficiales.', 'https://dart.dev/'],
  [3, 'Arduino', 'docs.arduino.cc', 'Documentación oficial, tutoriales y referencia del lenguaje.', 'https://docs.arduino.cc/'],
  [3, 'Tinkercad', 'tinkercad.com', 'Simula circuitos y Arduino en el navegador, sin comprar nada.', 'https://www.tinkercad.com/'],
  [3, 'Wokwi', 'wokwi.com', 'Simulador en línea de Arduino, ESP32 y más.', 'https://wokwi.com/'],
  [4, 'Cisco Networking Academy', 'netacad.com', 'Cursos de redes, ciberseguridad y sistemas.', 'https://www.netacad.com/'],
  [4, 'Linux Journey', 'linuxjourney.com', 'Aprende Linux por lecciones graduales, en inglés.', 'https://linuxjourney.com/'],
  [4, 'Documentación de Docker', 'docs.docker.com', 'Cómo trabajar con contenedores, paso a paso.', 'https://docs.docker.com/'],
  [5, 'Scratch', 'scratch.mit.edu', 'Programa con bloques y comparte tus proyectos.', 'https://scratch.mit.edu/'],
  [5, 'Code.org', 'code.org', 'Cursos de programación para todas las edades.', 'https://code.org/'],
  [5, 'Khan Academy: computación', 'es.khanacademy.org', 'Lecciones de programación e informática, en español.', 'https://es.khanacademy.org/computing'],
  [5, 'Soporte de Microsoft', 'support.microsoft.com', 'Ayuda oficial de Word, Excel y PowerPoint.', 'https://support.microsoft.com/es-es'],
  [5, 'LibreOffice', 'es.libreoffice.org', 'Suite de oficina gratuita y de código abierto.', 'https://es.libreoffice.org/'],
  [5, 'Inkscape', 'inkscape.org', 'Programa gratuito de dibujo vectorial.', 'https://inkscape.org/es/'],
  [5, 'CmapTools', 'cmap.ihmc.us', 'Software gratuito para crear mapas conceptuales.', 'https://cmap.ihmc.us/cmaptools/'],
  [6, 'PhET Simulaciones', 'phet.colorado.edu', 'Simulaciones interactivas gratuitas de física, química, biología y matemática.', 'https://phet.colorado.edu/es/'],
  [6, 'NASA', 'nasa.gov', 'Noticias, imágenes y misiones de la agencia espacial estadounidense.', 'https://www.nasa.gov/'],
  [6, 'Khan Academy: ciencias', 'es.khanacademy.org', 'Lecciones de ciencias en español.', 'https://es.khanacademy.org/science'],
  [6, 'National Geographic', 'nationalgeographic.es', 'Reportajes de naturaleza, ciencia, historia y cultura.', 'https://www.nationalgeographic.es/'],
  [7, 'GIMP', 'gimp.org', 'Editor de imágenes gratuito y de código abierto.', 'https://www.gimp.org/'],
  [7, 'Krita', 'krita.org', 'Programa gratuito de pintura e ilustración digital.', 'https://krita.org/es/'],
  [7, 'Blender', 'blender.org', 'Modelado 3D y animación, gratuito y de código abierto.', 'https://www.blender.org/'],
  [7, 'Audacity', 'audacityteam.org', 'Editor de audio gratuito y de código abierto.', 'https://www.audacityteam.org/'],
  [8, 'Biblioteca Virtual Miguel de Cervantes', 'cervantesvirtual.com', 'Obras de dominio público y estudios sobre literatura en español.', 'https://www.cervantesvirtual.com/'],
  [8, 'Project Gutenberg', 'gutenberg.org', 'Libros de dominio público para leer o descargar legalmente.', 'https://www.gutenberg.org/'],
  [8, 'Wikisource', 'es.wikisource.org', 'Biblioteca libre de textos de dominio público.', 'https://es.wikisource.org/'],
  [8, 'UNESCO', 'unesco.org', 'Información sobre educación, ciencia y cultura en el mundo.', 'https://www.unesco.org/es'],
  [8, 'Wikipedia en español', 'es.wikipedia.org', 'Enciclopedia libre para empezar a investigar un tema.', 'https://es.wikipedia.org/'],
  [9, 'Tarjeta navideña (JPG)', 'LLUVIA REDES', 'Descarga la tarjeta navideña ilustrada para compartirla.', 'tarjeta-navidena.jpg'],
  [5, 'PSeInt', 'pseint.sourceforge.net', 'Practica algoritmos y pseudocódigo con un intérprete sencillo.', 'https://pseint.sourceforge.net/']
];

// Frases y reflexiones.
const FRASES = [
  ['Aprender algo nuevo cada día es la mejor inversión.', 'LLUVIA REDES'],
  ['El error es solo un dato que te acerca a la solución.', 'LLUVIA REDES'],
  ['Compartir lo que sabes multiplica lo que sabes.', 'LLUVIA REDES'],
  ['Un gran programa empieza con una pregunta pequeña.', 'LLUVIA REDES'],
  ['La paciencia también es una habilidad técnica.', 'LLUVIA REDES'],
  ['La tecnología con ética construye futuro.', 'LLUVIA REDES'],
  ['Innovar también es cuidar la Madre Tierra.', 'LLUVIA REDES']
];
const REFLEXIONES = [
  { title: 'Aprender es un camino sin meta final', text: 'Cada herramienta que dominamos nos muestra diez más por descubrir. Lejos de agobiarnos, eso nos recuerda que siempre hay algo emocionante por delante.' },
  { title: 'En informática nos reinventamos cada día', text: 'La tecnología cambia sin pausa, y por eso la capacitación constante no es un extra: es parte del oficio. Quien sigue aprendiendo nunca se queda atrás.' },
  { title: 'Tecnología con ética y con la Madre Tierra', text: 'Un buen sistema no solo funciona: respeta a las personas, protege su información y cuida el entorno, desde el reciclaje de los equipos hasta el uso eficiente de los recursos.' },
  { title: 'Enseñar es volver a aprender', text: 'Cuando explico algo en voz alta descubro lo que realmente entendí. Compartir el conocimiento nos hace mejores estudiantes.' },
  { title: 'La tecnología es mejor cuando conecta', text: 'Una buena idea cobra vida cuando alguien más la usa, la mejora y la comparte de nuevo.' }
];

// Mensajes de la tarjeta navideña.
const MENSAJES = [
  'Que esta Navidad nos recuerde el valor de compartir, agradecer y mantener la esperanza. Que el Año Nuevo 2027 llegue con nuevas oportunidades, aprendizajes, salud, paz y muchos motivos para sonreír.',
  'Que la magia de la Navidad llene tu hogar de amor, paz y alegría.',
  'Que el nuevo año llegue con salud, esperanza y muchos motivos para sonreír.'
];

/* ---------- 2) FUNCIONES ---------- */
const $ = (s, r = document) => r.querySelector(s);
const nz = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Imagen ilustrativa generada como SVG (no necesita archivos externos).
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600); }
function thumb(catId) {
  const c = typeof catId === 'string' ? CATS[catId] : catId, h = c.hue;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h},70%,18%)"/><stop offset="1" stop-color="hsl(${h + 60},75%,38%)"/></linearGradient></defs><rect width="320" height="180" fill="url(#g)"/><g stroke="hsl(${h},90%,75%)" stroke-opacity=".35" stroke-width="2" fill="none"><circle cx="270" cy="30" r="40"/><circle cx="270" cy="30" r="64"/><path d="M0 150h110l20-24h60"/></g><text x="160" y="104" text-anchor="middle" font-family="monospace" font-size="52" font-weight="700" fill="#fff" fill-opacity=".92">${c.glyph}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// --- Publicaciones: búsqueda + filtros ---
const state = { cat: 'todas', q: '', group: null, area: null, areaName: '' };
function renderChips() {
  const box = $('#chips');
  const items = [['todas', 'Todas'], ...Object.entries(CATS).map(([k, v]) => [k, v.label])];
  box.innerHTML = '';
  items.forEach(([id, label]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = label;
    b.setAttribute('aria-pressed', String(state.cat === id && !state.group));
    b.onclick = () => { state.cat = id; state.group = null; state.area = null; renderPosts(); renderChips(); };
    box.appendChild(b);
  });
}
function renderPosts() {
  const q = state.q.trim().toLowerCase();
  const list = POSTS.filter(p =>
    (state.cat === 'todas' || p.cat === state.cat) &&
    (!state.group || p.group === state.group) && (!state.area || state.area.includes(p.cat)) &&
    (!q || (p.title + ' ' + p.desc + ' ' + CATS[p.cat].label).toLowerCase().includes(q)));
  const box = $('#posts'); box.innerHTML = '';
  list.forEach(p => {
    const el = document.createElement('article'); el.className = 'card';
    el.innerHTML = `<img class="thumb" alt="" src="${thumb(p.cat)}"><div class="body"><span class="tag"></span><h3></h3><span class="date"></span><p></p><button class="more" type="button">Leer más</button></div>`;
    $('.tag', el).textContent = CATS[p.cat].label; $('.date', el).textContent = fmtDate(p.date);
    $('h3', el).textContent = p.title; $('p', el).textContent = p.desc;
    $('.more', el).onclick = () => openPost(p);
    box.appendChild(el);
  });
  $('#empty').hidden = list.length > 0;
  $('#filterInfo').hidden = !(state.group || state.area);
  $('#filterName').textContent = state.area ? state.areaName : ({ tecnologia: 'Tecnología', programacion: 'Programación' }[state.group] || '');
}
$('#clearFilter').onclick = () => { state.group = null; state.area = null; renderPosts(); renderChips(); };
$('#search').addEventListener('input', e => { state.q = e.target.value; renderPosts(); });

// --- Ventana de lectura ---
const modal = $('#modal');
function openPost(p) {
  $('#modalBody').innerHTML = `<img class="thumb" alt="" src="${thumb(p.cat || p)}"><span class="tag"></span><h3></h3><p></p><div class="btn-row share-row"></div>`;
  $('#modalBody .tag').textContent = p.tag || CATS[p.cat].label;
  $('#modalBody h3').textContent = p.title; $('#modalBody p').textContent = p.body;
  if (p.list) { const ul = document.createElement('ul'); p.list.forEach(x => { const li = document.createElement('li'); li.textContent = x; ul.appendChild(li); }); { const a0 = $('#modalBody p'); if (p.listTitle) { const h4 = document.createElement('h4'); h4.textContent = p.listTitle; a0.after(h4); h4.after(ul); } else a0.after(ul); } }
  if (p.q) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn primary'; b.textContent = 'Ver publicaciones relacionadas';
    b.onclick = () => { modal.close(); state.q = p.q; $('#search').value = p.q; state.cat = 'todas'; state.group = null; state.area = null; renderPosts(); renderChips(); $('#publicaciones').scrollIntoView(); };
    $('#modalBody .share-row').before(b); }
  shareButtons($('#modalBody .share-row'), p.title);
  decorate(p);
  modal.showModal();
  modal.scrollTop = 0; $('#modalProg').style.width = '0';
}

// Complementos del artículo: imagen, fecha, secciones, etiquetas, referencias y artículos relacionados.
function decorate(p) {
  const body = $('#modalBody'), anchor = $('.btn.primary', body) || $('.share-row', body);
  const h4 = t => { const h = document.createElement('h4'); h.textContent = t; return h; };
  if (p.img) $('.thumb', body).src = (p.img.startsWith('img/') && $('#cardImg')) ? $('#cardImg').src : p.img;
  if (p.date) $('.tag', body).textContent += ' · ' + fmtDate(p.date);
  (p.sections || []).forEach(([t, x]) => { const q = document.createElement('p'); q.textContent = x; anchor.before(h4(t), q); });
  if (p.tags && p.tags.length) { const d = document.createElement('div'); d.className = 'tags'; p.tags.forEach(t => { const s = document.createElement('span'); s.textContent = '#' + t; d.appendChild(s); }); anchor.before(d); }
  const refs = p.refs || (p.cat && REFS[p.cat]);
  if (refs) { const ul = document.createElement('ul'); refs.forEach(([t, u]) => { const li = document.createElement('li'), a = document.createElement('a'); a.href = u; a.textContent = t + ' ↗'; a.target = '_blank'; a.rel = 'noopener noreferrer'; li.appendChild(a); ul.appendChild(li); }); anchor.before(h4('Para seguir aprendiendo'), ul); }
  if (p.cat && p.date) {
    const rel = POSTS.filter(x => x !== p && x.cat === p.cat).slice(0, 3);
    if (rel.length) { const d = document.createElement('div'); d.className = 'rel'; rel.forEach(x => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = x.title; b.onclick = () => openPost(x); d.appendChild(b); }); anchor.before(h4('Artículos relacionados'), d); }
  }
}
modal.addEventListener('scroll', () => { const m = modal; $('#modalProg').style.width = (m.scrollTop / ((m.scrollHeight - m.clientHeight) || 1) * 100) + '%'; });
$('#modalClose').onclick = () => modal.close();
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

// --- Robótica y educación ---
function renderRes(list, sel) {
  const box = $(sel);
  list.forEach(r => {
    const el = document.createElement('article'); el.className = 'card res';
    el.innerHTML = '<span class="ico" aria-hidden="true"></span><h3></h3><p></p><button class="more" type="button">Ver más</button>';
    $('.ico', el).textContent = r.ico; $('h3', el).textContent = r.title; $('p', el).textContent = r.desc;
    $('.more', el).onclick = () => openPost(r);
    box.appendChild(el);
  });
}

// --- Compartir (redes sociales, enlace y compartir nativo del celular) ---
function shareButtons(box, text) {
  const url = location.href.split('#')[0], t = encodeURIComponent(text), u = encodeURIComponent(url);
  const links = [
    ['WhatsApp', `https://wa.me/?text=${t}%20${u}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}&quote=${t}`],
    ['X', `https://twitter.com/intent/tweet?text=${t}&url=${u}`],
    ['Telegram', `https://t.me/share/url?url=${u}&text=${t}`]
  ];
  links.forEach(([n, href]) => {
    const a = document.createElement('a'); a.className = 'btn'; a.textContent = n; a.href = href; a.target = '_blank'; a.rel = 'noopener';
    box.appendChild(a);
  });
  const copy = document.createElement('button'); copy.type = 'button'; copy.className = 'btn'; copy.textContent = 'Copiar enlace';
  copy.onclick = async () => {
    try { await navigator.clipboard.writeText(text + ' ' + url); copy.textContent = '¡Copiado!'; }
    catch (e) { copy.textContent = 'No se pudo copiar'; }
    setTimeout(() => copy.textContent = 'Copiar enlace', 1800);
  };
  box.appendChild(copy);
  if (navigator.share) {
    const nat = document.createElement('button'); nat.type = 'button'; nat.className = 'btn'; nat.textContent = 'Compartir…';
    nat.onclick = () => navigator.share({ title: 'LLUVIA REDES', text, url }).catch(() => {});
    box.appendChild(nat);
  }
}

// --- Tarjeta digital de Navidad ---
const sel = $('#cardMsg');
MENSAJES.forEach((m, i) => { const o = document.createElement('option'); o.value = i; o.textContent = m.length > 60 ? m.slice(0, 57) + '…' : m; sel.appendChild(o); });
function xmasText() {
  const n = $('#toName').value.trim();
  return (n ? `Para ${n}: ` : '') + MENSAJES[sel.value] + ' ¡Feliz Navidad y próspero Año Nuevo 2027!';
}
function drawCard() {
  const n = $('#toName').value.trim();
  $('#gTo').textContent = n ? `Para ${n}` : '';
  $('#gMsg').textContent = MENSAJES[sel.value];
}
['input', 'change'].forEach(ev => { $('#toName').addEventListener(ev, drawCard); sel.addEventListener(ev, drawCard); });
document.querySelectorAll('.sw').forEach(b => b.onclick = () => {
  $('#greeting').className = 'greeting ' + b.dataset.style;
  document.querySelectorAll('.sw').forEach(x => x.setAttribute('aria-pressed', x === b));
});
drawCard();
// Los botones de compartir leen el texto actual al hacer clic.
(function () {
  const box = $('#xmasShare');
  const names = [['WhatsApp', t => `https://wa.me/?text=${t}`], ['Facebook', t => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(location.href)}&quote=${t}`], ['X', t => `https://twitter.com/intent/tweet?text=${t}`]];
  names.forEach(([n, f]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = n;
    b.onclick = () => open(f(encodeURIComponent(xmasText() + ' ' + location.href.split('#')[0])), '_blank', 'noopener');
    box.appendChild(b);
  });
  const c = document.createElement('button'); c.type = 'button'; c.className = 'btn'; c.textContent = 'Copiar saludo';
  c.onclick = async () => { try { await navigator.clipboard.writeText(xmasText()); c.textContent = '¡Copiado!'; } catch (e) { c.textContent = 'No se pudo copiar'; } setTimeout(() => c.textContent = 'Copiar saludo', 1800); };
  box.appendChild(c);
  if (navigator.share) { const s = document.createElement('button'); s.type = 'button'; s.className = 'btn'; s.textContent = 'Compartir…'; s.onclick = () => navigator.share({ title: 'Feliz Navidad', text: xmasText() }).catch(() => {}); box.appendChild(s); }
})();

// --- Reflexiones ---
let qi = 0;
function showQuote() { $('#quoteText').textContent = '«' + FRASES[qi][0] + '»'; $('#quoteBy').textContent = FRASES[qi][1]; }
$('#quoteBtn').onclick = () => { qi = (qi + 1) % FRASES.length; showQuote(); };
REFLEXIONES.forEach(r => {
  const a = document.createElement('article'); a.innerHTML = '<h3></h3><p></p>';
  $('h3', a).textContent = r.title; $('p', a).textContent = r.text; $('#reflexList').appendChild(a);
});

// --- Contacto: la idea se guarda solo en este navegador (no hay servidor) ---
const FORM_ENDPOINT = ''; // Para recibir mensajes: crea un formulario en Formspree (u otro servicio) y pega aquí su URL.
$('#formNote').textContent = FORM_ENDPOINT
  ? 'Tu mensaje se envía mediante un servicio externo de formularios. No escribas datos personales innecesarios.'
  : 'Por ahora este formulario guarda tu mensaje solo en este navegador y no llega a la autora. Para recibir mensajes de visitantes hay que conectar un servicio externo, como Formspree (ver FORM_ENDPOINT en js/script.js).';
$('#ideaForm').addEventListener('submit', async e => {
  e.preventDefault();
  const ok = $('#ideaOk'), tipo = $('#ideaTopic').value, texto = $('#idea').value;
  try {
    if (FORM_ENDPOINT) {
      const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ tipo, mensaje: texto }) });
      if (!r.ok) throw new Error('envío fallido');
      ok.textContent = '¡Gracias! Tu mensaje fue enviado.';
    } else {
      try { const k = JSON.parse(localStorage.getItem('lr-ideas') || '[]'); k.push({ tipo, texto }); localStorage.setItem('lr-ideas', JSON.stringify(k)); } catch (err) {}
      ok.textContent = '¡Gracias! Tu mensaje quedó guardado en este navegador.';
    }
    $('#idea').value = ''; toast('Mensaje registrado');
  } catch (err) { ok.textContent = 'No se pudo enviar. Inténtalo de nuevo más tarde.'; }
  ok.hidden = false;
});
shareButtons($('#siteShare'), 'Conoce LLUVIA REDES: conectando ideas, compartiendo conocimientos.');

// --- Menú móvil, filtros desde el menú y tema ---
const menu = $('#menu'), burger = $('#burger');
burger.onclick = () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); burger.textContent = o ? '✕' : '☰'; };
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.textContent = '☰';
  if (a.dataset.group) { state.group = a.dataset.group; state.area = null; state.cat = 'todas'; state.q = ''; $('#search').value = ''; } else if (a.getAttribute('href') === '#publicaciones') { state.group = null; state.area = null; }
  renderPosts(); renderChips();
}));
$('.hero .btn.primary').addEventListener('click', () => { state.group = null; state.area = null; state.cat = 'todas'; renderPosts(); renderChips(); });
function setTheme(t) { document.documentElement.dataset.theme = t; try { localStorage.setItem('lr-theme', t); } catch (e) {} }
try { setTheme(localStorage.getItem('lr-theme') || 'light'); } catch (e) { setTheme('light'); }
$('#themeBtn').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

// --- Botón volver arriba ---
const toTopBtn = $('#toTop');
addEventListener('scroll', () => { toTopBtn.hidden = scrollY < 600; }, { passive: true });
toTopBtn.onclick = () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });

// --- Efectos: lluvia luminosa (portada), nieve y estrellas (Navidad) ---
function fx(canvas, make, step) {
  if (reduce) return;
  const ctx = canvas.getContext('2d'); let W, H, items = [], on = false;
  const size = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; items = Array.from({ length: Math.round(W / 22) }, () => make(W, H)); };
  size(); addEventListener('resize', size);
  new IntersectionObserver(es => { on = es[0].isIntersecting; if (on) loop(); }).observe(canvas);
  function loop() { if (!on) return; ctx.clearRect(0, 0, W, H); items.forEach(i => step(ctx, i, W, H)); requestAnimationFrame(loop); }
}
fx($('#rain'),
  (W, H) => ({ x: Math.random() * W, y: Math.random() * H, l: 14 + Math.random() * 40, v: 1.5 + Math.random() * 3, c: Math.random() < .2 ? '184,134,11' : '47,160,111' }),
  (ctx, d, W, H) => { d.y += d.v; if (d.y > H) { d.y = -d.l; d.x = Math.random() * W; } ctx.strokeStyle = `rgba(${d.c},.45)`; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x, d.y + d.l); ctx.stroke(); });
fx($('#snow'),
  (W, H) => ({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2, v: .3 + Math.random() * .8, o: Math.random() * 6 }),
  (ctx, d, W, H) => { d.y += d.v; d.o += .01; d.x += Math.sin(d.o) * .3; if (d.y > H) { d.y = -4; d.x = Math.random() * W; } ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill(); });
for (let i = 0; i < 26; i++) {
  const s = document.createElement('span');
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 60}%;animation-delay:${Math.random() * 3}s`;
  $('#stars').appendChild(s);
}

// --- Inicio ---
renderChips(); renderPosts(); showQuote();
renderRes(ROBOTICA, '#roboCards'); renderRes(EDUCACION, '#eduCards');

// --- Competencias, ruta de aprendizaje y mini laboratorio ---
COMPETENCIAS.forEach(c => {
  const el = document.createElement('article'); el.className = 'card res';
  el.innerHTML = '<span class="ico" aria-hidden="true"></span><h3></h3><p></p>';
  $('.ico', el).textContent = c.ico; $('h3', el).textContent = c.t; $('p', el).textContent = c.d;
  $('#compCards').appendChild(el);
});
const dec = $('#decIn');
function lab() {
  const n = Math.max(0, Math.min(65535, parseInt(dec.value, 10) || 0)), s = n.toString(2), b = s.padStart(Math.ceil(s.length / 4) * 4, '0');
  $('#bits').innerHTML = [...b].map(x => `<span class="bit${x === '1' ? ' on' : ''}">${x}</span>`).join('');
  $('#labOut').innerHTML = `<li>Binario: <b>${b}</b></li><li>Octal: <b>${n.toString(8)}</b></li><li>Hexadecimal: <b>${n.toString(16).toUpperCase()}</b></li>`;
}
dec.addEventListener('input', lab); lab();
shareButtons($('#xcardShare'), 'Feliz Navidad y próspero Año Nuevo 2027. Con mucho cariño, Paola Churqui.');

// --- Plan de estudios interactivo ---
let planYear = 0;
function renderPlan() {
  const tabs = $('#planTabs'), box = $('#plan'); tabs.innerHTML = ''; box.innerHTML = '';
  PLAN.forEach((y, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = y.t;
    b.setAttribute('aria-pressed', String(i === planYear)); b.onclick = () => { planYear = i; renderPlan(); }; tabs.appendChild(b);
  });
  PLAN[planYear].m.forEach(([code, name, hrs, units, q]) => {
    const el = document.createElement('article'); el.className = 'card res';
    el.innerHTML = '<span class="tag"></span><h3></h3><p></p><button class="more" type="button">Ver unidades</button>';
    $('.tag', el).textContent = code; $('h3', el).textContent = name; $('p', el).textContent = hrs + ' horas por semana · ' + units.length + ' unidades';
    $('.more', el).onclick = () => openPost({ tag: code + ' · ' + hrs + ' h/semana', title: name, glyph: code.slice(0, 3), hue: (code.charCodeAt(0) * 17 + planYear * 60) % 360,
      body: 'Unidades temáticas de esta materia:', list: units, q });
    box.appendChild(el);
  });
}
renderPlan();

// --- Laboratorio de compuertas lógicas ---
const gA = $('#gA'), gB = $('#gB');
function gates() {
  const a = +gA.checked, b = +gB.checked;
  $('#gOut').innerHTML = [['A AND B', a & b], ['A OR B', a | b], ['A XOR B', a ^ b], ['A NAND B', +!(a & b)], ['NOT A', +!a]].map(([n, v]) => `<li>${n} = <b>${v}</b></li>`).join('');
}
gA.onchange = gB.onchange = gates; gates();

// --- Computación práctica y biblioteca en internet ---
COMPUTACION.push(...NEW_COMPU);
renderRes(COMPUTACION, '#compuCards');
let libCat = -1, libQ = '';
function renderLib() {
  const tabs = $('#libTabs'), box = $('#libCards'); tabs.innerHTML = ''; box.innerHTML = '';
  ['Todas', ...LIB_CATS].forEach((c, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = c;
    b.setAttribute('aria-pressed', String(i - 1 === libCat)); b.onclick = () => { libCat = i - 1; renderLib(); }; tabs.appendChild(b);
  });
  const q = nz(libQ);
  const list = LIBRERIA.filter(r => (libCat < 0 || r[0] === libCat) && (!q || nz(r[1] + ' ' + r[2] + ' ' + r[3] + ' ' + LIB_CATS[r[0]]).includes(q)));
  $('#libEmpty').hidden = list.length > 0;
  list.forEach(([cat, title, host, desc, url]) => {
    const el = document.createElement('article'); el.className = 'card res';
    const dl = url.startsWith('img/');
    el.innerHTML = '<span class="tag"></span><h3></h3><p></p><a class="btn ghost"></a>';
    $('.tag', el).textContent = host; $('h3', el).textContent = title; $('p', el).textContent = desc;
    const a = $('a', el); a.href = dl ? ($('#cardImg') ? $('#cardImg').src : url) : url;
    if (dl) { a.download = 'tarjeta-navidena-paola-churqui.jpg'; a.textContent = 'Descargar'; }
    else { a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = 'Abrir sitio ↗'; a.setAttribute('aria-label', 'Abrir ' + title + ' en una pestaña nueva'); }
    box.appendChild(el);
  });
}
$('#libQ').addEventListener('input', e => { libQ = e.target.value; renderLib(); });
renderLib();

// ===== Ampliación v2: inicio, áreas, malla, proyectos, buscador general y pie =====
function postCard(p) {
  const el = document.createElement('article'); el.className = 'card';
  el.innerHTML = `<img class="thumb" alt="" src="${thumb(p.cat)}"><div class="body"><span class="tag"></span><h3></h3><span class="date"></span><p></p><button class="more" type="button">Leer más</button></div>`;
  $('.tag', el).textContent = CATS[p.cat].label; $('.date', el).textContent = fmtDate(p.date); $('h3', el).textContent = p.title; $('p', el).textContent = p.desc;
  $('.more', el).onclick = () => openPost(p); return el;
}
[...POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6).forEach(p => $('#recentCards').appendChild(postCard(p)));
POSTS.filter(p => p.featured).slice(0, 3).forEach(p => $('#featCards').appendChild(postCard(p)));
renderRes(PROYECTOS.slice(0, 1), '#featCards');
$('#allPostsBtn').onclick = () => { state.group = null; state.area = null; state.cat = 'todas'; state.q = ''; $('#search').value = ''; renderPosts(); renderChips(); };
FRASES.push(['La curiosidad es el motor del aprendizaje.', 'LLUVIA REDES'], ['Crear es otra forma de entender.', 'LLUVIA REDES'], ['El conocimiento crece cuando se comparte.', 'LLUVIA REDES']);
function homeQ() { $('#homeQuote').textContent = '«' + FRASES[Math.floor(Math.random() * FRASES.length)][0] + '»'; }
$('#homeQuoteBtn').onclick = homeQ; homeQ();

function areaGo(a) {
  const n = POSTS.filter(p => a.cats.includes(p.cat)).length, go = sel => $(sel).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  if (n) { state.area = a.cats; state.areaName = a.t; state.group = null; state.cat = 'todas'; state.q = ''; $('#search').value = ''; renderPosts(); renderChips(); go('#publicaciones'); }
  else if (a.href) go(a.href); else toast('Esta área todavía no tiene publicaciones. ¡Pronto habrá contenido!');
}
AREAS.forEach(a => {
  const n = POSTS.filter(p => a.cats.includes(p.cat)).length;
  const el = document.createElement('button'); el.type = 'button'; el.className = 'card res area-card';
  el.innerHTML = '<span class="ico" aria-hidden="true"></span><h3></h3><p></p><ul></ul><span class="count"></span>';
  $('.ico', el).textContent = a.ico; $('h3', el).textContent = a.t; $('p', el).textContent = a.d;
  a.sub.forEach(s => { const li = document.createElement('li'); li.textContent = s; $('ul', el).appendChild(li); });
  $('.count', el).textContent = n ? n + (n === 1 ? ' publicación' : ' publicaciones') + ' →' : (a.href ? 'Ver sección →' : 'Próximamente');
  el.onclick = () => areaGo(a); $('#areaCards').appendChild(el);
});

// Explicaciones introductorias para los temas de Redes y Telecomunicaciones.
const NETWORK_TOPIC_GUIDES = {
  'Modelos OSI y TCP/IP': 'Los modelos OSI y TCP/IP organizan la comunicación en capas. OSI presenta siete capas de referencia y TCP/IP agrupa las funciones usadas en Internet. Permiten ubicar dónde ocurre una falla y entender cómo cooperan los protocolos.',
  'Ethernet': 'Ethernet es una tecnología de redes locales cableadas. Define cómo se organizan las tramas y cómo los dispositivos intercambian datos a través de medios como el cable de par trenzado y la fibra.',
  'Direccionamiento IP': 'El direccionamiento IP identifica las interfaces de los dispositivos dentro de una red. La dirección, la máscara o prefijo y la puerta de enlace permiten determinar la red local y enviar tráfico hacia otras redes.',
  'Enrutamiento básico': 'El enrutamiento permite que los paquetes lleguen a redes diferentes. Los routers consultan sus tablas de rutas y eligen el siguiente salto según la dirección IP de destino.',
  'Enrutamiento dinámico': 'Los protocolos de enrutamiento dinámico intercambian información entre routers para aprender y actualizar rutas. Se estudian métricas, convergencia y protocolos como RIP, OSPF y BGP a nivel introductorio.',
  'VLAN': 'Una VLAN divide una red conmutada en segmentos lógicos independientes. Ayuda a separar departamentos o tipos de equipos, reducir dominios de difusión y aplicar políticas de seguridad.',
  'Calidad de servicio': 'La calidad de servicio (QoS) clasifica y prioriza determinados flujos de tráfico. Es útil para reducir retardos y variaciones en aplicaciones sensibles como voz y videollamadas.',
  'Servicios de red': 'Los servicios de red permiten que los equipos se configuren y comuniquen. Entre los más habituales están DHCP para asignar direcciones, DNS para resolver nombres y servicios web para entregar páginas y aplicaciones.',
  'DHCP': 'DHCP asigna automáticamente parámetros de red, como dirección IP, máscara, puerta de enlace y servidores DNS. Facilita administrar muchos dispositivos sin configurar cada uno manualmente.',
  'DNS': 'DNS traduce nombres de dominio legibles, como un sitio web, a direcciones IP. Su estructura distribuida permite localizar servicios sin memorizar direcciones numéricas.',
  'Monitoreo y SNMP': 'El monitoreo observa disponibilidad, uso y rendimiento de los dispositivos. SNMP permite consultar información de routers, switches y servidores mediante agentes y sistemas gestores.',
  'Gestión de fallas y rendimiento': 'La gestión de fallas identifica, registra y corrige incidentes. La gestión del rendimiento analiza indicadores como utilización, latencia, pérdida de paquetes y disponibilidad.',
  'Gestión de configuraciones': 'La gestión de configuraciones mantiene inventarios, respaldos y registros de los cambios realizados en los equipos. Permite recuperar configuraciones y detectar modificaciones no autorizadas.',
  'Documentación': 'La documentación de red registra topología, direccionamiento, inventario, configuraciones y procedimientos. Es esencial para mantener la infraestructura y facilitar el soporte técnico.',
  'Estándares Wi-Fi': 'Wi-Fi es una familia de tecnologías de red inalámbrica basada en estándares IEEE 802.11. Se estudian bandas de frecuencia, canales, generaciones, velocidad teórica y compatibilidad.',
  'Cobertura y propagación': 'La cobertura inalámbrica depende de la potencia, frecuencia, antenas, distancia y obstáculos. La propagación explica cómo las ondas se reflejan, difractan y atenúan en el entorno.',
  'Redes celulares': 'Las redes celulares dividen el territorio en celdas atendidas por estaciones base. La movilidad permite que un dispositivo cambie de celda mientras mantiene la comunicación.',
  'Seguridad inalámbrica': 'La seguridad inalámbrica protege el acceso y los datos transmitidos por Wi-Fi. Incluye autenticación, cifrado, contraseñas robustas, actualización de equipos y segmentación de usuarios.',
  'Criptografía': 'La criptografía protege información mediante técnicas de cifrado, descifrado, hash y firmas digitales. Ayuda a mantener confidencialidad, integridad, autenticidad y no repudio.',
  'Firewalls y VPN': 'Un firewall filtra el tráfico según reglas de seguridad. Una VPN crea un túnel protegido sobre una red pública para conectar usuarios o sedes de forma segura.',
  'Detección de intrusiones': 'Los sistemas de detección de intrusiones analizan eventos y tráfico para identificar comportamientos sospechosos. Pueden generar alertas para que el administrador investigue.',
  'Amenazas y buenas prácticas': 'Las amenazas incluyen malware, phishing, robo de credenciales y accesos no autorizados. Las buenas prácticas combinan actualizaciones, copias de seguridad, mínimo privilegio y capacitación.',
  'Diseño lógico y físico': 'El diseño lógico define subredes, VLAN, direccionamiento y políticas. El diseño físico determina ubicación de equipos, cableado, racks, canalizaciones y puntos de acceso.',
  'Levantamiento de requisitos': 'El levantamiento de requisitos identifica usuarios, aplicaciones, cantidad de equipos, cobertura, disponibilidad, seguridad y presupuesto antes de diseñar una red.',
  'Direccionamiento': 'El plan de direccionamiento distribuye prefijos y direcciones IP de forma ordenada. El subnetting permite dividir una red en subredes según la cantidad de segmentos y hosts necesarios.',
  'Documentación de red': 'Un expediente técnico puede incluir diagramas, tablas IP, inventario, etiquetas, respaldos de configuración y procedimientos de mantenimiento.',
  'Modulación AM y FM': 'La modulación AM modifica la amplitud de una portadora y la FM modifica su frecuencia. Ambas permiten transportar información mediante ondas electromagnéticas.',
  'Ancho de banda': 'El ancho de banda describe la capacidad de un canal para transportar información en un intervalo de frecuencias o, en redes digitales, suele asociarse a la tasa máxima de transmisión.',
  'Ruido': 'El ruido es una perturbación no deseada que altera una señal. Puede reducir la calidad de recepción y aumentar errores; se estudia su origen, medición y relación señal-ruido.',
  'Muestreo y PCM': 'El muestreo toma valores de una señal analógica en instantes regulares. PCM representa esas muestras mediante valores cuantizados y códigos binarios.',
  'Sensores y actuadores': 'Los sensores convierten magnitudes físicas en señales que un sistema puede medir. Los actuadores ejecutan acciones, por ejemplo activar un motor, una válvula o una alarma.',
  'Protocolos industriales': 'Los protocolos industriales permiten intercambiar datos entre controladores, sensores y sistemas de supervisión. Se valoran interoperabilidad, tiempos de respuesta y confiabilidad.',
  'Topologías móviles': 'Las topologías móviles describen cómo se conectan los nodos cuando cambian de posición. La red debe adaptarse a enlaces variables y a la movilidad de los dispositivos.',
  'Enrutamiento ad hoc': 'En una red ad hoc los dispositivos pueden reenviar paquetes entre sí sin depender de un router central. Los protocolos deben descubrir rutas y adaptarse a cambios frecuentes.',
  'Redes de sensores': 'Una red de sensores reúne nodos pequeños que capturan variables del entorno y transmiten sus mediciones. Se consideran energía, cobertura, confiabilidad y procesamiento de datos.'
};
function explainNetworkTopic(topic, subject) {
  if (NETWORK_TOPIC_GUIDES[topic]) return topic + ': ' + NETWORK_TOPIC_GUIDES[topic];
  const normalized = topic.toLowerCase();
  if (/matriz|cálculo|álgebra|probabilidad|estadística|ecuacion|series|integral|derivada|lógica|conjuntos|grafos/.test(normalized)) return topic + ': estudia las herramientas matemáticas y los métodos de análisis que permiten modelar problemas, interpretar datos y fundamentar soluciones técnicas. Relaciona la teoría con ejercicios y problemas aplicados.';
  if (/circuit|electr|diod|transistor|amplificador|oscilador|filtro|fuente|campo|señal|onda|antena|transmisión|microondas|satélite|modulación|frecuencia/.test(normalized)) return topic + ': aborda los principios eléctricos y electrónicos que permiten generar, procesar y transportar señales. Conviene identificar magnitudes, componentes, diagramas y aplicaciones en equipos de comunicación.';
  if (/program|algorit|código|software|datos|sistema operativo|memoria|procesador|computador|microprocesador|interrupcion|puerto|temporizador|web|api|base de datos/.test(normalized)) return topic + ': presenta conceptos y técnicas para construir, organizar o administrar sistemas informáticos. Se recomienda reconocer sus componentes, comprender su funcionamiento y practicar con ejercicios guiados.';
  if (/proyecto|metodología|redacción|defensa|mercado|flujo de caja|van|tir|evaluación/.test(normalized)) return topic + ': permite planificar, evaluar y comunicar una solución técnica. Se trabaja con objetivos, alcance, recursos, evidencias y criterios para valorar los resultados.';
  return topic + ': estudia los conceptos, componentes y procedimientos relacionados con ' + subject.name + '. Para dominarlo, identifica sus elementos principales, explica cómo se relacionan y resuelve un caso práctico.';
}

// Ruta temática de Redes y Telecomunicaciones
let semIdx = 0;
function semItem(s, n) {
  return { tag: s.code + ' · Semestre ' + n + (s.el ? ' · Electiva' : ''), title: s.name, glyph: s.code.slice(0, 3), hue: (s.code.charCodeAt(0) * 13 + n * 25) % 360,
    body: s.desc + ' En esta materia se estudian los conceptos fundamentales y su aplicación en escenarios de informática, redes y telecomunicaciones. Los temas se presentan con explicaciones introductorias para facilitar el repaso y orientar la práctica.', list: s.topics.map(t => explainNetworkTopic(t, s)), listTitle: 'Temas explicados',
    sections: [['Enfoque de aprendizaje', 'Comprender los conceptos, reconocer sus componentes y relacionarlos con situaciones reales.'], ['Actividad sugerida', 'Elabora un esquema del tema, identifica sus elementos principales y resuelve un ejemplo o caso práctico.'], ['Conexión con la práctica', 'Relaciona lo aprendido con la configuración, el diagnóstico o el diseño de sistemas informáticos y de comunicación.'], ['Materia relacionada', s.req ? 'Esta ruta temática señala como antecedente: ' + s.req + '.' : 'Puedes complementar este contenido con matemática, física e informática básica.']] };
}
function renderSem() {
  const tabs = $('#semTabs'), box = $('#semCards'); tabs.innerHTML = ''; box.innerHTML = '';
  MALLA.forEach((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = (i + 1) + '.º semestre'; b.setAttribute('aria-pressed', String(i === semIdx)); b.onclick = () => { semIdx = i; renderSem(); }; tabs.appendChild(b); });
  const note = $('#semNote'); note.hidden = true; note.textContent = '';
  MALLA[semIdx].forEach(s => {
    const el = document.createElement('article'); el.className = 'card res';
    el.innerHTML = '<span class="tag"></span><h3></h3><p></p><button class="more" type="button">Ver más</button>';
    $('.tag', el).textContent = s.code + (s.el ? ' · Electiva' : ''); $('h3', el).textContent = s.name; $('p', el).textContent = s.req ? 'Requisito: ' + s.req : 'Sin requisito indicado';
    $('.more', el).onclick = () => openPost(semItem(s, semIdx + 1)); box.appendChild(el);
  });
}
renderSem();
renderRes(PROYECTOS, '#projCards');

// Buscador general
const gDlg = $('#searchDlg'), gq = $('#gq');
function buildIndex() {
  const ix = [];
  POSTS.forEach(p => ix.push({ type: 'Publicación', title: p.title, text: p.desc + ' ' + p.body + ' ' + p.tags.join(' ') + ' ' + CATS[p.cat].label, go: () => openPost(p) }));
  [[COMPUTACION, 'Computación'], [ROBOTICA, 'Robótica'], [EDUCACION, 'Educación'], [PROYECTOS, 'Proyecto']].forEach(([arr, type]) => arr.forEach(r => ix.push({ type, title: r.title, text: r.desc + ' ' + r.body + ' ' + (r.list || []).join(' '), go: () => openPost(r) })));
  PLAN.forEach((y, yi) => y.m.forEach(([code, name, hrs, units, q]) => ix.push({ type: 'Materia', title: name, text: code + ' ' + units.join(' '), go: () => openPost({ tag: code + ' · ' + hrs + ' h/semana', title: name, glyph: code.slice(0, 3), hue: (code.charCodeAt(0) * 17 + yi * 60) % 360, body: 'Unidades temáticas de esta materia:', list: units, q }) })));
  MALLA.forEach((sem, i) => sem.forEach(s => ix.push({ type: 'Redes y Telecomunicaciones', title: s.name, text: s.code + ' ' + s.desc + ' ' + s.topics.join(' '), go: () => openPost(semItem(s, i + 1)) })));
  LIBRERIA.forEach(r => ix.push({ type: 'Biblioteca', title: r[1], text: r[2] + ' ' + r[3] + ' ' + LIB_CATS[r[0]], go: () => { if (r[4].startsWith('img/')) location.hash = '#navidad'; else window.open(r[4], '_blank', 'noopener'); } }));
  AREAS.forEach(a => ix.push({ type: 'Área', title: a.t, text: a.d + ' ' + a.sub.join(' '), go: () => areaGo(a) }));
  return ix;
}
let gIndex = null;
function gSearch() {
  const q = nz(gq.value).trim(), ul = $('#gRes'), info = $('#gInfo'); ul.innerHTML = '';
  if (!q) { info.textContent = 'Escribe una palabra para buscar en publicaciones, tutoriales, materias, proyectos y recursos.'; return; }
  gIndex = gIndex || buildIndex(); const terms = q.split(/\s+/);
  const res = gIndex.map(it => { const t = nz(it.title), x = nz(it.text); let s = 0; for (const w of terms) { if (t.includes(w)) s += 3; else if (x.includes(w)) s += 1; else return null; } return { it, s }; }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 40);
  info.textContent = res.length ? res.length + (res.length === 40 ? '+' : '') + ' resultados para «' + gq.value.trim() + '»' : 'No encontramos resultados para «' + gq.value.trim() + '». Prueba con otra palabra o revisa la ortografía.';
  res.forEach(({ it }) => {
    const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button';
    b.innerHTML = '<span class="type"></span><b></b><small></small>'; $('.type', b).textContent = it.type; $('b', b).textContent = it.title;
    $('small', b).textContent = it.text.length > 110 ? it.text.slice(0, 110).trim() + '…' : it.text;
    b.onclick = () => { gDlg.close(); it.go(); }; li.appendChild(b); ul.appendChild(li);
  });
}
$('#searchBtn').onclick = () => { gDlg.showModal(); gq.focus(); gSearch(); };
$('#gClose').onclick = () => gDlg.close();
$('#gClear').onclick = () => { gq.value = ''; gSearch(); gq.focus(); };
gDlg.addEventListener('click', e => { if (e.target === gDlg) gDlg.close(); });
gq.addEventListener('input', gSearch);

// Menú "Más", progreso de lectura y año del pie
const moreBtn = $('#moreBtn'), moreMenu = $('#moreMenu');
moreBtn.onclick = e => { e.stopPropagation(); const o = moreMenu.classList.toggle('open'); moreBtn.setAttribute('aria-expanded', o); };
document.addEventListener('click', e => { if (!e.target.closest('.more')) { moreMenu.classList.remove('open'); moreBtn.setAttribute('aria-expanded', 'false'); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { moreMenu.classList.remove('open'); moreBtn.setAttribute('aria-expanded', 'false'); } });
moreMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { moreMenu.classList.remove('open'); moreBtn.setAttribute('aria-expanded', 'false'); }));
addEventListener('scroll', () => { const h = document.documentElement.scrollHeight - innerHeight; $('#prog').style.width = (h > 0 ? scrollY / h * 100 : 0) + '%'; }, { passive: true });
$('#year').textContent = new Date().getFullYear();
