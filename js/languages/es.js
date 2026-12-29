// Spanish. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Idioma',
  'Hire me': 'Contrátame',
  About: 'Sobre mí',
  Projects: 'Proyectos',
  Agents: 'Agentes',
  Experience: 'Experiencia',
  Education: 'Formación',
  Skills: 'Competencias',
  Research: 'Investigación',
  'I build AI agents, then try to break them.': 'Creo agentes de IA y luego intento romperlos.',
  'Looking for a full-time role': 'Busco un puesto a jornada completa',
  'from summer 2027, anywhere in Europe': 'a partir del verano de 2027, en cualquier lugar de Europa',
  'Machine learning engineer': 'Ingeniero de machine learning',
  'AI engineer': 'Ingeniero de IA',
  'LLM agents and evaluation': 'Agentes LLM y evaluación',
  'Generative models': 'Modelos generativos',
  'Computer vision': 'Visión artificial',
  'Download CV': 'Descargar CV',
  'About me': 'Sobre mí',
  'Looking for': 'Busco',
  Studying: 'Estudios',
  Now: 'Ahora',
  Contact: 'Contacto',
  'Write to me': 'Escríbeme',
  or: 'o',
  'Repairs code': 'Repara código',
  'English to SQL': 'De inglés a SQL',
  'Car paths': 'Trayectorias',
  'Guesses car routes': 'Predice recorridos',
  'Dance or tempo': '¿Baile o tempo?',
  'Tests a music model': 'Pone a prueba un modelo musical',
  'Finds tumours': 'Detecta tumores',
  'Safety devices': 'Seguridad',
  'Gas and falls': 'Gas y caídas',
  'PatchPilot repairs crashing Python code': 'PatchPilot repara código Python que falla',
  'LLM calls': 'llamadas al LLM',
  'fixes remembered': 'soluciones guardadas',
  'How it works': 'Cómo funciona',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'Una máquina de estados en LangGraph que se detiene antes de cada cambio. Cada traceback se convierte en un embedding y se busca en pgvector. Si la similitud supera 0,90, se reutiliza la solución guardada sin llamar al LLM. Si no, Gemini escribe un parche, el script se vuelve a ejecutar y la solución se guarda cuando el error original desaparece. MLflow registra cada prompt, el número de tokens y el tiempo de cada paso.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Todavía no tiene sandbox ni límite de tiempo, así que dale solo código en el que confíes. «Corregido» significa que el primer error ha desaparecido, no que se superen todas las pruebas. Esta demo sigue el script de ejemplo del repositorio, que tiene dos errores introducidos a propósito.',
  'See PatchPilot on GitHub': 'Ver PatchPilot en GitHub',
  Run: 'Ejecutar',
  Think: 'Pensar',
  'Ask you': 'Preguntar',
  Fix: 'Corregir',
  'The script crashed': 'El script ha fallado',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank responde preguntas con SQL que puedes comprobar',
  'What is the average account balance?': '¿Cuál es el saldo medio de las cuentas?',
  'How many loans defaulted?': '¿Cuántos préstamos han quedado impagados?',
  'How many gold cards were issued in 1996?': '¿Cuántas tarjetas oro se emitieron en 1996?',
  'Delete all the loans (DELETE FROM loan)': 'Borra todos los préstamos (DELETE FROM loan)',
  Find: 'Buscar',
  Write: 'Escribir',
  Check: 'Revisar',
  '76 loans': '76 préstamos',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 terminaron sin pagarse y 45 siguen en curso, pero con deuda. Cada respuesta incluye la consulta, para que cualquiera pueda comprobarla.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Cada punto representa una fila, y la elección de los puntos que se iluminan es inventada. Las tres primeras respuestas están guardadas de la versión basada en reglas. La última muestra cómo el verificador rechaza un DELETE. Aquí no se ejecuta ningún modelo de IA en directo.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 y la búsqueda con embeddings eligen juntos las tablas correctas. La prueba de abajo usó una comparación de texto más sencilla en lugar de embeddings. El modelo escribe SQL a partir de cinco ejemplos recuperados. Un analizador lo convierte en un árbol sintáctico y exige un solo SELECT, una lista de tablas permitidas y un máximo de filas. Una consulta fallida se devuelve con su error exacto, con un máximo de dos correcciones.',
  'See the code and test questions': 'Ver el código y las preguntas',
  'No rules': 'Sin reglas',
  'With rules': 'Con reglas',
  'How we tested it': 'Cómo lo probamos',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Usamos grabaciones con dron de un cruce en Aquisgrán (Aachen), Alemania, del conjunto de datos inD (Bock et al., 2020). Medimos si una trayectoria es posible, no cuánto se acerca a la real. Comparamos tres formas de añadir las reglas. La que mejor funcionó con una forma de prueba sencilla hacía la conducción predicha cinco veces más brusca, así que esa prueba sencilla no bastaba. Las reglas también tienen un precio: las trayectorias varían en torno a un 11 % menos, con menos giros.',
  'See our KTH group study': 'Ver nuestro estudio de KTH',
  of: 'de',
  'guesses stay on this road.': 'predicciones siguen en la carretera.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'En blanco, las que siguen en la carretera; en rojo, las que se salen; en amarillo, por dónde va el coche. Es un dibujo con tráfico inventado, no el modelo ni sus datos.',
  'The method: random dots become a shape': 'El método: puntos al azar forman una figura',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Se llama flow matching. Cada punto empieza en un lugar al azar, y una red neuronal le indica hacia dónde moverse, poco a poco. Con los coches, el resultado es una trayectoria. Aquí es un anillo, la figura sencilla que probamos primero.',
  'Random noise': 'Ruido aleatorio',
  'Neural network': 'Red neuronal',
  'New data': 'Datos nuevos',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 clips, 30 características de timbre y 20 de ritmo, un random forest y una SVM, validación cruzada anidada de cinco particiones. Las puntuaciones son el macro-F1 del random forest. Como control, estiramos los clips y luego los devolvimos a su duración original. Eso cuesta solo unos 11 puntos, así que la mayor parte de la caída se debe al tempo, no al procesamiento.',
  'Read the study on GitHub': 'Leer el estudio en GitHub',
  'Rhythm model': 'Modelo de ritmo',
  'Timbre model': 'Modelo de timbre',
  'Tempo alone': 'Solo el tempo',
  'Tempo change': 'Cambiar el tempo',
  'Original tempo': 'Tempo original',
  'Pure guessing would score 12.5%.': 'Adivinando al azar se obtendría un 12,5 %.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Los bailarines siguen tu tempo. Las luces amarillas mantienen el ritmo original.',
  'LungMate finds lung tumours in CT scans': 'LungMate detecta tumores de pulmón en TC',
  'on test slices': 'en cortes de prueba',
  'on validation slices': 'en cortes de validación',
  'See LungMate on GitHub': 'Ver LungMate en GitHub',
  'Two safety devices for dangerous work': 'Dos dispositivos de seguridad para trabajos peligrosos',
  'Safety wearable': 'Wearable de seguridad',
  'Fall protection': 'Anticaídas',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Envía niveles de gas, ubicación y pulso desde zonas peligrosas por radio de largo alcance. Patente solicitada.',
  'See the fall detector design': 'Ver el diseño del detector',
  'Inside an agent': 'Dentro de un agente',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Cómo una pregunta se convierte en respuesta y cómo compruebo que las respuestas son correctas. Apaga una parte y observa la puntuación.',
  'This is a simulation, not a measured result.': 'Esto es una simulación, no un resultado medido.',
  Clear: 'Borrar',
  'Who are you?': '¿Quién eres?',
  'AI engineer, part-time': 'Ingeniero de IA, media jornada',
  'Two safety devices': 'Dos sistemas de seguridad',
  '2021 to 2025': '2021 – 2025',
  'Machine learning in Sweden, electronics in India.': 'Machine learning en Suecia, electrónica en la India.',
  'KTH Royal Institute of Technology, Stockholm': 'KTH Royal Institute of Technology, Estocolmo',
  'B.Tech. Electronics and Communication': 'B.Tech. Electrónica y Comunicaciones',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Procesamiento de señales, sistemas embebidos y antenas. Organicé actividades para el IEEE Student Chapter.',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Ayudo a futuros estudiantes internacionales a conocer el programa de Machine Learning de KTH.',
  'Read my KTH profile': 'Ver mi perfil en KTH',
  'Agents and LLMs': 'Agentes y LLM',
  Engineering: 'Ingeniería',
  Languages: 'Idiomas',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 artículos y capítulos de libro, primer autor en ocho. Citados 190 veces.',
  'Raman Award, twice': 'Raman Award, dos veces',
  'For research and innovation at VIT': 'Por investigación e innovación en VIT',
  'Full list on Google Scholar': 'Lista completa en Google Scholar',
  'Your name': 'Tu nombre',
  'Your email': 'Tu correo electrónico',
  Message: 'Mensaje',
  'Send message': 'Enviar mensaje',
  'Czech koruna, averaged over 4,500 accounts.': 'Coronas checas, media de 4500 cuentas.',
  '5 cards': '5 tarjetas',
  'It works out which columns hold “gold” and “1996”.': 'Averigua qué columnas contienen «gold» y «1996».',
  Blocked: 'Bloqueada',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Solo se permiten consultas SELECT. Esta nunca llegó a la base de datos.',
  '10% slower': '10 % más lento',
  '5% slower': '5 % más lento',
  '2% slower': '2 % más lento',
  '2% faster': '2 % más rápido',
  '5% faster': '5 % más rápido',
  '10% faster': '10 % más rápido',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Está diseñado para detectar una caída desde altura y activar la protección por sí solo. Diseño registrado.',
  'Personal project': 'Proyecto propio',
  'Research intern': 'Investigador en prácticas',
  'Jun 2026 to now': 'Desde junio de 2026',
  'Simulation engineer in a student rocket team': 'Ingeniero de simulación en un equipo estudiantil de cohetes',
  'Sep 2025 to Jun 2026': 'Septiembre 2025 – junio 2026',
  'First-author paper': 'Artículo como primer autor',
  'Summer intern': 'Prácticas de verano',
  'Jun to Jul 2024': 'Junio – julio 2024',
  'Nov to Dec 2023': 'Noviembre – diciembre 2023',
  'Sep to Oct 2023': 'Septiembre – octubre 2023',
  'Research assistant': 'Asistente de investigación',
  'Mar to Jun 2023': 'Marzo – junio 2023',
  Approve: 'Aprobar',
  Block: 'Bloquear',
  'It has never seen this crash': 'Este fallo no lo ha visto nunca',
  'Paused. May it fix this?': 'En pausa. ¿Puede corregirlo?',
  'Approve fix': 'Aprobar',
  Reject: 'Rechazar',
  Fixing: 'Corrigiendo',
  'First bug fixed, second one found': 'Primer error corregido, encontrado el segundo',
  'Another new crash': 'Otro fallo nuevo',
  'The script runs, and both fixes are saved': 'El script funciona y las dos soluciones quedan guardadas',
  'Break it again': 'Romperlo otra vez',
  'It remembers this one': 'Este fallo ya lo recuerda',
  'It remembers this one too': 'También recuerda este',
  'Fixed again, with no new LLM calls': 'Corregido otra vez, sin nuevas llamadas al LLM',
  'You said no, so it stops': 'Has dicho que no, así que se detiene',
  Sending: 'Enviando',
  'Thank you, your message is on its way.': 'Gracias, tu mensaje está en camino.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'El envío ha fallado. Escríbeme por LinkedIn, por favor.',
  Tools: 'Herramientas',
  Checker: 'Verificador',
  'Second try': 'Segundo intento',
  'Several parts are off. Watch the errors grow.': 'Hay varias partes apagadas. Mira cómo aumentan los errores.',
  'No tools: the agent answers without looking anything up.':
    'Sin herramientas: el agente responde sin consultar nada.',
  'No checker: wrong answers go straight through.': 'Sin verificador: las respuestas erróneas pasan directamente.',
  'No second try: a caught mistake still goes out.': 'Sin segundo intento: un error detectado sale igualmente.',
  'Everything is on, so most answers are right.':
    'Todo está encendido, así que la mayoría de las respuestas son correctas.',
  'So far in this demo': 'Hasta ahora en esta demo',
  'A scripted replay, not a live AI model.': 'Una reproducción preparada, no un modelo de IA en directo.',
  'This installs a missing part. Nothing changes until you approve.':
    'Esto instala un componente que falta. Nada cambia hasta que lo apruebes.',
  'That call does not exist. Nothing changes until you approve.':
    'Esa llamada no existe. Nada cambia hasta que lo apruebes.',
  'How often is it right?': '¿Cuántas veces acierta?',
  'AI model (Claude Sonnet 5.6)': 'Modelo de IA (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Reglas sencillas, sin IA',
  '56 of 65, 86%': '56 de 65, 86 %',
  '24 of 65, 37%': '24 de 65, 37 %',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Cada línea es una pregunta de prueba. Con el modelo de IA, además rechazó las 5 preguntas que no se pueden responder con los datos. Es una sola ejecución, del 24 de diciembre de 2026, así que la puntuación real probablemente esté entre el 76 % y el 93 %. En esta prueba, el verificador no tuvo que bloquear ninguna consulta.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'La prueba compara los resultados reales con los esperados. El modelo de IA funcionó como un agente dentro de este pipeline, en lugar de una llamada directa a la API, y no podía ver ejemplos demasiado parecidos a una pregunta de prueba. La mayoría de los fallos tenían los datos correctos con otra forma, como una columna de más. El modelo predeterminado, Gemini, no se ha evaluado.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'La puntuación es mAP@0.5, una medida estándar para detectores, de un modelo YOLOv11s sin modificaciones. Los cortes de prueba cubren tres de los cuatro tipos de cáncer y pueden incluir pacientes de los datos de entrenamiento. El diseño híbrido del artículo, reconstruido más tarde, obtiene menos: 75 % en los cortes de validación. Cubren dos de los cuatro tipos de cáncer.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Este es Harshit. Estudia en KTH e investiga en el Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot repara código Python que falla, pero pregunta a una persona antes de cambiar nada.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Haz una pregunta en inglés y Ask the Bank la convierte en una consulta a la base de datos que puedes comprobar.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Este modelo predice adónde irá un coche. Activa las reglas y las predicciones se mantienen en la carretera.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Este modelo parecía conocer los bailes. En realidad, había aprendido sobre todo lo rápida que era la música.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Dos dispositivos para trabajos peligrosos: uno envía datos de gas, ubicación y pulso, y el otro detecta una caída.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Esto es lo que pasa dentro de un agente. Apaga una parte y verás cómo baja la puntuación.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'La pregunta se divide en pasos. Las herramientas buscan los datos, un modelo escribe la respuesta y un verificador devuelve las respuestas malas para un segundo intento.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit estudia Machine Learning en KTH hasta junio de 2027. Antes estudió electrónica en la India.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit tiene 16 artículos y capítulos de libro, y es el primer autor en ocho.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Dos ejemplos: LungMate, sobre el cáncer de pulmón, y un estudio sobre cuasicristales en Optical Materials. La lista completa está en Google Scholar.',
  'Write to Harshit here. He usually replies within a day.': 'Escribe a Harshit aquí. Suele responder en un día.',
  'Dark mode it is.': 'Activado el modo oscuro.',
  'Light mode it is.': 'Activado el modo claro.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'El verificador está apagado. Las respuestas erróneas pasan, así que fíjate en la puntuación.',
  'The checker is on again.': 'Verificador encendido de nuevo.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Las herramientas están apagadas. El modelo tiene que adivinar, así que fíjate en la puntuación.',
  'The tools are on again.': 'Las herramientas vuelven a estar encendidas.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Le he quitado las herramientas. Ahora el modelo tiene que adivinar, así que fíjate en la puntuación.',
  'The music is 10% faster now. Look at the red line.':
    'La música va ahora un 10 % más rápido. Fíjate en la línea roja.',
  'The music is 10% slower now. Look at the red line.':
    'La música va ahora un 10 % más lento. Fíjate en la línea roja.',
  'With the rules, the guesses stay on the road.': 'Con las reglas, las predicciones se mantienen en la carretera.',
  'Without rules, some guesses leave the road.': 'Sin reglas, algunas predicciones se salen de la carretera.',
  'Approved. Now it repairs the script.': 'Aprobado. Ahora repara el script.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Todavía no está preguntando. Dale unos segundos y vuelve a decírmelo.',
  'Here is the CV.': 'Aquí tienes el CV.',
  'Here is LinkedIn.': 'Aquí tienes LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Aquí tienes GitHub, con el código de los proyectos.',
  'Here is Google Scholar, with all his papers.': 'Aquí tienes Google Scholar, con todos los artículos.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Mira: escribe la consulta y un verificador la lee. Solo se ejecuta una consulta segura.',
  'I could not find that on this page. You can ask Harshit here.':
    'No he encontrado eso en esta página. Puedes preguntarle a Harshit aquí.',
  'Want to know more?': '¿Quieres saber más?',
  'Stop the tour': 'Terminar el recorrido',
  'Show me around': 'Enséñame la página',
  'Show me LungMate': 'Muéstrame LungMate',
  'Turn the checker off': 'Apagar el verificador',
  'Make the music faster': 'Acelerar la música',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Busco en esta página y pulso sus botones. Aquí no se ejecuta ningún modelo de IA, y mi voz la genera un ordenador.',
  'Ask, or say where to go': 'Pregunta o di adónde ir',
  Go: 'Ir',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Soy el asistente de Harshit, la flecha de esta página. Busco en ella y pulso sus botones por ti. En mí no se ejecuta ningún modelo de IA.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar es ingeniero de IA y estudiante del máster en Machine Learning en KTH, en Estocolmo. Crea agentes de IA y comprueba dónde fallan.',
  'That is a question for Harshit himself. You can write to him here.':
    'Esa pregunta es para el propio Harshit. Puedes escribirle aquí.',
  'You can write to Harshit here. He usually replies within a day.':
    'Puedes escribir a Harshit aquí. Suele responder en un día.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit vive en Estocolmo y está dispuesto a mudarse a cualquier lugar de Europa.',
  'That is not on this page. You can ask Harshit himself.':
    'Eso no está en esta página. Puedes preguntárselo al propio Harshit.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Crea agentes que preguntan antes de actuar y comprueba dónde fallan los modelos. El código de la mayoría de sus proyectos es público, así que puedes comprobarlo.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Empieza por Ask the Bank. Lo respalda una prueba real: 56 de 65 preguntas acertadas, frente a 24 con reglas sencillas.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit prevé terminar el máster en KTH en junio de 2027. Además de estudiar, investiga en el Karolinska Institutet.',
  'You are welcome!': '¡De nada!',
  'Hello! Ask me about Harshit, or tell me where to go.': '¡Hola! Pregúntame por Harshit o dime adónde ir.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    '¡Hola! Soy el asistente de Harshit. Pregúntame por él o dime adónde ir.',
  "Harshit's assistant": 'Asistente de Harshit',
  'LLM evaluation studies': 'Estudios de evaluación de LLM',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Participante remunerado, para Google DeepMind y Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'El equipo usó grabaciones con dron de un cruce en Aquisgrán (Aachen), Alemania. Midieron si una trayectoria es posible, no cuánto se acerca a la real.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Se llama flow matching. Cada punto empieza en un lugar al azar, y una red neuronal le indica hacia dónde moverse, poco a poco. Con los coches, el resultado es una trayectoria.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Usaron 698 clips y validación cruzada anidada. Como control, estiraron los clips y luego los devolvieron a su duración original. Eso cuesta solo unos 11 puntos, así que la mayor parte de la caída se debe al tempo.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Aquí ves cómo una pregunta se convierte en respuesta y cómo Harshit comprueba que las respuestas son correctas. Apaga una parte y observa la puntuación.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit ha ganado dos veces el Raman Award, por investigación e innovación en VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Con equipos en VIT, Harshit solicitó una patente y registró un diseño, las dos cosas para dispositivos de seguridad.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit ha colaborado como participante remunerado en estudios de evaluación de LLM, para Google DeepMind y Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Las lenguas maternas de Harshit son el inglés y el hindi. Tiene un nivel inicial de sueco y lo está aprendiendo.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit estudia Machine Learning en KTH Royal Institute of Technology, en Estocolmo. Prevé titularse en junio de 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit estudió Electrónica y Comunicaciones en Vellore Institute of Technology, en la India, de 2021 a 2025. También organizó actividades para el IEEE Student Chapter.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit es International Student Ambassador. Ayuda a futuros estudiantes internacionales a conocer el programa de Machine Learning de KTH.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Sobre todo Python y SQL. Estas son las herramientas con las que trabaja Harshit.',
  'Ask me': 'Pregúntame',
  'Skip to the content': 'Saltar al contenido',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'En esta página no hay ninguna dirección de correo, pero el formulario llega directamente a Harshit. Suele responder en un día.',
  Working: 'Trabajando',
  Listening: 'Escuchando',
  'Explain this part': 'Explica esta parte',
  Searching: 'Buscando',
  Reading: 'Leyendo',
  Writing: 'Escribiendo',
  'best of': 'el mejor de',
  passages: 'pasajes',
  'Jul to Dec 2026': 'Jul. – dic. 2026',
  'Harshit builds AI agents, then tries to break them.': 'Harshit crea agentes de IA y luego intenta romperlos.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'La demo de PatchPilot en esta página es una reproducción preparada, no un modelo de IA en directo.',
  Speaking: 'Hablando',
  'Dark mode': 'Modo oscuro',
  'Light mode': 'Modo claro',
  'Who is Harshit?': '¿Quién es Harshit?',
  'Why should we hire him?': '¿Por qué deberíamos contratarlo?',
  'Can I hire him?': '¿Puedo contratarlo?',
  'When can he start?': '¿Cuándo puede empezar?',
  'Does he need a visa?': '¿Necesita visado?',
  'How can I contact him?': '¿Cómo puedo contactar con él?',
  'Where does he work?': '¿Dónde trabaja?',
  'How much experience does he have?': '¿Cuánta experiencia tiene?',
  'Which programming languages does he use?': '¿Qué lenguajes de programación usa?',
  'Where did he study?': '¿Dónde estudió?',
  'Where does he live?': '¿Dónde vive?',
  'Which languages does he speak?': '¿Qué idiomas habla?',
  'What is his best project?': '¿Cuál es su mejor proyecto?',
  'When does he graduate?': '¿Cuándo termina la carrera?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Estudiante del máster en Machine Learning en KTH, en Estocolmo, e investigador en prácticas en el Karolinska Institutet. Trabajé como ingeniero de IA a media jornada en Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'en machine learning o sistemas agénticos, a partir del verano de 2027, en cualquier lugar de Europa',
  'I train models, build agents, and measure where they go wrong.':
    'Entreno modelos, creo agentes y mido en qué fallan.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Estoy terminando mi máster en Machine Learning en KTH, en Estocolmo. En Karolinska Institutet entreno modelos generativos que imitan los diminutos movimientos que hacen nuestros ojos, porque las grabaciones reales escasean.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'En 2026 también creé en Massive Dynamic Sweden agentes de IA que redactan y revisan políticas de seguridad, y una persona aprueba cada cambio. En mis propios proyectos, un agente repara código y otro sistema responde preguntas a partir de una base de datos con un millón de filas.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Antes trabajé en imagen oncológica en el Tata Memorial Hospital, y en antenas y radar en las agencias de investigación espacial y de defensa de la India. Allí trabajé con preparaciones de tejido y simulaciones de antenas.',
  'Looking for a full-time role from summer 2027': 'Busco un puesto a jornada completa desde el verano de 2027',
  'Agentic systems engineer': 'Ingeniero de sistemas agénticos',
  'Applied scientist': 'Científico aplicado',
  'In Stockholm or anywhere in Europe.': 'En Estocolmo o en cualquier lugar de Europa.',
  Publications: 'Publicaciones',
  '190 citations, first author on eight': '190 citas, primer autor en ocho',
  Inventions: 'Invenciones',
  '1 design patent registered, 1 patent filed': '1 diseño registrado, 1 patente solicitada',
  Roles: 'Puestos',
  'Research, industry and a rocket team, in Sweden and India':
    'Investigación, industria y un equipo de cohetes, en Suecia e India',
  'Studying now': 'Estudios actuales',
  'Aug 2025': 'Ago. 2025',
  done: 'completado',
  'Jun 2027': 'Jun. 2027',
  Completed: 'Finalizado',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. en Ingeniería Electrónica y de Comunicaciones',
  'Active now': 'En activo',
  'What it was about, how I did it, and what came out. Newest first.':
    'De qué trataba, cómo lo hice y qué salió. Lo más reciente primero.',
  'Next: your team?': 'Después: ¿tu equipo?',
  'Full-time from summer 2027.': 'Jornada completa desde el verano de 2027.',
  'Working there now': 'Trabajo allí ahora',
  Stockholm: 'Estocolmo',
  What: 'Qué',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Nuestros ojos hacen movimientos diminutos incluso cuando miramos un punto fijo. Las buenas grabaciones escasean, así que hay muy pocos datos para entrenar modelos.',
  How: 'Cómo',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Entreno un modelo de espacio de estados con flow matching en PyTorch, con grabaciones reales de seguimiento ocular. Lo comparé con otros dos tipos de modelo generativo: de difusión y GAN.',
  Outcome: 'Resultado',
  'In progress': 'En curso',
  'The work is still in progress, so there are no results to show yet.':
    'El trabajo sigue en curso, así que aún no hay resultados que mostrar.',
  'What it was about, and how': 'De qué trataba y cómo',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Las políticas de seguridad se hacían a mano, paso a paso. Con un equipo pequeño, desarrollé la IA de dos productos de ciberseguridad: O-⁠LISTIC y KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: agentes en Python con LangGraph que hacen preguntas y después redactan, editan y revisan una política. KIOKU, una plataforma de formación: IA que crea módulos de formación y elige los ejercicios que más necesita un equipo.',
  'cybersecurity products': 'productos de ciberseguridad',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Los agentes preguntan, redactan, editan y revisan, y una persona aprueba cada cambio. Las funciones de KIOKU se incorporaron al producto.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'El software de vuelo hay que probarlo antes de que vuele, pero no se puede lanzar un cohete para cada prueba.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Trabajé en Freyja, un simulador hardware-in-the-loop: electrónica real que funciona frente a partes simuladas del cohete, en tiempo real. También trabajé en las pruebas y en la validación del sistema.',
  'Real time': 'Tiempo real',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'El equipo puede probar y validar en tierra su software de vuelo embebido.',
  'India’s defence research organisation': 'Organismo de investigación de defensa de la India',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Un radar de array en fase orienta su haz con cientos de antenas pequeñas. ¿Qué pasa cuando fallan algunas?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Modelé un array de 8 × 60 en MATLAB con una interfaz que se actualiza en directo y analicé cómo pierde rendimiento el radar.',
  'antennas in the model': 'antenas en el modelo',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Una herramienta que muestra el efecto al instante y un análisis que ayuda a diseñar un radar tolerante a fallos.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Los médicos estudian los núcleos celulares en el tejido para valorar un tumor. ¿Qué modelo los delimita mejor?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Comparé U-Net con YOLOv8 en 37 preparaciones de tejido de siete órganos. Usé Grad-CAM y SHAP para mostrar al personal clínico en qué se fijan los modelos.',
  'recall: how much of the nuclei U-Net found': 'recall: la proporción de núcleos que encontró U-Net',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net trazó los contornos más limpios, con un recall de 0,82 y un IoU de 0,63 (cuánto se solapan los contornos). YOLOv8 necesitó un 24 % menos de tiempo aproximadamente, con una precisión similar.',
  'India’s space agency': 'Agencia espacial de la India',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Los satélites de rescate captan llamadas de socorro. Sus señales son muy débiles cuando llegan a tierra.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Optimicé en Ansys HFSS un array de antenas simulado de 16 × 16 y orienté su haz con dos métodos, MVDR y LCMV.',
  'antennas in the simulation': 'antenas en la simulación',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Una señal que destaca más claramente sobre el ruido: más de un 20 % mejor en la simulación.',
  'Which TV adverts move people, and how much?': '¿Qué anuncios de televisión emocionan a la gente, y cuánto?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Creé un pipeline en Python que limpia datos de encuestas y hace análisis de sentimiento de las respuestas sobre más de 200 anuncios.',
  'survey answers': 'respuestas de encuestas',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Hasta qué punto la gente decía que le había llegado cada anuncio, en más de diez escalas de persuasión.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Las imágenes muestran de qué trataba cada trabajo. No son datos ni resultados de esos trabajos.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Seis problemas y lo que creé para resolverlos. Elige uno y pruébalo.',
  'The problem': 'El problema',
  'The answer is in the database, but only people who know SQL can get it out.':
    'La respuesta está en la base de datos, pero solo quien sabe SQL puede sacarla.',
  'What I built': 'Lo que creé',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Preguntas en un inglés sencillo. Escribe el SQL para una base de datos bancaria con un millón de filas, lo revisa y te lo muestra.',
  'The result': 'El resultado',
  '56 of 65': '56 de 65',
  'test questions right. Simple rules got 24.': 'preguntas de prueba acertadas. Las reglas sencillas acertaron 24.',
  'Pick a question and watch the answer being built.': 'Elige una pregunta y mira cómo se construye la respuesta.',
  'A script crashes, and somebody has to stop and find out why.':
    'Un script falla y alguien tiene que parar para averiguar por qué.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Un agente que lee el fallo, recuerda cada solución que funcionó y escribe una nueva cuando hace falta.',
  '0 LLM calls': '0 llamadas al LLM',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'para un error que ya ha corregido. LLM significa large language model, es decir, modelo de lenguaje de gran tamaño. Demostrado con un script de ejemplo, y nada cambia hasta que lo apruebes.',
  'Watch it find the bug, then press Approve fix.': 'Mira cómo encuentra el error y pulsa «Aprobar».',
  'This dance classifier had mostly learned the tempo':
    'Este clasificador de bailes había aprendido sobre todo el tempo',
  'KTH group project': 'Proyecto en grupo en KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Un modelo reconoce bailes de salón a partir del audio. ¿Conoce el baile o solo la velocidad?',
  'What we built': 'Lo que creamos',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Una prueba que reproduce la misma música un poco más rápido o más lento, con el mismo tono.',
  '82% to 18%': 'Del 82 % al 18 %',
  'is how far the score falls when the music plays 10% faster.':
    'es lo que cae la puntuación cuando la música suena un 10 % más rápido.',
  'Drag the tempo and watch the red number.': 'Cambia el tempo y observa el número rojo.',
  'Car paths that stay on the road': 'Trayectorias de coches que no se salen de la carretera',
  'A model that guesses where cars go next often drives them off the road.':
    'Un modelo que predice adónde irán los coches a menudo los saca de la carretera.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Un modelo generativo guiado, mientras predice, por límites sencillos: dónde está la carretera y qué puede hacer un coche.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'de las trayectorias respetan los límites de carretera, velocidad y aceleración. Sin ellos era el 72 %.',
  'Switch the rules on and watch the red paths disappear.':
    'Activa las reglas y mira cómo desaparecen las trayectorias rojas.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'Una TC tiene cientos de cortes, y es fácil pasar por alto un tumor pequeño.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Una herramienta de escritorio que marca el tumor en un corte y da un tamaño aproximado.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'puntuación de detección en cortes de prueba. Puede que algunos pacientes de prueba estén también en los datos de entrenamiento. El proyecto se convirtió en mi artículo como primer autor en IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Creado con 6789 cortes anotados. El tamaño es aproximado, no es una medición médica.',
  'Where would you look for the tumour? Click on the scan.': '¿Dónde buscarías el tumor? Haz clic en la TC.',
  'You first, then the model.': 'Primero tú, luego el modelo.',
  Type: 'Tipo',
  'How sure it is': 'Grado de certeza',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'TC reales de una colección pública, con las respuestas de la versión híbrida. Puede que haya visto algunas durante el entrenamiento. No es una herramienta médica.',
  'Team project at VIT': 'Proyecto en equipo en VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Cuando alguien se lesiona estando solo en un lugar peligroso, la ayuda puede llegar demasiado tarde.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Un wearable que envía datos de gas, ubicación y pulso, y el diseño de un dispositivo que detecta una caída y reacciona.',
  '1 patent filed': '1 patente solicitada',
  'and one design patent registered, with teams at VIT.': 'y un diseño registrado, con equipos en VIT.',
  'Switch between the two devices.': 'Cambia entre los dos dispositivos.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Un dibujo sencillo de la idea. Hay más sobre ambos dispositivos en la sección Investigación.',
  'Next project:': 'Siguiente proyecto:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Elige una competencia para ver dónde la he usado. Cada pequeña marca es un lugar.',
  'Human approval': 'Aprobación humana',
  'Vector search': 'Búsqueda vectorial',
  Evaluation: 'Evaluación',
  'State-space models': 'Modelos de espacio de estados',
  Diffusion: 'Difusión',
  'Embedded systems': 'Sistemas embebidos',
  'Signal processing': 'Procesamiento de señales',
  'Used here': 'Usada aquí',
  English: 'Inglés',
  Native: 'Nativo',
  Swedish: 'Sueco',
  'Beginner, learning now': 'Nivel inicial, aprendiendo',
  citations: 'citas',
  'Co-author': 'Coautor',
  'First author': 'Primer autor',
  'Design patent registered': 'Diseño registrado',
  'Fall protection device': 'Dispositivo anticaídas',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Una caja bajo cada balcón. Una cámara detecta a una persona que cae y una caja situada más abajo dispara una red resistente. Trabajé en el modelo que ve la caída.',
  'Design number': 'Número de diseño',
  Registered: 'Registrado el',
  '28 October 2024': '28 de octubre de 2024',
  Office: 'Oficina',
  'The Patent Office, India': 'Oficina de Patentes de la India',
  'See the certificate': 'Ver el certificado',
  'Patent filed': 'Patente solicitada',
  'Safety helmet and wearable': 'Casco de seguridad y wearable',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Mide gas, ubicación y pulso en lugares de trabajo peligrosos y envía los datos por radio de largo alcance.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    '¿Buscas a alguien para machine learning o sistemas agénticos en 2027? Escríbeme.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Machine learning, sistemas agénticos, investigación aplicada: cuéntame cómo es el puesto. Suelo responder en un día.',
  'The model reads the scan.': 'El modelo lee la TC.',
  'The model marks another area.': 'El modelo marca otra zona.',
  'Small cell carcinoma': 'Carcinoma de células pequeñas',
  'Large cell carcinoma': 'Carcinoma de células grandes',
  'Squamous cell carcinoma': 'Carcinoma de células escamosas',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    '¡Sí, por favor! Harshit busca un puesto a jornada completa en machine learning o sistemas agénticos a partir del verano de 2027. Puedes escribirle aquí.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit busca un puesto a jornada completa en machine learning o sistemas agénticos a partir del verano de 2027, en Estocolmo o en cualquier lugar de Europa.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit es investigador en prácticas en el Karolinska Institutet, en Estocolmo. Hasta diciembre de 2026 también fue ingeniero de IA a media jornada en Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit termina el máster en junio de 2027. Es investigador en prácticas en Karolinska desde junio de 2026, fue ingeniero de IA a media jornada de julio a diciembre de 2026 y antes hizo tres prácticas cortas.',
  'What kind of job is he looking for?': '¿Qué tipo de trabajo busca?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'En Massive Dynamic Sweden, Harshit y un equipo pequeño desarrollaron la IA de dos productos reales de ciberseguridad. Pregúntale hasta dónde llegó cada uno.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate detecta tumores de pulmón en TC. Haz clic donde buscarías y mira lo que marca el modelo.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Estos son sus empleos y prácticas. Una luz verde significa que sigue trabajando allí; una roja, que ha finalizado.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Cada línea va de una competencia al lugar donde Harshit la usó. Elige una y lo verás.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'El dispositivo anticaídas es un diseño registrado en la Oficina de Patentes de la India. Las cámaras detectan a una persona que cae y sale disparada una red. Harshit trabajó en el modelo que ve la caída.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit registró un diseño y solicitó una patente. El dispositivo anticaídas es un diseño registrado en la Oficina de Patentes de la India. Las cámaras detectan a una persona que cae y sale disparada una red. Harshit trabajó en el modelo que ve la caída.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Para agentes, Harshit usa LangGraph, tool calling, RAG con búsqueda híbrida, text-to-SQL, guardrails y evaluación.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Para machine learning, Harshit usa PyTorch, flow matching, modelos de espacio de estados, difusión, transformers, visión artificial, Grad-CAM y SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Para ingeniería, Harshit usa Python, SQL, FastAPI, PostgreSQL, Docker, MLflow y MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit entrena modelos, crea agentes y mide en qué fallan.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit está terminando su máster en Machine Learning en KTH, en Estocolmo. En Karolinska Institutet entrena modelos generativos que imitan los diminutos movimientos que hacen nuestros ojos, porque las grabaciones reales escasean.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'En 2026 Harshit también creó en Massive Dynamic Sweden agentes de IA que redactan y revisan políticas de seguridad, y una persona aprueba cada cambio. En sus propios proyectos, un agente repara código y otro sistema responde preguntas a partir de una base de datos con un millón de filas.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Antes, Harshit trabajó en imagen oncológica en el Tata Memorial Hospital, y en antenas y radar en las agencias de investigación espacial y de defensa de la India. Allí trabajó con preparaciones de tejido y simulaciones de antenas.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit tiene 16 artículos y capítulos de libro, y es el primer autor en ocho. Se han citado 190 veces.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit ha tenido siete puestos en investigación, industria y un equipo estudiantil de cohetes, en Suecia y en la India.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'El casco de seguridad con wearable tiene una patente solicitada. Mide gas, ubicación y pulso en lugares de trabajo peligrosos y envía los datos por radio de largo alcance.',
  '43,808.94': '43.808,94',
  'You and the model agree.': 'El modelo y tú coincidís.',
  'The model marks this area.': 'El modelo marca esta zona.',
  Location: 'Ubicación',
  Pulse: 'Pulso',
  'The camera on the 4th floor sees somebody fall.': 'La cámara de la planta 4 ve caer a alguien.',
  'A signal runs down to the 2nd floor.': 'Una señal baja hasta la planta 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Allí la caja saca dos barras telescópicas y abre una red.',
  'The net catches the person.': 'La red recoge a la persona.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Responden preguntas a partir de tus datos, redactan documentos y reparan código. Nada cambia hasta que una persona lo aprueba.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Sus agentes responden preguntas a partir de datos, redactan documentos y reparan código. Nada cambia hasta que una persona lo aprueba.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Esto es lo que ve la cámara de la caja. El modelo mira cada imagen, ignora al pájaro, encuentra a la persona y decide que es una caída. Entonces se abre la red. Harshit trabajó en este modelo.',
  'What the camera sees': 'Lo que ve la cámara',
  'Look at the whole picture once': 'Mirar la imagen entera una sola vez',
  'Find the person, ignore the bird': 'Buscar a la persona, ignorar al pájaro',
  'It is a fall: open the net': 'Es una caída: abrir la red',
  'A simulation. The design uses a YOLO model.': 'Una simulación. El diseño usa un modelo YOLO.',
  'Finding this weak spot was the goal.': 'El objetivo era precisamente encontrar este punto débil.',
  '5,000+': '5.000+',
  0.82: '0,82',
  '99.9%': '99,9 %',
  Citations: 'Citas',
  'Papers and chapters': 'Artículos y capítulos',
  'h-index': 'Índice h',
  'i10-index': 'Índice i10',
  'Every dot is one citation: another paper that refers to my work.':
    'Cada punto es una cita: otro artículo que remite a mi trabajo.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Cada círculo es un artículo o un capítulo de libro. Cuanto más grande, más citado.',
  'I am the first author of these eight.': 'Soy el primer autor de estos ocho.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Seis artículos tienen al menos seis citas cada uno. Eso da un índice h de 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Cinco artículos tienen al menos diez citas cada uno. Eso da un índice i10 de 5.',
  'By topic': 'Por tema',
  'By year': 'Por año',
  'Medical imaging': 'Imagen médica',
  'Internet of Things': 'Internet de las cosas',
  'Materials and electronics': 'Materiales y electrónica',
  'Book chapter': 'Capítulo de libro',
  Preprint: 'Preprint',
  'Show all 17': 'Ver los 17',
  'Show fewer': 'Ver menos',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Cada punto es una cita. El índice h de Harshit es 6: seis artículos tienen al menos seis citas cada uno. Su índice i10 es 5.',
  'Done. The page speaks your language now.': 'Listo. La página ya habla tu idioma.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit estudia en KTH desde agosto de 2025. Antes estudió en VIT, en la India, de 2021 a 2025.',
};

export const drawnWords = {
  question: 'Preguntas',
  plan: 'Plan',
  search: 'Búsqueda',
  code: 'Código',
  data: 'Datos',
  model: 'Modelo',
  check: 'Revisión',
  answer: 'Respuestas',
  board: 'Resultado simulado',
  retry: 'Reintentar',
};

export const phrases = {
  show: ['dónde está', 'muéstrame', 'llévame a', 'enséñame', 'mostrar', 've a', 'ir a', 'abre'],
  stop: ['detente', 'parar', 'basta'],
};
