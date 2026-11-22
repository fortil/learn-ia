# Plan: Los 3 tipos de inferencia — Deductiva, Inductiva y Abductiva

> Continuación del sitio "El Viaje de tu Pregunta". En la primera entrega explicamos qué es la inferencia; ahora explicamos qué tipo de inferencia usa la IA — y cuál, según argumentan investigadores de Google DeepMind, aún no logra usar.

> Tesis editorial de la página (en voz atributiva): la IA es muy buena en inferencia deductiva e inductiva; lo que argumentan investigadores como Tom Zahavy (Google DeepMind, position paper "LLMs Can't Jump", ICML) es que la abductiva — el salto creativo a una explicación que nadie ha escrito antes — sigue siendo la frontera humana. Y un contraste de eficiencia: el cerebro hace todo eso con ~20 vatios; la IA necesita centros de datos enteros.

## Objetivo

Crear una página nueva del sitio (/tipos-de-inferencia) que explique los tres tipos de inferencia a una audiencia no técnica, con el mismo patrón caricaturesco del proyecto: papel crema, stickers, subrayados garabato, bocadillos de diálogo, Preguntín de mascota, mini-juegos por sección y paleta de colores por concepto.

## Idioma y audiencia

- Español como idioma fuente + inglés (namespace i18n propio, tipos.ts, registrado en src/i18n/es/index.ts y src/i18n/en/index.ts).
- Mecanismo de idioma: el LanguageContext estándar del sitio (selector ES | EN de la Navbar), NO el mecanismo ?lang= propio de /fomo.
- Audiencia no técnica; cero jerga, todo con analogías y ejemplos cotidianos (Bogotá/Colombia, como quedó corregido en el sitio).

## Investigación y referencias

### 1. Deductiva — la más antigua (certeza)

