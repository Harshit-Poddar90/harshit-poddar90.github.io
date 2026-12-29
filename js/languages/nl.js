// Dutch. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Taal',
  'Hire me': 'Neem me aan',
  About: 'Over mij',
  Projects: 'Projecten',
  Agents: 'Agents',
  Experience: 'Ervaring',
  Education: 'Opleiding',
  Skills: 'Vaardigheden',
  Research: 'Onderzoek',
  'I build AI agents, then try to break them.': 'Ik bouw AI-⁠agents en probeer ze te breken.',
  'Looking for a full-time role': 'Op zoek naar een fulltime baan',
  'from summer 2027, anywhere in Europe': 'vanaf de zomer van 2027, overal in Europa',
  'Machine learning engineer': 'Machine-learning-engineer',
  'AI engineer': 'AI-engineer',
  'LLM agents and evaluation': 'LLM-agents en evaluatie',
  'Generative models': 'Generatieve modellen',
  'Computer vision': 'Computer vision',
  'Download CV': 'Download cv (Engels)',
  'About me': 'Over mij',
  'Looking for': 'Op zoek naar',
  Studying: 'Studie',
  Now: 'Nu',
  'Write to me': 'Schrijf me',
  or: 'of',
  'Repairs code': 'Repareert code',
  'English to SQL': 'Engels naar SQL',
  'Car paths': 'Autoroutes',
  'Guesses car routes': 'Voorspelt rijgedrag',
  'Dance or tempo': 'Dans of tempo',
  'Tests a music model': 'Test een muziekmodel',
  'Finds tumours': 'Vindt tumoren',
  'Safety devices': 'Veiligheid',
  'Gas and falls': 'Gas en vallen',
  'PatchPilot repairs crashing Python code': 'PatchPilot repareert Python-code die crasht',
  'LLM calls': 'LLM-aanroepen',
  'fixes remembered': 'onthouden oplossingen',
  'How it works': 'Zo werkt het',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'Een toestandsmachine in LangGraph die voor elke wijziging pauzeert. Elke traceback wordt omgezet in een vector en opgezocht in pgvector. Boven 0,90 gelijkenis wordt de bewaarde oplossing hergebruikt, zonder LLM-aanroep. Anders schrijft Gemini een patch, draait het script opnieuw en wordt de oplossing bewaard zodra de oorspronkelijke fout weg is. MLflow legt elke prompt, het aantal tokens en de tijd per stap vast.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Het heeft nog geen sandbox of tijdslimiet, dus geef het alleen code die je vertrouwt. ‘Opgelost’ betekent dat de eerste fout weg is, niet dat elke test slaagt. Deze demo volgt het voorbeeldscript in de repository, waarin twee fouten zijn ingebouwd.',
  'See PatchPilot on GitHub': 'Bekijk PatchPilot op GitHub',
  Run: 'Start',
  Think: 'Denk na',
  'Ask you': 'Vraag jou',
  Fix: 'Repareer',
  'The script crashed': 'Het script crashte',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank beantwoordt vragen met SQL die je kunt controleren',
  'What is the average account balance?': 'Wat is het gemiddelde saldo?',
  'How many loans defaulted?': 'Hoeveel leningen zijn niet goed afbetaald?',
  'How many gold cards were issued in 1996?': 'Hoeveel gouden kaarten zijn er in 1996 uitgegeven?',
  'Delete all the loans (DELETE FROM loan)': 'Verwijder alle leningen (DELETE FROM loan)',
  Find: 'Zoek',
  Write: 'Schrijf',
  Check: 'Controleer',
  '76 loans': '76 leningen',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 eindigden onbetaald en 45 lopen nog, maar met een achterstand. Bij elk antwoord hoort de query, zodat iedereen het kan nakijken.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Eén stip staat voor één rij, en welke stippen oplichten is verzonnen. De eerste drie antwoorden zijn bewaard van de versie met vaste regels. Het laatste laat zien hoe de controle een DELETE weigert. Hier draait geen live AI-model.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 en zoeken met vectoren kiezen samen de juiste tabellen. De test hieronder gebruikte een simpelere tekstvergelijking in plaats van embeddings. Het model schrijft SQL op basis van vijf opgehaalde voorbeelden. Een parser maakt er een syntaxisboom van en eist één SELECT, een lijst met toegestane tabellen en een maximum aan rijen. Een mislukte query gaat terug met de precieze fout, voor hooguit twee reparaties.',
  'See the code and test questions': 'Bekijk de code en de testvragen',
  'No rules': 'Zonder regels',
  'With rules': 'Met regels',
  'How we tested it': 'Zo hebben we getest',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'We gebruikten droneopnames van één kruispunt in Aken, Duitsland, uit de inD-dataset (Bock et al., 2020). We maten of een route mogelijk is, niet hoe dicht hij bij de echte ligt. We vergeleken drie manieren om de regels toe te voegen. De manier die het best werkte op een simpele testvorm maakte het voorspelde rijden vijf keer schokkeriger, de simpele test was dus niet genoeg. De regels hebben ook een prijs: de routes variëren ongeveer 11% minder, met minder bochten.',
  'See our KTH group study': 'Bekijk onze groepsstudie aan KTH',
  of: 'van de',
  'guesses stay on this road.': 'voorspellingen blijven op de weg.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Wit blijft, rood gaat van de weg, geel is waar de auto echt heen gaat. Dit is een tekening met verzonnen verkeer, niet het model of de data.',
  'The method: random dots become a shape': 'De methode: willekeurige stippen worden een vorm',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    "Het heet flow matching. Elke stip begint op een willekeurige plek en een neuraal netwerk zegt steeds welke kant hij op moet, een beetje per keer. Bij auto's is het resultaat een route. Hier is het een ring, de simpele vorm die we eerst testten.",
  'Random noise': 'Willekeurige ruis',
  'Neural network': 'Neuraal netwerk',
  'New data': 'Nieuwe data',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    "698 fragmenten, 30 klankkleur- en 20 ritmekenmerken, een random forest en een SVM, geneste vijfvoudige kruisvalidatie. De scores zijn macro-F1 voor de random forest. Ter controle hebben we fragmenten uitgerekt en daarna weer teruggebracht. Dat kost maar zo'n 11 punten, dus de meeste schade komt door het tempo, niet door de bewerking.",
  'Read the study on GitHub': 'Lees de studie op GitHub',
  'Rhythm model': 'Ritmemodel',
  'Timbre model': 'Klankmodel',
  'Tempo alone': 'Alleen tempo',
  'Tempo change': 'Tempo aanpassen',
  'Original tempo': 'Oorspronkelijk tempo',
  'Pure guessing would score 12.5%.': 'Puur gokken zou 12,5% scoren.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'De dansers volgen jouw tempo. De gele lampen houden de oorspronkelijke maat aan.',
  'LungMate finds lung tumours in CT scans': 'LungMate vindt longtumoren in CT-scans',
  'on test slices': 'op testplakken',
  'on validation slices': 'op validatieplakken',
  'See LungMate on GitHub': 'Bekijk LungMate op GitHub',
  'Two safety devices for dangerous work': 'Twee veiligheidsapparaten voor gevaarlijk werk',
  'Safety wearable': 'Draagbare sensor',
  'Fall protection': 'Valbeveiliging',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Het stuurt gaswaarden, locatie en hartslag vanaf gevaarlijke plekken via langeafstandsradio. Patent aangevraagd.',
  'See the fall detector design': 'Bekijk het ontwerp van de valdetector',
  'Inside an agent': 'In een agent',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Hoe een vraag een antwoord wordt, en hoe ik nakijk of de antwoorden kloppen. Zet een onderdeel uit en let op de score.',
  'This is a simulation, not a measured result.': 'Dit is een simulatie, geen gemeten resultaat.',
  Clear: 'Wissen',
  'Who are you?': 'Wie ben je?',
  'AI engineer, part-time': 'AI-engineer, parttime',
  'Two safety devices': 'Twee veiligheidsapparaten',
  '2021 to 2025': '2021 tot 2025',
  'Machine learning in Sweden, electronics in India.': 'Machine learning in Zweden, elektronica in India.',
  'M.Sc. Machine Learning': 'Master machine learning',
  'B.Tech. Electronics and Communication': 'B.Tech. elektronica en communicatie',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Signaalverwerking, embedded systemen en antennes. Organiseerde evenementen voor de IEEE-studentenafdeling.',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Ik help toekomstige internationale studenten het programma machine learning van KTH te leren kennen.',
  'Read my KTH profile': 'Lees mijn KTH-profiel',
  'Agents and LLMs': "Agents en LLM's",
  Languages: 'Talen',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 artikelen en hoofdstukken, waarvan acht als eerste auteur. 190 keer geciteerd.',
  'Raman Award, twice': 'Raman Award, twee keer',
  'For research and innovation at VIT': 'Voor onderzoek en innovatie bij VIT',
  'Full list on Google Scholar': 'Volledige lijst op Google Scholar',
  'Your name': 'Je naam',
  'Your email': 'Je e-mailadres',
  Message: 'Bericht',
  'Send message': 'Verstuur bericht',
  'Czech koruna, averaged over 4,500 accounts.': 'Tsjechische kroon, gemiddeld over 4.500 rekeningen.',
  '5 cards': '5 kaarten',
  'It works out which columns hold “gold” and “1996”.': 'Het zoekt uit in welke kolommen ‘gold’ en ‘1996’ staan.',
  Blocked: 'Geblokkeerd',
  'Only SELECT queries are allowed. This one never reached the database.':
    "Alleen SELECT-query's mogen. Deze heeft de database nooit bereikt.",
  '10% slower': '10% langzamer',
  '5% slower': '5% langzamer',
  '2% slower': '2% langzamer',
  '2% faster': '2% sneller',
  '5% faster': '5% sneller',
  '10% faster': '10% sneller',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Het is ontworpen om een val van hoogte op te merken en zelf de bescherming in werking te zetten. Geregistreerd ontwerp.',
  'Personal project': 'Eigen project',
  'Research intern': 'Onderzoeksstagiair',
  'Jun 2026 to now': 'juni 2026 tot nu',
  'Simulation engineer in a student rocket team': 'Simulatie-engineer in een studententeam voor raketten',
  'Sep 2025 to Jun 2026': 'september 2025 tot juni 2026',
  'First-author paper': 'Paper als eerste auteur',
  'Summer intern': 'Zomerstagiair',
  'Jun to Jul 2024': 'juni tot juli 2024',
  'Nov to Dec 2023': 'november tot december 2023',
  'Sep to Oct 2023': 'september tot oktober 2023',
  'Research assistant': 'Onderzoeksassistent',
  'Mar to Jun 2023': 'maart tot juni 2023',
  Approve: 'Goedkeuren',
  Block: 'Blokkeren',
  'It has never seen this crash': 'Deze crash heeft het nog nooit gezien',
  'Paused. May it fix this?': 'Gepauzeerd. Mag het dit repareren?',
  'Approve fix': 'Goedkeuren',
  Reject: 'Afwijzen',
  Fixing: 'Aan het repareren',
  'First bug fixed, second one found': 'Eerste fout opgelost, tweede gevonden',
  'Another new crash': 'Nog een nieuwe crash',
  'The script runs, and both fixes are saved': 'Het script werkt en beide oplossingen zijn bewaard',
  'Break it again': 'Maak het weer stuk',
  'It remembers this one': 'Deze herinnert het zich',
  'It remembers this one too': 'Deze herinnert het zich ook',
  'Fixed again, with no new LLM calls': 'Weer opgelost, zonder nieuwe LLM-aanroepen',
  'You said no, so it stops': 'Je zei nee, dus het stopt',
  Sending: 'Versturen',
  'Thank you, your message is on its way.': 'Bedankt, je bericht is onderweg.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Dat ging niet goed. Stuur me een bericht op LinkedIn.',
  Tools: 'Tools',
  Checker: 'Controle',
  'Second try': 'Tweede poging',
  'Several parts are off. Watch the errors grow.': 'Meerdere onderdelen staan uit. Zie de fouten toenemen.',
  'No tools: the agent answers without looking anything up.':
    'Zonder tools: de agent antwoordt zonder iets op te zoeken.',
  'No checker: wrong answers go straight through.': 'Zonder controle: foute antwoorden gaan er zo door.',
  'No second try: a caught mistake still goes out.': 'Zonder tweede poging: een gevonden fout gaat toch de deur uit.',
  'Everything is on, so most answers are right.': 'Alles staat aan, dus de meeste antwoorden zijn goed.',
  'So far in this demo': 'Tot nu toe in deze demo',
  'A scripted replay, not a live AI model.': 'Een vaste weergave, geen live AI-model.',
  'This installs a missing part. Nothing changes until you approve.':
    'Dit installeert een ontbrekend onderdeel. Er verandert niets tot jij het goedkeurt.',
  'That call does not exist. Nothing changes until you approve.':
    'Die aanroep bestaat niet. Er verandert niets tot jij het goedkeurt.',
  'How often is it right?': 'Hoe vaak klopt het?',
  'AI model (Claude Sonnet 5.6)': 'AI-model (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Simpele regels, geen AI',
  '56 of 65, 86%': '56 van 65, 86%',
  '24 of 65, 37%': '24 van 65, 37%',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Eén streepje is één testvraag. Met het AI-model weigerde het ook alle 5 vragen die de data niet kunnen beantwoorden. Dit is één run, van 24 december 2026, dus de echte score ligt waarschijnlijk tussen 76% en 93%. De controle hoefde daarbij geen query te blokkeren.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'De test vergelijkt echte resultaten met de verwachte. Het AI-model draaide als agent in deze pipeline, in plaats van via een directe API-aanroep, en kreeg geen voorbeelden te zien die te veel op een testvraag leken. De meeste missers hadden de juiste feiten in een andere vorm, zoals een extra kolom. Het standaardmodel Gemini heeft geen score.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'De score is mAP@0.5, een standaardmaat voor detectoren, van een gewoon YOLOv11s-model. De testplakken dekken drie van de vier soorten kanker en kunnen patiënten uit de trainingsdata bevatten. Het hybride model uit de paper, later opnieuw gebouwd, scoort lager: 75% op validatieplakken. Ze dekken twee van de vier kankersoorten.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Dit is Harshit. Hij studeert aan KTH en doet onderzoek bij Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot repareert Python-code die crasht, maar vraagt het eerst aan een mens.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Stel een vraag in het Engels, en Ask the Bank maakt er een databasevraag van die je kunt controleren.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Dit model voorspelt waar een auto heen rijdt. Zet de regels aan, en de voorspellingen blijven op de weg.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Dit model leek de dansen te kennen. Eigenlijk had het vooral geleerd hoe snel de muziek was.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Twee apparaten voor gevaarlijk werk: het ene stuurt metingen van gas, locatie en hartslag, het andere merkt een val op.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Dit gebeurt er in een agent. Zet een onderdeel uit en zie de score dalen.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Een vraag wordt in stappen verdeeld. Tools halen de feiten op, een model schrijft het antwoord, en een controle stuurt slechte antwoorden terug voor een tweede poging.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit studeert tot juni 2027 machine learning aan KTH. Daarvoor studeerde hij elektronica in India.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit heeft 16 papers en boekhoofdstukken en is van acht de eerste auteur.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Twee voorbeelden: LungMate, over longkanker, en een studie van quasikristallen in Optical Materials. De hele lijst staat op Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Schrijf Harshit hier. Hij antwoordt meestal binnen een dag.',
  'Dark mode it is.': 'Donkere modus staat aan.',
  'Light mode it is.': 'Lichte modus staat aan.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'De controle staat uit. Foute antwoorden komen erdoor, dus let op de score.',
  'The checker is on again.': 'De controle staat weer aan.',
  'The tools are off now. The model has to guess, so watch the score.':
    'De tools staan uit. Het model moet gokken, dus let op de score.',
  'The tools are on again.': 'De tools staan weer aan.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Ik heb zijn tools afgepakt. Het model moet nu gokken, dus let op de score.',
  'The music is 10% faster now. Look at the red line.': 'De muziek is nu 10% sneller. Kijk naar de rode lijn.',
  'The music is 10% slower now. Look at the red line.': 'De muziek is nu 10% langzamer. Kijk naar de rode lijn.',
  'With the rules, the guesses stay on the road.': 'Met de regels blijven de voorspellingen op de weg.',
  'Without rules, some guesses leave the road.': 'Zonder regels raken sommige voorspellingen van de weg.',
  'Approved. Now it repairs the script.': 'Goedgekeurd. Nu repareert het het script.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Het vraagt nog niets. Wacht een paar seconden en zeg het me nog eens.',
  'Here is the CV.': 'Hier is het cv.',
  'Here is LinkedIn.': 'Hier is LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Hier is GitHub, met de code van de projecten.',
  'Here is Google Scholar, with all his papers.': 'Hier is Google Scholar, met alle papers.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Kijk: het schrijft de query en een controle leest hem. Alleen een veilige query draait.',
  'I could not find that on this page. You can ask Harshit here.':
    'Dat kon ik op deze pagina niet vinden. Je kunt het Harshit hier vragen.',
  'Want to know more?': 'Meer weten?',
  'Stop the tour': 'Stop de rondleiding',
  'Show me around': 'Geef een rondleiding',
  'Show me LungMate': 'Laat LungMate zien',
  'Turn the checker off': 'Zet de controle uit',
  'Make the music faster': 'Maak de muziek sneller',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Ik doorzoek deze pagina en druk op de knoppen. Hier draait geen AI-model, en mijn stem is door een computer gemaakt.',
  'Ask, or say where to go': 'Vraag iets, of zeg waarheen',
  Go: 'Ga',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Ik ben de assistent van Harshit, de pijl op deze pagina. Ik doorzoek de pagina en druk voor je op de knoppen. In mij draait geen AI-model.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar is AI-engineer en masterstudent machine learning aan KTH in Stockholm. Hij bouwt AI-agents en test waar ze stukgaan.',
  'That is a question for Harshit himself. You can write to him here.':
    'Dat kun je het best aan Harshit zelf vragen. Je kunt hem hier schrijven.',
  'You can write to Harshit here. He usually replies within a day.':
    'Je kunt Harshit hier schrijven. Hij antwoordt meestal binnen een dag.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit woont in Stockholm en staat open voor verhuizen binnen heel Europa.',
  'That is not on this page. You can ask Harshit himself.':
    'Dat staat niet op deze pagina. Je kunt het aan Harshit zelf vragen.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Hij bouwt agents die vragen voordat ze iets doen, en test waar modellen stukgaan. De code van de meeste van zijn projecten is openbaar, dus je kunt het nakijken.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Begin met Ask the Bank. Daar zit een echte test achter: 56 van de 65 vragen goed, tegen 24 met simpele regels.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit verwacht in juni 2027 af te studeren aan KTH. Naast zijn studie doet hij onderzoek bij Karolinska Institutet.',
  'You are welcome!': 'Graag gedaan!',
  'Hello! Ask me about Harshit, or tell me where to go.':
    'Hallo! Vraag me iets over Harshit, of zeg waar je heen wilt.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Hoi! Ik ben de assistent van Harshit. Vraag me iets over hem, of zeg waar je heen wilt.',
  "Harshit's assistant": 'Assistent van Harshit',
  'LLM evaluation studies': "Onderzoek naar de evaluatie van LLM's",
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Betaalde deelnemer, voor Google DeepMind en Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Het team gebruikte droneopnames van één kruispunt in Aken, Duitsland. Ze maten of een route mogelijk is, niet hoe dicht hij bij de echte ligt.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    "Het heet flow matching. Elke stip begint op een willekeurige plek en een neuraal netwerk zegt steeds welke kant hij op moet, een beetje per keer. Bij auto's is het resultaat een route.",
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Ze gebruikten 698 fragmenten en geneste kruisvalidatie. Als controle rekten ze fragmenten uit en brachten die daarna weer terug. Dat kost maar ongeveer 11 punten, dus de daling komt vooral door het tempo.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Hier zie je hoe een vraag een antwoord wordt, en hoe Harshit controleert of de antwoorden kloppen. Zet een onderdeel uit en let op de score.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit won de Raman Award twee keer, voor onderzoek en innovatie aan VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Met teams aan VIT vroeg Harshit één patent aan en registreerde hij één ontwerp, allebei voor veiligheidsapparaten.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit deed als betaalde deelnemer mee aan onderzoek naar de evaluatie van taalmodellen, voor Google DeepMind en Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Harshits moedertalen zijn Engels en Hindi. Zijn Zweeds is op beginnersniveau, en hij leert door.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit studeert machine learning aan KTH in Stockholm. Hij verwacht in juni 2027 af te studeren.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit studeerde van 2021 tot 2025 elektronica en communicatie aan het Vellore Institute of Technology in India. Hij organiseerde ook evenementen voor de IEEE Student Chapter.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit is International Student Ambassador. Hij helpt toekomstige internationale studenten het machine-learningprogramma van KTH te leren kennen.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Vooral Python en SQL. Dit zijn de tools waar Harshit mee werkt.',
  'Ask me': 'Vraag mij',
  'Skip to the content': 'Naar de inhoud',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Op deze pagina staat geen e-mailadres, maar het formulier gaat direct naar Harshit. Hij antwoordt meestal binnen een dag.',
  Working: 'Bezig',
  Listening: 'Luistert',
  'Explain this part': 'Leg dit deel uit',
  Searching: 'Zoekt',
  Reading: 'Leest',
  Writing: 'Schrijft',
  'best of': 'beste van',
  passages: 'tekstfragmenten',
  'Jul to Dec 2026': 'juli t/m dec 2026',
  'Harshit builds AI agents, then tries to break them.': 'Harshit bouwt AI-agents en probeert ze te breken.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'De PatchPilot-demo op deze pagina is een vaste weergave, geen live AI-model.',
  Speaking: 'Spreekt',
  'Dark mode': 'Donkere modus',
  'Light mode': 'Lichte modus',
  'Who is Harshit?': 'Wie is Harshit?',
  'Why should we hire him?': 'Waarom zouden we hem aannemen?',
  'Can I hire him?': 'Kan ik hem aannemen?',
  'When can he start?': 'Wanneer kan hij beginnen?',
  'Does he need a visa?': 'Heeft hij een visum nodig?',
  'How can I contact him?': 'Hoe kan ik contact met hem opnemen?',
  'Where does he work?': 'Waar werkt hij?',
  'How much experience does he have?': 'Hoeveel ervaring heeft hij?',
  'Which programming languages does he use?': 'Welke programmeertalen gebruikt hij?',
  'Where did he study?': 'Waar heeft hij gestudeerd?',
  'Where does he live?': 'Waar woont hij?',
  'Which languages does he speak?': 'Welke talen spreekt hij?',
  'What is his best project?': 'Wat is zijn beste project?',
  'When does he graduate?': 'Wanneer studeert hij af?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Masterstudent machine learning aan KTH in Stockholm en onderzoeksstagiair bij Karolinska Institutet. Ik werkte parttime als AI-engineer bij Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'in machine learning of agentic systemen, vanaf de zomer van 2027, overal in Europa',
  'I train models, build agents, and measure where they go wrong.':
    'Ik train modellen, bouw agents en meet waar ze de fout in gaan.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Ik rond mijn master machine learning aan KTH in Stockholm af. Bij Karolinska Institutet train ik generatieve modellen die de piepkleine bewegingen van onze ogen nabootsen, omdat echte opnames zeldzaam zijn.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'In 2026 bouwde ik ook AI-agents bij Massive Dynamic Sweden die beveiligingsbeleid opstellen en nakijken, en een mens keurt elke wijziging goed. In mijn eigen projecten repareert een agent code, en een ander systeem beantwoordt vragen vanuit een database met een miljoen rijen.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Daarvoor werkte ik aan beeldanalyse van kanker bij het Tata Memorial Hospital, en aan antennes en radar bij de Indiase instituten voor ruimtevaart en defensieonderzoek. Daar werkte ik met weefselcoupes en antennesimulaties.',
  'Looking for a full-time role from summer 2027': 'Op zoek naar een fulltime baan vanaf de zomer van 2027',
  'Agentic systems engineer': 'Engineer agentic systemen',
  'In Stockholm or anywhere in Europe.': 'In Stockholm of ergens anders in Europa.',
  Publications: 'Publicaties',
  '190 citations, first author on eight': '190 citaties, bij acht eerste auteur',
  Inventions: 'Uitvindingen',
  '1 design patent registered, 1 patent filed': '1 ontwerp geregistreerd, 1 patent aangevraagd',
  Roles: 'Functies',
  'Research, industry and a rocket team, in Sweden and India':
    'Onderzoek, bedrijfsleven en een raketteam, in Zweden en India',
  'Studying now': 'Studeert nu',
  'Aug 2025': 'aug 2025',
  done: 'voltooid',
  'Jun 2027': 'juni 2027',
  Completed: 'Afgerond',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. elektronica en communicatietechniek',
  'Active now': 'Nu actief',
  'What it was about, how I did it, and what came out. Newest first.':
    'Waar het over ging, hoe ik het aanpakte en wat eruit kwam. Nieuwste eerst.',
  'Next: your team?': 'Volgende: jullie team?',
  'Full-time from summer 2027.': 'Fulltime vanaf de zomer van 2027.',
  'Working there now': 'Werkt daar nu',
  What: 'Wat',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Onze ogen maken piepkleine bewegingen, ook als we naar één punt kijken. Goede opnames zijn zeldzaam, dus er is te weinig data om modellen te trainen.',
  How: 'Hoe',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Training van een state-space-model met flow matching in PyTorch, op echte eyetracking-opnames. Vergeleek het met twee andere soorten generatieve modellen: diffusie en GAN.',
  Outcome: 'Resultaat',
  'In progress': 'Loopt nog',
  'The work is still in progress, so there are no results to show yet.':
    'Het werk loopt nog, dus er zijn nog geen resultaten om te laten zien.',
  'What it was about, and how': 'Waar het over ging, en hoe',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Beveiligingsbeleid werd met de hand gemaakt, stap voor stap. Bouwde met een klein team de AI voor twee cybersecurityproducten: O-⁠LISTIC en KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: Python-agents met LangGraph die vragen stellen en daarna een beleid schrijven, bewerken en nakijken. KIOKU, een trainingsplatform: AI die trainingsmodules samenstelt en de oefeningen kiest die een team het meest nodig heeft.',
  'cybersecurity products': 'cybersecurityproducten',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'De agents vragen, schrijven, bewerken en kijken na, en een mens keurt elke wijziging goed. De KIOKU-functies zijn in het product opgenomen.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Vluchtsoftware moet getest zijn voordat ze vliegt, maar niemand kan voor elke test een raket lanceren.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Werkte aan Freyja, een hardware-in-the-loop-simulator: echte elektronica draait in real time tegen gesimuleerde raketonderdelen. Werkte ook aan de tests en de systeemvalidatie.',
  'Real time': 'Realtime',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'Het team kan zijn embedded vluchtsoftware op de grond testen en valideren.',
  'India’s defence research organisation': 'De Indiase organisatie voor defensieonderzoek',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Een phased-array-radar stuurt zijn bundel met honderden kleine antennes. Wat gebeurt er als een paar daarvan uitvallen?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Modelleerde een antennereeks van 8 × 60 in MATLAB met een interface die live bijwerkt, en analyseerde hoe de radar zwakker wordt.',
  'antennas in the model': 'antennes in het model',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Een tool die het effect meteen laat zien, en een analyse die helpt een radar te ontwerpen die tegen storingen kan.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Artsen bestuderen celkernen in weefsel om een tumor te beoordelen. Welk model omlijnt ze het best?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Vergeleek U-Net met YOLOv8 op 37 weefselcoupes van zeven organen. Gebruikte Grad-CAM en SHAP om artsen te laten zien waar de modellen naar kijken.',
  'recall: how much of the nuclei U-Net found': 'recall: het deel van de celkernen dat U-Net vond',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net tekende de strakkere omlijningen, met 0,82 recall en 0,63 IoU (hoe goed de omlijningen overlappen). YOLOv8 had ongeveer 24% minder tijd nodig bij een vergelijkbare precisie.',
  'India’s space agency': 'De Indiase ruimtevaartorganisatie',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Reddingssatellieten vangen noodsignalen op. Die signalen zijn heel zwak als ze de grond bereiken.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Optimaliseerde een gesimuleerde antennereeks van 16 × 16 in Ansys HFSS en stuurde de bundel met twee methoden, MVDR en LCMV.',
  'antennas in the simulation': 'antennes in de simulatie',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Een signaal dat duidelijker boven de ruis uitkomt: in de simulatie meer dan 20% beter.',
  'Which TV adverts move people, and how much?': 'Welke tv-reclames raken mensen, en hoe sterk?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Bouwde een Python-pipeline die enquêtedata opschoont en sentimentanalyse uitvoert op de antwoorden over meer dan 200 reclames.',
  'survey answers': 'enquêteantwoorden',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Hoe sterk mensen zeiden dat elke reclame hen raakte, op meer dan tien schalen voor overtuigingskracht.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'De afbeeldingen laten zien waar elke baan over ging. Het zijn geen data of resultaten uit dat werk.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Zes problemen, en wat ik bouwde om ze op te lossen. Kies er een en probeer het.',
  'The problem': 'Het probleem',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Het antwoord staat in de database, maar alleen wie SQL kent, krijgt het eruit.',
  'What I built': 'Wat ik bouwde',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Je stelt je vraag in gewoon Engels. Het schrijft de SQL voor een bankdatabase met een miljoen rijen, controleert die en laat hem aan je zien.',
  'The result': 'Het resultaat',
  '56 of 65': '56 van de 65',
  'test questions right. Simple rules got 24.': 'testvragen goed. Simpele regels haalden er 24.',
  'Pick a question and watch the answer being built.': 'Kies een vraag en zie hoe het antwoord wordt opgebouwd.',
  'A script crashes, and somebody has to stop and find out why.':
    'Een script crasht, en iemand moet stoppen om uit te zoeken waarom.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Een agent die de crash leest, elke oplossing onthoudt die werkte en een nieuwe schrijft als dat nodig is.',
  '0 LLM calls': '0 LLM-aanroepen',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'voor een fout die het al eerder heeft opgelost. LLM betekent groot taalmodel. Getoond op één voorbeeldscript, en er verandert niets tot jij het goedkeurt.',
  'Watch it find the bug, then press Approve fix.': 'Kijk hoe het de fout vindt en druk dan op Goedkeuren.',
  'This dance classifier had mostly learned the tempo': 'Dit dansmodel had vooral het tempo geleerd',
  'KTH group project': 'Groepsproject aan KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Een model herkent stijldansen aan het geluid. Kent het de dans, of alleen de snelheid?',
  'What we built': 'Wat we bouwden',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Een test die dezelfde muziek iets sneller of langzamer afspeelt, op dezelfde toonhoogte.',
  '82% to 18%': 'Van 82% naar 18%',
  'is how far the score falls when the music plays 10% faster.':
    'zo ver zakt de score als de muziek 10% sneller speelt.',
  'Drag the tempo and watch the red number.': 'Sleep het tempo en let op het rode getal.',
  'Car paths that stay on the road': 'Autoroutes die op de weg blijven',
  'A model that guesses where cars go next often drives them off the road.':
    "Een model dat voorspelt waar auto's heen gaan, stuurt ze vaak de weg af.",
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Een generatief model dat tijdens het voorspellen wordt bijgestuurd door simpele grenzen: waar de weg is en wat een auto kan.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'van de routes blijft binnen de grenzen van weg, snelheid en versnelling. Zonder die grenzen was het 72%.',
  'Switch the rules on and watch the red paths disappear.': 'Zet de regels aan en zie de rode routes verdwijnen.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'Een CT-scan heeft honderden plakken, en een kleine tumor zie je makkelijk over het hoofd.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Een desktoptool die de tumor in een plak markeert en een ruwe grootte geeft.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'detectiescore op testplakken. Sommige testpatiënten zitten mogelijk ook in de trainingsdata. Het project werd mijn paper als eerste auteur op IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Gebouwd op 6.789 gelabelde plakken. De grootte is ruw, geen medische meting.',
  'Where would you look for the tumour? Click on the scan.': 'Waar zou jij de tumor zoeken? Klik op de scan.',
  'You first, then the model.': 'Eerst jij, dan het model.',
  'How sure it is': 'Hoe zeker het is',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Echte scans uit een openbare verzameling, met de antwoorden van de hybride versie. Die heeft er tijdens de training mogelijk een paar gezien. Geen medisch hulpmiddel.',
  'Team project at VIT': 'Teamproject aan VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Als iemand in zijn eentje gewond raakt op een gevaarlijke werkplek, kan hulp te laat komen.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Een draagbare sensor die metingen van gas, locatie en hartslag verstuurt, en het ontwerp van een apparaat dat een val opmerkt en reageert.',
  '1 patent filed': '1 patent aangevraagd',
  'and one design patent registered, with teams at VIT.': 'en één ontwerp geregistreerd, in teams aan VIT.',
  'Switch between the two devices.': 'Wissel tussen de twee apparaten.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Een simpele tekening van het idee. Meer over beide apparaten staat onder Onderzoek.',
  'Next project:': 'Volgende project:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Kies een vaardigheid om te zien waar ik die heb gebruikt. Elk klein streepje is één plek.',
  'Human approval': 'Menselijke goedkeuring',
  'Vector search': 'Zoeken met vectoren',
  Evaluation: 'Evaluatie',
  'State-space models': 'State-space-modellen',
  Diffusion: 'Diffusie',
  'Embedded systems': 'Embedded systemen',
  'Signal processing': 'Signaalverwerking',
  'Used here': 'Hier gebruikt',
  English: 'Engels',
  Native: 'Moedertaal',
  Swedish: 'Zweeds',
  'Beginner, learning now': 'Beginner, leert nu',
  citations: 'citaties',
  'Co-author': 'Medeauteur',
  'First author': 'Eerste auteur',
  'Design patent registered': 'Geregistreerd ontwerp',
  'Fall protection device': 'Valbeveiligingsapparaat',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Een kast onder elk balkon. Een camera merkt een vallende persoon op, en een kast lager schiet een sterk net uit. Ik werkte aan het model dat de val ziet.',
  'Design number': 'Ontwerpnummer',
  Registered: 'Geregistreerd',
  '28 October 2024': '28 oktober 2024',
  Office: 'Instantie',
  'The Patent Office, India': 'Het Indiase octrooibureau',
  'See the certificate': 'Bekijk het certificaat',
  'Patent filed': 'Patent aangevraagd',
  'Safety helmet and wearable': 'Veiligheidshelm en draagbare sensor',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Meet gas, locatie en hartslag op gevaarlijke werkplekken en verstuurt de metingen via langeafstandsradio.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Zoek je in 2027 iemand voor machine learning of agentic systemen? Schrijf me.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Machine learning, agentic systemen, toegepast onderzoek: vertel me over de baan. Ik antwoord meestal binnen een dag.',
  'The model reads the scan.': 'Het model leest de scan.',
  'The model marks another area.': 'Het model markeert een ander gebied.',
  Adenocarcinoma: 'Adenocarcinoom',
  'Small cell carcinoma': 'Kleincellig carcinoom',
  'Large cell carcinoma': 'Grootcellig carcinoom',
  'Squamous cell carcinoma': 'Plaveiselcelcarcinoom',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Ja, graag! Harshit zoekt vanaf de zomer van 2027 een fulltime baan in machine learning of agentic systemen. Je kunt hem hier schrijven.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit zoekt vanaf de zomer van 2027 een fulltime baan in machine learning of agentic systemen, in Stockholm of ergens anders in Europa.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit is onderzoeksstagiair bij Karolinska Institutet in Stockholm. Tot december 2026 was hij ook parttime AI-engineer bij Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit rondt zijn master in juni 2027 af. Sinds juni 2026 is hij onderzoeksstagiair bij Karolinska, van juli tot en met december 2026 werkte hij parttime als AI-engineer, en daarvoor liep hij drie korte stages.',
  'What kind of job is he looking for?': 'Wat voor baan zoekt hij?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'Bij Massive Dynamic Sweden bouwde Harshit met een klein team de AI voor twee echte cybersecurityproducten. Vraag hem hoe ver elk daarvan is gekomen.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate vindt longtumoren in CT-scans. Klik waar jij zou kijken en zie dan wat het model markeert.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Dit zijn zijn banen en stages. Een groen lampje betekent dat hij er nog werkt, een rood dat het is afgerond.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Elke lijn loopt van een vaardigheid naar de plek waar Harshit die heeft gebruikt. Kies er een en kijk.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    "Het valbeveiligingsapparaat is een geregistreerd ontwerp bij het Indiase octrooibureau. Camera's merken een vallende persoon op en er schiet een net uit. Harshit werkte aan het model dat de val ziet.",
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    "Harshit heeft één ontwerp geregistreerd en één patent aangevraagd. Het valbeveiligingsapparaat is een geregistreerd ontwerp bij het Indiase octrooibureau. Camera's merken een vallende persoon op en er schiet een net uit. Harshit werkte aan het model dat de val ziet.",
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Voor agents gebruikt Harshit LangGraph, tool calling, RAG met hybride zoeken, text-to-SQL, guardrails en evaluatie.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Voor machine learning gebruikt Harshit PyTorch, flow matching, state-space-modellen, diffusie, transformers, computer vision, Grad-CAM en SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Voor engineering gebruikt Harshit Python, SQL, FastAPI, PostgreSQL, Docker, MLflow en MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit traint modellen, bouwt agents en meet waar ze de fout in gaan.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit rondt zijn master machine learning aan KTH in Stockholm af. Bij Karolinska Institutet traint hij generatieve modellen die de piepkleine bewegingen van onze ogen nabootsen, omdat echte opnames zeldzaam zijn.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'In 2026 bouwde Harshit ook AI-agents bij Massive Dynamic Sweden die beveiligingsbeleid opstellen en nakijken, en een mens keurt elke wijziging goed. In zijn eigen projecten repareert een agent code, en een ander systeem beantwoordt vragen vanuit een database met een miljoen rijen.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Daarvoor werkte Harshit aan beeldanalyse van kanker bij het Tata Memorial Hospital, en aan antennes en radar bij de Indiase instituten voor ruimtevaart en defensieonderzoek. Daar werkte hij met weefselcoupes en antennesimulaties.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit heeft 16 papers en boekhoofdstukken en is van acht de eerste auteur. Ze zijn 190 keer geciteerd.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit heeft zeven functies gehad in onderzoek, bedrijfsleven en een studententeam voor raketten, in Zweden en India.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Voor de veiligheidshelm met draagbare sensor is patent aangevraagd. Hij meet gas, locatie en hartslag op gevaarlijke werkplekken en verstuurt de metingen via langeafstandsradio.',
  '43,808.94': '43.808,94',
  'You and the model agree.': 'Jij en het model zijn het eens.',
  'The model marks this area.': 'Het model markeert dit gebied.',
  Location: 'Locatie',
  Pulse: 'Hartslag',
  'The camera on the 4th floor sees somebody fall.': 'De camera op verdieping 4 ziet iemand vallen.',
  'A signal runs down to the 2nd floor.': 'Een signaal loopt naar beneden, naar verdieping 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Daar schuift de kast twee telescopische stangen uit en opent een net.',
  'The net catches the person.': 'Het net vangt de persoon op.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Ze beantwoorden vragen op basis van je data, stellen documenten op en repareren code. Er verandert niets voordat een mens het goedkeurt.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Zijn agents beantwoorden vragen op basis van data, stellen documenten op en repareren code. Er verandert niets voordat een mens het goedkeurt.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Dit ziet de camera in de kast. Het model bekijkt elk beeld, negeert de vogel, vindt de persoon en stelt vast dat die valt. Dan gaat het net open. Harshit werkte aan dit model.',
  'What the camera sees': 'Wat de camera ziet',
  'Look at the whole picture once': 'Bekijk het hele beeld één keer',
  'Find the person, ignore the bird': 'Vind de persoon, negeer de vogel',
  'It is a fall: open the net': 'De persoon valt: open het net',
  'A simulation. The design uses a YOLO model.': 'Een simulatie. Het ontwerp gebruikt een YOLO-model.',
  'Finding this weak spot was the goal.': 'Het doel was juist om dit zwakke punt te vinden.',
  '5,000+': '5.000+',
  0.82: '0,82',
  '99.9%': '99,9%',
  Citations: 'Citaties',
  'Papers and chapters': 'Papers en hoofdstukken',
  'h-index': 'h-index',
  'i10-index': 'i10-index',
  'Every dot is one citation: another paper that refers to my work.':
    'Elke stip is één citatie: een andere paper die naar mijn werk verwijst.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Elke cirkel is een paper of een boekhoofdstuk. Hoe groter, hoe vaker geciteerd.',
  'I am the first author of these eight.': 'Van deze acht ben ik de eerste auteur.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Zes papers hebben elk minstens zes citaties. Dat geeft een h-index van 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Vijf papers hebben elk minstens tien citaties. Dat geeft een i10-index van 5.',
  'By topic': 'Op onderwerp',
  'By year': 'Op jaar',
  'Medical imaging': 'Medische beeldvorming',
  'Internet of Things': 'Internet of Things',
  'Materials and electronics': 'Materialen en elektronica',
  'Book chapter': 'Boekhoofdstuk',
  Preprint: 'Preprint',
  'Show all 17': 'Alle 17 tonen',
  'Show fewer': 'Minder tonen',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Elke stip is één citatie. Harshits h-index is 6: zes papers hebben elk minstens zes citaties. Zijn i10-index is 5.',
  'Done. The page speaks your language now.': 'Klaar. De pagina spreekt nu jouw taal.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit studeert sinds augustus 2025 aan KTH. Daarvoor studeerde hij van 2021 tot 2025 aan VIT in India.',
};

export const drawnWords = {
  question: 'Vragen',
  plan: 'Plan',
  search: 'Zoek',
  code: 'Code',
  data: 'Data',
  model: 'Model',
  check: 'Controle',
  answer: 'Antwoord',
  board: 'Gesimuleerde score',
  retry: 'Opnieuw',
};

export const phrases = { show: ['laat me zien', 'laat', 'toon', 'ga naar', 'open', 'zien'], stop: ['stop', 'stoppen'] };
