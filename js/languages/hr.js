// Croatian. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Jezik',
  'Hire me': 'Zaposlite me',
  About: 'O meni',
  Projects: 'Projekti',
  Agents: 'Agenti',
  Experience: 'Iskustvo',
  Education: 'Obrazovanje',
  Skills: 'Vještine',
  Research: 'Istraživanje',
  'I build AI agents, then try to break them.': 'Izrađujem AI agente, a zatim ih pokušavam slomiti.',
  'Looking for a full-time role': 'Tražim posao na puno radno vrijeme',
  'from summer 2027, anywhere in Europe': 'od ljeta 2027., bilo gdje u Europi',
  'Machine learning engineer': 'Inženjer strojnog učenja',
  'AI engineer': 'AI inženjer',
  'LLM agents and evaluation': 'LLM agenti i evaluacija',
  'Generative models': 'Generativni modeli',
  'Computer vision': 'Računalni vid',
  'Download CV': 'Životopis (engleski)',
  'About me': 'O meni',
  'Looking for': 'Tražim',
  Studying: 'Studij',
  Now: 'Trenutačno',
  Contact: 'Kontakt',
  'Write to me': 'Pišite mi',
  or: 'ili',
  'Repairs code': 'Popravlja kod',
  'English to SQL': 'S engleskog u SQL',
  'Car paths': 'Putanje auta',
  'Guesses car routes': 'Predviđa vožnju',
  'Dance or tempo': 'Ples ili tempo',
  'Tests a music model': 'Testira glazbeni model',
  'Finds tumours': 'Pronalazi tumore',
  'Safety devices': 'Sigurnosni uređaji',
  'Gas and falls': 'Plin i padovi',
  'PatchPilot repairs crashing Python code': 'PatchPilot popravlja Python kod koji se ruši',
  'LLM calls': 'poziva LLM-a',
  'fixes remembered': 'zapamćenih rješenja',
  'How it works': 'Kako radi',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'Automat stanja u LangGraphu koji zastaje prije svake promjene. Svaki traceback pretvara se u vektor i traži u pgvectoru. Ako je sličnost veća od 0,90, ponovno se koristi spremljeno rješenje, bez poziva LLM-a. U suprotnom Gemini napiše zakrpu, skripta se ponovno pokrene, a rješenje se spremi kad izvorna greška nestane. MLflow bilježi svaki prompt, broj tokena i trajanje svakog koraka.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Još nema ni sandbox ni vremensko ograničenje, stoga mu dajte samo kod kojem vjerujete. „Popravljeno” znači da je prva greška nestala, a ne da prolaze svi testovi. Ovaj demo prati primjer skripte iz repozitorija, u koju su namjerno ubačene dvije greške.',
  'See PatchPilot on GitHub': 'Pogledajte PatchPilot na GitHubu',
  Run: 'Pokreni',
  Think: 'Razmišljanje',
  'Ask you': 'Pita Vas',
  Fix: 'Popravak',
  'The script crashed': 'Skripta se srušila',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank odgovara na pitanja uz SQL koji možete provjeriti',
  'What is the average account balance?': 'Koliko je prosječno stanje računa?',
  'How many loans defaulted?': 'Koliko kredita nije otplaćeno?',
  'How many gold cards were issued in 1996?': 'Koliko je zlatnih kartica izdano 1996.?',
  'Delete all the loans (DELETE FROM loan)': 'Izbriši sve kredite (DELETE FROM loan)',
  Find: 'Pronađi',
  Write: 'Napiši',
  Check: 'Provjeri',
  '76 loans': '76 kredita',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 kredit završio je neplaćen, a 45 ih još traje, ali s dugom. Uz svaki odgovor dolazi i upit, pa ga svatko može provjeriti.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Jedna točka predstavlja jedan redak, a koje točke svijetle, izmišljeno je. Prva tri odgovora spremljena su iz verzije temeljene na pravilima. Posljednji pokazuje kako provjera odbija naredbu DELETE. Ovdje ne radi nijedan AI model uživo.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 i pretraživanje po embeddingima zajedno biraju prave tablice. U testu u nastavku umjesto embeddinga korištena je jednostavnija usporedba teksta. Model piše SQL na temelju pet dohvaćenih primjera. Parser ga pretvara u sintaksno stablo i nameće točno jedan SELECT, popis dopuštenih tablica i ograničenje broja redaka. Neuspjeli upit vraća se s točnom porukom o grešci, za najviše dva popravka.',
  'See the code and test questions': 'Pogledajte kod i testna pitanja',
  'No rules': 'Bez pravila',
  'With rules': 'S pravilima',
  'How we tested it': 'Kako smo testirali',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Koristili smo snimke dronom jednog križanja u Aachenu u Njemačkoj, iz skupa podataka inD (Bock et al., 2020). Mjerili smo je li putanja moguća, a ne koliko je blizu stvarnoj. Usporedili smo tri načina dodavanja pravila. Onaj koji je bio najbolji na jednostavnom testnom obliku učinio je predviđenu vožnju pet puta trzavijom, pa jednostavan test nije bio dovoljan. I pravila imaju cijenu: putanje se razlikuju oko 11 % manje i imaju manje skretanja.',
  'See our KTH group study': 'Pogledajte našu grupnu studiju na KTH-u',
  of: 'od',
  'guesses stay on this road.': 'predviđanja ostaje na ovoj cesti.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Bijele putanje ostaju na cesti, crvene je napuštaju, a žuta pokazuje kamo auto ide. Ovo je crtež s izmišljenim prometom, a ne model ni njegovi podaci.',
  'The method: random dots become a shape': 'Metoda: nasumične točke postaju oblik',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Zove se flow matching. Svaka točka kreće s nasumičnog mjesta, a neuronska mreža joj malo po malo govori kamo da se pomakne. Kod automobila rezultat je putanja. Ovdje je to prsten, jednostavan oblik koji smo prvo testirali.',
  'Random noise': 'Nasumični šum',
  'Neural network': 'Neuronska mreža',
  'New data': 'Novi podaci',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 isječaka, 30 značajki boje zvuka i 20 značajki ritma, slučajna šuma i SVM, ugniježđena peterostruka unakrsna validacija. Prikazane su macro-F1 vrijednosti za slučajnu šumu. Kao kontrolu isječke smo rastegnuli pa ih vratili na izvornu duljinu. To košta samo oko 11 bodova, pa većina pada dolazi od tempa, a ne od obrade.',
  'Read the study on GitHub': 'Pročitajte studiju na GitHubu',
  'Rhythm model': 'Model ritma',
  'Timbre model': 'Model boje zvuka',
  'Tempo alone': 'Samo tempo',
  'Tempo change': 'Promjena tempa',
  'Original tempo': 'Izvorni tempo',
  'Pure guessing would score 12.5%.': 'Čisto pogađanje dalo bi 12,5 %.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Plesači prate Vaš tempo. Žuta svjetla zadržavaju izvorni ritam.',
  'LungMate finds lung tumours in CT scans': 'LungMate pronalazi tumore pluća na CT snimkama',
  'on test slices': 'na testnim presjecima',
  'on validation slices': 'na validacijskim presjecima',
  'See LungMate on GitHub': 'Pogledajte LungMate na GitHubu',
  'Two safety devices for dangerous work': 'Dva sigurnosna uređaja za opasne poslove',
  'Safety wearable': 'Nosivi senzor',
  'Fall protection': 'Zaštita od pada',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Šalje razine plina, lokaciju i puls s opasnih lokacija radijskom vezom velikog dometa. Prijavljen patent.',
  'See the fall detector design': 'Pogledajte dizajn detektora pada',
  'Inside an agent': 'Unutar agenta',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Kako od pitanja nastaje odgovor i kako provjeravam jesu li odgovori točni. Isključite neki dio i pratite rezultat.',
  'This is a simulation, not a measured result.': 'Ovo je simulacija, a ne izmjereni rezultat.',
  Clear: 'Očistite',
  'Who are you?': 'Tko ste Vi?',
  'AI engineer, part-time': 'AI inženjer, nepuno radno vrijeme',
  'Two safety devices': 'Dva sigurnosna uređaja',
  '2021 to 2025': '2021. – 2025.',
  'Machine learning in Sweden, electronics in India.': 'Strojno učenje u Švedskoj, elektronika u Indiji.',
  'M.Sc. Machine Learning': 'M.Sc. strojno učenje',
  'B.Tech. Electronics and Communication': 'B.Tech. elektronika i komunikacije',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), Indija',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Obrada signala, ugradbeni sustavi i antene. Organizirao sam događaje za studentski ogranak udruge IEEE.',
  'International Student Ambassador': 'Međunarodni studentski ambasador',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Pomažem budućim međunarodnim studentima da upoznaju KTH-ov studij strojnog učenja.',
  'Read my KTH profile': 'Pročitajte moj profil na KTH-u',
  'Agents and LLMs': 'Agenti i LLM-ovi',
  'Machine learning': 'Strojno učenje',
  Engineering: 'Inženjerstvo',
  Languages: 'Jezici',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 radova i poglavlja u knjigama, na osam kao prvi autor. Citirani 190 puta.',
  'Raman Award, twice': 'Nagrada Raman Award, dvaput',
  'For research and innovation at VIT': 'Za istraživanje i inovacije na VIT-u',
  'Full list on Google Scholar': 'Cijeli popis na Google Scholaru',
  'Your name': 'Vaše ime',
  'Your email': 'Vaša e-adresa',
  Message: 'Poruka',
  'Send message': 'Pošaljite poruku',
  'Czech koruna, averaged over 4,500 accounts.': 'Češke krune, prosjek za 4500 računa.',
  '5 cards': '5 kartica',
  'It works out which columns hold “gold” and “1996”.': 'Utvrđuje koji stupci sadrže „gold” i „1996”.',
  Blocked: 'Blokirano',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Dopušteni su samo SELECT upiti. Ovaj nikada nije stigao do baze.',
  '10% slower': '10 % sporije',
  '5% slower': '5 % sporije',
  '2% slower': '2 % sporije',
  '2% faster': '2 % brže',
  '5% faster': '5 % brže',
  '10% faster': '10 % brže',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Zamišljen je da prepozna pad s visine i sam aktivira zaštitu. Registriran dizajn.',
  'Personal project': 'Vlastiti projekt',
  'Research intern': 'Istraživački praktikant',
  'Jun 2026 to now': 'Od lipnja 2026. do danas',
  'Simulation engineer in a student rocket team': 'Inženjer za simulacije u studentskom raketnom timu',
  'Sep 2025 to Jun 2026': 'Od rujna 2025. do lipnja 2026.',
  'First-author paper': 'Rad kao prvi autor',
  'Summer intern': 'Ljetni praktikant',
  'Jun to Jul 2024': 'Lipanj – srpanj 2024.',
  'Nov to Dec 2023': 'Studeni – prosinac 2023.',
  'Sep to Oct 2023': 'Rujan – listopad 2023.',
  'Research assistant': 'Istraživački asistent',
  'Mar to Jun 2023': 'Ožujak – lipanj 2023.',
  India: 'Indija',
  Approve: 'Odobrite',
  Block: 'Blokirajte',
  'It has never seen this crash': 'Ovu grešku još nije vidio',
  'Paused. May it fix this?': 'Pauzirano. Smije li ovo popraviti?',
  'Approve fix': 'Odobrite',
  Reject: 'Odbijte',
  Fixing: 'Popravljanje',
  'First bug fixed, second one found': 'Prva greška popravljena, pronađena druga',
  'Another new crash': 'Još jedna nova greška',
  'The script runs, and both fixes are saved': 'Skripta radi, oba su popravka spremljena',
  'Break it again': 'Ponovno je pokvarite',
  'It remembers this one': 'Ovu pamti',
  'It remembers this one too': 'Pamti i ovu',
  'Fixed again, with no new LLM calls': 'Opet popravljeno, bez novih poziva LLM-a',
  'You said no, so it stops': 'Odbili ste, pa staje',
  Sending: 'Slanje',
  'Thank you, your message is on its way.': 'Hvala, Vaša je poruka na putu.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Slanje nije uspjelo. Pišite mi radije na LinkedInu.',
  Tools: 'Alati',
  Checker: 'Provjera',
  'Second try': 'Drugi pokušaj',
  'Several parts are off. Watch the errors grow.': 'Isključeno je nekoliko dijelova. Pratite kako broj grešaka raste.',
  'No tools: the agent answers without looking anything up.': 'Bez alata: agent odgovara, a da ništa ne potraži.',
  'No checker: wrong answers go straight through.': 'Bez provjere: pogrešni odgovori prolaze izravno.',
  'No second try: a caught mistake still goes out.': 'Bez drugog pokušaja: i uočena greška ide dalje.',
  'Everything is on, so most answers are right.': 'Sve je uključeno, pa je većina odgovora točna.',
  'So far in this demo': 'Dosad u ovom demu',
  'A scripted replay, not a live AI model.': 'Unaprijed pripremljen prikaz, a ne AI model uživo.',
  'This installs a missing part. Nothing changes until you approve.':
    'Ovo instalira paket koji nedostaje. Ništa se ne mijenja dok ne odobrite.',
  'That call does not exist. Nothing changes until you approve.':
    'Taj poziv ne postoji. Ništa se ne mijenja dok ne odobrite.',
  'How often is it right?': 'Koliko često odgovori točno?',
  'Simple rules, no AI': 'Jednostavna pravila, bez AI-ja',
  '56 of 65, 86%': '56 od 65, 86 %',
  '24 of 65, 37%': '24 od 65, 37 %',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Jedna crtica je jedno testno pitanje. S AI modelom sustav je također odbio svih 5 pitanja na koja se iz podataka ne može odgovoriti. Ovo je jedno pokretanje, od 24. prosinca 2026., pa je stvarni rezultat vjerojatno između 76 % i 93 %. U ovom testu provjera nije morala blokirati nijedan upit.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Test uspoređuje stvarne rezultate s očekivanima. AI model radio je kao agent unutar ovog sustava, umjesto izravnog poziva API-ja, i nije mogao vidjeti primjere preslične testnom pitanju. Većina promašaja imala je točne činjenice u drugom obliku, primjerice s dodatnim stupcem. Zadani model, Gemini, nije ocijenjen.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Rezultat je mAP@0.5, standardna mjera za detektore, običnog modela YOLOv11s. Testni presjeci obuhvaćaju tri od četiri vrste raka i možda uključuju pacijente iz podataka za treniranje. Hibridni model iz rada, naknadno ponovno izrađen, postiže manje: 75 % na validacijskim presjecima. Pokrivaju dvije od četiri vrste raka.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Ovo je Harshit. Studira na KTH-u i bavi se istraživanjem na institutu Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot popravlja Python kod koji se ruši, ali pita čovjeka prije nego što išta promijeni.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Postavite pitanje na engleskom, a Ask the Bank pretvorit će ga u upit za bazu podataka koji možete provjeriti.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Ovaj model predviđa kamo će auto krenuti. Uključite pravila i predviđanja ostaju na cesti.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Činilo se da ovaj model poznaje plesove. Zapravo je uglavnom naučio koliko je glazba brza.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Dva uređaja za opasne poslove: jedan šalje podatke o plinu, lokaciji i pulsu, a drugi prepoznaje pad.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Evo što se događa unutar agenta. Isključite neki dio i gledajte kako rezultat pada.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Pitanje se dijeli na korake. Alati dohvaćaju činjenice, model piše odgovor, a provjera vraća loše odgovore na drugi pokušaj.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit studira strojno učenje na KTH-u do lipnja 2027. Prije toga studirao je elektroniku u Indiji.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit ima 16 radova i poglavlja u knjigama, a na osam je prvi autor.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Dva primjera: LungMate, o raku pluća, i studija o kvazikristalima u časopisu Optical Materials. Cijeli je popis na Google Scholaru.',
  'Write to Harshit here. He usually replies within a day.':
    'Ovdje možete pisati Harshitu. Obično odgovara u roku od jednog dana.',
  'Dark mode it is.': 'Uključen je tamni način.',
  'Light mode it is.': 'Uključen je svijetli način.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Provjera je sada isključena. Pogrešni odgovori prolaze, pa pratite rezultat.',
  'The checker is on again.': 'Provjera je ponovno uključena.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Alati su sada isključeni. Model mora pogađati, pa pratite rezultat.',
  'The tools are on again.': 'Alati su ponovno uključeni.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Oduzeo sam mu alate. Model sada mora pogađati, pa pratite rezultat.',
  'The music is 10% faster now. Look at the red line.': 'Glazba je sada 10 % brža. Pogledajte crvenu liniju.',
  'The music is 10% slower now. Look at the red line.': 'Glazba je sada 10 % sporija. Pogledajte crvenu liniju.',
  'With the rules, the guesses stay on the road.': 'S pravilima predviđanja ostaju na cesti.',
  'Without rules, some guesses leave the road.': 'Bez pravila neka predviđanja napuštaju cestu.',
  'Approved. Now it repairs the script.': 'Odobreno. Sada popravlja skriptu.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Još ne pita. Pričekajte nekoliko sekundi pa mi ponovno recite.',
  'Here is the CV.': 'Evo životopisa.',
  'Here is LinkedIn.': 'Evo LinkedIna.',
  'Here is GitHub, with the code of the projects.': 'Evo GitHuba s kodom projekata.',
  'Here is Google Scholar, with all his papers.': 'Evo Google Scholara sa svim radovima.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Gledajte: piše upit, a provjera ga čita. Izvršava se samo siguran upit.',
  'I could not find that on this page. You can ask Harshit here.':
    'To nisam pronašao na ovoj stranici. Ovdje možete pitati Harshita.',
  'Want to know more?': 'Želite li znati više?',
  'Stop the tour': 'Prekini obilazak',
  'Show me around': 'Provedi me',
  'Show me LungMate': 'Pokaži LungMate',
  'Turn the checker off': 'Isključi provjeru',
  'Make the music faster': 'Ubrzaj glazbu',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Pretražujem ovu stranicu i pritišćem njezine gumbe. Ovdje ne radi nijedan AI model, a moj glas stvara računalo.',
  'Ask, or say where to go': 'Pitajte ili recite kamo',
  Go: 'Kreni',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Ja sam Harshitov pomoćnik, strelica na ovoj stranici. Pretražujem je i pritišćem gumbe umjesto Vas. U meni ne radi nijedan AI model.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar je AI inženjer i student diplomskog studija strojnog učenja na KTH-u u Stockholmu. Izrađuje AI agente i testira gdje zakazuju.',
  'That is a question for Harshit himself. You can write to him here.':
    'To je pitanje za samog Harshita. Ovdje mu možete pisati.',
  'You can write to Harshit here. He usually replies within a day.':
    'Ovdje možete pisati Harshitu. Obično odgovara u roku od jednog dana.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit živi u Stockholmu i spreman je preseliti se bilo gdje u Europi.',
  'That is not on this page. You can ask Harshit himself.': 'Toga nema na ovoj stranici. Možete pitati samog Harshita.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Izrađuje agente koji pitaju prije nego što nešto učine i testira gdje modeli zakazuju. Programski kod većine njegovih projekata javan je, pa ga možete provjeriti.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Počnite s projektom Ask the Bank. Iza njega stoji pravi test: 56 od 65 točnih odgovora, a s jednostavnim pravilima 24.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit očekuje da će diplomirati na KTH-u u lipnju 2027. Uz studij se bavi istraživanjem na institutu Karolinska Institutet.',
  'You are welcome!': 'Nema na čemu!',
  'Hello! Ask me about Harshit, or tell me where to go.': 'Pozdrav! Pitajte me o Harshitu ili mi recite kamo da idem.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Pozdrav! Ja sam Harshitov pomoćnik. Pitajte me o njemu ili mi recite kamo da idem.',
  "Harshit's assistant": 'Harshitov pomoćnik',
  'LLM evaluation studies': 'Studije evaluacije LLM-ova',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Sudjelovao sam kao plaćeni sudionik, za Google DeepMind i Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Tim je koristio snimke dronom jednog križanja u Aachenu u Njemačkoj. Mjerili su je li putanja moguća, a ne koliko je blizu stvarnoj.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Zove se flow matching. Svaka točka kreće s nasumičnog mjesta, a neuronska mreža joj malo po malo govori kamo da se pomakne. Kod automobila rezultat je putanja.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Koristili su 698 isječaka i ugniježđenu unakrsnu validaciju. Kao kontrolu isječke su rastegnuli pa ih vratili na izvornu duljinu. To košta samo oko 11 bodova, pa većina pada dolazi od tempa.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Ovdje vidite kako od pitanja nastaje odgovor i kako Harshit provjerava jesu li odgovori točni. Isključite neki dio i pratite rezultat.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit je dvaput osvojio nagradu Raman Award za istraživanje i inovacije na VIT-u.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'S timovima na VIT-u Harshit je prijavio jedan patent i registrirao jedan dizajn, oba za sigurnosne uređaje.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit je sudjelovao u studijama evaluacije LLM-ova kao plaćeni sudionik, za Google DeepMind i Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Harshitovi su materinski jezici engleski i hindski. Švedski zna na početnoj razini i još ga uči.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit studira strojno učenje na sveučilištu KTH Royal Institute of Technology u Stockholmu. Očekuje da će diplomirati u lipnju 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit je studirao elektroniku i komunikacije na sveučilištu Vellore Institute of Technology u Indiji, od 2021. do 2025. Organizirao je i događaje za studentski ogranak udruge IEEE.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit je međunarodni studentski ambasador. Pomaže budućim međunarodnim studentima da upoznaju KTH-ov studij strojnog učenja.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Uglavnom Python i SQL. Ovo su alati s kojima Harshit radi.',
  'Ask me': 'Pitajte me',
  'Skip to the content': 'Preskočite na sadržaj',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Na ovoj stranici nema e-adrese, ali obrazac stiže izravno Harshitu. Obično odgovara u roku od jednog dana.',
  Working: 'Radi',
  Listening: 'Sluša',
  'Explain this part': 'Objasni ovaj dio',
  Searching: 'Traži',
  Reading: 'Čita',
  Writing: 'Piše',
  'best of': 'najbolji od',
  passages: 'odlomaka',
  'Jul to Dec 2026': 'Srp. – pros. 2026.',
  'Harshit builds AI agents, then tries to break them.': 'Harshit izrađuje AI agente, a zatim ih pokušava slomiti.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'PatchPilot demo na ovoj stranici unaprijed je pripremljen prikaz, a ne AI model uživo.',
  Speaking: 'Govori',
  'Dark mode': 'Tamni način',
  'Light mode': 'Svijetli način',
  'Who is Harshit?': 'Tko je Harshit?',
  'Why should we hire him?': 'Zašto bismo ga zaposlili?',
  'Can I hire him?': 'Mogu li ga zaposliti?',
  'When can he start?': 'Kada može početi?',
  'Does he need a visa?': 'Treba li mu viza?',
  'How can I contact him?': 'Kako ga mogu kontaktirati?',
  'Where does he work?': 'Gdje radi?',
  'How much experience does he have?': 'Koliko iskustva ima?',
  'Which programming languages does he use?': 'Koje programske jezike koristi?',
  'Where did he study?': 'Gdje je studirao?',
  'Where does he live?': 'Gdje živi?',
  'Which languages does he speak?': 'Koje jezike govori?',
  'What is his best project?': 'Koji mu je najbolji projekt?',
  'When does he graduate?': 'Kada će diplomirati?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Student diplomskog studija strojnog učenja na KTH-u u Stockholmu i istraživački praktikant na institutu Karolinska Institutet. Radio sam kao AI inženjer na nepuno radno vrijeme u tvrtki Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'u strojnom učenju ili agentskim sustavima, od ljeta 2027., bilo gdje u Europi',
  'I train models, build agents, and measure where they go wrong.':
    'Treniram modele, izrađujem agente i mjerim gdje griješe.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Završavam diplomski studij strojnog učenja na KTH-u u Stockholmu. Na institutu Karolinska Institutet treniram generativne modele koji oponašaju sićušne pokrete naših očiju, jer su stvarne snimke rijetke.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Tijekom 2026. izrađivao sam i AI agente u tvrtki Massive Dynamic Sweden koji sastavljaju i pregledavaju sigurnosne politike, a svaku promjenu odobrava čovjek. U mojim vlastitim projektima jedan agent popravlja kod, a drugi sustav odgovara na pitanja iz baze podataka s milijun redaka.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Prije toga radio sam na slikovnoj dijagnostici raka u bolnici Tata Memorial Hospital te na antenama i radarima u indijskim agencijama za svemirska i obrambena istraživanja. Ondje sam radio s preparatima tkiva i simulacijama antena.',
  'Looking for a full-time role from summer 2027': 'Tražim posao na puno radno vrijeme od ljeta 2027.',
  'Agentic systems engineer': 'Inženjer agentskih sustava',
  'Applied scientist': 'Applied Scientist',
  'In Stockholm or anywhere in Europe.': 'U Stockholmu ili bilo gdje u Europi.',
  Publications: 'Publikacija',
  '190 citations, first author on eight': '190 citata, na osam kao prvi autor',
  Inventions: 'Izumi',
  '1 design patent registered, 1 patent filed': '1 registriran dizajn, 1 prijavljen patent',
  Roles: 'Pozicija',
  'Research, industry and a rocket team, in Sweden and India':
    'Istraživanje, industrija i raketni tim, u Švedskoj i Indiji',
  'Studying now': 'Trenutačni studij',
  'Aug 2025': 'kol. 2025.',
  done: 'dovršeno',
  'Jun 2027': 'lip. 2027.',
  Completed: 'Završeno',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. elektronika i komunikacijsko inženjerstvo',
  'Active now': 'Trenutačno aktivan',
  'What it was about, how I did it, and what came out. Newest first.':
    'O čemu je bila riječ, kako sam to napravio i što je iz toga proizašlo. Najnovije je prvo.',
  'Next: your team?': 'Sljedeće: Vaš tim?',
  'Full-time from summer 2027.': 'Puno radno vrijeme od ljeta 2027.',
  'Working there now': 'Trenutačni posao',
  What: 'O čemu',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Naše oči sićušno se miču čak i kad gledamo u jednu točku. Dobre snimke su rijetke, pa nema dovoljno podataka za treniranje modela.',
  How: 'Kako',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Treniram u PyTorchu model prostora stanja metodom flow matching, na stvarnim snimkama praćenja pogleda. Usporedio ga s dvije druge vrste generativnih modela: difuzijskim i GAN modelom.',
  Outcome: 'Rezultat',
  'In progress': 'U tijeku',
  'The work is still in progress, so there are no results to show yet.':
    'Rad je još u tijeku, pa rezultata za pokazati još nema.',
  'What it was about, and how': 'O čemu je bila riječ i kako',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Sigurnosne politike izrađivale su se ručno, korak po korak. S malim timom izradio AI za dva proizvoda za kibernetičku sigurnost: O-⁠LISTIC i KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: Python agenti s LangGraphom koji postavljaju pitanja, a zatim sastavljaju, uređuju i pregledavaju politiku. KIOKU, platforma za obuku: AI koji slaže module za obuku i bira vježbe koje su timu najpotrebnije.',
  'cybersecurity products': 'proizvoda za kibernetičku sigurnost',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Agenti postavljaju pitanja, sastavljaju, uređuju i pregledavaju, a svaku promjenu odobrava čovjek. Funkcije za KIOKU uključene su u proizvod.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Softver za let treba testirati prije nego što poleti, ali nitko ne može lansirati raketu za svaki test.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Radio na simulatoru Freyja (hardware-in-the-loop): prava elektronika radi sa simuliranim dijelovima rakete, u stvarnom vremenu. Radio i na testovima i validaciji sustava.',
  'Real time': 'Stvarno vrijeme',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'Tim može testirati i validirati svoj ugradbeni softver za let na tlu.',
  'India’s defence research organisation': 'Indijska organizacija za obrambena istraživanja',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Radar s faznom antenskom rešetkom usmjerava snop pomoću stotina malih antena. Što se događa kad neke od njih otkažu?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Modelirao rešetku 8 × 60 u MATLAB-u sa sučeljem koje se ažurira uživo i analizirao kako radar slabi.',
  'antennas in the model': 'antena u modelu',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Alat koji odmah pokazuje učinak i analiza koja pomaže u projektiranju radara otpornog na kvarove.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Liječnici proučavaju stanične jezgre u tkivu kako bi procijenili tumor. Koji ih model najbolje ocrtava?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Usporedio U-Net i YOLOv8 na 37 preparata tkiva iz sedam organa. Pomoću Grad-CAM-a i SHAP-a pokazao liječnicima što modeli gledaju.',
  'recall: how much of the nuclei U-Net found': 'odziv: udio jezgri koje je U-Net pronašao',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net je crtao čišće obrise, uz odziv 0,82 i IoU 0,63 (koliko se obrisi preklapaju). YOLOv8 trebao je oko 24 % manje vremena uz sličnu preciznost.',
  'India’s space agency': 'Indijska svemirska agencija',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Spasilački sateliti primaju pozive u pomoć. Njihovi su signali vrlo slabi kad stignu do tla.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Optimizirao simulirani antenski niz 16 × 16 u Ansys HFSS-u i usmjeravao njegov snop dvjema metodama, MVDR i LCMV.',
  'antennas in the simulation': 'antena u simulaciji',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Signal koji se jasnije izdvaja iz šuma: više od 20 % bolje u simulaciji.',
  'Which TV adverts move people, and how much?': 'Koje TV reklame diraju ljude i koliko?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Izradio u Pythonu postupak koji čisti podatke iz anketa i provodi analizu sentimenta na odgovorima o više od 200 reklama.',
  'survey answers': 'odgovora iz anketa',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Koliko snažno su ljudi rekli da ih je svaka reklama dirnula, na više od deset ljestvica uvjerljivosti.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Slike pokazuju o čemu je bio svaki posao. To nisu podaci ni rezultati s tih poslova.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Šest problema i ono što sam izradio da ih riješim. Odaberite jedan i isprobajte.',
  'The problem': 'Problem',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Odgovor je u bazi podataka, ali do njega mogu doći samo oni koji znaju SQL.',
  'What I built': 'Što sam izradio',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Pitate na jednostavnom engleskom. Sustav napiše SQL za bankovnu bazu s milijun redaka, provjeri ga i pokaže Vam ga.',
  'The result': 'Rezultat',
  '56 of 65': '56 od 65',
  'test questions right. Simple rules got 24.':
    'točnih odgovora na testna pitanja. Jednostavna pravila postigla su 24.',
  'Pick a question and watch the answer being built.': 'Odaberite pitanje i gledajte kako nastaje odgovor.',
  'A script crashes, and somebody has to stop and find out why.':
    'Skripta se sruši i netko mora stati i otkriti zašto.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Agenta koji čita grešku, pamti svaki popravak koji je uspio i piše novi kad mora.',
  '0 LLM calls': '0 poziva LLM-a',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'za grešku koju je već popravio. LLM znači veliki jezični model. Prikazano na jednoj primjernoj skripti i ništa se ne mijenja dok ne odobrite.',
  'Watch it find the bug, then press Approve fix.': 'Pogledajte kako pronalazi grešku, a zatim pritisnite „Odobrite”.',
  'This dance classifier had mostly learned the tempo': 'Ovaj klasifikator plesova naučio je uglavnom tempo',
  'KTH group project': 'Grupni projekt na KTH-u',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Model iz zvuka prepoznaje društvene plesove. Poznaje li ples ili samo brzinu?',
  'What we built': 'Što smo izradili',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Test koji istu glazbu pušta malo brže ili sporije, uz istu visinu tona.',
  '82% to 18%': 's 82 % na 18 %',
  'is how far the score falls when the music plays 10% faster.': 'toliko pada rezultat kad glazba svira 10 % brže.',
  'Drag the tempo and watch the red number.': 'Povucite klizač za tempo i pratite crveni broj.',
  'Car paths that stay on the road': 'Putanje auta koje ostaju na cesti',
  'A model that guesses where cars go next often drives them off the road.':
    'Model koji predviđa kamo će auti dalje krenuti često ih odvede s ceste.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Generativni model koji tijekom predviđanja usmjeravaju jednostavna ograničenja: gdje je cesta i što auto može.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'putanja poštuje ograničenja ceste, brzine i ubrzanja. Bez njih ih je bilo 72 %.',
  'Switch the rules on and watch the red paths disappear.': 'Uključite pravila i gledajte kako crvene putanje nestaju.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'CT snimka ima stotine presjeka i mali tumor lako promakne.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Stolni alat koji označi tumor na presjeku i daje približnu veličinu.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'rezultat detekcije na testnim presjecima. Neki testni pacijenti možda su i u podacima za treniranje. Projekt je prerastao u moj rad kao prvog autora na IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Izrađen na 6789 anotiranih presjeka. Veličina je približna i nije medicinsko mjerenje.',
  'Where would you look for the tumour? Click on the scan.': 'Gdje biste Vi tražili tumor? Kliknite na snimku.',
  'You first, then the model.': 'Prvo Vi, zatim model.',
  Type: 'Vrsta',
  'How sure it is': 'Koliko je siguran',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Stvarne snimke iz javne zbirke, s odgovorima hibridne verzije. Neke je možda vidjela tijekom treniranja. Nije medicinski alat.',
  'Team project at VIT': 'Timski projekt na VIT-u',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Kad se netko ozlijedi sam na opasnom gradilištu, pomoć može stići prekasno.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Nosivi uređaj koji šalje podatke o plinu, lokaciji i pulsu te dizajn uređaja koji primijeti pad i reagira.',
  '1 patent filed': '1 prijavljen patent',
  'and one design patent registered, with teams at VIT.': 'i jedan registriran dizajn, s timovima na VIT-u.',
  'Switch between the two devices.': 'Prebacujte se između dvaju uređaja.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Jednostavan crtež ideje. Više o oba uređaja nalazi se pod „Istraživanje”.',
  'Next project:': 'Sljedeći projekt:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Odaberite vještinu i pogledajte gdje sam je koristio. Svaka mala oznaka jedno je mjesto.',
  'Tool calling': 'Pozivanje alata',
  'Human approval': 'Ljudsko odobrenje',
  'Vector search': 'Vektorsko pretraživanje',
  Evaluation: 'Evaluacija',
  'State-space models': 'Modeli prostora stanja',
  Diffusion: 'Difuzija',
  Transformers: 'Transformeri',
  'Embedded systems': 'Ugradbeni sustavi',
  'Signal processing': 'Obrada signala',
  'Used here': 'Korišteno ovdje',
  English: 'Engleski',
  Native: 'Materinski',
  Hindi: 'Hindski',
  Swedish: 'Švedski',
  'Beginner, learning now': 'Početnik, još učim',
  citations: 'citata',
  'Co-author': 'Koautor',
  'First author': 'Prvi autor',
  'Design patent registered': 'Registriran dizajn',
  'Fall protection device': 'Uređaj za zaštitu od pada',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Kutija ispod svakog balkona. Kamera primijeti osobu koja pada, a kutija niže izbaci čvrstu mrežu. Radio sam na modelu koji vidi pad.',
  'Design number': 'Broj dizajna',
  Registered: 'Registrirano',
  '28 October 2024': '28. listopada 2024.',
  Office: 'Ured',
  'The Patent Office, India': 'Indijski ured za patente',
  'See the certificate': 'Pogledajte potvrdu',
  'Patent filed': 'Prijavljen patent',
  'Safety helmet and wearable': 'Zaštitna kaciga i nosivi uređaj',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Mjeri plin, lokaciju i puls na opasnim radnim mjestima i šalje očitanja radijskom vezom velikog dometa.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Zapošljavate za strojno učenje ili agentske sustave u 2027.? Pišite mi.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Strojno učenje, agentski sustavi, primijenjeno istraživanje: opišite mi radno mjesto. Obično odgovorim u roku od jednog dana.',
  'The model reads the scan.': 'Model čita snimku.',
  'The model marks another area.': 'Model označava drugo područje.',
  Adenocarcinoma: 'Adenokarcinom',
  'Small cell carcinoma': 'Karcinom malih stanica',
  'Large cell carcinoma': 'Karcinom velikih stanica',
  'Squamous cell carcinoma': 'Karcinom pločastih stanica',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Da, svakako! Harshit traži posao na puno radno vrijeme u strojnom učenju ili agentskim sustavima od ljeta 2027. Možete mu pisati ovdje.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit traži posao na puno radno vrijeme u strojnom učenju ili agentskim sustavima od ljeta 2027., u Stockholmu ili bilo gdje u Europi.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit je istraživački praktikant na institutu Karolinska Institutet u Stockholmu. Do prosinca 2026. radio je i kao AI inženjer na nepuno radno vrijeme u tvrtki Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit završava diplomski studij u lipnju 2027. Od lipnja 2026. istraživački je praktikant na institutu Karolinska, od srpnja do prosinca 2026. radio je kao AI inženjer na nepuno radno vrijeme, a prije toga odradio je tri kratke prakse.',
  'What kind of job is he looking for?': 'Kakav posao traži?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'U tvrtki Massive Dynamic Sweden Harshit je s malim timom izradio AI za dva prava proizvoda za kibernetičku sigurnost. Pitajte ga dokle je svaki stigao.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate pronalazi tumore pluća na CT snimkama. Kliknite gdje biste Vi gledali, a zatim pogledajte što model označi.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Ovo su njegovi poslovi i prakse. Zeleno svjetlo znači da ondje još radi, a crveno da je posao završen.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Svaka crta vodi od vještine do mjesta na kojem ju je Harshit koristio. Odaberite jednu i pogledajte.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Uređaj za zaštitu od pada registriran je kao dizajn u Indijskom uredu za patente. Kamere primijete osobu koja pada i izleti mreža. Harshit je radio na modelu koji vidi pad.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit je registrirao jedan dizajn i prijavio jedan patent. Uređaj za zaštitu od pada registriran je kao dizajn u Indijskom uredu za patente. Kamere primijete osobu koja pada i izleti mreža. Harshit je radio na modelu koji vidi pad.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Za agente Harshit koristi LangGraph, pozivanje alata, RAG s hibridnim pretraživanjem, text-to-SQL, guardrails i evaluaciju.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Za strojno učenje Harshit koristi PyTorch, flow matching, modele prostora stanja, difuziju, transformere, računalni vid, Grad-CAM i SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Za inženjerstvo Harshit koristi Python, SQL, FastAPI, PostgreSQL, Docker, MLflow i MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit trenira modele, izrađuje agente i mjeri gdje griješe.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit završava diplomski studij strojnog učenja na KTH-u u Stockholmu. Na institutu Karolinska Institutet trenira generativne modele koji oponašaju sićušne pokrete naših očiju, jer su stvarne snimke rijetke.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Tijekom 2026. Harshit je izrađivao i AI agente u tvrtki Massive Dynamic Sweden koji sastavljaju i pregledavaju sigurnosne politike, a svaku promjenu odobrava čovjek. U njegovim vlastitim projektima jedan agent popravlja kod, a drugi sustav odgovara na pitanja iz baze podataka s milijun redaka.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Prije toga Harshit je radio na slikovnoj dijagnostici raka u bolnici Tata Memorial Hospital te na antenama i radarima u indijskim agencijama za svemirska i obrambena istraživanja. Ondje je radio s preparatima tkiva i simulacijama antena.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit ima 16 radova i poglavlja u knjigama, a na osam je prvi autor. Citirani su 190 puta.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit je radio na sedam pozicija u istraživanju, industriji i studentskom raketnom timu, u Švedskoj i Indiji.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Za zaštitnu kacigu i nosivi uređaj prijavljen je patent. Uređaj mjeri plin, lokaciju i puls na opasnim radnim mjestima i šalje očitanja radijskom vezom velikog dometa.',
  '43,808.94': '43.808,94',
  'You and the model agree.': 'Vi i model slažete se.',
  'The model marks this area.': 'Model označava ovo područje.',
  Gas: 'Plin',
  Location: 'Lokacija',
  Pulse: 'Puls',
  'The camera on the 4th floor sees somebody fall.': 'Kamera na katu 4 vidi da netko pada.',
  'A signal runs down to the 2nd floor.': 'Signal putuje dolje do kata 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Ondje kutija izbaci dvije teleskopske šipke i otvori mrežu.',
  'The net catches the person.': 'Mreža uhvati osobu.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Odgovaraju na pitanja na temelju Vaših podataka, sastavljaju dokumente i popravljaju kod. Ništa se ne mijenja dok to ne odobri čovjek.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Njegovi agenti odgovaraju na pitanja na temelju podataka, sastavljaju dokumente i popravljaju kod. Ništa se ne mijenja dok to ne odobri čovjek.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Ovo vidi kamera u kutiji. Model gleda svaku sliku, zanemaruje pticu, pronalazi osobu i zaključuje da je riječ o padu. Zatim se otvara mreža. Harshit je radio na ovom modelu.',
  'What the camera sees': 'Što vidi kamera',
  'Look at the whole picture once': 'Pogledaj cijelu sliku samo jednom',
  'Find the person, ignore the bird': 'Pronađi osobu, zanemari pticu',
  'It is a fall: open the net': 'To je pad: otvori mrežu',
  'A simulation. The design uses a YOLO model.': 'Ovo je simulacija. Dizajn koristi YOLO model.',
  'Finding this weak spot was the goal.': 'Cilj je bio pronaći upravo ovu slabu točku.',
  '5,000+': '5.000+',
  0.82: '0,82',
  '99.9%': '99,9 %',
  Citations: 'Citati',
  'Papers and chapters': 'Radovi i poglavlja',
  'h-index': 'h-indeks',
  'i10-index': 'i10-indeks',
  'Every dot is one citation: another paper that refers to my work.':
    'Svaka je točka jedan citat: drugi rad koji se poziva na moj.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Svaki je krug rad ili poglavlje u knjizi. Što je veći, to je citiraniji.',
  'I am the first author of these eight.': 'Na ovih osam prvi sam autor.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Šest radova ima svaki najmanje šest citata. To daje h-indeks 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Pet radova ima svaki najmanje deset citata. To daje i10-indeks 5.',
  'By topic': 'Po temi',
  'By year': 'Po godini',
  'Medical imaging': 'Medicinsko oslikavanje',
  'Internet of Things': 'Internet stvari',
  'Materials and electronics': 'Materijali i elektronika',
  'Book chapter': 'Poglavlje u knjizi',
  Preprint: 'Preprint',
  'Show all 17': 'Prikaži svih 17',
  'Show fewer': 'Prikaži manje',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Svaka je točka jedan citat. Harshitov h-indeks je 6: šest radova ima svaki najmanje šest citata. Njegov i10-indeks je 5.',
  'Done. The page speaks your language now.': 'Gotovo. Stranica sada govori Vašim jezikom.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit studira na KTH-u od kolovoza 2025. Prije toga studirao je na VIT-u u Indiji, od 2021. do 2025.',
};

export const drawnWords = {
  question: 'Pitanja',
  plan: 'Plan',
  search: 'Traženje',
  code: 'Kod',
  data: 'Podaci',
  model: 'Model',
  check: 'Provjera',
  answer: 'Odgovori',
  board: 'Simulirani rezultat',
  retry: 'Novi pokušaj',
};

export const phrases = {
  show: ['odvedi me na', 'pokaži mi', 'prikaži', 'gdje je', 'pokaži', 'idi na', 'otvori'],
  stop: ['stani', 'prekini', 'stop'],
};