- Quién: Aristóteles (384–322 a.C.), considerado el padre de la lógica deductiva; definió el silogismo. Ejemplo clásico: Todos los hombres son mortales; Sócrates es hombre; por tanto, Sócrates es mortal.
- Idea clave: va de lo general a lo particular. Si las premisas son verdaderas, la conclusión está garantizada. No dice nada que no estuviera ya escondido en las premisas (puede ser válida y a la vez falsa si una premisa es falsa).
- Ejemplos cotidianos para el sitio: reglas de tránsito (si el semáforo está en rojo, te detienes), recetas de cocina, la declaración de renta, un sudoku.
- Fuentes: Internet Encyclopedia of Philosophy — Deductive and Inductive Arguments (https://iep.utm.edu/deductive-inductive-arguments/), Philosophy A Level — Deductive, Inductive, and Abductive Reasoning (https://philosophyalevel.com/posts/deductive-inductive-and-abductive-reasoning-examples/).

### 2. Inductiva — la del patrón (probabilidad)

- Quién: Francis Bacon (1561–1626) formalizó la inducción como base del método científico (Novum Organum, 1620). David Hume (1711–1776) le puso el cascabel al gato con el "problema de la inducción": que algo haya pasado siempre no garantiza que siga pasando.
- Idea clave: va de lo particular a lo general. Ejemplo canónico: todos los cisnes que he visto son blancos → probablemente todos los cisnes son blancos (hasta que aparece un cisne negro).
- Conexión con IA: el machine learning es, en esencia, inducción a escala industrial: millones de ejemplos → patrones → predicción. Es exactamente lo que el sitio ya explicó en /entrenamiento-vs-inferencia.
- Fuentes: Wikipedia — Inductive reasoning (https://en.wikipedia.org/wiki/Inductive_reasoning).

### 3. Abductiva — la del detective (la mejor explicación posible)

- Quién: Charles Sanders Peirce (1839–1914), filósofo y lógico estadounidense, padre del pragmatismo. La introdujo en los 1860s–70s (artículo "Deduction, Induction, and Hypothesis", 1878, con su famoso ejemplo de los frijoles blancos) y le dio su forma madura en las conferencias de Harvard de 1903 (CP 5.189): Se observa el hecho sorprendente C. Pero si A fuera cierto, C sería cosa de todos los días. Por tanto, hay razones para sospechar que A es cierto. También la llamó "retroducción" e "hipótesis". Su resumen de los tres modos (CP 5.171): la deducción prueba que algo debe ser; la inducción muestra que algo es de hecho; la abducción apenas sugiere que algo puede ser.
- Idea clave: parte de una observación incompleta o sorprendente y salta a la explicación más plausible. Es el razonamiento del médico que diagnostica, del detective (Sherlock Holmes, aunque Conan Doyle le decía "deducción", en realidad era abducción), del mecánico que oye el motor.
- Matiz histórico: Darwin es a veces citado como un monumento a la abducción, pero es una lectura posterior — Darwin presentó su obra como inductiva. Si se menciona, va con ese matiz.
- Fuentes: Wikipedia — Charles Sanders Peirce, "Modes of inference" (https://en.wikipedia.org/wiki/Charles_Sanders_Peirce), arXiv — Abductive Computational Systems (https://arxiv.org/html/2507.08264v1), Revista Colombiana de Filosofía de la Ciencia — La lógica de la investigación científica: Peirce (https://dialnet.unirioja.es/servlet/articulo?codigo=8986695).

### 4. ¿Puede la IA hacer abducción? (el corazón de la página)

- La IA domina la inducción (es literalmente su arquitectura: patrones estadísticos sobre datos) y va conquistando la deducción (demostración formal de teoremas, verificación).
- Sobre el benchmark αNLI (Bhagavatula et al., 2020, https://arxiv.org/abs/1908.05739): mide elegir entre DOS hipótesis ya dadas cuál explica mejor una observación; NO mide generar una hipótesis nueva. Los humanos aciertan ~91,4%; un modelo tipo RoBERTa afinado en la tarea acertó 68,9% en 2020, UNICORN (T5-11B, Lourie et al., AAAI 2021, https://ojs.aaai.org/index.php/AAAI/article/view/17590/17397) llegó a 87,3%, y para 2022 ensambles posteriores alcanzaron ~92,8%, prácticamente la paridad humana. Conclusión correcta: en SELECCIONAR la mejor explicación entre opciones dadas, las máquinas ya están a la par del humano. La brecha que permanece abierta es GENERAR una explicación que nadie ha escrito antes — y esa generación no tiene hoy un buen benchmark.
- El soporte principal de la tesis es el position paper de Tom Zahavy (Google DeepMind) "LLMs Can't Jump" (ICML, https://openreview.net/forum?id=klU4737opt), citado SIEMPRE como el argumento de unos investigadores, no como un hecho demostrado: argumentan que un LLM podría ejecutar la fase deductiva de una teoría (demostrar teoremas desde axiomas dados) pero le falta estructuralmente el "salto" abductivo que formula axiomas nuevos cuando no hay datos abundantes ni señal de error que seguir. El propio hilo de discusión en OpenReview incluye el contraargumento de que la relatividad general era alcanzable por rutas no abductivas; ese contraargumento se menciona en la página como parte del matiz honesto.
- Matiz honesto para el sitio: los LLMs simulan abducción recombinando explicaciones ya vistas; lo que no hacen, según este argumento, es proponer la explicación que nadie ha escrito antes. La investigación en world models y sistemas neuro-simbólicos intenta cerrar esa brecha.
- Fuentes: OpenReview — LLMs Can't Jump (https://openreview.net/forum?id=klU4737opt), arXiv — Abductive Computational Systems (https://arxiv.org/html/2507.08264v1), AAAI — Crossing the Chasm from LLM Hallucinations to Invention (https://ojs.aaai.org/index.php/AAAI-SS/article/download/42601/50161/46702).

### 5. Energía: 20 vatios contra centros de datos

- El cerebro humano funciona con ~20 W (una bombilla de ahorro). El NIST estima — es una estimación, las operaciones sinápticas no son FLOPs — que equivale a un exaflop (10^18 operaciones/segundo) con esos 20 W, mientras el supercomputador Frontier de Oak Ridge necesita ~20 MW, un millón de veces más, para el mismo exaflop.
- Cuando AlphaGo venció a Lee Sedol en 2016, las estimaciones públicas de su hardware (1.920 CPU + 280 GPU) rondan ~1 MW, unas 50.000 veces los ~20 W del cerebro de Lee Sedol.
- Escala 2025 (Our World in Data / IEA): la IA consumió ~155 TWh en 2025, ~0,5% de la electricidad mundial; los centros de datos en total ~485 TWh (la generación anual de Alemania). Una consulta de chat simple cuesta ~0,3 Wh. Para tareas agenticas con razonamiento, estudios de multiplicadores estiman un gasto de cientos de veces una consulta simple (del orden de 40–180 Wh); se redacta como multiplicador ("puede gastar cientos de veces más que un chat simple"), no como cifra oficial de IEA.
- Frase semilla para el sitio: "Tu cerebro resuelve un misterio con la energía de una bombilla; la IA necesita una ciudad encendida para intentarlo".
- Fuentes: NIST — Brain-Inspired Computing (https://www.nist.gov/blogs/taking-measure/brain-inspired-computing-can-help-us-create-faster-more-energy-efficient), Our World in Data — How much energy do data centers and AI use? (https://ourworldindata.org/how-much-energy-do-data-centers-and-artificial-intelligence-use), estimaciones de AlphaGo: Jacques Mattheij (https://jacquesmattheij.com/another-way-of-looking-at-lee-sedol-vs-alphago/).

## Estructura de la página (/tipos-de-inferencia)

Mismo lenguaje visual: SectionHeading con sticker + subrayado garabato, SpeechBubble de Preguntín, tarjetas con borde dibujado a mano, animaciones Framer Motion/GSAP respetando prefers-reduced-motion. Colores por tipo (consistentes en toda la página, como los 5 colores de estación del mapa), todos existentes en app/src/components/doodle/colors.ts:

- Deductiva → teal (#14B8A6): orden, reglas, lo que se cumple siempre.
- Inductiva → sun (#FFC53D): patrones, repeticiones, estadística.
- Abductiva → coral (#FF6B4A): el chispazo, la sorpresa, el misterio.

Presupuesto de palabras (exigido por el patrón check-fomo): máximo 100 palabras por sección en la ruta de lectura principal y máximo 800 palabras en total por idioma; los textos internos de las interacciones (opciones, chips, feedback) no cuentan. El script check-tipos.mjs (ver Etapa 3) lo verifica.

### Secciones propuestas

1. Hero — Sticker pendiente (ver riesgos: "Segunda temporada" vs. serie de episodios). Título: "No toda inferencia es igual". Subtítulo: la IA que conociste en el viaje razona de unas formas concretas… y hay una que, según argumentan en DeepMind, aún no logra. Preguntín con lupa de detective. Efecto de máquina de escribir (como el Home) con las tres palabras: deducir · inducir · abducir. Dentro del hero, las tres fórmulas simples en una línea cada una (esquema de los frijoles de Peirce de 1878, traducido a lenguaje cotidiano): Deductiva: regla + caso → resultado (certeza). Inductiva: casos + casos → regla (probabilidad). Abductiva: resultado sorprendente → mejor explicación (apuesta). No hay sección "En 30 segundos" independiente: sus tres fórmulas viven aquí en el hero y se retoman al inicio de las secciones 2-4, evitando FlipCards duplicadas.
2. Deductiva: la calculadora de la lógica — Aristóteles, el silogismo de Sócrates, ejemplos de reglas (semáforo, receta). Interacción: demo guiada con 2-3 combinaciones predefinidas (no juego libre): el usuario elige una de las combinaciones y ve si la conclusión se sostiene; una de ellas incluye una premisa falsa para mostrar "válido pero no verdadero". Retoma la fórmula regla + caso → resultado al inicio.
3. Inductiva: la detectora de patrones — Bacon, Hume y el problema de la inducción. Interacción: máquina de cisnes — van apareciendo cisnes blancos y la barra de confianza sube… hasta que sale un cisne negro y la regla se rompe. Conexión explícita: "esto es lo que hace el entrenamiento que viste en /entrenamiento-vs-inferencia". Retoma la fórmula casos + casos → regla al inicio.
4. Abductiva: la detective — Peirce, su fórmula del "hecho sorprendente", Sherlock Holmes (con el chiste de que le decían "deducción" mal), el médico, el mecánico. Interacción: mini-misterio en dos rondas. Ronda 1: escena con pistas (césped mojado, cielo nublado, manguera enrollada, vecino con regadera); el usuario elige la mejor explicación entre las listadas y descubre que podría equivocarse con elegancia. Ronda 2 (la frontera real, ver nota pedagógica abajo): las pistas apuntan a una explicación que NO está en la lista; la "IA" simulada elige la mejor de las opciones existentes y la declara con confianza, mientras el humano puede inventar la que falta. Retoma la fórmula resultado sorprendente → mejor explicación al inicio.
5. El duelo: humano vs. IA — Tres carriles comparativos: deducción (IA muy fuerte), inducción (IA, es su esencia), abducción (la IA selecciona entre explicaciones que ya existen en sus datos; lo que argumentan los investigadores de DeepMind es que no salta a una nueva). Datos presentados en voz atributiva: αNLI como prueba de que seleccionar ya está a la par humana, y "LLMs Can't Jump" como argumento de que generar es otra cosa. Ejemplo de Einstein reescrito como abducción canónica que encadena los tres tipos: observaciones sorprendentes (el resultado nulo de Michelson-Morley, el perihelio de Mercurio) → hipótesis audaz (abducción) → consecuencias deducidas y luego verificadas (deducción), apoyada en patrones conocidos (inducción). Einstein llamó a los conceptos científicos "creaciones libres de la mente humana" (la cita es sobre los conceptos, no sobre hipótesis). Se menciona el contraargumento discutido en OpenReview (la relatividad general era alcanzable por rutas no abductivas).
6. Los 20 vatios — Comparador visual: bombilla encendida (20 W, tu cerebro) vs. centro de datos (megavatios/gigavatios). Slider o animación de contador. Datos de NIST (marcando que el exaflop del cerebro es una estimación), AlphaGo ~1 MW vs 20 W, IEA/Our World in Data con cifras 2025 y el multiplicador de las tareas agenticas.
7. Mini-juego de cierre: "¿Qué tipo de inferencia es?" — 8 tarjetas arrastrables a tres cubos (mismo patrón del juego de /entrenamiento-vs-inferencia, ClassifierGame.tsx, que ya maneja drag en touch): "El médico relaciona tus síntomas con una causa" → abductiva. "Todos los cisnes que vi eran blancos, así que…" → inductiva. "Si llueve me mojo; está lloviendo; me mojo" → deductiva. "Netflix aprende de millones de gustos" → inductiva. "La huella en el barro delata al culpable" → abductiva. "El sudoku" → deductiva. "El spam aprende qué correos son basura" → inductiva. "El mecánico oye el ruido y adivina la pieza" → abductiva. Con marcador, sellos y celebración de Preguntín.
8. Bridge final — Cierre y CTA (ver decisión pendiente sobre el quiz en riesgos). Línea de cierre: "La IA puede aprender de todo lo escrito; tú puedes imaginar lo que aún no se ha escrito".

Nota pedagógica clave (frontera recomendación vs. generación): los ejemplos abductivos cotidianos (médico, mecánico, huella) tienen la misma forma "rasgos → mejor explicación" que las demos de fuerza de la IA enseñadas en /ejemplos (spam, rostro, voz), así que sin más un visitante concluiría que la IA sí hace abducción. La frontera real se enseña explícitamente en la ronda 2 del mini-misterio y en el carril abductivo del duelo: elegir entre explicaciones ya existentes (la IA lo hace, a la par humana) vs. proponer una que nadie ha escrito (el salto). Toda la sección 5 se redacta en voz atributiva ("lo que argumentan los investigadores de DeepMind es que…"), evitando la palabra "singularidad" para no colisionar con el término técnico "singularidad tecnológica"; la tesis se formula como "la frontera humana".

## Decisiones de diseño (heredadas del proyecto)

- Reutilizar componentes doodle/: Sticker, SquiggleUnderline, SpeechBubble, FlipCard, DoodleArrow, StationDot (todos existen).
- Paleta existente (doodle/colors.ts); asignación de colores por tipo como se indica arriba. No se agregan colores nuevos.
- Tipografías ya cargadas: Bricolage Grotesque, Nunito, Space Mono.
- Ilustraciones nuevas en el estilo del sitio (trazo grueso, papel crema): Preguntín detective (lupa), los tres "personajes" de inferencia, bombilla vs. centro de datos. Generadas con la skill de imágenes y servidas desde app/public/.
- Todo el contenido simulado en el navegador (como el resto del sitio): el mini-misterio y los juegos no llaman a ningún modelo real — eso también es parte del mensaje.
- Navbar: el octavo enlace NO cabe en la barra desktop tal como está (el séptimo, /fomo, ya está oculto bajo 1280px, Navbar.tsx:73-74). Decisión documentada: la etiqueta corta del nuevo enlace es "Inferencias" (ES) / "Inferences" (EN); en la barra desktop se muestra desde xl (1280px) y /fomo pasa a mostrarse solo desde 2xl (1536px) — la página nueva es contenido central del sitio, /fomo es un especial de episodio. En el menú móvil (overlay bajo lg) aparecen los 8 enlaces, extendiendo el array LINK_ROTATIONS a 8 entradas.

## Etapas de ejecución

### Etapa 1 — Contenido (este plan + redacción)

- Redactar los textos ES de cada sección (tono del sitio: cercano, colombiano, sin tecnicismos) y su traducción EN, respetando el presupuesto de palabras (100 por sección, 800 total).
- Definir el namespace tipos.ts en src/i18n/es/ y src/i18n/en/, incluyendo meta.title y meta.description (patrón de fomo).
- Congelar las cifras con su fuente (20 W, ~20 MW Frontier, ~1 MW AlphaGo, 155 TWh, ~0,3 Wh, αNLI 68,9/87,3/92,8 vs ~91,4 humano) para citarlas dentro de la página en versión ligera.

### Etapa 2 — Construcción web

- Nueva página src/pages/TiposInferencia.tsx + secciones en src/sections/tipos/ (Hero, Deductiva, Inductiva, Abductiva, DueloIA, Energia, JuegoTipos, Bridge). La página fija document.title y la meta description desde i18n, patrón de Fomo.tsx líneas 23-28 (pero usando LanguageContext estándar, sin useLangFromQuery).
- Ruta /tipos-de-inferencia en App.tsx; enlace nuevo en Navbar (decisión de breakpoints documentada arriba; namespaces nav.ts ES/EN; LINK_ROTATIONS a 8 entradas).
- Juegos: demo guiada del silogismo (2-3 combos predefinidos), máquina de cisnes, mini-misterio de dos rondas, juego de clasificación arrastrable (reusar el patrón de ClassifierGame.tsx).
- Ilustraciones generadas → app/public/.

### Etapa 3 — Verificación y entrega

- Script nuevo app/scripts/check-tipos.mjs siguiendo el patrón de check-fomo.mjs (que está cableado al namespace fomo y NO se reutiliza tal cual): paridad de claves ES/EN del namespace tipos y presupuesto de palabras (100 por sección, 800 total).
- npm run build + oss-sim.mjs: probar /tipos-de-inferencia y las rutas existentes (200 text/html); actualizar la lista de rutas de verificación del README (pasos 3 y 5 del despliegue) para incluir /tipos-de-inferencia.
- Preview local para el usuario; deploy a OSS queda como paso manual documentado en el README (backup → build desde tag → subida → verificación en vivo).
- El árbol de trabajo tiene cambios sin commitear ajenos a esta página (app/index.html, app/src/i18n/es/fomo.ts): no deben entrar en el commit de esta página.

## Riesgos / notas

- Honestidad intelectual: la tesis se presenta siempre en voz atributiva ("lo que argumentan los investigadores de DeepMind es que…"), citando "LLMs Can't Jump" como position paper (argumento, no hecho demostrado), con su contraargumento de OpenReview mencionado, y con la puerta abierta a la investigación en world models. El sitio ya tiene ese tono ("esto es una maqueta, no el cerebro real").
- Cifras de energía: cambian rápido; usar las de 2025–2026 citadas arriba y redactarlas como aproximaciones ("~0,5% de la electricidad mundial en 2025"). El "exaflop del cerebro" se marca siempre como estimación.
- DECISIÓN PENDIENTE de William (editorial): el sticker del hero. Opción A: "Segunda temporada" (continúa la metáfora del viaje). Opción B: seguir la serie de episodios que ya usa /fomo ("episodio 032" en Fomo.tsx y fomoData.ts), p. ej. "episodio 033". El plan asume pendiente; no se construye el hero hasta decidir.
- DECISIÓN PENDIENTE de William (cierre): el bridge final promete el quiz, pero /quiz no tiene preguntas de esta página. Opción A: añadir una pregunta al quiz sobre los tres tipos. Opción B: cambiar la promesa del cierre y mandar al mapa sin mencionar quiz. Pendiente antes de redactar el bridge.
- No tocar páginas existentes salvo Navbar, App.tsx y los índices i18n.

## Cambios de la revisión

- αNLI reescrito: se corrige la conclusión "sigue habiendo brecha" (falsa: en la selección entre dos hipótesis dadas los modelos afinados ya están a la par humana — RoBERTa 68,9% en 2020, UNICORN 87,3% en 2021, ensambles ~92,8% en 2022 vs ~91,4% humano). Nota de la corrección: la revisión atribuía a UNICORN ~93-94%, pero la fuente AAAI dice 87,3%; la cifra de paridad (~92,8%) corresponde a ensambles posteriores (2022). La brecha real se reformula como generación vs. selección, que es el argumento defendible. Fuentes: https://arxiv.org/abs/1908.05739 (αNLI), https://ojs.aaai.org/index.php/AAAI/article/view/17590/17397 (UNICORN).
- "LLMs Can't Jump" se cita siempre como position paper de Tom Zahavy (Google DeepMind), atribuido, con su contraargumento de OpenReview incluido: https://openreview.net/forum?id=klU4737opt. Se corrige "el primer LLM probado (2020)" por "un modelo tipo RoBERTa afinado en la tarea". Se elimina la cifra "~86% zero-shot" (única fuente: un experimento propio de una survey con advertencia de posible fuga de datos; no es fuente sólida).
- Einstein reescrito: la frase "nadie le entrenó la relatividad; la inventó en un ascensor" era históricamente falsa y contradecía la definición de abducción de la propia página. Ahora es abducción canónica encadenando los tres tipos (Michelson-Morley / perihelio de Mercurio → hipótesis → deducción verificada). La cita "creaciones libres de la mente humana" se corrige: Einstein la dijo sobre los conceptos, no sobre sus hipótesis. Darwin queda matizado (él presentó su obra como inductiva; la lectura abductiva es posterior).
- Frontera pedagógica recomendación vs. generación: se añade la ronda 2 del mini-misterio y el carril abductivo del duelo para enseñar explícitamente que la IA selecciona entre explicaciones existentes y no inventa una nueva, evitando que el visitante concluya lo contrario.
- Tesis en voz atributiva y sin la palabra "singularidad" (colisión con "singularidad tecnológica"): pasa a "la frontera humana".
- Navbar: se documenta que el octavo enlace no cabe (el séptimo ya está oculto bajo 1280px) y se fija la solución: etiqueta "Inferencias", visible desde xl, /fomo pasa a 2xl, LINK_ROTATIONS a 8.
- Referencia cruzada corregida: el entrenamiento está en /entrenamiento-vs-inferencia, no en /mapa.
- Energía: el exaflop del cerebro se marca como estimación (las operaciones sinápticas no son FLOPs); el "~50 Wh agentico" se reformula como multiplicador de cientos de veces (40–180 Wh) sin atribuirlo a IEA; el dato "decenas de miles de vatios (NIST)" para la máquina de Go se reemplaza por la estimación verificada ~1 MW (1.920 CPU + 280 GPU), unas 50.000 veces los 20 W de Lee Sedol (https://jacquesmattheij.com/another-way-of-looking-at-lee-sedol-vs-alphago/). Se mantienen: cerebro ~20 W y Frontier ~20 MW (https://www.nist.gov/blogs/taking-measure/brain-inspired-computing-can-help-us-create-faster-more-energy-efficient), IA ~155 TWh y ~0,3 Wh por consulta simple (https://ourworldindata.org/how-much-energy-do-data-centers-and-artificial-intelligence-use).
- Etapa 3 completa: se añaden check-tipos.mjs (paridad ES/EN + presupuesto 100/800, patrón check-fomo.mjs no reutilizable tal cual), meta.title + document.title (patrón Fomo.tsx), actualización de rutas de verificación del README, idioma por LanguageContext estándar (no ?lang=) y la nota sobre cambios ajenos sin commitear (app/index.html, app/src/i18n/es/fomo.ts).
- Recortes de alcance: silogismo pasa a demo guiada con 2-3 combos predefinidos; se elimina la sección "En 30 segundos" independiente (sus fórmulas viven en el hero y al inicio de las secciones 2-4); se define el presupuesto de palabras que faltaba.
- Decisiones marcadas como pendientes de William: sticker del hero ("Segunda temporada" vs. serie "episodio 032") y promesa del bridge final (añadir pregunta al quiz vs. cambiar la promesa).
