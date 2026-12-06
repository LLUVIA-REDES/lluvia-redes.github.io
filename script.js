/* ==========================================================
   LLUVIA REDES · script.js
   1) DATOS: edita aquí para agregar publicaciones, recursos y frases.
   2) FUNCIONES: no necesitas tocarlas.
   ========================================================== */

/* ---------- 1) DATOS ---------- */
// Contenido basado en el plan de estudios de Sistemas Informáticos (Técnico Superior).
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

// Biblioteca en internet: solo enlaces; el contenido se ve en el sitio original.
const LIB_CATS = ['Programación web', 'Bases de datos', 'Apps y software', 'Robótica y electrónica', 'Redes y sistemas', 'Computación básica'];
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
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Imagen ilustrativa generada como SVG (no necesita archivos externos).
function thumb(catId) {
  const c = typeof catId === 'string' ? CATS[catId] : catId, h = c.hue;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h},70%,18%)"/><stop offset="1" stop-color="hsl(${h + 60},75%,38%)"/></linearGradient></defs><rect width="320" height="180" fill="url(#g)"/><g stroke="hsl(${h},90%,75%)" stroke-opacity=".35" stroke-width="2" fill="none"><circle cx="270" cy="30" r="40"/><circle cx="270" cy="30" r="64"/><path d="M0 150h110l20-24h60"/></g><text x="160" y="104" text-anchor="middle" font-family="monospace" font-size="52" font-weight="700" fill="#fff" fill-opacity=".92">${c.glyph}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// --- Publicaciones: búsqueda + filtros ---
const state = { cat: 'todas', q: '', group: null };
function renderChips() {
  const box = $('#chips');
  const items = [['todas', 'Todas'], ...Object.entries(CATS).map(([k, v]) => [k, v.label])];
  box.innerHTML = '';
  items.forEach(([id, label]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = label;
    b.setAttribute('aria-pressed', String(state.cat === id && !state.group));
    b.onclick = () => { state.cat = id; state.group = null; renderPosts(); renderChips(); };
    box.appendChild(b);
  });
}
function renderPosts() {
  const q = state.q.trim().toLowerCase();
  const list = POSTS.filter(p =>
    (state.cat === 'todas' || p.cat === state.cat) &&
    (!state.group || p.group === state.group) &&
    (!q || (p.title + ' ' + p.desc + ' ' + CATS[p.cat].label).toLowerCase().includes(q)));
  const box = $('#posts'); box.innerHTML = '';
  list.forEach(p => {
    const el = document.createElement('article'); el.className = 'card';
    el.innerHTML = `<img class="thumb" alt="" src="${thumb(p.cat)}"><div class="body"><span class="tag"></span><h3></h3><p></p><button class="more" type="button">Leer más</button></div>`;
    $('.tag', el).textContent = CATS[p.cat].label;
    $('h3', el).textContent = p.title; $('p', el).textContent = p.desc;
    $('.more', el).onclick = () => openPost(p);
    box.appendChild(el);
  });
  $('#empty').hidden = list.length > 0;
  $('#filterInfo').hidden = !state.group;
  $('#filterName').textContent = { tecnologia: 'Tecnología', programacion: 'Programación' }[state.group] || '';
}
$('#clearFilter').onclick = () => { state.group = null; renderPosts(); renderChips(); };
$('#search').addEventListener('input', e => { state.q = e.target.value; renderPosts(); });

// --- Ventana de lectura ---
const modal = $('#modal');
function openPost(p) {
  $('#modalBody').innerHTML = `<img class="thumb" alt="" src="${thumb(p.cat || p)}"><span class="tag"></span><h3></h3><p></p><div class="btn-row share-row"></div>`;
  $('#modalBody .tag').textContent = p.tag || CATS[p.cat].label;
  $('#modalBody h3').textContent = p.title; $('#modalBody p').textContent = p.body;
  if (p.list) { const ul = document.createElement('ul'); p.list.forEach(x => { const li = document.createElement('li'); li.textContent = x; ul.appendChild(li); }); $('#modalBody p').after(ul); }
  if (p.q) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn primary'; b.textContent = 'Ver publicaciones relacionadas';
    b.onclick = () => { modal.close(); state.q = p.q; $('#search').value = p.q; state.cat = 'todas'; state.group = null; renderPosts(); renderChips(); $('#publicaciones').scrollIntoView(); };
    $('#modalBody .share-row').before(b); }
  shareButtons($('#modalBody .share-row'), p.title);
  modal.showModal();
}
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
  const copy = document.createElement('button'); copy.type = 'button'; copy.className = 'btn'; copy.textContent = 'Copiar texto';
  copy.onclick = async () => {
    try { await navigator.clipboard.writeText(text + ' ' + url); copy.textContent = '¡Copiado!'; }
    catch (e) { copy.textContent = 'No se pudo copiar'; }
    setTimeout(() => copy.textContent = 'Copiar texto', 1800);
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
$('#ideaForm').addEventListener('submit', e => {
  e.preventDefault();
  try { const k = JSON.parse(localStorage.getItem('lr-ideas') || '[]'); k.push($('#idea').value); localStorage.setItem('lr-ideas', JSON.stringify(k)); } catch (err) {}
  $('#ideaOk').hidden = false; $('#idea').value = '';
});
shareButtons($('#siteShare'), 'Conoce LLUVIA REDES: conectando ideas, compartiendo conocimientos.');

// --- Menú móvil, filtros desde el menú y tema ---
const menu = $('#menu'), burger = $('#burger');
burger.onclick = () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); burger.textContent = o ? '✕' : '☰'; };
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.textContent = '☰';
  if (a.dataset.group) { state.group = a.dataset.group; state.cat = 'todas'; state.q = ''; $('#search').value = ''; } else if (a.getAttribute('href') === '#publicaciones') { state.group = null; }
  renderPosts(); renderChips();
}));
$('.hero .btn.primary').addEventListener('click', () => { state.group = null; state.cat = 'todas'; renderPosts(); renderChips(); });
function setTheme(t) { document.documentElement.dataset.theme = t; try { localStorage.setItem('lr-theme', t); } catch (e) {} }
try { setTheme(localStorage.getItem('lr-theme') || 'dark'); } catch (e) { setTheme('dark'); }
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
  (W, H) => ({ x: Math.random() * W, y: Math.random() * H, l: 14 + Math.random() * 40, v: 1.5 + Math.random() * 3, c: Math.random() < .2 ? '245,196,81' : '94,231,255' }),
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
renderRes(COMPUTACION, '#compuCards');
let libCat = 0;
function renderLib() {
  const tabs = $('#libTabs'), box = $('#libCards'); tabs.innerHTML = ''; box.innerHTML = '';
  LIB_CATS.forEach((c, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = c;
    b.setAttribute('aria-pressed', String(i === libCat)); b.onclick = () => { libCat = i; renderLib(); }; tabs.appendChild(b);
  });
  LIBRERIA.filter(r => r[0] === libCat).forEach(([, title, host, desc, url]) => {
    const el = document.createElement('article'); el.className = 'card res';
    el.innerHTML = '<span class="tag"></span><h3></h3><p></p><a class="btn ghost" target="_blank" rel="noopener noreferrer"></a>';
    $('.tag', el).textContent = host; $('h3', el).textContent = title; $('p', el).textContent = desc;
    const a = $('a', el); a.href = url; a.textContent = 'Abrir sitio ↗'; a.setAttribute('aria-label', 'Abrir ' + title + ' en una pestaña nueva');
    box.appendChild(el);
  });
}
renderLib();
