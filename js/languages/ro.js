// Romanian. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Limbă',
  'Hire me': 'Contact',
  About: 'Despre',
  Projects: 'Proiecte',
  Agents: 'Agenți',
  Experience: 'Experiență',
  Education: 'Studii',
  Skills: 'Competențe',
  Research: 'Cercetare',
  'I build AI agents, then try to break them.': 'Construiesc agenți AI, apoi încerc să-i fac să greșească.',
  'Looking for a full-time role': 'Caut un post cu normă întreagă',
  'from summer 2027, anywhere in Europe': 'din vara lui 2027, oriunde în Europa',
  'Machine learning engineer': 'Inginer machine learning',
  'AI engineer': 'Inginer AI',
  'LLM agents and evaluation': 'Agenți LLM și evaluare',
  'Generative models': 'Modele generative',
  'Computer vision': 'Vedere artificială',
  'Download CV': 'CV (în engleză)',
  'About me': 'Despre mine',
  'Looking for': 'Ce caut',
  Studying: 'Studii în curs',
  Now: 'În prezent',
  'Write to me': 'Scrieți-mi',
  or: 'sau',
  'Repairs code': 'Repară cod',
  'English to SQL': 'Din engleză în SQL',
  'Car paths': 'Trasee auto',
  'Guesses car routes': 'Ghicește traseul',
  'Dance or tempo': 'Dans sau tempo',
  'Tests a music model': 'Testează un model muzical',
  'Finds tumours': 'Găsește tumori',
  'Safety devices': 'Protecție',
  'Gas and falls': 'Gaze și căderi',
  'PatchPilot repairs crashing Python code': 'PatchPilot repară cod Python care se blochează',
  'LLM calls': 'apeluri LLM',
  'fixes remembered': 'soluții reținute',
  'How it works': 'Cum funcționează',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'O mașină de stări în LangGraph care se oprește înaintea fiecărei modificări. Fiecare traceback este transformat într-un embedding și căutat în pgvector. La o similaritate de peste 0,90, soluția salvată este refolosită, fără apel LLM. Altfel, Gemini scrie un patch, scriptul este rulat din nou, iar soluția este salvată după ce eroarea inițială dispare. MLflow înregistrează fiecare prompt, numărul de tokeni și durata fiecărui pas.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Nu are încă sandbox sau limită de timp, deci dați-i doar cod în care aveți încredere. „Reparat” înseamnă că prima eroare a dispărut, nu că trec toate testele. Acest demo urmează scriptul de exemplu din repository, în care au fost introduse intenționat două erori.',
  'See PatchPilot on GitHub': 'PatchPilot pe GitHub',
  Run: 'Rulează',
  Think: 'Gândește',
  'Ask you': 'Vă întreabă',
  Fix: 'Repară',
  'The script crashed': 'Scriptul s-a oprit cu eroare',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank răspunde la întrebări cu SQL pe care îl puteți verifica',
  'What is the average account balance?': 'Care este soldul mediu al conturilor?',
  'How many loans defaulted?': 'Câte credite nu au fost rambursate?',
  'How many gold cards were issued in 1996?': 'Câte carduri gold au fost emise în 1996?',
  'Delete all the loans (DELETE FROM loan)': 'Ștergeți toate creditele (DELETE FROM loan)',
  Find: 'Caută',
  Write: 'Scrie',
  Check: 'Verifică',
  '76 loans': '76 de credite',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 s-au încheiat neplătite, iar 45 sunt încă în derulare, dar cu restanțe. Fiecare răspuns vine cu interogarea, ca oricine să o poată verifica.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Un punct reprezintă un rând, iar alegerea punctelor care se aprind este inventată. Primele trei răspunsuri sunt salvate din versiunea bazată pe reguli. Ultimul arată cum verificatorul refuză un DELETE. Aici nu rulează niciun model AI în timp real.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 și căutarea prin embeddings aleg împreună tabelele potrivite. Testul de mai jos a folosit, în locul embeddings, o potrivire mai simplă a textului. Modelul scrie SQL pornind de la cinci exemple regăsite. Un parser îl transformă într-un arbore sintactic și impune un singur SELECT, o listă de elemente permise și un număr maxim de rânduri. O interogare eșuată este trimisă înapoi cu eroarea exactă, pentru cel mult două corectări.',
  'See the code and test questions': 'Vedeți codul și întrebările de test',
  'No rules': 'Fără reguli',
  'With rules': 'Cu reguli',
  'How we tested it': 'Cum l-am testat',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Am folosit înregistrări cu drona ale unei intersecții din Aachen, Germania, din setul de date inD (Bock et al., 2020). Am măsurat dacă un traseu este posibil, nu cât de aproape este de cel real. Am comparat trei moduri de a adăuga regulile. Cel care a funcționat cel mai bine pe o formă simplă de test a făcut condusul prezis de cinci ori mai smucit, așa că testul simplu nu a fost suficient. Regulile au și un preț: traseele variază cu circa 11% mai puțin, cu mai puține viraje.',
  'See our KTH group study': 'Studiul nostru de grup la KTH',
  of: 'din',
  'guesses stay on this road.': 'de predicții rămân pe acest drum.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Albul rămâne pe drum, roșul iese de pe el, iar galbenul este traseul real al mașinii. Acesta este un desen cu trafic inventat, nu modelul sau datele sale.',
  'The method: random dots become a shape': 'Metoda: puncte aleatorii devin o formă',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Se numește flow matching. Fiecare punct pornește dintr-un loc aleatoriu, iar o rețea neuronală îi spune încotro să se miște, puțin câte puțin. Pentru mașini, rezultatul este un traseu. Aici este un inel, forma simplă pe care am testat-o prima.',
  'Random noise': 'Zgomot aleatoriu',
  'Neural network': 'Rețea neuronală',
  'New data': 'Date noi',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 de clipuri, 30 de caracteristici de timbru și 20 de ritm, un random forest și un SVM, validare încrucișată imbricată în cinci părți. Scorurile afișate sunt macro-F1 pentru random forest. Ca element de control, am întins clipurile și apoi le-am adus înapoi. Asta costă doar vreo 11 puncte, deci cea mai mare parte a prăbușirii vine din tempo, nu din prelucrare.',
  'Read the study on GitHub': 'Citiți studiul pe GitHub',
  'Rhythm model': 'Model de ritm',
  'Timbre model': 'Model de timbru',
  'Tempo alone': 'Doar tempoul',
  'Tempo change': 'Schimbare de tempo',
  'Original tempo': 'Tempoul original',
  'Pure guessing would score 12.5%.': 'Ghicitul pur ar obține 12,5%.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Dansatorii urmează tempoul ales de dumneavoastră. Luminile galbene păstrează ritmul original.',
  'LungMate finds lung tumours in CT scans': 'LungMate găsește tumori pulmonare în imagini CT',
  'on test slices': 'pe secțiunile de test',
  'on validation slices': 'pe secțiunile de validare',
  'See LungMate on GitHub': 'LungMate pe GitHub',
  'Two safety devices for dangerous work': 'Două dispozitive de protecție pentru muncă periculoasă',
  'Safety wearable': 'Dispozitiv purtabil',
  'Fall protection': 'Protecție la cădere',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Transmite prin radio, la distanță mare, nivelurile de gaz, locația și pulsul din locuri periculoase. Cerere de brevet depusă.',
  'See the fall detector design': 'Designul detectorului de cădere',
  'Inside an agent': 'În interiorul unui agent',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Cum o întrebare devine un răspuns și cum verific dacă răspunsurile sunt corecte. Opriți o componentă și urmăriți scorul.',
  'This is a simulation, not a measured result.': 'Aceasta este o simulare, nu un rezultat măsurat.',
  Clear: 'Ștergeți',
  'Who are you?': 'Cine sunteți?',
  'AI engineer, part-time': 'Inginer AI, cu timp parțial',
  'Two safety devices': 'Două dispozitive',
  '2021 to 2025': '2021–2025',
  'Machine learning in Sweden, electronics in India.': 'Machine learning în Suedia, electronică în India.',
  'KTH Royal Institute of Technology, Stockholm': 'Institutul Regal de Tehnologie KTH, Stockholm',
  'B.Tech. Electronics and Communication': 'B.Tech. Electronică și Comunicații',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Procesarea semnalelor, sisteme embedded și antene. Am organizat evenimente pentru filiala studențească IEEE.',
  'International Student Ambassador': 'Ambasador al studenților internaționali',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Îi ajut pe viitorii studenți internaționali să cunoască programul de machine learning de la KTH.',
  'Read my KTH profile': 'Profilul meu la KTH',
  'Agents and LLMs': 'Agenți și LLM-uri',
  Engineering: 'Inginerie software',
  Languages: 'Limbi străine',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 articole și capitole de carte, prim autor la opt. Citate de 190 de ori.',
  'Raman Award, twice': 'Raman Award, de două ori',
  'For research and innovation at VIT': 'Pentru cercetare și inovație la VIT',
  'Full list on Google Scholar': 'Lista completă pe Google Scholar',
  'Your name': 'Numele',
  'Your email': 'Adresa de e-mail',
  Message: 'Mesaj',
  'Send message': 'Trimiteți mesajul',
  'Czech koruna, averaged over 4,500 accounts.': 'Coroane cehești, medie pe 4.500 de conturi.',
  '5 cards': '5 carduri',
  'It works out which columns hold “gold” and “1996”.': 'Deduce ce coloane conțin „gold” și „1996”.',
  Blocked: 'Blocat',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Sunt permise doar interogări SELECT. Aceasta nu a ajuns niciodată la baza de date.',
  '10% slower': 'cu 10% mai lent',
  '5% slower': 'cu 5% mai lent',
  '2% slower': 'cu 2% mai lent',
  '2% faster': 'cu 2% mai rapid',
  '5% faster': 'cu 5% mai rapid',
  '10% faster': 'cu 10% mai rapid',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Este conceput să detecteze o cădere de la înălțime și să declanșeze singur protecția. Design înregistrat.',
  'Personal project': 'Proiect propriu',
  'Research intern': 'Stagiar în cercetare',
  'Jun 2026 to now': 'iun. 2026 – prezent',
  'Simulation engineer in a student rocket team': 'Inginer de simulare într-o echipă studențească de rachete',
  'Sep 2025 to Jun 2026': 'sept. 2025 – iun. 2026',
  'First-author paper': 'Articol ca prim autor',
  'Summer intern': 'Stagiu de vară',
  'Jun to Jul 2024': 'iunie – iulie 2024',
  'Nov to Dec 2023': 'nov. – dec. 2023',
  'Sep to Oct 2023': 'sept. – oct. 2023',
  'Research assistant': 'Asistent de cercetare',
  'Mar to Jun 2023': 'mar. – iun. 2023',
  Approve: 'Aprobați',
  Block: 'Blocați',
  'It has never seen this crash': 'Eroarea aceasta e nouă pentru el',
  'Paused. May it fix this?': 'În pauză. Îl lăsați să repare?',
  'Approve fix': 'Aprobați',
  Reject: 'Respingeți',
  Fixing: 'Se repară',
  'First bug fixed, second one found': 'Prima eroare reparată, a doua găsită',
  'Another new crash': 'Încă o eroare nouă',
  'The script runs, and both fixes are saved': 'Scriptul rulează, ambele soluții sunt salvate',
  'Break it again': 'Stricați-l din nou',
  'It remembers this one': 'Pe aceasta o ține minte',
  'It remembers this one too': 'Și pe aceasta o ține minte',
  'Fixed again, with no new LLM calls': 'Reparat din nou, fără apeluri LLM noi',
  'You said no, so it stops': 'Ați spus nu, așa că se oprește',
  Sending: 'Se trimite',
  'Thank you, your message is on its way.': 'Vă mulțumesc, mesajul dumneavoastră este pe drum.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Mesajul nu s-a trimis. Vă rog să îmi scrieți pe LinkedIn.',
  Tools: 'Instrumente',
  Checker: 'Verificator',
  'Second try': 'A doua încercare',
  'Several parts are off. Watch the errors grow.':
    'Mai multe componente sunt oprite. Priviți cum se înmulțesc erorile.',
  'No tools: the agent answers without looking anything up.': 'Fără instrumente: agentul răspunde fără să caute nimic.',
  'No checker: wrong answers go straight through.': 'Fără verificator: răspunsurile greșite trec direct.',
  'No second try: a caught mistake still goes out.':
    'Fără a doua încercare: chiar și o greșeală depistată pleacă mai departe.',
  'Everything is on, so most answers are right.': 'Totul este pornit, așa că majoritatea răspunsurilor sunt corecte.',
  'So far in this demo': 'Până acum în acest demo',
  'A scripted replay, not a live AI model.': 'O redare după scenariu, nu un model AI în timp real.',
  'This installs a missing part. Nothing changes until you approve.':
    'Aceasta instalează un pachet lipsă. Nimic nu se schimbă până nu aprobați.',
  'That call does not exist. Nothing changes until you approve.':
    'Acel apel nu există. Nimic nu se schimbă până nu aprobați.',
  'How often is it right?': 'Cât de des are dreptate?',
  'AI model (Claude Sonnet 5.6)': 'Model AI (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Reguli simple, fără AI',
  '56 of 65, 86%': '56 din 65, 86%',
  '24 of 65, 37%': '24 din 65, 37%',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'O linie reprezintă o întrebare de test. Cu modelul AI, sistemul a și refuzat toate cele 5 întrebări la care datele nu pot răspunde. Aceasta este o singură rulare, din 24 decembrie 2026, deci scorul real este probabil între 76% și 93%. În acest test, verificatorul nu a trebuit să blocheze nicio interogare.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Testul compară rezultatele reale cu cele așteptate. Modelul AI a rulat ca agent în acest flux, în locul unui apel API direct, și nu a putut vedea exemple prea apropiate de o întrebare de test. Cele mai multe greșeli conțineau datele corecte într-o altă formă, de exemplu cu o coloană în plus. Modelul implicit, Gemini, nu a fost evaluat.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Scorul este mAP@0.5, o măsură standard pentru detectoare, obținut de un model YOLOv11s simplu. Secțiunile de test acoperă trei dintre cele patru tipuri de cancer și pot include pacienți din datele de antrenare. Arhitectura hibridă din articol, reconstruită ulterior, obține un scor mai mic: 75% pe secțiunile de validare. Ele acoperă două dintre cele patru tipuri de cancer.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'El este Harshit. Studiază la KTH și face cercetare la Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot repară cod Python care se blochează, dar întreabă un om înainte de a modifica ceva.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Puneți o întrebare în engleză, iar Ask the Bank o transformă într-o interogare a bazei de date pe care o puteți verifica.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Acest model ghicește încotro merge o mașină. Activați regulile, iar predicțiile rămân pe drum.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Acest model părea să cunoască dansurile. De fapt, învățase mai ales cât de rapidă era muzica.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Două dispozitive pentru muncă periculoasă: unul transmite date despre gaze, locație și puls, celălalt detectează o cădere.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Iată ce se întâmplă în interiorul unui agent. Opriți o componentă și urmăriți cum scade scorul.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'O întrebare este împărțită în pași. Instrumentele adună datele, un model scrie răspunsul, iar un verificator trimite răspunsurile slabe înapoi pentru a doua încercare.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit studiază machine learning la KTH până în iunie 2027. Înainte, a studiat electronica în India.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit are 16 articole și capitole de carte și este prim autor la opt dintre ele.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Două exemple: LungMate, despre cancerul pulmonar, și un studiu despre cvasicristale în Optical Materials. Lista completă este pe Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Scrieți-i lui Harshit aici. De obicei răspunde în cel mult o zi.',
  'Dark mode it is.': 'Gata, modul întunecat.',
  'Light mode it is.': 'Gata, modul luminos.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Verificatorul este acum oprit. Răspunsurile greșite trec, așa că urmăriți scorul.',
  'The checker is on again.': 'Verificatorul este din nou pornit.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Instrumentele sunt acum oprite. Modelul trebuie să ghicească, așa că urmăriți scorul.',
  'The tools are on again.': 'Instrumentele sunt din nou pornite.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'I-am luat instrumentele. Modelul trebuie acum să ghicească, așa că urmăriți scorul.',
  'The music is 10% faster now. Look at the red line.': 'Muzica este acum cu 10% mai rapidă. Priviți linia roșie.',
  'The music is 10% slower now. Look at the red line.': 'Muzica este acum cu 10% mai lentă. Priviți linia roșie.',
  'With the rules, the guesses stay on the road.': 'Cu reguli, predicțiile rămân pe drum.',
  'Without rules, some guesses leave the road.': 'Fără reguli, unele predicții ies de pe drum.',
  'Approved. Now it repairs the script.': 'Aprobat. Acum repară scriptul.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Încă nu cere aprobarea. Așteptați câteva secunde, apoi spuneți-mi din nou.',
  'Here is the CV.': 'Iată CV-ul.',
  'Here is LinkedIn.': 'Iată LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Iată GitHub, cu codul proiectelor.',
  'Here is Google Scholar, with all his papers.': 'Iată Google Scholar, cu toate articolele.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Priviți: sistemul scrie interogarea, iar un verificator o citește. Se execută doar o interogare sigură.',
  'I could not find that on this page. You can ask Harshit here.':
    'Nu am găsit asta pe această pagină. Îl puteți întreba pe Harshit aici.',
  'Want to know more?': 'Vreți să aflați mai multe?',
  'Stop the tour': 'Opriți turul',
  'Show me around': 'Începeți turul',
  'Show me LungMate': 'Arată-mi LungMate',
  'Turn the checker off': 'Opriți verificatorul',
  'Make the music faster': 'Muzica mai rapidă',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Caut în această pagină și îi apăs butoanele. Aici nu rulează niciun model AI, iar vocea mea este generată de calculator.',
  'Ask, or say where to go': 'Întrebați sau spuneți unde',
  Go: 'Start',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Sunt asistentul lui Harshit, săgeata din această pagină. Caut în ea și apăs butoanele pentru dumneavoastră. În mine nu rulează niciun model AI.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar este inginer AI și masterand în machine learning la KTH, în Stockholm. Construiește agenți AI și testează unde cedează.',
  'That is a question for Harshit himself. You can write to him here.':
    'Aceasta este o întrebare pentru Harshit. Îi puteți scrie aici.',
  'You can write to Harshit here. He usually replies within a day.':
    'Îi puteți scrie lui Harshit aici. De obicei răspunde în cel mult o zi.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit locuiește în Stockholm și este dispus să se mute oriunde în Europa.',
  'That is not on this page. You can ask Harshit himself.':
    'Asta nu apare pe această pagină. Îl puteți întreba direct pe Harshit.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'El construiește agenți care întreabă înainte de a acționa și testează unde cedează modelele. Codul celor mai multe dintre proiectele sale este public, așa că îl puteți verifica.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Începeți cu Ask the Bank. Are în spate un test real: 56 din 65 de întrebări corecte, față de 24 cu reguli simple.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit va termina studiile la KTH probabil în iunie 2027. În paralel, face cercetare la Karolinska Institutet.',
  'You are welcome!': 'Cu plăcere!',
  'Hello! Ask me about Harshit, or tell me where to go.':
    'Bună ziua! Întrebați-mă despre Harshit sau spuneți-mi unde să merg.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Bună ziua! Sunt asistentul lui Harshit. Întrebați-mă despre el sau spuneți-mi unde să merg.',
  "Harshit's assistant": 'Asistentul lui Harshit',
  'LLM evaluation studies': 'Studii de evaluare a LLM-urilor',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Participant plătit în studii pentru Google DeepMind și Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Echipa a folosit înregistrări cu drona ale unei intersecții din Aachen, Germania. Au măsurat dacă un traseu este posibil, nu cât de aproape este de cel real.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Se numește flow matching. Fiecare punct pornește dintr-un loc aleatoriu, iar o rețea neuronală îi spune încotro să se miște, puțin câte puțin. Pentru mașini, rezultatul este un traseu.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Au folosit 698 de clipuri și validare încrucișată imbricată. Ca element de control, au întins clipurile și apoi le-au adus înapoi. Asta costă doar vreo 11 puncte, deci cea mai mare parte a prăbușirii vine din tempo.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Aici vedeți cum o întrebare devine un răspuns și cum verifică Harshit dacă răspunsurile sunt corecte. Opriți o componentă și urmăriți scorul.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit a câștigat de două ori Raman Award, pentru cercetare și inovație la VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Împreună cu echipe de la VIT, Harshit a depus o cerere de brevet și a înregistrat un design, ambele pentru dispozitive de protecție.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit a luat parte, ca participant plătit, la studii de evaluare a LLM-urilor pentru Google DeepMind și Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Limbile materne ale lui Harshit sunt engleza și hindi. La suedeză este la nivel începător și încă învață.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit studiază machine learning la Institutul Regal de Tehnologie KTH din Stockholm. Se așteaptă să absolve în iunie 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit a studiat electronică și comunicații la Vellore Institute of Technology din India, din 2021 până în 2025. A organizat și evenimente pentru filiala studențească IEEE.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit este ambasador al studenților internaționali. Îi ajută pe viitorii studenți internaționali să cunoască programul de machine learning de la KTH.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Mai ales Python și SQL. Acestea sunt instrumentele cu care lucrează Harshit.',
  'Ask me': 'Întrebați-mă',
  'Skip to the content': 'Salt la conținut',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Pe această pagină nu există o adresă de e-mail, dar formularul ajunge direct la Harshit. De obicei răspunde în cel mult o zi.',
  Working: 'Lucrează',
  Listening: 'Ascultă',
  'Explain this part': 'Explicați această parte',
  Searching: 'Caută',
  Reading: 'Citește',
  Writing: 'Scrie',
  'best of': 'cel mai bun din',
  passages: 'de pasaje',
  'Jul to Dec 2026': 'iul. – dec. 2026',
  'Harshit builds AI agents, then tries to break them.':
    'Harshit construiește agenți AI, apoi încearcă să-i facă să greșească.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'Demo-ul PatchPilot de pe această pagină este o redare după scenariu, nu un model AI în timp real.',
  Speaking: 'Vorbește',
  'Dark mode': 'Mod întunecat',
  'Light mode': 'Mod luminos',
  'Who is Harshit?': 'Cine este Harshit?',
  'Why should we hire him?': 'De ce să-l angajăm?',
  'Can I hire him?': 'Pot să-l angajez?',
  'When can he start?': 'Când poate începe?',
  'Does he need a visa?': 'Are nevoie de viză?',
  'How can I contact him?': 'Cum îl pot contacta?',
  'Where does he work?': 'Unde lucrează?',
  'How much experience does he have?': 'Câtă experiență are?',
  'Which programming languages does he use?': 'Ce limbaje de programare folosește?',
  'Where did he study?': 'Unde a studiat?',
  'Where does he live?': 'Unde locuiește?',
  'Which languages does he speak?': 'Ce limbi vorbește?',
  'What is his best project?': 'Care este cel mai bun proiect al lui?',
  'When does he graduate?': 'Când absolvă?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Masterand în machine learning la KTH, în Stockholm, și stagiar în cercetare la Karolinska Institutet. Am lucrat cu timp parțial ca inginer AI la Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'în machine learning sau sisteme agentice, din vara lui 2027, oriunde în Europa',
  'I train models, build agents, and measure where they go wrong.':
    'Antrenez modele, construiesc agenți și măsor unde greșesc.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Îmi termin masteratul în machine learning la KTH, în Stockholm. La Karolinska Institutet antrenez modele generative care imită micile mișcări pe care le fac ochii noștri, pentru că înregistrările reale sunt rare.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'În 2026 am construit și agenți AI la Massive Dynamic Sweden, care redactează și revizuiesc politici de securitate, iar fiecare modificare este aprobată de un om. În proiectele mele, un agent repară cod, iar un alt sistem răspunde la întrebări dintr-o bază de date cu un milion de rânduri.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Înainte am lucrat în imagistica oncologică la Tata Memorial Hospital și la antene și radare în agențiile de cercetare spațială și de apărare ale Indiei. Acolo am lucrat cu lame de țesut și simulări de antene.',
  'Looking for a full-time role from summer 2027': 'Caut un post cu normă întreagă din vara lui 2027',
  'Agentic systems engineer': 'Inginer sisteme agentice',
  'In Stockholm or anywhere in Europe.': 'În Stockholm sau oriunde în Europa.',
  Publications: 'Publicații',
  '190 citations, first author on eight': '190 de citări, prim autor la opt',
  Inventions: 'Invenții',
  '1 design patent registered, 1 patent filed': '1 design înregistrat, 1 cerere de brevet',
  Roles: 'Posturi',
  'Research, industry and a rocket team, in Sweden and India':
    'Cercetare, industrie și o echipă de rachete, în Suedia și India',
  'Studying now': 'Studii în curs',
  'Aug 2025': 'aug. 2025',
  done: 'finalizat',
  'Jun 2027': 'iun. 2027',
  Completed: 'Încheiat',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. în inginerie electronică și de comunicații',
  'Active now': 'Activ acum',
  'What it was about, how I did it, and what came out. Newest first.':
    'Despre ce a fost, cum am lucrat și ce a rezultat. Cele mai noi primele.',
  'Next: your team?': 'Urmează: echipa dvs.?',
  'Full-time from summer 2027.': 'Normă întreagă din vara lui 2027.',
  'Working there now': 'Lucrez acolo acum',
  What: 'Ce',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Ochii noștri fac mișcări minuscule chiar și când privim un singur punct. Înregistrările bune sunt rare, așa că datele nu ajung pentru antrenarea modelelor.',
  How: 'Cum',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Antrenez un model state-space cu flow matching în PyTorch, pe înregistrări reale de urmărire a privirii. L-am comparat cu alte două tipuri de modele generative: de difuzie și GAN.',
  Outcome: 'Rezultat',
  'In progress': 'În curs',
  'The work is still in progress, so there are no results to show yet.':
    'Lucrarea este încă în curs, deci încă nu există rezultate de arătat.',
  'What it was about, and how': 'Despre ce a fost și cum',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Politicile de securitate erau făcute manual, pas cu pas. Alături de o echipă mică, am construit componenta AI pentru două produse de securitate cibernetică: O-⁠LISTIC și KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: agenți Python cu LangGraph care pun întrebări, apoi redactează, editează și revizuiesc o politică. KIOKU, o platformă de instruire: AI care asamblează module de instruire și alege exercițiile de care o echipă are cea mai mare nevoie.',
  'cybersecurity products': 'produse de securitate cibernetică',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Agenții întreabă, redactează, editează și revizuiesc, iar fiecare modificare este aprobată de un om. Funcțiile KIOKU au fost integrate în produs.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Software-ul de zbor trebuie testat înainte de a zbura, dar nimeni nu poate lansa o rachetă la fiecare test.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Am lucrat la Freyja, un simulator hardware-in-the-loop: componente electronice reale funcționează împreună cu piese de rachetă simulate, în timp real. Am lucrat și la teste și la validarea sistemului.',
  'Real time': 'Timp real',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'Echipa își poate testa și valida la sol software-ul de zbor embedded.',
  'India’s defence research organisation': 'Organizația de cercetare în apărare a Indiei',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Un radar cu rețea fazată își orientează fasciculul cu ajutorul a sute de antene mici. Ce se întâmplă când unele dintre ele se defectează?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Am modelat o rețea de 8 × 60 în MATLAB, cu o interfață care se actualizează în timp real, și am analizat cum slăbește radarul.',
  'antennas in the model': 'antene în model',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Un instrument care arată imediat efectul și o analiză care ajută la proiectarea unui radar tolerant la defecte.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Medicii studiază nucleele celulelor din țesut ca să evalueze o tumoră. Care model le conturează cel mai bine?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Am comparat U-Net cu YOLOv8 pe 37 de lame de țesut din șapte organe. Am folosit Grad-CAM și SHAP ca să le arăt clinicienilor la ce se uită modelele.',
  'recall: how much of the nuclei U-Net found': 'recall: proporția nucleelor găsite de U-Net',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net a trasat contururi mai curate, cu un recall de 0,82 și un IoU de 0,63 (cât de bine se suprapun contururile). YOLOv8 a avut nevoie de cu aproximativ 24% mai puțin timp, la o precizie similară.',
  'India’s space agency': 'Agenția spațială a Indiei',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Sateliții de salvare captează apeluri de urgență. Semnalele lor sunt foarte slabe când ajung la sol.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Am optimizat o rețea de antene simulată de 16 × 16 în Ansys HFSS și i-am orientat fasciculul prin două metode, MVDR și LCMV.',
  'antennas in the simulation': 'antene în simulare',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Un semnal care se distinge mai clar de zgomot: cu peste 20% mai bine în simulare.',
  'Which TV adverts move people, and how much?': 'Ce reclame TV îi emoționează pe oameni și cât de mult?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Am construit un pipeline în Python care curăță datele din sondaje și face analiza sentimentelor pe răspunsurile la peste 200 de reclame.',
  'survey answers': 'de răspunsuri la sondaje',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Cât de tare au spus oamenii că i-a emoționat fiecare reclamă, pe mai mult de zece scale de persuasiune.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Imaginile arată despre ce a fost fiecare post. Nu sunt date sau rezultate din acele posturi.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Șase probleme și ce am construit ca să le rezolv. Alegeți una și încercați.',
  'The problem': 'Problema',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Răspunsul se află în baza de date, dar îl pot scoate doar cei care știu SQL.',
  'What I built': 'Ce am construit',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Întrebați în engleză simplă. Sistemul scrie SQL pentru o bază de date bancară cu un milion de rânduri, îl verifică și vi-l arată.',
  'The result': 'Rezultatul',
  '56 of 65': '56 din 65',
  'test questions right. Simple rules got 24.':
    'de întrebări de test cu răspuns corect. Regulile simple au obținut 24.',
  'Pick a question and watch the answer being built.': 'Alegeți o întrebare și priviți cum se construiește răspunsul.',
  'A script crashes, and somebody has to stop and find out why.':
    'Un script se oprește cu eroare și cineva trebuie să se întrerupă ca să afle de ce.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Un agent care citește eroarea, ține minte fiecare soluție care a funcționat și scrie una nouă când este nevoie.',
  '0 LLM calls': '0 apeluri LLM',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'pentru o eroare pe care a mai reparat-o. LLM înseamnă model lingvistic mare (large language model). Demonstrat pe un singur script de exemplu, iar nimic nu se schimbă până nu aprobați.',
  'Watch it find the bug, then press Approve fix.': 'Priviți cum găsește eroarea, apoi apăsați „Aprobați”.',
  'This dance classifier had mostly learned the tempo': 'Acest clasificator de dansuri învățase mai ales tempoul',
  'KTH group project': 'Proiect de grup la KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Un model recunoaște dansurile de societate după sunet. Cunoaște dansul sau doar viteza?',
  'What we built': 'Ce am construit',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Un test care redă aceeași muzică puțin mai repede sau mai lent, la aceeași înălțime a sunetului.',
  '82% to 18%': 'De la 82% la 18%',
  'is how far the score falls when the music plays 10% faster.':
    'atât scade scorul când muzica este redată cu 10% mai repede.',
  'Drag the tempo and watch the red number.': 'Trageți de tempo și urmăriți cifra roșie.',
  'Car paths that stay on the road': 'Trasee auto care rămân pe drum',
  'A model that guesses where cars go next often drives them off the road.':
    'Un model care ghicește încotro merg mașinile le scoate adesea de pe drum.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Un model generativ ghidat de limite simple în timp ce face predicția: unde este drumul și ce poate face o mașină.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'dintre trasee respectă limitele de drum, viteză și accelerație. Fără aceste limite, procentul era de 72%.',
  'Switch the rules on and watch the red paths disappear.': 'Activați regulile și priviți cum dispar traseele roșii.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'O scanare CT are sute de secțiuni, iar o tumoră mică poate fi ușor trecută cu vederea.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Un instrument desktop care marchează tumora pe o secțiune și dă o dimensiune aproximativă.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'scor de detecție pe secțiunile de test. Unii pacienți din test pot apărea și în datele de antrenare. Proiectul a devenit articolul meu ca prim autor la IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Construit pe 6.789 de secțiuni adnotate. Dimensiunea este aproximativă, nu o măsurătoare medicală.',
  'Where would you look for the tumour? Click on the scan.': 'Unde ați căuta tumora? Faceți clic pe scanare.',
  'You first, then the model.': 'Întâi dumneavoastră, apoi modelul.',
  Type: 'Tip',
  'How sure it is': 'Cât de sigur este',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Scanări reale dintr-o colecție publică, cu răspunsurile versiunii hibride. Este posibil ca modelul să fi văzut unele dintre ele la antrenare. Nu este un instrument medical.',
  'Team project at VIT': 'Proiect de echipă la VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Când cineva se rănește singur pe un șantier periculos, ajutorul poate veni prea târziu.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Un dispozitiv purtabil care transmite date despre gaze, locație și puls și proiectul unui aparat care sesizează o cădere și reacționează.',
  '1 patent filed': '1 cerere de brevet depusă',
  'and one design patent registered, with teams at VIT.': 'și un design înregistrat, în echipă la VIT.',
  'Switch between the two devices.': 'Comutați între cele două dispozitive.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Un desen simplu al ideii. Mai multe despre ambele dispozitive se găsesc la secțiunea Cercetare.',
  'Next project:': 'Următorul proiect:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Alegeți o competență ca să vedeți unde am folosit-o. Fiecare semn mic reprezintă un loc.',
  'Human approval': 'Aprobare umană',
  'Vector search': 'Căutare vectorială',
  Evaluation: 'Evaluare',
  'State-space models': 'Modele state-space',
  Diffusion: 'Difuzie',
  'Embedded systems': 'Sisteme embedded',
  'Signal processing': 'Procesarea semnalelor',
  'Used here': 'Folosită aici',
  English: 'Engleză',
  Native: 'Maternă',
  Swedish: 'Suedeză',
  'Beginner, learning now': 'Începător, în curs de învățare',
  citations: 'de citări',
  'Co-author': 'Coautor',
  'First author': 'Prim autor',
  'Design patent registered': 'Design înregistrat',
  'Fall protection device': 'Dispozitiv de protecție la cădere',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'O cutie sub fiecare balcon. O cameră observă o persoană în cădere, iar o cutie aflată mai jos lansează o plasă rezistentă. Am lucrat la modelul care vede căderea.',
  'Design number': 'Numărul designului',
  Registered: 'Înregistrat',
  '28 October 2024': '28 octombrie 2024',
  Office: 'Oficiul',
  'The Patent Office, India': 'Oficiul de Brevete din India',
  'See the certificate': 'Vedeți certificatul',
  'Patent filed': 'Cerere de brevet depusă',
  'Safety helmet and wearable': 'Cască de protecție și dispozitiv purtabil',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Măsoară gazele, locația și pulsul în locuri de muncă periculoase și trimite datele prin radio, la distanță mare.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Angajați pentru machine learning sau sisteme agentice în 2027? Scrieți-mi.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Machine learning, sisteme agentice, cercetare aplicată: spuneți-mi despre post. De obicei răspund în cel mult o zi.',
  'The model reads the scan.': 'Modelul citește scanarea.',
  'The model marks another area.': 'Modelul marchează altă zonă.',
  Adenocarcinoma: 'Adenocarcinom',
  'Small cell carcinoma': 'Carcinom cu celule mici',
  'Large cell carcinoma': 'Carcinom cu celule mari',
  'Squamous cell carcinoma': 'Carcinom cu celule scuamoase',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Da, vă rog! Harshit caută un post cu normă întreagă în machine learning sau sisteme agentice din vara lui 2027. Îi puteți scrie aici.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit caută un post cu normă întreagă în machine learning sau sisteme agentice din vara lui 2027, în Stockholm sau oriunde în Europa.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit este stagiar în cercetare la Karolinska Institutet, în Stockholm. Până în decembrie 2026 a fost și inginer AI cu timp parțial la Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit își termină masteratul în iunie 2027. Este stagiar în cercetare la Karolinska din iunie 2026, a fost inginer AI cu timp parțial din iulie până în decembrie 2026, iar înainte a făcut trei stagii scurte.',
  'What kind of job is he looking for?': 'Ce fel de post caută?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'La Massive Dynamic Sweden, Harshit și o echipă mică au construit componenta AI pentru două produse reale de securitate cibernetică. Întrebați-l cât de departe a ajuns fiecare.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate găsește tumori pulmonare în imagini CT. Faceți clic unde v-ați uita, apoi vedeți ce marchează modelul.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Acestea sunt posturile și stagiile lui. O lumină verde înseamnă că încă lucrează acolo, iar una roșie, că s-a încheiat.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Fiecare linie duce de la o competență la locul unde Harshit a folosit-o. Alegeți una și vedeți.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Dispozitivul de protecție la cădere este un design înregistrat la Oficiul de Brevete din India. Camerele observă o persoană în cădere și o plasă este lansată. Harshit a lucrat la modelul care vede căderea.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit a înregistrat un design și a depus o cerere de brevet. Dispozitivul de protecție la cădere este un design înregistrat la Oficiul de Brevete din India. Camerele observă o persoană în cădere și o plasă este lansată. Harshit a lucrat la modelul care vede căderea.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Pentru agenți, Harshit folosește LangGraph, tool calling, RAG cu căutare hibridă, text-to-SQL, guardrails și evaluare.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Pentru machine learning, Harshit folosește PyTorch, flow matching, modele state-space, difuzie, transformers, vedere artificială, Grad-CAM și SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Pentru inginerie software, Harshit folosește Python, SQL, FastAPI, PostgreSQL, Docker, MLflow și MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit antrenează modele, construiește agenți și măsoară unde greșesc.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit își termină masteratul în machine learning la KTH, în Stockholm. La Karolinska Institutet antrenează modele generative care imită micile mișcări pe care le fac ochii noștri, pentru că înregistrările reale sunt rare.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'În 2026 Harshit a construit și agenți AI la Massive Dynamic Sweden, care redactează și revizuiesc politici de securitate, iar fiecare modificare este aprobată de un om. În proiectele lui, un agent repară cod, iar un alt sistem răspunde la întrebări dintr-o bază de date cu un milion de rânduri.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Înainte, Harshit a lucrat în imagistica oncologică la Tata Memorial Hospital și la antene și radare în agențiile de cercetare spațială și de apărare ale Indiei. Acolo a lucrat cu lame de țesut și simulări de antene.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit are 16 articole și capitole de carte și este prim autor la opt dintre ele. Acestea au fost citate de 190 de ori.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit a avut șapte posturi în cercetare, în industrie și într-o echipă studențească de rachete, în Suedia și India.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Pentru casca de protecție și dispozitivul purtabil s-a depus o cerere de brevet. Acesta măsoară gazele, locația și pulsul în locuri de muncă periculoase și trimite datele prin radio, la distanță mare.',
  '43,808.94': '43.808,94',
  'You and the model agree.': 'Sunteți de acord cu modelul.',
  'The model marks this area.': 'Modelul marchează această zonă.',
  Gas: 'Gaz',
  Location: 'Locație',
  Pulse: 'Puls',
  'The camera on the 4th floor sees somebody fall.': 'Camera de la etajul 4 vede că cineva cade.',
  'A signal runs down to the 2nd floor.': 'Un semnal coboară până la etajul 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Acolo, cutia scoate două bare telescopice și deschide o plasă.',
  'The net catches the person.': 'Plasa prinde persoana.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Agenții răspund la întrebări pe baza datelor dumneavoastră, redactează documente și repară cod. Nimic nu se schimbă până când un om nu aprobă.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Agenții lui răspund la întrebări pe baza datelor, redactează documente și repară cod. Nimic nu se schimbă până când un om nu aprobă.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Iată ce vede camera din cutie. Modelul analizează fiecare imagine, ignoră pasărea, găsește persoana și stabilește că este o cădere. Apoi se deschide plasa. Harshit a lucrat la acest model.',
  'What the camera sees': 'Ce vede camera',
  'Look at the whole picture once': 'Privește o singură dată toată imaginea',
  'Find the person, ignore the bird': 'Găsește persoana, ignoră pasărea',
  'It is a fall: open the net': 'Este o cădere: deschide plasa',
  'A simulation. The design uses a YOLO model.': 'O simulare. Proiectul folosește un model YOLO.',
  'Finding this weak spot was the goal.': 'Scopul era tocmai să găsim acest punct slab.',
  '5,000+': '5.000+',
  0.82: '0,82',
  '99.9%': '99,9 %',
  Citations: 'Citări',
  'Papers and chapters': 'Articole și capitole',
  'h-index': 'Indicele h',
  'i10-index': 'Indicele i10',
  'Every dot is one citation: another paper that refers to my work.':
    'Fiecare punct este o citare: un alt articol care face trimitere la munca mea.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Fiecare cerc este un articol sau un capitol de carte. Cu cât este mai mare, cu atât este mai citat.',
  'I am the first author of these eight.': 'Sunt primul autor la aceste opt.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Șase articole au cel puțin șase citări fiecare. Rezultă un indice h de 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Cinci articole au cel puțin zece citări fiecare. Rezultă un indice i10 de 5.',
  'By topic': 'După temă',
  'By year': 'După an',
  'Medical imaging': 'Imagistică medicală',
  'Internet of Things': 'Internetul lucrurilor',
  'Materials and electronics': 'Materiale și electronică',
  'Book chapter': 'Capitol de carte',
  Preprint: 'Preprint',
  'Show all 17': 'Arată toate cele 17',
  'Show fewer': 'Arată mai puține',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Fiecare punct este o citare. Indicele h al lui Harshit este 6: șase articole au cel puțin șase citări fiecare. Indicele său i10 este 5.',
  'Done. The page speaks your language now.': 'Gata. Pagina vorbește acum limba dumneavoastră.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit studiază la KTH din august 2025. Înainte a studiat la VIT, în India, din 2021 până în 2025.',
};

export const drawnWords = {
  question: 'Întrebări',
  plan: 'Plan',
  search: 'Căutare',
  code: 'Cod',
  data: 'Date',
  model: 'Model',
  check: 'Verificare',
  answer: 'Răspunsuri',
  board: 'Rezultat simulat',
  retry: 'Reîncercare',
};

export const phrases = {
  show: ['arătați-mi', 'deschideți', 'arată-mi', 'deschide', 'mergi la', 'du-mă la', 'arată', 'vezi'],
  stop: ['stop', 'oprește', 'gata'],
};
