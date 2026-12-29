// Italian. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Lingua',
  'Hire me': 'Contattami',
  About: 'Chi sono',
  Projects: 'Progetti',
  Agents: 'Agenti',
  Experience: 'Esperienza',
  Education: 'Formazione',
  Skills: 'Competenze',
  Research: 'Ricerca',
  'I build AI agents, then try to break them.': 'Creo agenti AI, poi provo a metterli in crisi.',
  'Looking for a full-time role': 'Cerco un ruolo a tempo pieno',
  'from summer 2027, anywhere in Europe': 'dall’estate 2027, in tutta Europa',
  'Machine learning engineer': 'Machine Learning Engineer',
  'AI engineer': 'AI Engineer',
  'LLM agents and evaluation': 'Agenti LLM e valutazione',
  'Generative models': 'Modelli generativi',
  'Download CV': 'CV (in inglese)',
  'About me': 'Chi sono',
  'Looking for': 'Cosa cerco',
  Studying: 'Studi',
  Now: 'Ora',
  Contact: 'Contatti',
  'Write to me': 'Scrivimi',
  or: 'oppure',
  'Repairs code': 'Ripara codice',
  'English to SQL': 'Da inglese a SQL',
  'Car paths': 'Traiettorie',
  'Guesses car routes': 'Prevede la guida',
  'Dance or tempo': 'Ballo o tempo',
  'Tests a music model': 'Testa un modello musicale',
  'Finds tumours': 'Trova i tumori',
  'Safety devices': 'Sicurezza',
  'Gas and falls': 'Gas e cadute',
  'PatchPilot repairs crashing Python code': 'PatchPilot ripara codice Python che va in crash',
  'LLM calls': 'chiamate LLM',
  'fixes remembered': 'soluzioni memorizzate',
  'How it works': 'Come funziona',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'Una macchina a stati in LangGraph che si ferma prima di ogni modifica. Ogni traceback viene trasformato in embedding e cercato in pgvector. Sopra una similarità di 0,90, la soluzione salvata viene riutilizzata senza chiamare l’LLM. Altrimenti Gemini scrive una patch, lo script viene rieseguito e la soluzione viene salvata quando l’errore originale è sparito. MLflow registra ogni prompt, il numero di token e la durata di ogni passaggio.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Non ha ancora una sandbox né un limite di tempo, quindi dagli solo codice di cui ti fidi. «Risolto» significa che il primo errore è sparito, non che tutti i test passano. Questa demo segue lo script di esempio del repository, che contiene due bug inseriti apposta.',
  'See PatchPilot on GitHub': 'Guarda PatchPilot su GitHub',
  Run: 'Eseguire',
  Think: 'Ragionare',
  'Ask you': 'Chiedere',
  Fix: 'Correggere',
  'The script crashed': 'Lo script è andato in crash',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank risponde alle domande con SQL che puoi controllare',
  'What is the average account balance?': 'Qual è il saldo medio dei conti?',
  'How many loans defaulted?': 'Quanti prestiti sono in default?',
  'How many gold cards were issued in 1996?': 'Quante carte gold sono state emesse nel 1996?',
  'Delete all the loans (DELETE FROM loan)': 'Elimina tutti i prestiti (DELETE FROM loan)',
  Find: 'Cercare',
  Write: 'Scrivere',
  Check: 'Controllare',
  '76 loans': '76 prestiti',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 si sono chiusi senza essere ripagati e 45 sono ancora in corso, ma con arretrati. Ogni risposta include la query, così chiunque può controllarla.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Un punto rappresenta una riga, e la scelta dei punti che si accendono è inventata. Le prime tre risposte sono salvate dalla versione basata su regole. L’ultima mostra il verificatore che rifiuta un DELETE. Qui nessun modello AI è in esecuzione dal vivo.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 e la ricerca tramite embedding scelgono insieme le tabelle giuste. Il test qui sotto usava un confronto testuale più semplice al posto degli embedding. Il modello scrive l’SQL a partire da cinque esempi recuperati. Un parser lo trasforma in un albero sintattico e impone un solo SELECT, un elenco di tabelle consentite e un limite di righe. Una query fallita torna indietro con l’errore esatto, per un massimo di due correzioni.',
  'See the code and test questions': 'Guarda il codice e le domande di test',
  'No rules': 'Senza regole',
  'With rules': 'Con regole',
  'How we tested it': 'Come l’abbiamo testato',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Abbiamo usato riprese con drone di un incrocio ad Aquisgrana (Aachen), in Germania, dal dataset inD (Bock et al., 2020). Abbiamo misurato se una traiettoria è possibile, non quanto è vicina a quella reale. Abbiamo confrontato tre modi di aggiungere le regole. Quello che funzionava meglio su una forma di prova semplice rendeva la guida prevista cinque volte più a scatti, quindi il test semplice non bastava. Le regole hanno anche un costo: le traiettorie variano circa l’11% in meno, con meno curve.',
  'See our KTH group study': 'Guarda il nostro studio di gruppo al KTH',
  of: 'su',
  'guesses stay on this road.': 'previsioni restano su questa strada.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Il bianco resta in strada, il rosso ne esce, il giallo è dove va l’auto. È un disegno con traffico inventato, non il modello né i suoi dati.',
  'The method: random dots become a shape': 'Il metodo: punti casuali diventano una forma',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Si chiama flow matching. Ogni punto parte da una posizione casuale, e una rete neurale gli indica dove spostarsi, un po’ alla volta. Per le auto, il risultato è una traiettoria. Qui è un anello, la forma semplice che abbiamo testato per prima.',
  'Random noise': 'Rumore casuale',
  'Neural network': 'Rete neurale',
  'New data': 'Nuovi dati',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 brani, 30 feature timbriche e 20 ritmiche, una random forest e una SVM, cross-validation annidata a cinque fold. I punteggi mostrati sono le macro-F1 della random forest. Come controllo, abbiamo allungato dei brani e poi li abbiamo riportati alla durata originale. Questo costa solo circa 11 punti, quindi gran parte del crollo dipende dal tempo, non dall’elaborazione.',
  'Read the study on GitHub': 'Leggi lo studio su GitHub',
  'Rhythm model': 'Modello ritmico',
  'Timbre model': 'Modello timbrico',
  'Tempo alone': 'Solo il tempo',
  'Tempo change': 'Cambia tempo',
  'Original tempo': 'Tempo originale',
  'Pure guessing would score 12.5%.': 'Tirando a caso si otterrebbe il 12,5%.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'I ballerini seguono il tuo tempo. Le luci gialle mantengono il ritmo originale.',
  'LungMate finds lung tumours in CT scans': 'LungMate trova i tumori polmonari nelle TC',
  'on test slices': 'sulle sezioni di test',
  'on validation slices': 'sulle sezioni di validazione',
  'See LungMate on GitHub': 'Guarda LungMate su GitHub',
  'Two safety devices for dangerous work': 'Due dispositivi di sicurezza per lavori pericolosi',
  'Safety wearable': 'Sensore indossabile',
  'Fall protection': 'Anticaduta',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Trasmette via radio a lungo raggio i livelli di gas, la posizione e il battito cardiaco da luoghi pericolosi. Brevetto depositato.',
  'See the fall detector design': 'Guarda il design del rilevatore di cadute',
  'Inside an agent': 'Dentro un agente',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Come una domanda diventa una risposta, e come controllo che le risposte siano corrette. Disattiva un componente e osserva il punteggio.',
  'This is a simulation, not a measured result.': 'Questa è una simulazione, non un risultato misurato.',
  Clear: 'Pulisci',
  'Who are you?': 'Chi sei?',
  'AI engineer, part-time': 'AI Engineer, part-time',
  'Two safety devices': 'Due dispositivi di sicurezza',
  '2021 to 2025': 'Dal 2021 al 2025',
  'Machine learning in Sweden, electronics in India.': 'Machine learning in Svezia, elettronica in India.',
  'KTH Royal Institute of Technology, Stockholm': 'KTH Royal Institute of Technology, Stoccolma',
  'B.Tech. Electronics and Communication': 'B.Tech. in Elettronica e Comunicazioni',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Elaborazione dei segnali, sistemi embedded e antenne. Ho organizzato eventi per l’IEEE Student Chapter.',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Aiuto i futuri studenti internazionali a conoscere il programma di Machine Learning del KTH.',
  'Read my KTH profile': 'Leggi il mio profilo KTH',
  'Agents and LLMs': 'Agenti e LLM',
  Engineering: 'Ingegneria',
  Languages: 'Lingue',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 articoli e capitoli di libri, di cui otto come primo autore. Citati 190 volte.',
  'Raman Award, twice': 'Raman Award, due volte',
  'For research and innovation at VIT': 'Per la ricerca e l’innovazione al VIT',
  'Full list on Google Scholar': 'Elenco completo su Google Scholar',
  'Your name': 'Il tuo nome',
  'Your email': 'La tua email',
  Message: 'Messaggio',
  'Send message': 'Invia messaggio',
  'Czech koruna, averaged over 4,500 accounts.': 'Corone ceche, media su 4.500 conti.',
  '5 cards': '5 carte',
  'It works out which columns hold “gold” and “1996”.': 'Capisce quali colonne contengono «gold» e «1996».',
  Blocked: 'Bloccata',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Sono consentite solo query SELECT. Questa non è mai arrivata al database.',
  '10% slower': '10% più lento',
  '5% slower': '5% più lento',
  '2% slower': '2% più lento',
  '2% faster': '2% più veloce',
  '5% faster': '5% più veloce',
  '10% faster': '10% più veloce',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'È pensato per rilevare una caduta dall’alto e attivare da solo la protezione. Design registrato.',
  'Personal project': 'Progetto personale',
  'Research intern': 'Tirocinante di ricerca',
  'Jun 2026 to now': 'Da giugno 2026 a oggi',
  'Simulation engineer in a student rocket team': 'Ingegnere di simulazione in un team studentesco di razzi',
  'Sep 2025 to Jun 2026': 'Da settembre 2025 a giugno 2026',
  'First-author paper': 'Articolo da primo autore',
  'Summer intern': 'Tirocinio estivo',
  'Jun to Jul 2024': 'Da giugno a luglio 2024',
  'Nov to Dec 2023': 'Da novembre a dicembre 2023',
  'Sep to Oct 2023': 'Da settembre a ottobre 2023',
  'Research assistant': 'Assistente di ricerca',
  'Mar to Jun 2023': 'Da marzo a giugno 2023',
  Approve: 'Approva',
  Block: 'Blocca',
  'It has never seen this crash': 'Questo errore non l’ha mai visto',
  'Paused. May it fix this?': 'In pausa. Può correggerlo?',
  'Approve fix': 'Approva',
  Reject: 'Rifiuta',
  Fixing: 'Correzione in corso',
  'First bug fixed, second one found': 'Primo bug risolto, trovato un secondo',
  'Another new crash': 'Un altro errore nuovo',
  'The script runs, and both fixes are saved': 'Lo script funziona ed entrambe le soluzioni sono salvate',
  'Break it again': 'Rompilo di nuovo',
  'It remembers this one': 'Questo se lo ricorda',
  'It remembers this one too': 'Si ricorda anche questo',
  'Fixed again, with no new LLM calls': 'Risolto di nuovo, senza nuove chiamate LLM',
  'You said no, so it stops': 'Hai detto di no, quindi si ferma',
  Sending: 'Invio in corso',
  'Thank you, your message is on its way.': 'Grazie, il tuo messaggio è in arrivo.',
  'That did not go through. Please write to me on LinkedIn instead.': 'L’invio non è riuscito. Scrivimi su LinkedIn.',
  Tools: 'Tool',
  Checker: 'Verificatore',
  'Second try': 'Secondo tentativo',
  'Several parts are off. Watch the errors grow.': 'Diversi componenti sono disattivati. Gli errori aumentano.',
  'No tools: the agent answers without looking anything up.': 'Senza tool: l’agente risponde senza cercare nulla.',
  'No checker: wrong answers go straight through.': 'Senza verificatore: le risposte sbagliate passano direttamente.',
  'No second try: a caught mistake still goes out.': 'Senza secondo tentativo: un errore individuato esce comunque.',
  'Everything is on, so most answers are right.': 'È tutto attivo, quindi la maggior parte delle risposte è corretta.',
  'So far in this demo': 'Finora in questa demo',
  'A scripted replay, not a live AI model.': 'Una sequenza preregistrata, non un modello AI dal vivo.',
  'This installs a missing part. Nothing changes until you approve.':
    'Questo installa un componente mancante. Nulla cambia finché non approvi.',
  'That call does not exist. Nothing changes until you approve.':
    'Quella chiamata non esiste. Nulla cambia finché non approvi.',
  'How often is it right?': 'Quanto spesso ha ragione?',
  'AI model (Claude Sonnet 5.6)': 'Modello AI (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Regole semplici, senza AI',
  '56 of 65, 86%': '56 su 65, 86%',
  '24 of 65, 37%': '24 su 65, 37%',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Una linea è una domanda di test. Con il modello AI, ha anche rifiutato tutte le 5 domande a cui i dati non permettono di rispondere. È una sola esecuzione, del 24 dicembre 2026, quindi il punteggio reale è probabilmente tra il 76% e il 93%. In questo test il verificatore non ha dovuto bloccare nessuna query.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Il test confronta i risultati reali con quelli attesi. Il modello AI ha funzionato come agente dentro questa pipeline, al posto di una chiamata diretta a un’API, e non poteva vedere esempi troppo simili a una domanda di test. La maggior parte degli errori conteneva i dati giusti in un’altra forma, per esempio con una colonna in più. Il modello predefinito, Gemini, non è stato valutato.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Il punteggio è la mAP@0.5, una misura standard per i detector, ottenuta con un semplice modello YOLOv11s. Le sezioni di test coprono tre dei quattro tipi di tumore e possono includere pazienti presenti nei dati di addestramento. Il design ibrido dell’articolo, ricostruito in seguito, ottiene meno: 75% sulle sezioni di validazione. Coprono due dei quattro tipi di cancro.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Questo è Harshit. Studia al KTH e fa ricerca al Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot ripara codice Python che va in crash, ma chiede a una persona prima di cambiare qualcosa.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Fai una domanda in inglese, e Ask the Bank la trasforma in una query al database che puoi controllare.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Questo modello prevede dove andrà un’auto. Attiva le regole, e le previsioni restano sulla strada.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Questo modello sembrava conoscere i balli. In realtà aveva imparato soprattutto quanto era veloce la musica.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Due dispositivi per lavori pericolosi: uno invia i dati su gas, posizione e battito, l’altro rileva una caduta.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Ecco cosa succede dentro un agente. Disattiva un componente e guarda il punteggio scendere.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Una domanda viene divisa in passaggi. I tool recuperano le informazioni, un modello scrive la risposta e un verificatore rimanda indietro le risposte sbagliate per un secondo tentativo.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit studia Machine Learning al KTH fino a giugno 2027. Prima ha studiato elettronica in India.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit ha 16 articoli e capitoli di libri, ed è primo autore di otto.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Due esempi: LungMate, sul tumore al polmone, e uno studio sui quasicristalli su Optical Materials. L’elenco completo è su Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Scrivi a Harshit qui. Di solito risponde entro un giorno.',
  'Dark mode it is.': 'Ecco la modalità scura.',
  'Light mode it is.': 'Ecco la modalità chiara.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Ora il verificatore è disattivato. Le risposte sbagliate passano, quindi tieni d’occhio il punteggio.',
  'The checker is on again.': 'Il verificatore è di nuovo attivo.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Ora i tool sono disattivati. Il modello deve tirare a indovinare, quindi tieni d’occhio il punteggio.',
  'The tools are on again.': 'I tool sono di nuovo attivi.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Gli ho tolto i tool. Ora il modello deve tirare a indovinare, quindi tieni d’occhio il punteggio.',
  'The music is 10% faster now. Look at the red line.': 'Ora la musica è più veloce del 10%. Guarda la linea rossa.',
  'The music is 10% slower now. Look at the red line.': 'Ora la musica è più lenta del 10%. Guarda la linea rossa.',
  'With the rules, the guesses stay on the road.': 'Con le regole, le previsioni restano sulla strada.',
  'Without rules, some guesses leave the road.': 'Senza regole, alcune previsioni escono dalla strada.',
  'Approved. Now it repairs the script.': 'Approvato. Ora ripara lo script.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Non sta ancora chiedendo nulla. Aspetta qualche secondo, poi dimmelo di nuovo.',
  'Here is the CV.': 'Ecco il CV.',
  'Here is LinkedIn.': 'Ecco LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Ecco GitHub, con il codice dei progetti.',
  'Here is Google Scholar, with all his papers.': 'Ecco Google Scholar, con tutti gli articoli.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Guarda: scrive la query e un verificatore la legge. Viene eseguita solo una query sicura.',
  'I could not find that on this page. You can ask Harshit here.':
    'Non l’ho trovato in questa pagina. Puoi chiederlo a Harshit qui.',
  'Want to know more?': 'Vuoi saperne di più?',
  'Stop the tour': 'Termina il tour',
  'Show me around': 'Fammi fare un giro',
  'Show me LungMate': 'Mostrami LungMate',
  'Turn the checker off': 'Spegni il verificatore',
  'Make the music faster': 'Accelera la musica',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Cerco in questa pagina e premo i suoi pulsanti. Qui non gira nessun modello AI, e la mia voce è generata dal computer.',
  'Ask, or say where to go': 'Chiedi o indica dove andare',
  Go: 'Vai',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Sono l’assistente di Harshit, la freccia su questa pagina. La esploro e premo i pulsanti per te. Dentro di me non gira nessun modello AI.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar è un AI Engineer e uno studente magistrale in Machine Learning al KTH di Stoccolma. Crea agenti AI e testa dove falliscono.',
  'That is a question for Harshit himself. You can write to him here.':
    'Questa è una domanda per Harshit in persona. Puoi scrivergli qui.',
  'You can write to Harshit here. He usually replies within a day.':
    'Puoi scrivere a Harshit qui. Di solito risponde entro un giorno.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit vive a Stoccolma ed è disponibile a trasferirsi in tutta Europa.',
  'That is not on this page. You can ask Harshit himself.':
    'Questo in questa pagina non c’è. Puoi chiederlo direttamente a Harshit.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Crea agenti che chiedono prima di agire e testa dove i modelli falliscono. Il codice della maggior parte dei suoi progetti è pubblico, quindi puoi controllare.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Inizia da Ask the Bank. Ha alle spalle un test vero: 56 domande giuste su 65, contro 24 con regole semplici.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit prevede di laurearsi al KTH a giugno 2027. Oltre a studiare, fa ricerca al Karolinska Institutet.',
  'You are welcome!': 'Prego!',
  'Hello! Ask me about Harshit, or tell me where to go.': 'Ciao! Chiedimi di Harshit, o dimmi dove andare.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Ciao! Sono l’assistente di Harshit. Chiedimi di lui, o dimmi dove andare.',
  "Harshit's assistant": 'Assistente di Harshit',
  'LLM evaluation studies': 'Studi di valutazione di LLM',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Partecipazione retribuita, per Google DeepMind e Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Il team ha usato riprese con drone di un incrocio ad Aquisgrana (Aachen), in Germania. Ha misurato se una traiettoria è possibile, non quanto è vicina a quella reale.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Si chiama flow matching. Ogni punto parte da una posizione casuale, e una rete neurale gli indica dove spostarsi, un po’ alla volta. Per le auto, il risultato è una traiettoria.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Hanno usato 698 brani e una cross-validation annidata. Come controllo, hanno allungato dei brani e poi li hanno riportati alla durata originale. Questo costa solo circa 11 punti, quindi gran parte del crollo dipende dal tempo.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Qui vedi come una domanda diventa una risposta, e come Harshit controlla che le risposte siano corrette. Disattiva un componente e osserva il punteggio.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit ha vinto due volte il Raman Award, per la ricerca e l’innovazione al VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Con alcuni team al VIT, Harshit ha depositato un brevetto e registrato un design, entrambi per dispositivi di sicurezza.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit ha partecipato a studi di valutazione di LLM come partecipante retribuito, per Google DeepMind e Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Le lingue madri di Harshit sono l’inglese e l’hindi. Il suo svedese è a livello principiante, e lo sta imparando.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit studia Machine Learning al KTH Royal Institute of Technology di Stoccolma. Prevede di laurearsi a giugno 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit ha studiato elettronica e comunicazioni al Vellore Institute of Technology, in India, dal 2021 al 2025. Ha anche organizzato eventi per l’IEEE Student Chapter.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit è International Student Ambassador. Aiuta i futuri studenti internazionali a conoscere il programma di Machine Learning del KTH.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Soprattutto Python e SQL. Questi sono i tool con cui lavora Harshit.',
  'Ask me': 'Chiedi',
  'Skip to the content': 'Vai al contenuto',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'In questa pagina non c’è un indirizzo email, ma il modulo arriva direttamente a Harshit. Di solito risponde entro un giorno.',
  Working: 'Lavora',
  Listening: 'Ascolta',
  'Explain this part': 'Spiega questa parte',
  Searching: 'Cerca',
  Reading: 'Legge',
  Writing: 'Scrive',
  'best of': 'migliore tra',
  passages: 'passaggi',
  'Jul to Dec 2026': 'Da lug. a dic. 2026',
  'Harshit builds AI agents, then tries to break them.': 'Harshit crea agenti AI, poi prova a metterli in crisi.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'La demo di PatchPilot in questa pagina è una sequenza preregistrata, non un modello AI dal vivo.',
  Speaking: 'Parla',
  'Dark mode': 'Modalità scura',
  'Light mode': 'Modalità chiara',
  'Who is Harshit?': 'Chi è Harshit?',
  'Why should we hire him?': 'Perché dovremmo assumerlo?',
  'Can I hire him?': 'Posso assumerlo?',
  'When can he start?': 'Quando può iniziare?',
  'Does he need a visa?': 'Ha bisogno di un visto?',
  'How can I contact him?': 'Come posso contattarlo?',
  'Where does he work?': 'Dove lavora?',
  'How much experience does he have?': 'Quanta esperienza ha?',
  'Which programming languages does he use?': 'Quali linguaggi di programmazione usa?',
  'Where did he study?': 'Dove ha studiato?',
  'Where does he live?': 'Dove abita?',
  'Which languages does he speak?': 'Quali lingue parla?',
  'What is his best project?': 'Qual è il suo progetto migliore?',
  'When does he graduate?': 'Quando si laurea?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Studente magistrale in Machine Learning al KTH di Stoccolma e tirocinante di ricerca al Karolinska Institutet. Ho lavorato part-time come AI Engineer in Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'nel machine learning o nei sistemi agentici, dall’estate 2027, in tutta Europa',
  'I train models, build agents, and measure where they go wrong.':
    'Addestro modelli, creo agenti e misuro dove sbagliano.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Sto completando la laurea magistrale in Machine Learning al KTH di Stoccolma. Al Karolinska Institutet addestro modelli generativi che imitano i minuscoli movimenti dei nostri occhi, perché le registrazioni reali sono rare.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Nel 2026 ho anche sviluppato in Massive Dynamic Sweden agenti AI che redigono e revisionano policy di sicurezza, e una persona approva ogni modifica. Nei miei progetti personali, un agente ripara codice e un altro sistema risponde alle domande a partire da un database con un milione di righe.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Prima ho lavorato sull’imaging oncologico al Tata Memorial Hospital, e su antenne e radar negli enti indiani di ricerca per lo spazio e la difesa. Lì ho lavorato con vetrini istologici e simulazioni di antenne.',
  'Looking for a full-time role from summer 2027': 'Cerco un ruolo a tempo pieno dall’estate 2027',
  'Agentic systems engineer': 'Ingegnere di sistemi agentici',
  'Applied scientist': 'Applied Scientist',
  'In Stockholm or anywhere in Europe.': 'A Stoccolma o in tutta Europa.',
  Publications: 'Pubblicazioni',
  '190 citations, first author on eight': '190 citazioni, primo autore di otto',
  Inventions: 'Invenzioni',
  '1 design patent registered, 1 patent filed': '1 design registrato, 1 brevetto depositato',
  Roles: 'Ruoli',
  'Research, industry and a rocket team, in Sweden and India':
    'Ricerca, industria e un team di razzi, in Svezia e India',
  'Studying now': 'Studi in corso',
  'Aug 2025': 'Ago 2025',
  done: 'completato',
  'Jun 2027': 'Giu 2027',
  Completed: 'Concluso',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. in Ingegneria elettronica e delle comunicazioni',
  'Active now': 'In corso',
  'What it was about, how I did it, and what came out. Newest first.':
    'Di cosa si trattava, come ho lavorato e cosa ne è uscito. Dal più recente.',
  'Next: your team?': 'Poi: il tuo team?',
  'Full-time from summer 2027.': 'Tempo pieno dall’estate 2027.',
  'Working there now': 'Ci lavoro tuttora',
  Stockholm: 'Stoccolma',
  What: 'Cosa',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'I nostri occhi fanno piccolissimi movimenti anche quando fissiamo un punto. Le buone registrazioni sono rare, quindi ci sono troppo pochi dati per addestrare i modelli.',
  How: 'Come',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Addestro un modello a spazio di stato con flow matching in PyTorch, su registrazioni reali di eye tracking. L’ho confrontato con altri due tipi di modello generativo: diffusion e GAN.',
  Outcome: 'Risultato',
  'In progress': 'In corso',
  'The work is still in progress, so there are no results to show yet.':
    'Il lavoro è ancora in corso, quindi non ci sono ancora risultati da mostrare.',
  'What it was about, and how': 'Di cosa si trattava, e come',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Le policy di sicurezza venivano scritte a mano, passo dopo passo. Con un piccolo team, ho sviluppato l’AI di due prodotti di cybersecurity: O-⁠LISTIC e KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: agenti Python con LangGraph che fanno domande, poi redigono, modificano e revisionano una policy. KIOKU, una piattaforma di formazione: un’AI che compone i moduli formativi e sceglie gli esercizi di cui un team ha più bisogno.',
  'cybersecurity products': 'prodotti di cybersecurity',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Gli agenti fanno domande, redigono, modificano e revisionano, e una persona approva ogni modifica. Le funzionalità di KIOKU sono state integrate nel prodotto.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Il software di volo va testato prima di volare, ma non si può lanciare un razzo per ogni test.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Ho lavorato a Freyja, un simulatore hardware-in-the-loop: elettronica reale che funziona con parti del razzo simulate, in tempo reale. Ho lavorato anche ai test e alla validazione del sistema.',
  'Real time': 'Tempo reale',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'Il team può testare e validare a terra il suo software di volo embedded.',
  'India’s defence research organisation': 'Ente indiano di ricerca per la difesa',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Un radar phased array orienta il suo fascio con centinaia di piccole antenne. Cosa succede quando alcune si guastano?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Ho modellato una schiera 8 × 60 in MATLAB con un’interfaccia che si aggiorna in tempo reale, e ho analizzato come il radar perde prestazioni.',
  'antennas in the model': 'antenne nel modello',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Uno strumento che mostra subito l’effetto, e un’analisi che aiuta a progettare un radar tollerante ai guasti.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'I medici studiano i nuclei cellulari nei tessuti per valutare un tumore. Quale modello li delinea meglio?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Ho confrontato U-Net e YOLOv8 su 37 vetrini istologici di sette organi. Ho usato Grad-CAM e SHAP per mostrare ai medici cosa guardano i modelli.',
  'recall: how much of the nuclei U-Net found': 'recall: la quota di nuclei trovati da U-Net',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net ha tracciato i contorni più netti, con 0,82 di recall e 0,63 di IoU (quanto si sovrappongono i contorni). YOLOv8 ha richiesto circa il 24% di tempo in meno, con una precisione simile.',
  'India’s space agency': 'Agenzia spaziale indiana',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'I satelliti di soccorso captano le richieste di aiuto. I loro segnali sono molto deboli quando arrivano a terra.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Ho ottimizzato in Ansys HFSS una schiera di antenne simulata 16 × 16 e ne ho orientato il fascio con due metodi, MVDR e LCMV.',
  'antennas in the simulation': 'antenne nella simulazione',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Un segnale che si distingue meglio dal rumore: migliore di oltre il 20% nella simulazione.',
  'Which TV adverts move people, and how much?': 'Quali spot televisivi emozionano le persone, e quanto?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Ho creato una pipeline Python che pulisce i dati dei sondaggi ed esegue l’analisi del sentiment sulle risposte relative a oltre 200 spot.',
  'survey answers': 'risposte ai sondaggi',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Quanto le persone dicevano di essere state colpite da ogni spot, su più di dieci scale di persuasione.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Le immagini mostrano di cosa si occupava ogni lavoro. Non sono dati né risultati di quei lavori.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Sei problemi e cosa ho costruito per risolverli. Scegline uno e provalo.',
  'The problem': 'Il problema',
  'The answer is in the database, but only people who know SQL can get it out.':
    'La risposta è nel database, ma solo chi conosce SQL riesce a tirarla fuori.',
  'What I built': 'Cosa ho costruito',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Fai la domanda in inglese semplice. Scrive l’SQL per un database bancario con un milione di righe, lo controlla e te lo mostra.',
  'The result': 'Il risultato',
  '56 of 65': '56 su 65',
  'test questions right. Simple rules got 24.': 'domande di test corrette. Le regole semplici ne hanno azzeccate 24.',
  'Pick a question and watch the answer being built.': 'Scegli una domanda e guarda come nasce la risposta.',
  'A script crashes, and somebody has to stop and find out why.':
    'Uno script va in crash e qualcuno deve fermarsi a capire perché.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Un agente che legge l’errore, ricorda ogni soluzione che ha funzionato e ne scrive una nuova quando serve.',
  '0 LLM calls': '0 chiamate LLM',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'per un bug che ha già risolto. LLM significa large language model, cioè un grande modello linguistico. Mostrato su uno script di esempio, e nulla cambia finché non approvi.',
  'Watch it find the bug, then press Approve fix.': 'Guardalo trovare il bug, poi premi «Approva».',
  'This dance classifier had mostly learned the tempo':
    'Questo classificatore di balli aveva imparato soprattutto il tempo',
  'KTH group project': 'Progetto di gruppo al KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Un modello riconosce i balli da sala dall’audio. Conosce il ballo, o solo la velocità?',
  'What we built': 'Cosa abbiamo costruito',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Un test che riproduce la stessa musica un po’ più veloce o più lenta, con la stessa intonazione.',
  '82% to 18%': 'Dall’82% al 18%',
  'is how far the score falls when the music plays 10% faster.':
    'è il calo del punteggio quando la musica va il 10% più veloce.',
  'Drag the tempo and watch the red number.': 'Trascina il cursore del tempo e guarda il numero rosso.',
  'Car paths that stay on the road': 'Traiettorie di auto che restano sulla strada',
  'A model that guesses where cars go next often drives them off the road.':
    'Un modello che prevede dove andranno le auto le porta spesso fuori strada.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Un modello generativo guidato, mentre fa la previsione, da limiti semplici: dov’è la strada e cosa può fare un’auto.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'delle traiettorie rispetta i limiti di strada, velocità e accelerazione. Senza, era il 72%.',
  'Switch the rules on and watch the red paths disappear.': 'Attiva le regole e guarda sparire le traiettorie rosse.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'Una TC ha centinaia di sezioni, ed è facile non vedere un piccolo tumore.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Uno strumento desktop che segna il tumore in una sezione e ne stima all’incirca la dimensione.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'punteggio di rilevamento sulle sezioni di test. Alcuni pazienti del test potrebbero essere anche nei dati di addestramento. Il progetto è diventato il mio articolo da primo autore a IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Basato su 6.789 sezioni annotate. La dimensione è approssimativa, non è una misura medica.',
  'Where would you look for the tumour? Click on the scan.': 'Dove cercheresti il tumore? Clicca sulla TC.',
  'You first, then the model.': 'Prima tu, poi il modello.',
  Type: 'Tipo',
  'How sure it is': 'Grado di certezza',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'TC reali da una raccolta pubblica, con le risposte della versione ibrida. Potrebbe averne viste alcune durante l’addestramento. Non è uno strumento medico.',
  'Team project at VIT': 'Progetto di squadra al VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Quando qualcuno si fa male da solo in un luogo pericoloso, i soccorsi possono arrivare troppo tardi.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Un sensore indossabile che invia i dati su gas, posizione e battito, e il progetto di un dispositivo che rileva una caduta e reagisce.',
  '1 patent filed': '1 brevetto depositato',
  'and one design patent registered, with teams at VIT.': 'e un design registrato, con team al VIT.',
  'Switch between the two devices.': 'Passa da un dispositivo all’altro.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Un semplice disegno dell’idea. Altre informazioni sui due dispositivi sono nella sezione Ricerca.',
  'Next project:': 'Prossimo progetto:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Scegli una competenza per vedere dove l’ho usata. Ogni piccolo segno è un posto.',
  'Human approval': 'Approvazione umana',
  'Vector search': 'Ricerca vettoriale',
  Guardrails: 'Guardrail',
  Evaluation: 'Valutazione',
  'State-space models': 'Modelli a spazio di stato',
  Transformers: 'Transformer',
  'Embedded systems': 'Sistemi embedded',
  'Signal processing': 'Elaborazione dei segnali',
  'Used here': 'Usata qui',
  English: 'Inglese',
  Native: 'Madrelingua',
  Swedish: 'Svedese',
  'Beginner, learning now': 'Principiante, in corso',
  citations: 'citazioni',
  'Co-author': 'Coautore',
  'First author': 'Primo autore',
  'Design patent registered': 'Design registrato',
  'Fall protection device': 'Dispositivo anticaduta',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Una scatola sotto ogni balcone. Una telecamera nota una persona che cade e una scatola più in basso lancia una rete robusta. Ho lavorato al modello che vede la caduta.',
  'Design number': 'Numero del design',
  Registered: 'Registrato il',
  '28 October 2024': '28 ottobre 2024',
  Office: 'Ufficio',
  'The Patent Office, India': 'Ufficio Brevetti, India',
  'See the certificate': 'Vedi il certificato',
  'Patent filed': 'Brevetto depositato',
  'Safety helmet and wearable': 'Casco di sicurezza e sensore indossabile',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Misura gas, posizione e battito in luoghi di lavoro pericolosi e invia i dati via radio a lungo raggio.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Cerchi qualcuno per il machine learning o i sistemi agentici nel 2027? Scrivimi.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Machine learning, sistemi agentici, ricerca applicata: parlami del ruolo. Di solito rispondo entro un giorno.',
  'The model reads the scan.': 'Il modello legge la TC.',
  'The model marks another area.': 'Il modello segna un’altra zona.',
  'Small cell carcinoma': 'Carcinoma a piccole cellule',
  'Large cell carcinoma': 'Carcinoma a grandi cellule',
  'Squamous cell carcinoma': 'Carcinoma squamocellulare',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Sì, volentieri! Harshit cerca un ruolo a tempo pieno nel machine learning o nei sistemi agentici dall’estate 2027. Puoi scrivergli qui.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit cerca un ruolo a tempo pieno nel machine learning o nei sistemi agentici dall’estate 2027, a Stoccolma o altrove in Europa.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit è tirocinante di ricerca al Karolinska Institutet di Stoccolma. Fino a dicembre 2026 è stato anche AI Engineer part-time in Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit completa la laurea magistrale a giugno 2027. È tirocinante di ricerca al Karolinska da giugno 2026, è stato AI Engineer part-time da luglio a dicembre 2026, e prima ha fatto tre brevi tirocini.',
  'What kind of job is he looking for?': 'Che tipo di lavoro cerca?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'In Massive Dynamic Sweden, Harshit e un piccolo team hanno sviluppato l’AI di due veri prodotti di cybersecurity. Chiedigli fin dove è arrivato ciascuno.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate trova i tumori polmonari nelle TC. Clicca dove cercheresti, poi guarda cosa segna il modello.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Questi sono i suoi lavori e tirocini. Una luce verde significa che ci lavora ancora, una rossa che è concluso.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Ogni linea va da una competenza al posto in cui Harshit l’ha usata. Scegline una e guarda.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Il dispositivo anticaduta è un design registrato presso l’ufficio brevetti indiano. Le telecamere notano una persona che cade e scatta fuori una rete. Harshit ha lavorato al modello che vede la caduta.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit ha registrato un design e depositato un brevetto. Il dispositivo anticaduta è un design registrato presso l’ufficio brevetti indiano. Le telecamere notano una persona che cade e scatta fuori una rete. Harshit ha lavorato al modello che vede la caduta.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Per gli agenti, Harshit usa LangGraph, tool calling, RAG con ricerca ibrida, text-to-SQL, guardrail e valutazione.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Per il machine learning, Harshit usa PyTorch, flow matching, modelli a spazio di stato, diffusion, transformer, computer vision, Grad-CAM e SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Per l’ingegneria, Harshit usa Python, SQL, FastAPI, PostgreSQL, Docker, MLflow e MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit addestra modelli, crea agenti e misura dove sbagliano.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit sta completando la laurea magistrale in Machine Learning al KTH di Stoccolma. Al Karolinska Institutet addestra modelli generativi che imitano i minuscoli movimenti dei nostri occhi, perché le registrazioni reali sono rare.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Nel 2026 Harshit ha anche sviluppato in Massive Dynamic Sweden agenti AI che redigono e revisionano policy di sicurezza, e una persona approva ogni modifica. Nei suoi progetti personali, un agente ripara codice e un altro sistema risponde alle domande a partire da un database con un milione di righe.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Prima, Harshit ha lavorato sull’imaging oncologico al Tata Memorial Hospital, e su antenne e radar negli enti indiani di ricerca per lo spazio e la difesa. Lì ha lavorato con vetrini istologici e simulazioni di antenne.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit ha 16 articoli e capitoli di libri, ed è primo autore di otto. Sono stati citati 190 volte.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit ha ricoperto sette ruoli nella ricerca, nell’industria e in un team studentesco di razzi, in Svezia e in India.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Il casco di sicurezza con sensore indossabile è oggetto di un brevetto depositato. Misura gas, posizione e battito in luoghi di lavoro pericolosi e invia i dati via radio a lungo raggio.',
  '43,808.94': '43.808,94',
  'You and the model agree.': 'Tu e il modello siete d’accordo.',
  'The model marks this area.': 'Il modello segna questa zona.',
  Location: 'Posizione',
  Pulse: 'Battito',
  'The camera on the 4th floor sees somebody fall.': 'La telecamera al piano 4 vede cadere qualcuno.',
  'A signal runs down to the 2nd floor.': 'Un segnale scende fino al piano 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Lì la scatola estrae due aste telescopiche e apre una rete.',
  'The net catches the person.': 'La rete prende la persona.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Rispondono a domande in base ai tuoi dati, scrivono bozze di documenti e riparano codice. Nulla cambia finché una persona non approva.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'I suoi agenti rispondono a domande in base ai dati, scrivono bozze di documenti e riparano codice. Nulla cambia finché una persona non approva.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Ecco cosa vede la telecamera nella scatola. Il modello guarda ogni immagine, ignora l’uccello, trova la persona e stabilisce che è una caduta. Poi la rete si apre. Harshit ha lavorato a questo modello.',
  'What the camera sees': 'Cosa vede la telecamera',
  'Look at the whole picture once': 'Guardare tutta l’immagine una volta',
  'Find the person, ignore the bird': 'Trovare la persona, ignorare l’uccello',
  'It is a fall: open the net': 'È una caduta: aprire la rete',
  'A simulation. The design uses a YOLO model.': 'Una simulazione. Il progetto usa un modello YOLO.',
  'Finding this weak spot was the goal.': 'L’obiettivo era proprio trovare questo punto debole.',
  '5,000+': '5.000+',
  0.82: '0,82',
  '99.9%': '99,9%',
  Citations: 'Citazioni',
  'Papers and chapters': 'Articoli e capitoli',
  'h-index': 'Indice h',
  'i10-index': 'Indice i10',
  'Every dot is one citation: another paper that refers to my work.':
    'Ogni punto è una citazione: un altro articolo che rimanda al mio lavoro.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Ogni cerchio è un articolo o un capitolo di libro. Più è grande, più è citato.',
  'I am the first author of these eight.': 'Sono il primo autore di questi otto.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Sei articoli hanno almeno sei citazioni ciascuno. Questo dà un indice h di 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Cinque articoli hanno almeno dieci citazioni ciascuno. Questo dà un indice i10 di 5.',
  'By topic': 'Per tema',
  'By year': 'Per anno',
  'Medical imaging': 'Imaging medico',
  'Internet of Things': 'Internet delle cose',
  'Materials and electronics': 'Materiali ed elettronica',
  'Book chapter': 'Capitolo di libro',
  Preprint: 'Preprint',
  'Show all 17': 'Mostra tutti i 17',
  'Show fewer': 'Mostra meno',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Ogni punto è una citazione. L’indice h di Harshit è 6: sei articoli hanno almeno sei citazioni ciascuno. Il suo indice i10 è 5.',
  'Done. The page speaks your language now.': 'Fatto. Ora la pagina parla la tua lingua.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit studia al KTH da agosto 2025. Prima ha studiato al VIT, in India, dal 2021 al 2025.',
};

export const drawnWords = {
  question: 'Domande',
  plan: 'Piano',
  search: 'Ricerca',
  code: 'Codice',
  data: 'Dati',
  model: 'Modello',
  check: 'Controllo',
  answer: 'Risposte',
  board: 'Risultato simulato',
  retry: 'Riprova',
};

export const phrases = {
  show: ['fammi vedere', 'portami a', 'mostrami', 'vai al', 'vai ai', 'mostra', 'vai a', 'apri'],
  stop: ['stop', 'fermati', 'basta'],
};
