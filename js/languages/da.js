// Danish. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Sprog',
  'Hire me': 'Ansæt mig',
  About: 'Om mig',
  Projects: 'Projekter',
  Agents: 'Agenter',
  Experience: 'Erfaring',
  Education: 'Uddannelse',
  Skills: 'Kompetencer',
  Research: 'Forskning',
  'I build AI agents, then try to break them.': 'Jeg bygger AI-⁠agenter og prøver at knække dem.',
  'Looking for a full-time role': 'Søger et fuldtidsjob',
  'from summer 2027, anywhere in Europe': 'fra sommeren 2027, hvor som helst i Europa',
  'Machine learning engineer': 'Machine learning-ingeniør',
  'AI engineer': 'AI-ingeniør',
  'LLM agents and evaluation': 'LLM-agenter og evaluering',
  'Generative models': 'Generative modeller',
  'Computer vision': 'Computer vision',
  'Download CV': 'Hent CV (engelsk)',
  'About me': 'Om mig',
  'Looking for': 'Søger',
  Studying: 'Studerer',
  Now: 'Lige nu',
  Contact: 'Kontakt',
  'Write to me': 'Skriv til mig',
  or: 'eller',
  'Repairs code': 'Reparerer kode',
  'English to SQL': 'Engelsk til SQL',
  'Car paths': 'Bilruter',
  'Guesses car routes': 'Gætter kørsel',
  'Dance or tempo': 'Dans eller tempo',
  'Tests a music model': 'Tester en musikmodel',
  'Finds tumours': 'Finder tumorer',
  'Safety devices': 'Sikkerhedsudstyr',
  'Gas and falls': 'Gas og fald',
  'PatchPilot repairs crashing Python code': 'PatchPilot reparerer Python-kode, der går ned',
  'LLM calls': 'LLM-kald',
  'fixes remembered': 'huskede løsninger',
  'How it works': 'Sådan virker det',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'En tilstandsmaskine i LangGraph, der stopper før hver ændring. Hver traceback laves om til en vektor og slås op i pgvector. Over 0,90 i lighed genbruges den gemte løsning uden et LLM-kald. Ellers skriver Gemini en rettelse, scriptet køres igen, og rettelsen gemmes, når den oprindelige fejl er væk. MLflow gemmer hver prompt, antallet af tokens og tiden pr. trin.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Den har endnu ingen sandkasse eller tidsgrænse, så giv den kun kode, du stoler på. ”Rettet” betyder, at den første fejl er væk, ikke at alle tests er bestået. Demoen følger eksempelscriptet i kodelageret, hvor der er lagt to fejl ind.',
  'See PatchPilot on GitHub': 'Se PatchPilot på GitHub',
  Run: 'Kør',
  Think: 'Tænk',
  'Ask you': 'Spørg dig',
  Fix: 'Ret',
  'The script crashed': 'Scriptet gik ned',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank svarer på spørgsmål med SQL, du kan kontrollere',
  'What is the average account balance?': 'Hvad er den gennemsnitlige saldo?',
  'How many loans defaulted?': 'Hvor mange lån er misligholdt?',
  'How many gold cards were issued in 1996?': 'Hvor mange guldkort blev udstedt i 1996?',
  'Delete all the loans (DELETE FROM loan)': 'Slet alle lån (DELETE FROM loan)',
  Find: 'Find',
  Write: 'Skriv',
  Check: 'Tjek',
  '76 loans': '76 lån',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 sluttede ubetalt, og 45 løber stadig, men med gæld. Forespørgslen følger med hvert svar, så alle kan kontrollere det.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'En prik står for en række, og hvilke prikker der lyser, er opdigtet. De første tre svar er gemt fra den regelbaserede version. Det sidste viser, hvordan kontrollen afviser en DELETE. Her kører ingen AI-model live.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 og vektorsøgning vælger sammen de rigtige tabeller. Testen nedenfor brugte en enklere tekstsammenligning i stedet for embeddings. Modellen skriver SQL ud fra fem hentede eksempler. En parser laver forespørgslen om til et syntakstræ og kræver én SELECT, en liste over tilladte tabeller og et loft over antal rækker. En mislykket forespørgsel sendes tilbage med den præcise fejl, til højst to rettelser.',
  'See the code and test questions': 'Se koden og testspørgsmålene',
  'No rules': 'Uden regler',
  'With rules': 'Med regler',
  'How we tested it': 'Sådan testede vi det',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Vi brugte droneoptagelser af ét kryds i Aachen i Tyskland fra datasættet inD (Bock et al., 2020). Vi målte, om en rute er mulig, ikke hvor tæt den er på den rigtige. Vi sammenlignede tre måder at tilføje reglerne på. Den, der virkede bedst på en enkel testform, gjorde den forudsagte kørsel fem gange mere rykvis, så den simple test var ikke nok. Reglerne har også en pris: ruterne varierer omkring 11 % mindre, med færre sving.',
  'See our KTH group study': 'Se vores gruppestudie fra KTH',
  of: 'af',
  'guesses stay on this road.': 'gæt bliver på vejen.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Hvide bliver, røde kører af vejen, gul er, hvor bilen kører hen. Det er en tegning med opdigtet trafik, ikke modellen eller dens data.',
  'The method: random dots become a shape': 'Metoden: tilfældige prikker bliver til en form',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Den hedder flow matching. Hver prik starter et tilfældigt sted, og et neuralt netværk fortæller den, hvilken vej den skal, lidt ad gangen. For biler bliver resultatet en rute. Her er det en ring, den enkle form vi testede først.',
  'Random noise': 'Tilfældig støj',
  'Neural network': 'Neuralt netværk',
  'New data': 'Nye data',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 klip, 30 klangmål og 20 rytmemål, en random forest og en SVM, indlejret femdelt krydsvalidering. Tallene er macro-F1 for random forest. Som kontrol strakte vi klip og trak dem så sammen igen. Det koster kun omkring 11 point, så det meste af faldet skyldes tempoet, ikke bearbejdningen.',
  'Read the study on GitHub': 'Læs studiet på GitHub',
  'Rhythm model': 'Rytmemodel',
  'Timbre model': 'Klangmodel',
  'Tempo alone': 'Kun tempo',
  'Tempo change': 'Ændr tempo',
  'Original tempo': 'Oprindeligt tempo',
  'Pure guessing would score 12.5%.': 'Rene gæt ville give 12,5 %.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Danserne følger dit tempo. De gule lamper holder den oprindelige takt.',
  'LungMate finds lung tumours in CT scans': 'LungMate finder lungetumorer i CT-scanninger',
  'on test slices': 'på testbilleder',
  'on validation slices': 'på valideringsbilleder',
  'See LungMate on GitHub': 'Se LungMate på GitHub',
  'Two safety devices for dangerous work': 'To slags sikkerhedsudstyr til farligt arbejde',
  'Safety wearable': 'Bærbar sensor',
  'Fall protection': 'Faldsikring',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Den sender gasniveauer, position og puls fra farlige steder via radio med lang rækkevidde. Patentansøgning indsendt.',
  'See the fall detector design': 'Se faldsikringens design',
  'Inside an agent': 'Inde i en agent',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Sådan bliver et spørgsmål til et svar, og sådan tjekker jeg, at svarene er rigtige. Slå en del fra og hold øje med tallet.',
  'This is a simulation, not a measured result.': 'Det er en simulering, ikke et målt resultat.',
  Clear: 'Ryd',
  'Who are you?': 'Hvem er du?',
  'AI engineer, part-time': 'AI-ingeniør, deltid',
  'Two safety devices': 'Sikkerhedsudstyr',
  '2021 to 2025': '2021 til 2025',
  'Machine learning in Sweden, electronics in India.': 'Maskinlæring i Sverige, elektronik i Indien.',
  'M.Sc. Machine Learning': 'Kandidat i maskinlæring',
  'B.Tech. Electronics and Communication': 'B.Tech. i elektronik og kommunikation',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), Indien',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    "Signalbehandling, indlejrede systemer og antenner. Holdt arrangementer for IEEE's studenterafdeling.",
  "I help future international students get to know KTH's Machine Learning programme.":
    "Jeg hjælper kommende internationale studerende med at lære KTH's uddannelse i maskinlæring at kende.",
  'Read my KTH profile': 'Læs min KTH-profil',
  'Agents and LLMs': "Agenter og LLM'er",
  'Machine learning': 'Maskinlæring',
  Engineering: 'Udvikling',
  Languages: 'Sprog',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 artikler og bogkapitler, førsteforfatter på otte. Citeret 190 gange.',
  'Raman Award, twice': 'Raman Award, to gange',
  'For research and innovation at VIT': 'For forskning og innovation på VIT',
  'Full list on Google Scholar': 'Hele listen på Google Scholar',
  'Your name': 'Dit navn',
  'Your email': 'Din e-mail',
  Message: 'Besked',
  'Send message': 'Send besked',
  'Czech koruna, averaged over 4,500 accounts.': 'Tjekkiske kroner, i gennemsnit over 4.500 konti.',
  '5 cards': '5 kort',
  'It works out which columns hold “gold” and “1996”.':
    'Den finder ud af, hvilke kolonner der indeholder »gold« og »1996«.',
  Blocked: 'Stoppet',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Kun SELECT-forespørgsler er tilladt. Denne nåede aldrig databasen.',
  '10% slower': '10 % langsommere',
  '5% slower': '5 % langsommere',
  '2% slower': '2 % langsommere',
  '2% faster': '2 % hurtigere',
  '5% faster': '5 % hurtigere',
  '10% faster': '10 % hurtigere',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Den er tænkt til at opdage et fald fra højden og selv udløse beskyttelsen. Registreret design.',
  'Personal project': 'Eget projekt',
  'Research intern': 'Forskningspraktikant',
  'Jun 2026 to now': 'juni 2026 til nu',
  'Simulation engineer in a student rocket team': 'Simuleringsingeniør på et studenterhold for raketter',
  'Sep 2025 to Jun 2026': 'september 2025 til juni 2026',
  'First-author paper': 'Artikel som førsteforfatter',
  'Summer intern': 'Sommerpraktikant',
  'Jun to Jul 2024': 'juni til juli 2024',
  'Nov to Dec 2023': 'november til december 2023',
  'Sep to Oct 2023': 'september til oktober 2023',
  'Research assistant': 'Forskningsassistent',
  'Mar to Jun 2023': 'marts til juni 2023',
  India: 'Indien',
  Approve: 'Godkend',
  Block: 'Stop',
  'It has never seen this crash': 'Den har aldrig set denne fejl',
  'Paused. May it fix this?': 'Sat på pause. Må den rette det?',
  'Approve fix': 'Godkend',
  Reject: 'Afvis',
  Fixing: 'Retter',
  'First bug fixed, second one found': 'Første fejl rettet, en til fundet',
  'Another new crash': 'Endnu en ny fejl',
  'The script runs, and both fixes are saved': 'Scriptet virker, og begge løsninger er gemt',
  'Break it again': 'Ødelæg det igen',
  'It remembers this one': 'Den husker denne',
  'It remembers this one too': 'Den husker også denne',
  'Fixed again, with no new LLM calls': 'Rettet igen, uden nye LLM-kald',
  'You said no, so it stops': 'Du sagde nej, så den stopper',
  Sending: 'Sender',
  'Thank you, your message is on its way.': 'Tak, din besked er på vej.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Det gik ikke igennem. Skriv til mig på LinkedIn i stedet.',
  Tools: 'Værktøjer',
  Checker: 'Kontrol',
  'Second try': 'Nyt forsøg',
  'Several parts are off. Watch the errors grow.': 'Flere dele er slået fra. Se fejlene vokse.',
  'No tools: the agent answers without looking anything up.': 'Uden værktøjer: agenten svarer uden at slå noget op.',
  'No checker: wrong answers go straight through.': 'Uden kontrol: forkerte svar går lige igennem.',
  'No second try: a caught mistake still goes out.': 'Uden nyt forsøg: en fundet fejl sendes alligevel ud.',
  'Everything is on, so most answers are right.': 'Alt er slået til, så de fleste svar er rigtige.',
  'So far in this demo': 'Indtil videre i demoen',
  'A scripted replay, not a live AI model.': 'En fast afspilning, ikke en AI-model live.',
  'This installs a missing part. Nothing changes until you approve.':
    'Det her installerer en manglende del. Intet ændres, før du godkender det.',
  'That call does not exist. Nothing changes until you approve.':
    'Det kald findes ikke. Intet ændres, før du godkender det.',
  'How often is it right?': 'Hvor tit er det rigtigt?',
  'AI model (Claude Sonnet 5.6)': 'AI-model (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Enkle regler, ingen AI',
  '56 of 65, 86%': '56 af 65, 86 %',
  '24 of 65, 37%': '24 af 65, 37 %',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Én streg er ét testspørgsmål. Med AI-modellen afviste den også alle 5 spørgsmål, som dataene ikke kan besvare. Det er én kørsel fra den 24. december 2026, så den sande score ligger nok mellem 76 % og 93 %. I testen behøvede kontrollen ikke at blokere nogen forespørgsel.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Testen sammenligner rigtige resultater med de forventede. AI-modellen kørte som en agent i denne pipeline i stedet for via et direkte API-kald og kunne ikke se eksempler, der lå for tæt på et testspørgsmål. De fleste fejl havde de rigtige fakta i en anden form, for eksempel en ekstra kolonne. Standardmodellen Gemini har ikke fået en score.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Tallet er mAP@0.5, et standardmål for detektorer, fra en almindelig YOLOv11s-model. Testbillederne dækker tre af de fire kræfttyper og kan indeholde patienter fra træningsdataene. Artiklens hybridmodel, som blev bygget igen senere, scorer lavere: 75 % på valideringsbilleder. De dækker to af de fire kræfttyper.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Det er Harshit. Han læser på KTH og forsker på Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot reparerer Python-kode, der går ned, men spørger et menneske, før den ændrer noget.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Stil et spørgsmål på engelsk, så laver Ask the Bank det om til en databaseforespørgsel, du kan tjekke.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Denne model gætter, hvor en bil kører hen. Slå reglerne til, så bliver gættene på vejen.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Denne model så ud til at kende sine danse. I virkeligheden havde den mest lært, hvor hurtig musikken var.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'To enheder til farligt arbejde: den ene sender målinger af gas, placering og puls, den anden opdager et fald.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Det her sker inde i en agent. Slå en del fra, og se scoren falde.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Et spørgsmål deles op i trin. Værktøjer henter fakta, en model skriver svaret, og en kontrol sender dårlige svar tilbage til et nyt forsøg.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit læser maskinlæring på KTH til juni 2027. Før det læste han elektronik i Indien.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit har 16 artikler og bogkapitler og er førsteforfatter på otte.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'To eksempler: LungMate, om lungekræft, og et studie af kvasikrystaller i Optical Materials. Hele listen ligger på Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Skriv til Harshit her. Han svarer som regel inden for en dag.',
  'Dark mode it is.': 'Så er det mørkt.',
  'Light mode it is.': 'Så er det lyst.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Nu er kontrollen slået fra. Forkerte svar slipper igennem, så hold øje med scoren.',
  'The checker is on again.': 'Kontrollen er slået til igen.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Nu er værktøjerne slået fra. Modellen må gætte, så hold øje med scoren.',
  'The tools are on again.': 'Værktøjerne er slået til igen.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Jeg tog dens værktøjer. Nu må modellen gætte, så hold øje med scoren.',
  'The music is 10% faster now. Look at the red line.': 'Nu er musikken 10 % hurtigere. Se på den røde linje.',
  'The music is 10% slower now. Look at the red line.': 'Nu er musikken 10 % langsommere. Se på den røde linje.',
  'With the rules, the guesses stay on the road.': 'Med reglerne bliver gættene på vejen.',
  'Without rules, some guesses leave the road.': 'Uden regler ryger nogle af gættene af vejen.',
  'Approved. Now it repairs the script.': 'Godkendt. Nu reparerer den scriptet.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Den spørger ikke endnu. Giv den et par sekunder, og sig det til mig igen.',
  'Here is the CV.': "Her er CV'et.",
  'Here is LinkedIn.': 'Her er LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Her er GitHub med koden til projekterne.',
  'Here is Google Scholar, with all his papers.': 'Her er Google Scholar med alle artikler.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Se: den skriver forespørgslen, og en kontrol læser den. Kun en sikker forespørgsel kører.',
  'I could not find that on this page. You can ask Harshit here.':
    'Det kunne jeg ikke finde på siden. Du kan spørge Harshit her.',
  'Want to know more?': 'Vil du vide mere?',
  'Stop the tour': 'Stop rundvisningen',
  'Show me around': 'Vis mig rundt',
  'Show me LungMate': 'Vis mig LungMate',
  'Turn the checker off': 'Slå kontrollen fra',
  'Make the music faster': 'Gør musikken hurtigere',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Jeg søger på siden og trykker på dens knapper. Her kører ingen AI-model, og min stemme er lavet af en computer.',
  'Ask, or say where to go': 'Spørg, eller sig hvorhen',
  Go: 'Kør',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Jeg er Harshits assistent, pilen på denne side. Jeg søger på den og trykker på knapperne for dig. Der kører ingen AI-model i mig.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar er AI-ingeniør og kandidatstuderende i maskinlæring på KTH i Stockholm. Han bygger AI-agenter og tester, hvor de bryder sammen.',
  'That is a question for Harshit himself. You can write to him here.':
    'Det må du spørge Harshit selv om. Du kan skrive til ham her.',
  'You can write to Harshit here. He usually replies within a day.':
    'Du kan skrive til Harshit her. Han svarer som regel inden for en dag.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit bor i Stockholm og er åben for at flytte hvor som helst hen i Europa.',
  'That is not on this page. You can ask Harshit himself.': 'Det står ikke på siden. Du kan spørge Harshit selv.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Han bygger agenter, der spørger, før de handler, og tester, hvor modeller bryder sammen. Koden til de fleste af hans projekter er offentlig, så du kan tjekke.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Begynd med Ask the Bank. Der ligger en rigtig test bag: 56 af 65 spørgsmål rigtige, mod 24 med enkle regler.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit regner med at blive færdig på KTH i juni 2027. Ved siden af studierne forsker han på Karolinska Institutet.',
  'You are welcome!': 'Selv tak!',
  'Hello! Ask me about Harshit, or tell me where to go.': 'Hej! Spørg mig om Harshit, eller sig, hvor du vil hen.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Hej! Jeg er Harshits assistent. Spørg mig om ham, eller sig, hvor du vil hen.',
  "Harshit's assistant": 'Harshits assistent',
  'LLM evaluation studies': "Studier om evaluering af LLM'er",
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Betalt deltager, for Google DeepMind og Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Gruppen brugte droneoptagelser af ét kryds i Aachen i Tyskland. De målte, om en rute er mulig, ikke hvor tæt den er på den rigtige.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Den hedder flow matching. Hver prik starter et tilfældigt sted, og et neuralt netværk fortæller den, hvilken vej den skal, lidt ad gangen. For biler bliver resultatet en rute.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'De brugte 698 klip og indlejret krydsvalidering. Som kontrol strakte de klippene og strakte dem så tilbage. Det koster kun omkring 11 point, så det meste af faldet kommer fra tempoet.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Her ser du, hvordan et spørgsmål bliver til et svar, og hvordan Harshit tjekker, at svarene er rigtige. Slå en del fra, og følg scoren.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit har vundet Raman Award to gange, for forskning og innovation på VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Med grupper på VIT har Harshit indsendt én patentansøgning og registreret ét design, begge til sikkerhedsapparater.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit har været betalt deltager i studier om evaluering af sprogmodeller, for Google DeepMind og Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Harshits modersmål er engelsk og hindi. Hans svensk er på begynderniveau, og han lærer mere.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit læser maskinlæring på KTH i Stockholm. Han regner med at blive færdig i juni 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit læste elektronik og kommunikation på Vellore Institute of Technology i Indien fra 2021 til 2025. Han arrangerede også events for IEEE Student Chapter.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    "Harshit er International Student Ambassador. Han hjælper kommende internationale studerende med at lære KTH's program i maskinlæring at kende.",
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Mest Python og SQL. Det er de værktøjer, Harshit arbejder med.',
  'Ask me': 'Spørg mig',
  'Skip to the content': 'Gå til indholdet',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Der står ingen mailadresse på siden, men formularen går direkte til Harshit. Han svarer som regel inden for en dag.',
  Working: 'Arbejder',
  Listening: 'Lytter',
  'Explain this part': 'Forklar denne del',
  Searching: 'Søger',
  Reading: 'Læser',
  Writing: 'Skriver',
  'best of': 'bedste af',
  passages: 'tekststykker',
  'Jul to Dec 2026': 'juli til dec. 2026',
  'Harshit builds AI agents, then tries to break them.': 'Harshit bygger AI-agenter og prøver at knække dem.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'PatchPilot-demoen på siden er en fast afspilning, ikke en AI-model live.',
  Speaking: 'Taler',
  'Dark mode': 'Mørk tilstand',
  'Light mode': 'Lys tilstand',
  'Who is Harshit?': 'Hvem er Harshit?',
  'Why should we hire him?': 'Hvorfor skal vi ansætte ham?',
  'Can I hire him?': 'Kan jeg ansætte ham?',
  'When can he start?': 'Hvornår kan han begynde?',
  'Does he need a visa?': 'Skal han bruge et visum?',
  'How can I contact him?': 'Hvordan kontakter jeg ham?',
  'Where does he work?': 'Hvor arbejder han?',
  'How much experience does he have?': 'Hvor meget erfaring har han?',
  'Which programming languages does he use?': 'Hvilke programmeringssprog bruger han?',
  'Where did he study?': 'Hvor har han studeret?',
  'Where does he live?': 'Hvor bor han?',
  'Which languages does he speak?': 'Hvilke sprog taler han?',
  'What is his best project?': 'Hvad er hans bedste projekt?',
  'When does he graduate?': 'Hvornår bliver han færdig?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Kandidatstuderende i maskinlæring på KTH i Stockholm og forskningspraktikant på Karolinska Institutet. Har arbejdet som AI-ingeniør på deltid hos Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'inden for maskinlæring eller agentiske systemer, fra sommeren 2027, hvor som helst i Europa',
  'I train models, build agents, and measure where they go wrong.':
    'Jeg træner modeller, bygger agenter og måler, hvor de går galt.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Jeg er ved at afslutte min kandidat i maskinlæring på KTH i Stockholm. På Karolinska Institutet træner jeg generative modeller, der efterligner de bittesmå bevægelser, vores øjne laver, fordi rigtige optagelser er sjældne.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'I 2026 byggede jeg også AI-agenter hos Massive Dynamic Sweden, der laver udkast til og gennemgår it-sikkerhedspolitikker, og et menneske godkender hver ændring. I mine egne projekter reparerer en agent kode, og et andet system svarer på spørgsmål ud fra en database med en million rækker.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Før det arbejdede jeg med billedanalyse af kræft på Tata Memorial Hospital og med antenner og radar hos Indiens rum- og forsvarsforskning. Der arbejdede jeg med vævssnit og antennesimuleringer.',
  'Looking for a full-time role from summer 2027': 'Søger et fuldtidsjob fra sommeren 2027',
  'Agentic systems engineer': 'Ingeniør i agentiske systemer',
  'In Stockholm or anywhere in Europe.': 'I Stockholm eller hvor som helst i Europa.',
  Publications: 'Publikationer',
  '190 citations, first author on eight': '190 citationer, førsteforfatter på otte',
  Inventions: 'Opfindelser',
  '1 design patent registered, 1 patent filed': '1 design registreret, 1 patent ansøgt',
  Roles: 'Roller',
  'Research, industry and a rocket team, in Sweden and India':
    'Forskning, erhvervsliv og et rakethold, i Sverige og Indien',
  'Studying now': 'Studerer nu',
  'Aug 2025': 'aug. 2025',
  done: 'gennemført',
  'Jun 2027': 'juni 2027',
  Completed: 'Afsluttet',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. i elektronik og kommunikationsteknik',
  'Active now': 'Aktiv nu',
  'What it was about, how I did it, and what came out. Newest first.':
    'Hvad det handlede om, hvordan jeg gjorde det, og hvad der kom ud af det. Nyeste først.',
  'Next: your team?': 'Næste: jeres team?',
  'Full-time from summer 2027.': 'Fuldtid fra sommeren 2027.',
  'Working there now': 'Arbejder der nu',
  What: 'Hvad',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Vores øjne laver bittesmå bevægelser, selv når vi ser på ét punkt. Gode optagelser er sjældne, så der er for lidt data til at træne modeller.',
  How: 'Hvordan',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Træner en state-space-model med flow matching i PyTorch på rigtige eye tracking-optagelser. Sammenlignede den med to andre typer generative modeller: diffusion og GAN.',
  Outcome: 'Resultat',
  'In progress': 'I gang',
  'The work is still in progress, so there are no results to show yet.':
    'Arbejdet er stadig i gang, så der er ingen resultater at vise endnu.',
  'What it was about, and how': 'Hvad det handlede om, og hvordan',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    "It-sikkerhedspolitikker blev lavet i hånden, trin for trin. Byggede med et lille team AI'en til to cybersikkerhedsprodukter: O-⁠LISTIC og KIOKU.",
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: Python-agenter med LangGraph, der stiller spørgsmål og derefter skriver, redigerer og gennemgår en politik. KIOKU, en træningsplatform: AI, der sætter træningsmoduler sammen og vælger de øvelser, et team har mest brug for.',
  'cybersecurity products': 'cybersikkerhedsprodukter',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Agenterne spørger, skriver, redigerer og gennemgår, og et menneske godkender hver ændring. KIOKU-funktionerne blev bygget ind i produktet.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Flysoftware skal testes, før den flyver, men ingen kan sende en raket op for hver test.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Arbejdede på Freyja, en hardware-in-the-loop-simulator: rigtig elektronik kører mod simulerede raketdele i realtid. Arbejdede også med testene og systemvalideringen.',
  'Real time': 'Realtid',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'Teamet kan teste og validere sin indlejrede flysoftware på jorden.',
  'India’s defence research organisation': 'Indiens organisation for forsvarsforskning',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'En phased-array-radar styrer sin stråle med hundredvis af små antenner. Hvad sker der, når nogle af dem går i stykker?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Modellerede en antennegruppe på 8 × 60 i MATLAB med en grænseflade, der opdateres løbende, og analyserede, hvordan radaren bliver svagere.',
  'antennas in the model': 'antenner i modellen',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Et værktøj, der viser effekten med det samme, og en analyse, der hjælper med at designe en radar, der tåler fejl.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Læger undersøger cellekerner i væv for at vurdere en tumor. Hvilken model tegner dem bedst op?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Sammenlignede U-Net med YOLOv8 på 37 vævssnit fra syv organer. Brugte Grad-CAM og SHAP til at vise lægerne, hvad modellerne ser på.',
  'recall: how much of the nuclei U-Net found': 'recall: andelen af cellekerner, som U-Net fandt',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net tegnede de reneste omrids, med 0,82 i recall og 0,63 i IoU (hvor godt omridsene overlapper). YOLOv8 brugte omkring 24 % mindre tid ved tilsvarende præcision.',
  'India’s space agency': 'Indiens rumagentur',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Redningssatellitter opfanger nødsignaler. Signalerne er meget svage, når de når jorden.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Optimerede en simuleret antennegruppe på 16 × 16 i Ansys HFSS og styrede dens stråle med to metoder, MVDR og LCMV.',
  'antennas in the simulation': 'antenner i simuleringen',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Et signal, der skiller sig tydeligere ud fra støjen: over 20 % bedre i simuleringen.',
  'Which TV adverts move people, and how much?': 'Hvilke tv-reklamer bevæger folk, og hvor meget?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Byggede en pipeline i Python, der renser spørgeskemadata og laver sentimentanalyse af svarene om over 200 reklamer.',
  'survey answers': 'spørgeskemasvar',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Hvor stærkt folk sagde, at hver reklame bevægede dem, på mere end ti skalaer for overtalelse.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Billederne viser, hvad hvert job handlede om. De er ikke data eller resultater fra jobbene.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Seks problemer, og det, jeg byggede for at løse dem. Vælg et, og prøv det.',
  'The problem': 'Problemet',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Svaret ligger i databasen, men kun folk, der kan SQL, kan få det ud.',
  'What I built': 'Det, jeg byggede',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Du spørger på almindeligt engelsk. Den skriver SQL til en bankdatabase med en million rækker, kontrollerer den og viser dig den.',
  'The result': 'Resultatet',
  '56 of 65': '56 af 65',
  'test questions right. Simple rules got 24.': 'testspørgsmål rigtige. Enkle regler fik 24.',
  'Pick a question and watch the answer being built.': 'Vælg et spørgsmål, og se svaret blive bygget op.',
  'A script crashes, and somebody has to stop and find out why.':
    'Et script går ned, og nogen må stoppe op og finde ud af hvorfor.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'En agent, der læser fejlen, husker hver løsning, der har virket, og skriver en ny, når det er nødvendigt.',
  '0 LLM calls': '0 LLM-kald',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'til en fejl, den har rettet før. LLM betyder stor sprogmodel. Vist på ét eksempelscript, og intet ændres, før du godkender det.',
  'Watch it find the bug, then press Approve fix.': 'Se den finde fejlen, og tryk så på Godkend.',
  'This dance classifier had mostly learned the tempo': 'Denne dansemodel havde mest lært tempoet',
  'KTH group project': 'Gruppeprojekt på KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'En model genkender selskabsdanse ud fra lyden. Kender den dansen, eller kun farten?',
  'What we built': 'Det, vi byggede',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'En test, der afspiller den samme musik lidt hurtigere eller langsommere, i samme tonehøjde.',
  '82% to 18%': 'Fra 82 % til 18 %',
  'is how far the score falls when the music plays 10% faster.':
    'så meget falder scoren, når musikken spiller 10 % hurtigere.',
  'Drag the tempo and watch the red number.': 'Træk i tempoet, og hold øje med det røde tal.',
  'Car paths that stay on the road': 'Bilruter, der bliver på vejen',
  'A model that guesses where cars go next often drives them off the road.':
    'En model, der gætter, hvor biler kører hen, lader dem ofte køre af vejen.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'En generativ model, der styres af enkle grænser, mens den gætter: hvor vejen er, og hvad en bil kan.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'af ruterne overholder grænserne for vej, fart og acceleration. Uden dem var det 72 %.',
  'Switch the rules on and watch the red paths disappear.': 'Slå reglerne til, og se de røde ruter forsvinde.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'En CT-scanning har hundredvis af billeder, og en lille tumor er let at overse.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Et desktopværktøj, der markerer tumoren i et billede og giver en omtrentlig størrelse.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'detektionsscore på testbilleder. Nogle testpatienter kan også være med i træningsdataene. Projektet blev til min artikel som førsteforfatter ved IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Bygget på 6.789 mærkede billeder. Størrelsen er omtrentlig, ikke et medicinsk mål.',
  'Where would you look for the tumour? Click on the scan.': 'Hvor ville du lede efter tumoren? Klik på scanningen.',
  'You first, then the model.': 'Først dig, så modellen.',
  'How sure it is': 'Hvor sikker den er',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Rigtige scanninger fra en offentlig samling med svarene fra hybridversionen. Den kan have set nogle af dem under træningen. Ikke et medicinsk værktøj.',
  'Team project at VIT': 'Gruppeprojekt på VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Når nogen kommer til skade alene på en farlig arbejdsplads, kan hjælpen komme for sent.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'En bærbar sensor, der sender målinger af gas, position og puls, og et design til en enhed, der opdager et fald og reagerer.',
  '1 patent filed': '1 patent ansøgt',
  'and one design patent registered, with teams at VIT.': 'og ét design registreret, i grupper på VIT.',
  'Switch between the two devices.': 'Skift mellem de to enheder.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'En enkel tegning af ideen. Der står mere om begge enheder under Forskning.',
  'Next project:': 'Næste projekt:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Vælg en kompetence for at se, hvor jeg har brugt den. Hvert lille mærke er ét sted.',
  'Human approval': 'Menneskelig godkendelse',
  'Vector search': 'Vektorsøgning',
  Evaluation: 'Evaluering',
  'State-space models': 'State-space-modeller',
  'Embedded systems': 'Indlejrede systemer',
  'Signal processing': 'Signalbehandling',
  'Used here': 'Brugt her',
  English: 'Engelsk',
  Native: 'Modersmål',
  Swedish: 'Svensk',
  'Beginner, learning now': 'Begynder, lærer det nu',
  citations: 'citationer',
  'Co-author': 'Medforfatter',
  'First author': 'Førsteforfatter',
  'Design patent registered': 'Registreret design',
  'Fall protection device': 'Faldsikringsenhed',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'En kasse under hver altan. Et kamera opdager en person, der falder, og en kasse længere nede skyder et stærkt net ud. Jeg arbejdede på modellen, der ser faldet.',
  'Design number': 'Designnummer',
  Registered: 'Registreret',
  '28 October 2024': '28. oktober 2024',
  Office: 'Myndighed',
  'The Patent Office, India': 'Indiens patentkontor',
  'See the certificate': 'Se certifikatet',
  'Patent filed': 'Patent ansøgt',
  'Safety helmet and wearable': 'Sikkerhedshjelm og bærbar sensor',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Måler gas, position og puls på farlige arbejdspladser og sender målingerne via radio med lang rækkevidde.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Skal I ansætte inden for maskinlæring eller agentiske systemer i 2027? Skriv til mig.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Maskinlæring, agentiske systemer, anvendt forskning: fortæl mig om jobbet. Jeg svarer som regel inden for en dag.',
  'The model reads the scan.': 'Modellen læser scanningen.',
  'The model marks another area.': 'Modellen markerer et andet område.',
  Adenocarcinoma: 'Adenokarcinom',
  'Small cell carcinoma': 'Småcellet karcinom',
  'Large cell carcinoma': 'Storcellet karcinom',
  'Squamous cell carcinoma': 'Planocellulært karcinom',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Ja, meget gerne! Harshit søger et fuldtidsjob inden for maskinlæring eller agentiske systemer fra sommeren 2027. Du kan skrive til ham her.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit søger et fuldtidsjob inden for maskinlæring eller agentiske systemer fra sommeren 2027, i Stockholm eller et andet sted i Europa.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit er forskningspraktikant på Karolinska Institutet i Stockholm. Til december 2026 var han også AI-ingeniør på deltid hos Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit bliver færdig med sin kandidat i juni 2027. Han har været forskningspraktikant på Karolinska siden juni 2026, var AI-ingeniør på deltid fra juli til december 2026 og var i tre korte praktikforløb før det.',
  'What kind of job is he looking for?': 'Hvilken slags job søger han?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    "Hos Massive Dynamic Sweden byggede Harshit og et lille team AI'en til to rigtige cybersikkerhedsprodukter. Spørg ham, hvor langt hvert af dem nåede.",
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate finder lungetumorer i CT-scanninger. Klik der, hvor du ville lede, og se så, hvad modellen markerer.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Det er hans job og praktikforløb. Et grønt lys betyder, at han stadig arbejder der, et rødt, at det er afsluttet.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Hver streg går fra en kompetence til det sted, hvor Harshit har brugt den. Vælg en, og se.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Faldsikringsenheden er et registreret design hos Indiens patentkontor. Kameraer opdager en person, der falder, og et net skydes ud. Harshit arbejdede på modellen, der ser faldet.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit har registreret et design og søgt om et patent. Faldsikringsenheden er et registreret design hos Indiens patentkontor. Kameraer opdager en person, der falder, og et net skydes ud. Harshit arbejdede på modellen, der ser faldet.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Til agenter bruger Harshit LangGraph, tool calling, RAG med hybrid søgning, text-to-SQL, guardrails og evaluering.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Til maskinlæring bruger Harshit PyTorch, flow matching, state-space-modeller, diffusion, transformers, computer vision, Grad-CAM og SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Til udvikling bruger Harshit Python, SQL, FastAPI, PostgreSQL, Docker, MLflow og MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit træner modeller, bygger agenter og måler, hvor de går galt.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit er ved at afslutte sin kandidat i maskinlæring på KTH i Stockholm. På Karolinska Institutet træner han generative modeller, der efterligner de bittesmå bevægelser, vores øjne laver, fordi rigtige optagelser er sjældne.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'I 2026 byggede Harshit også AI-agenter hos Massive Dynamic Sweden, der laver udkast til og gennemgår it-sikkerhedspolitikker, og et menneske godkender hver ændring. I hans egne projekter reparerer en agent kode, og et andet system svarer på spørgsmål ud fra en database med en million rækker.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Før det arbejdede Harshit med billedanalyse af kræft på Tata Memorial Hospital og med antenner og radar hos Indiens rum- og forsvarsforskning. Der arbejdede han med vævssnit og antennesimuleringer.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit har 16 artikler og bogkapitler og er førsteforfatter på otte. De er blevet citeret 190 gange.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit har haft syv roller inden for forskning, erhvervsliv og et studenterhold for raketter, i Sverige og Indien.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Sikkerhedshjelmen med bærbar sensor er der ansøgt patent på. Den måler gas, position og puls på farlige arbejdspladser og sender målingerne via radio med lang rækkevidde.',
  '43,808.94': '43.808,94',
  'You and the model agree.': 'Du og modellen er enige.',
  'The model marks this area.': 'Modellen markerer dette område.',
  Location: 'Position',
  Pulse: 'Puls',
  'The camera on the 4th floor sees somebody fall.': 'Kameraet på etage 4 ser, at nogen falder.',
  'A signal runs down to the 2nd floor.': 'Et signal løber ned til etage 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Her skyder kassen to teleskopstænger ud og åbner et net.',
  'The net catches the person.': 'Nettet griber personen.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'De svarer på spørgsmål ud fra dine data, laver udkast til dokumenter og reparerer kode. Intet bliver ændret, før et menneske godkender det.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Hans agenter svarer på spørgsmål ud fra data, laver udkast til dokumenter og reparerer kode. Intet bliver ændret, før et menneske godkender det.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Det her ser kameraet i kassen. Modellen ser på hvert billede, ignorerer fuglen, finder personen og afgør, at det er et fald. Så åbner nettet sig. Harshit arbejdede på denne model.',
  'What the camera sees': 'Det ser kameraet',
  'Look at the whole picture once': 'Se på hele billedet én gang',
  'Find the person, ignore the bird': 'Find personen, ignorer fuglen',
  'It is a fall: open the net': 'Det er et fald: åbn nettet',
  'A simulation. The design uses a YOLO model.': 'En simulering. Designet bruger en YOLO-model.',
  'Finding this weak spot was the goal.': 'Målet var netop at finde dette svage punkt.',
  '5,000+': '5.000+',
  0.82: '0,82',
  '99.9%': '99,9 %',
  Citations: 'Citationer',
  'Papers and chapters': 'Artikler og kapitler',
  'h-index': 'h-indeks',
  'i10-index': 'i10-indeks',
  'Every dot is one citation: another paper that refers to my work.':
    'Hver prik er en citation: en anden artikel, der henviser til mit arbejde.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Hver cirkel er en artikel eller et bogkapitel. Jo større den er, jo mere er den citeret.',
  'I am the first author of these eight.': 'Jeg er førsteforfatter på disse otte.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Seks artikler har mindst seks citationer hver. Det giver et h-indeks på 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Fem artikler har mindst ti citationer hver. Det giver et i10-indeks på 5.',
  'By topic': 'Efter emne',
  'By year': 'Efter år',
  'Medical imaging': 'Medicinsk billeddannelse',
  'Internet of Things': 'Tingenes internet',
  'Materials and electronics': 'Materialer og elektronik',
  'Book chapter': 'Bogkapitel',
  Preprint: 'Preprint',
  'Show all 17': 'Vis alle 17',
  'Show fewer': 'Vis færre',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Hver prik er en citation. Harshits h-indeks er 6: seks artikler har mindst seks citationer hver. Hans i10-indeks er 5.',
  'Done. The page speaks your language now.': 'Færdig. Nu taler siden dit sprog.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit har studeret på KTH siden august 2025. Før det studerede han på VIT i Indien, fra 2021 til 2025.',
};

export const drawnWords = {
  question: 'Spørgsmål',
  plan: 'Plan',
  search: 'Søg',
  code: 'Kode',
  data: 'Data',
  model: 'Model',
  check: 'Tjek',
  answer: 'Svar',
  board: 'Simuleret score',
  retry: 'Prøv igen',
};

export const phrases = { show: ['vis mig', 'vis', 'gå til', 'åbn', 'tag mig til'], stop: ['stop'] };
