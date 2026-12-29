// Slovenian. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Jezik',
  'Hire me': 'Kontakt',
  About: 'O meni',
  Projects: 'Projekti',
  Agents: 'Agenti',
  Experience: 'Izkušnje',
  Education: 'Izobrazba',
  Skills: 'Znanja',
  Research: 'Raziskave',
  'I build AI agents, then try to break them.': 'Gradim agente UI, nato pa jih skušam pokvariti.',
  'Looking for a full-time role': 'Iščem zaposlitev za polni delovni čas',
  'from summer 2027, anywhere in Europe': 'od poletja 2027, kjer koli v Evropi',
  'Machine learning engineer': 'Inženir strojnega učenja',
  'AI engineer': 'Inženir UI',
  'LLM agents and evaluation': 'Agenti LLM in evalvacija',
  'Generative models': 'Generativni modeli',
  'Computer vision': 'Računalniški vid',
  'Download CV': 'Prenesite CV',
  'About me': 'O meni',
  'Looking for': 'Iščem',
  Studying: 'Študij',
  Now: 'Trenutno',
  Contact: 'Kontakt',
  'Write to me': 'Pišite mi',
  or: 'ali',
  'Repairs code': 'Popravlja kodo',
  'English to SQL': 'Iz angleščine v SQL',
  'Car paths': 'Poti avtov',
  'Guesses car routes': 'Napoveduje vožnjo',
  'Dance or tempo': 'Ples ali tempo',
  'Tests a music model': 'Testira glasbeni model',
  'Finds tumours': 'Išče tumorje',
  'Safety devices': 'Varnostne naprave',
  'Gas and falls': 'Plin in padci',
  'PatchPilot repairs crashing Python code': 'PatchPilot popravlja kodo v Pythonu, ki se sesuva',
  'LLM calls': 'klici LLM',
  'fixes remembered': 'shranjeni popravki',
  'How it works': 'Kako deluje',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'Avtomat stanj v LangGraph, ki se pred vsako spremembo ustavi. Vsak traceback se pretvori v vektorsko vložitev in poišče v pgvector. Pri podobnosti nad 0,90 se shranjeni popravek uporabi znova, brez klica LLM. Sicer Gemini napiše popravek, skripta se znova zažene in popravek se shrani, ko prvotna napaka izgine. MLflow beleži vsak poziv, število žetonov in čas posameznih korakov.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Zaenkrat nima peskovnika ne časovne omejitve, zato mu dajte le kodo, ki ji zaupate. »Popravljeno« pomeni, da je prva napaka odpravljena, ne pa, da uspejo vsi testi. Ta predstavitev sledi vzorčni skripti v repozitoriju, v katero sta namenoma vstavljeni dve napaki.',
  'See PatchPilot on GitHub': 'Oglejte si PatchPilot na GitHubu',
  Run: 'Zagon',
  Think: 'Razmislek',
  'Ask you': 'Vprašanje',
  Fix: 'Popravek',
  'The script crashed': 'Skripta se je sesula',
  'Ask the Bank answers questions with SQL you can check': 'Ask the Bank odgovarja s SQL, ki ga lahko preverite',
  'What is the average account balance?': 'Kakšno je povprečno stanje na računu?',
  'How many loans defaulted?': 'Koliko posojil ni bilo odplačanih?',
  'How many gold cards were issued in 1996?': 'Koliko zlatih kartic je bilo izdanih leta 1996?',
  'Delete all the loans (DELETE FROM loan)': 'Izbriši vsa posojila (DELETE FROM loan)',
  Find: 'Poišči',
  Write: 'Napiši',
  Check: 'Preveri',
  '76 loans': '76 posojil',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 se jih je končalo brez poplačila, 45 pa jih še teče, vendar z dolgom. Vsakemu odgovoru je priložena poizvedba, zato ga lahko vsak preveri.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Ena pika pomeni eno vrstico, katere pike zasvetijo, pa je izmišljeno. Prvi trije odgovori so shranjeni iz različice, ki temelji na pravilih. Zadnji pokaže, kako preverjevalnik zavrne DELETE. Tu ne teče noben živ model UI.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 in iskanje z vektorskimi vložitvami skupaj izbereta prave tabele. Spodnji test je namesto vložitev uporabil preprostejše ujemanje besedila. Model piše SQL na podlagi petih priklicanih primerov. Razčlenjevalnik ga pretvori v sintaktično drevo in zahteva en sam SELECT, seznam dovoljenih elementov in omejitev števila vrstic. Neuspela poizvedba se vrne z natančnim sporočilom o napaki, za največ dva popravka.',
  'See the code and test questions': 'Oglejte si kodo in testna vprašanja',
  'No rules': 'Brez pravil',
  'With rules': 'S pravili',
  'How we tested it': 'Kako smo testirali',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Uporabili smo posnetke, ki jih je dron posnel nad enim križiščem v mestu Aachen v Nemčiji, iz nabora podatkov inD (Bock et al., 2020). Merili smo, ali je pot mogoča, ne pa, kako blizu je resnični. Primerjali smo tri načine dodajanja pravil. Tisti, ki se je na preprosti testni obliki obnesel najbolje, je napovedano vožnjo naredil petkrat bolj sunkovito, zato preprost test ni bil dovolj. Pravila imajo tudi svojo ceno: poti so približno 11 % manj raznolike in imajo manj zavijanj.',
  'See our KTH group study': 'Oglejte si našo skupinsko študijo na KTH',
  of: 'od',
  'guesses stay on this road.': 'napovedi ostane na tej cesti.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Bele poti ostanejo na cesti, rdeče jo zapustijo, rumena pa kaže, kam avto zares zapelje. To je risba z izmišljenim prometom, ne model ali njegovi podatki.',
  'The method: random dots become a shape': 'Metoda: iz naključnih pik nastane oblika',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Imenuje se flow matching. Vsaka pika začne na naključnem mestu, nevronska mreža pa ji po majhnih korakih pove, v katero smer naj se premakne. Pri avtih je rezultat pot. Tu je to obroč, preprosta oblika, ki smo jo testirali najprej.',
  'Random noise': 'Naključni šum',
  'Neural network': 'Nevronska mreža',
  'New data': 'Novi podatki',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 posnetkov, 30 značilk barve zvoka in 20 ritmičnih značilk, naključni gozd in SVM, ugnezdeno petkratno navzkrižno preverjanje. Prikazani rezultati so macro-F1 za naključni gozd. Za kontrolo smo posnetke raztegnili in jih nato skrčili nazaj. To stane le približno 11 točk, zato večino padca povzroči tempo, ne obdelava.',
  'Read the study on GitHub': 'Preberite študijo na GitHubu',
  'Rhythm model': 'Ritmični model',
  'Timbre model': 'Model barve zvoka',
  'Tempo alone': 'Samo tempo',
  'Tempo change': 'Sprememba tempa',
  'Original tempo': 'Izvirni tempo',
  'Pure guessing would score 12.5%.': 'Čisto ugibanje bi doseglo 12,5 %.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Plesalci sledijo vašemu tempu. Rumene luči ohranjajo prvotni ritem.',
  'LungMate finds lung tumours in CT scans': 'LungMate išče pljučne tumorje na posnetkih CT',
  'on test slices': 'na testnih rezinah',
  'on validation slices': 'na validacijskih rezinah',
  'See LungMate on GitHub': 'Oglejte si LungMate na GitHubu',
  'Two safety devices for dangerous work': 'Dve varnostni napravi za nevarno delo',
  'Safety wearable': 'Nosljivi senzor',
  'Fall protection': 'Zaščita pri padcu',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Z nevarnih delovišč po radiu dolgega dosega pošilja vrednosti plinov, lokacijo in srčni utrip. Patentna prijava je vložena.',
  'See the fall detector design': 'Oglejte si zasnovo detektorja padcev',
  'Inside an agent': 'V notranjosti agenta',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Kako iz vprašanja nastane odgovor in kako preverjam, ali so odgovori pravilni. Izklopite kateri del in spremljajte rezultat.',
  'This is a simulation, not a measured result.': 'To je simulacija, ne izmerjen rezultat.',
  Clear: 'Počisti',
  'Who are you?': 'Kdo ste?',
  'AI engineer, part-time': 'Inženir UI, krajši delovni čas',
  'Two safety devices': 'Dve varnostni napravi',
  '2021 to 2025': '2021 do 2025',
  'Machine learning in Sweden, electronics in India.': 'Strojno učenje na Švedskem, elektronika v Indiji.',
  'M.Sc. Machine Learning': 'M.Sc. strojno učenje',
  'B.Tech. Electronics and Communication': 'B.Tech. elektronika in komunikacije',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), Indija',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Obdelava signalov, vgrajeni sistemi in antene. Organiziral sem dogodke za študentsko sekcijo IEEE.',
  'International Student Ambassador': 'Ambasador za tuje študente',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Bodočim tujim študentom pomagam spoznati program strojnega učenja na KTH.',
  'Read my KTH profile': 'Preberite moj profil na KTH',
  'Agents and LLMs': 'Agenti in LLM',
  'Machine learning': 'Strojno učenje',
  Engineering: 'Razvoj',
  Languages: 'Jeziki',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 člankov in poglavij v knjigah, pri osmih sem prvi avtor. 190 citatov.',
  'Raman Award, twice': 'Raman Award, dvakrat',
  'For research and innovation at VIT': 'Za raziskave in inovacije na VIT',
  'Full list on Google Scholar': 'Celoten seznam na Google Scholar',
  'Your name': 'Vaše ime',
  'Your email': 'Vaš e-naslov',
  Message: 'Sporočilo',
  'Send message': 'Pošljite sporočilo',
  'Czech koruna, averaged over 4,500 accounts.': 'Češke krone, povprečje 4.500 računov.',
  '5 cards': '5 kartic',
  'It works out which columns hold “gold” and “1996”.': 'Ugotovi, v katerih stolpcih sta vrednosti »gold« in »1996«.',
  Blocked: 'Blokirano',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Dovoljene so le poizvedbe SELECT. Ta sploh ni prišla do baze.',
  '10% slower': '10 % počasneje',
  '5% slower': '5 % počasneje',
  '2% slower': '2 % počasneje',
  '2% faster': '2 % hitreje',
  '5% faster': '5 % hitreje',
  '10% faster': '10 % hitreje',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Zasnovana je tako, da zazna padec z višine in sama sproži zaščito. Registriran model.',
  'Personal project': 'Lasten projekt',
  'Research intern': 'Raziskovalni pripravnik',
  'Jun 2026 to now': 'junij 2026 – danes',
  'Simulation engineer in a student rocket team': 'Inženir za simulacije v študentski raketni ekipi',
  'Sep 2025 to Jun 2026': 'september 2025 do junij 2026',
  'First-author paper': 'Članek kot prvi avtor',
  'Summer intern': 'Poletni pripravnik',
  'Jun to Jul 2024': 'junij do julij 2024',
  'Nov to Dec 2023': 'november do december 2023',
  'Sep to Oct 2023': 'september do oktober 2023',
  'Research assistant': 'Raziskovalni asistent',
  'Mar to Jun 2023': 'marec do junij 2023',
  India: 'Indija',
  Approve: 'Dovoli',
  Block: 'Blokiraj',
  'It has never seen this crash': 'Te napake še ni videl',
  'Paused. May it fix this?': 'Zaustavljeno. Sme to popraviti?',
  'Approve fix': 'Dovoli popravek',
  Reject: 'Zavrni',
  Fixing: 'Popravljanje',
  'First bug fixed, second one found': 'Prva napaka odpravljena, najdena še druga',
  'Another new crash': 'Še ena nova napaka',
  'The script runs, and both fixes are saved': 'Skripta deluje in oba popravka sta shranjena',
  'Break it again': 'Znova jo pokvari',
  'It remembers this one': 'To si je zapomnil',
  'It remembers this one too': 'Tudi to si je zapomnil',
  'Fixed again, with no new LLM calls': 'Spet popravljeno, brez novih klicev LLM',
  'You said no, so it stops': 'Zavrnili ste, zato se ustavi',
  Sending: 'Pošiljanje',
  'Thank you, your message is on its way.': 'Hvala, vaše sporočilo je na poti.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Sporočila ni bilo mogoče poslati. Prosim, pišite mi na LinkedInu.',
  Tools: 'Orodja',
  Checker: 'Preverjevalnik',
  'Second try': 'Drugi poskus',
  'Several parts are off. Watch the errors grow.': 'Več delov je izklopljenih. Opazujte, kako napake naraščajo.',
  'No tools: the agent answers without looking anything up.': 'Brez orodij: agent odgovori, ne da bi kar koli poiskal.',
  'No checker: wrong answers go straight through.': 'Brez preverjevalnika: napačni odgovori gredo naravnost naprej.',
  'No second try: a caught mistake still goes out.': 'Brez drugega poskusa: odkrita napaka vseeno gre naprej.',
  'Everything is on, so most answers are right.': 'Vse je vklopljeno, zato je večina odgovorov pravilna.',
  'So far in this demo': 'Doslej v tej predstavitvi',
  'A scripted replay, not a live AI model.': 'Vnaprej pripravljen potek, ne živ model UI.',
  'This installs a missing part. Nothing changes until you approve.':
    'To namesti manjkajoči del. Dokler tega ne dovolite, se nič ne spremeni.',
  'That call does not exist. Nothing changes until you approve.':
    'Ta klic ne obstaja. Dokler tega ne dovolite, se nič ne spremeni.',
  'How often is it right?': 'Kako pogosto ima prav?',
  'AI model (Claude Sonnet 5.6)': 'Model UI (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Preprosta pravila, brez UI',
  '56 of 65, 86%': '56 od 65, 86 %',
  '24 of 65, 37%': '24 od 65, 37 %',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Ena črtica je eno testno vprašanje. Z modelom UI je sistem poleg tega zavrnil vseh 5 vprašanj, na katera s temi podatki ni mogoče odgovoriti. To je en sam zagon z dne 24. decembra 2026, zato je pravi rezultat verjetno med 76 % in 93 %. V tem testu preverjevalniku ni bilo treba blokirati nobene poizvedbe.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Test primerja dejanske rezultate s pričakovanimi. Model UI je tekel kot agent znotraj tega cevovoda namesto neposrednega klica API in ni videl primerov, ki bi bili preveč podobni testnemu vprašanju. Večina zgrešenih odgovorov je imela prava dejstva v drugačni obliki, na primer z dodatnim stolpcem. Privzeti model Gemini še ni ocenjen.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Rezultat je mAP@0.5, standardna mera za detektorje, dosegel pa ga je navaden model YOLOv11s. Testne rezine zajemajo tri od štirih vrst raka in lahko vključujejo paciente iz učnih podatkov. Hibridna zasnova iz članka, pozneje znova zgrajena, dosega manj: 75 % na validacijskih rezinah. Zajemajo dve od štirih vrst raka.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'To je Harshit. Študira na KTH in raziskuje na Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot popravlja kodo v Pythonu, ki se sesuva, vendar pred vsako spremembo vpraša človeka.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Postavite vprašanje v angleščini in Ask the Bank ga spremeni v poizvedbo za bazo, ki jo lahko preverite.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Ta model napoveduje, kam bo avto zapeljal. Vklopite pravila in napovedi ostanejo na cesti.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Zdelo se je, da ta model pozna plese. V resnici se je naučil predvsem to, kako hitra je glasba.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Dve napravi za nevarno delo: ena pošilja podatke o plinu, lokaciji in srčnem utripu, druga zazna padec.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'To se dogaja v notranjosti agenta. Izklopite kateri del in opazujte, kako rezultat pade.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Vprašanje se razdeli na korake. Orodja pridobijo dejstva, model napiše odgovor, preverjevalnik pa slabe odgovore vrne v drugi poskus.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit študira strojno učenje na KTH do junija 2027. Pred tem je študiral elektroniko v Indiji.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit ima 16 člankov in poglavij v knjigah, pri osmih od njih je prvi avtor.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Dva primera: LungMate, o pljučnem raku, in študija o kvazikristalih v reviji Optical Materials. Celoten seznam je na Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Tukaj lahko pišete Harshitu. Običajno odgovori v enem dnevu.',
  'Dark mode it is.': 'Vklapljam temni način.',
  'Light mode it is.': 'Vklapljam svetli način.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Preverjevalnik je zdaj izklopljen. Napačni odgovori pridejo skozi, zato spremljajte rezultat.',
  'The checker is on again.': 'Preverjevalnik je spet vklopljen.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Orodja so zdaj izklopljena. Model mora ugibati, zato spremljajte rezultat.',
  'The tools are on again.': 'Orodja so spet vklopljena.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Vzel sem mu orodja. Model mora zdaj ugibati, zato spremljajte rezultat.',
  'The music is 10% faster now. Look at the red line.': 'Glasba je zdaj 10 % hitrejša. Poglejte rdečo črto.',
  'The music is 10% slower now. Look at the red line.': 'Glasba je zdaj 10 % počasnejša. Poglejte rdečo črto.',
  'With the rules, the guesses stay on the road.': 'S pravili napovedi ostanejo na cesti.',
  'Without rules, some guesses leave the road.': 'Brez pravil nekatere napovedi zapustijo cesto.',
  'Approved. Now it repairs the script.': 'Dovoljeno. Zdaj popravlja skripto.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Še ne sprašuje. Počakajte nekaj sekund in mi nato povejte še enkrat.',
  'Here is the CV.': 'Tukaj je CV.',
  'Here is LinkedIn.': 'Tukaj je LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Tukaj je GitHub s kodo projektov.',
  'Here is Google Scholar, with all his papers.': 'Tukaj je Google Scholar z vsemi članki.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Poglejte: napiše poizvedbo in preverjevalnik jo prebere. Zažene se le varna poizvedba.',
  'I could not find that on this page. You can ask Harshit here.':
    'Tega na tej strani nisem našel. Tukaj lahko vprašate Harshita.',
  'Want to know more?': 'Želite izvedeti več?',
  'Stop the tour': 'Končaj ogled',
  'Show me around': 'Začni ogled',
  'Show me LungMate': 'Pokaži LungMate',
  'Turn the checker off': 'Izklopi preverjevalnik',
  'Make the music faster': 'Pospeši glasbo',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Preiskujem to stran in pritiskam njene gumbe. Tu ne teče noben model UI, moj glas pa ustvarja računalnik.',
  'Ask, or say where to go': 'Vprašanje ali cilj',
  Go: 'Pojdi',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Sem Harshitov pomočnik, puščica na tej strani. Namesto vas jo preiskujem in pritiskam gumbe. V meni ne teče noben model UI.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar je inženir UI in magistrski študent strojnega učenja na KTH v Stockholmu. Gradi agente UI in preizkuša, kje odpovejo.',
  'That is a question for Harshit himself. You can write to him here.':
    'To je vprašanje za Harshita samega. Tukaj mu lahko pišete.',
  'You can write to Harshit here. He usually replies within a day.':
    'Tukaj lahko pišete Harshitu. Običajno odgovori v enem dnevu.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit živi v Stockholmu in se je pripravljen preseliti kamor koli v Evropi.',
  'That is not on this page. You can ask Harshit himself.': 'Tega na tej strani ni. Vprašate lahko Harshita samega.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Gradi agente, ki vprašajo, preden ukrepajo, in preizkuša, kje modeli odpovejo. Koda večine njegovih projektov je javna, zato lahko preverite.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Začnite z Ask the Bank. Za njim stoji pravi test: 56 od 65 vprašanj pravilno, v primerjavi s 24 pri preprostih pravilih.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit pričakuje, da bo na KTH diplomiral junija 2027. Ob študiju raziskuje na Karolinska Institutet.',
  'You are welcome!': 'Ni za kaj!',
  'Hello! Ask me about Harshit, or tell me where to go.':
    'Pozdravljeni! Vprašajte me o Harshitu ali mi povejte, kam naj grem.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Pozdravljeni! Sem Harshitov pomočnik. Vprašajte me o njem ali mi povejte, kam naj grem.',
  "Harshit's assistant": 'Harshitov pomočnik',
  'LLM evaluation studies': 'Študije evalvacije LLM',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Sodelovanje kot plačan udeleženec za Google DeepMind in Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Ekipa je uporabila posnetke, ki jih je dron posnel nad enim križiščem v mestu Aachen v Nemčiji. Merila je, ali je pot mogoča, ne pa, kako blizu je resnični.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Imenuje se flow matching. Vsaka pika začne na naključnem mestu, nevronska mreža pa ji po majhnih korakih pove, v katero smer naj se premakne. Pri avtih je rezultat pot.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Uporabili so 698 posnetkov in ugnezdeno navzkrižno preverjanje. Za kontrolo so posnetke raztegnili in jih nato skrčili nazaj. To stane le približno 11 točk, zato večino padca povzroči tempo.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Tukaj vidite, kako iz vprašanja nastane odgovor in kako Harshit preverja, ali so odgovori pravilni. Izklopite kateri del in spremljajte rezultat.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit je dvakrat prejel nagrado Raman Award za raziskave in inovacije na VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Z ekipami na VIT je Harshit vložil eno patentno prijavo in registriral en model, oboje za varnostni napravi.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit je kot plačan udeleženec sodeloval v študijah evalvacije LLM za Google DeepMind in Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Harshitova materna jezika sta angleščina in hindijščina. Švedsko govori na začetni ravni in se še uči.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit študira strojno učenje na KTH Royal Institute of Technology v Stockholmu. Diplomiral bo predvidoma junija 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit je od 2021 do 2025 študiral elektroniko in komunikacije na Vellore Institute of Technology v Indiji. Organiziral je tudi dogodke za študentsko sekcijo IEEE.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit je ambasador za tuje študente. Bodočim tujim študentom pomaga spoznati program strojnega učenja na KTH.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Predvsem Python in SQL. To so orodja, s katerimi dela Harshit.',
  'Ask me': 'Vprašajte me',
  'Skip to the content': 'Preskoči na vsebino',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Na tej strani ni e-naslova, obrazec pa gre neposredno Harshitu. Običajno odgovori v enem dnevu.',
  Working: 'Dela',
  Listening: 'Posluša',
  'Explain this part': 'Razloži ta del',
  Searching: 'Išče',
  Reading: 'Bere',
  Writing: 'Piše',
  'best of': 'najboljši od',
  passages: 'odlomkov',
  'Jul to Dec 2026': 'julij – dec. 2026',
  'Harshit builds AI agents, then tries to break them.': 'Harshit gradi agente UI, nato pa jih skuša pokvariti.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'Predstavitev PatchPilot na tej strani je vnaprej pripravljen potek, ne živ model UI.',
  Speaking: 'Govori',
  'Dark mode': 'Temni način',
  'Light mode': 'Svetli način',
  'Who is Harshit?': 'Kdo je Harshit?',
  'Why should we hire him?': 'Zakaj bi ga morali zaposliti?',
  'Can I hire him?': 'Ga lahko zaposlim?',
  'When can he start?': 'Kdaj lahko začne?',
  'Does he need a visa?': 'Ali potrebuje vizum?',
  'How can I contact him?': 'Kako ga lahko kontaktiram?',
  'Where does he work?': 'Kje dela?',
  'How much experience does he have?': 'Koliko izkušenj ima?',
  'Which programming languages does he use?': 'Katere programske jezike uporablja?',
  'Where did he study?': 'Kje je študiral?',
  'Where does he live?': 'Kje živi?',
  'Which languages does he speak?': 'Katere jezike govori?',
  'What is his best project?': 'Kateri je njegov najboljši projekt?',
  'When does he graduate?': 'Kdaj bo diplomiral?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Sem magistrski študent strojnega učenja na KTH v Stockholmu in raziskovalni pripravnik na Karolinska Institutet. Delal sem kot inženir UI s krajšim delovnim časom v podjetju Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'na področju strojnega učenja ali agentnih sistemov, od poletja 2027, kjer koli v Evropi',
  'I train models, build agents, and measure where they go wrong.':
    'Učim modele, gradim agente in merim, kje se motijo.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Zaključujem magistrski študij strojnega učenja na KTH v Stockholmu. Na Karolinska Institutet učim generativne modele, ki posnemajo drobne gibe naših oči, ker je pravih posnetkov malo.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Leta 2026 sem v podjetju Massive Dynamic Sweden gradil tudi agente UI, ki pripravljajo in pregledujejo varnostne politike, vsako spremembo pa odobri človek. V mojih lastnih projektih agent popravlja kodo, drug sistem pa odgovarja na vprašanja iz baze z milijonom vrstic.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Pred tem sem se ukvarjal s slikanjem raka v bolnišnici Tata Memorial Hospital ter z antenami in radarjem v indijskih agencijah za vesoljske in obrambne raziskave. Tam sem delal s tkivnimi preparati in simulacijami anten.',
  'Looking for a full-time role from summer 2027': 'Iščem delo za polni delovni čas od poletja 2027',
  'Agentic systems engineer': 'Inženir agentnih sistemov',
  'In Stockholm or anywhere in Europe.': 'V Stockholmu ali kjer koli v Evropi.',
  Publications: 'Objav',
  '190 citations, first author on eight': '190 citatov, pri osmih prvi avtor',
  Inventions: 'Izumi',
  '1 design patent registered, 1 patent filed': '1 registriran model, 1 patentna prijava',
  Roles: 'Delovnih mest',
  'Research, industry and a rocket team, in Sweden and India':
    'Raziskave, industrija in raketna ekipa, na Švedskem in v Indiji',
  'Studying now': 'Trenutno študiram',
  'Aug 2025': 'avg. 2025',
  done: 'opravljeno',
  'Jun 2027': 'jun. 2027',
  Completed: 'Zaključeno',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. Elektronika in komunikacijska tehnika',
  'Active now': 'Trenutno dejaven',
  'What it was about, how I did it, and what came out. Newest first.':
    'Za kaj je šlo, kako sem to naredil in kaj je nastalo. Najnovejše najprej.',
  'Next: your team?': 'Naslednje: vaša ekipa?',
  'Full-time from summer 2027.': 'Polni delovni čas od poletja 2027.',
  'Working there now': 'Trenutno delam tam',
  What: 'Kaj',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Naše oči se drobno premikajo, tudi ko gledamo v eno točko. Dobrih posnetkov je malo, zato za učenje modelov ni dovolj podatkov.',
  How: 'Kako',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'V PyTorchu z metodo flow matching učim model prostora stanj na resničnih posnetkih sledenja očem. Primerjal sem ga z dvema drugima vrstama generativnih modelov: difuzijskim in GAN.',
  Outcome: 'Izid',
  'In progress': 'V teku',
  'The work is still in progress, so there are no results to show yet.':
    'Delo še poteka, zato rezultatov, ki bi jih lahko pokazal, še ni.',
  'What it was about, and how': 'Za kaj je šlo in kako',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Varnostne politike so nastajale ročno, korak za korakom. Z majhno ekipo sem zgradil UI za dva izdelka za kibernetsko varnost: O-⁠LISTIC in KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: agenti v Pythonu z LangGraph, ki postavljajo vprašanja, nato pa politiko pripravijo, uredijo in pregledajo. KIOKU, platforma za usposabljanje: UI, ki sestavlja učne module in izbira vaje, ki jih ekipa najbolj potrebuje.',
  'cybersecurity products': 'izdelka za kibernetsko varnost',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Agenti sprašujejo, pripravljajo, urejajo in pregledujejo, vsako spremembo pa odobri človek. Funkcije KIOKU so bile vključene v izdelek.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Programsko opremo za let je treba preizkusiti, preden poleti, a nihče ne more za vsak preizkus izstreliti rakete.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Delal sem pri Freyja, simulatorju tipa hardware-in-the-loop: prava elektronika v realnem času deluje s simuliranimi deli rakete. Delal sem tudi pri testih in validaciji sistema.',
  'Real time': 'Realni čas',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'Ekipa lahko svojo vgrajeno programsko opremo za let testira in validira na tleh.',
  'India’s defence research organisation': 'Indijska organizacija za obrambne raziskave',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Radar s fazno krmiljenim antenskim poljem usmerja svoj snop s stotinami majhnih anten. Kaj se zgodi, če nekatere od njih odpovejo?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'V MATLABu sem modeliral polje 8 × 60 z vmesnikom, ki se posodablja v živo, in analiziral, kako radar slabi.',
  'antennas in the model': 'anten v modelu',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Orodje, ki takoj pokaže učinek, in analiza, ki pomaga zasnovati radar, odporen na okvare.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Zdravniki preučujejo celična jedra v tkivu, da ocenijo tumor. Kateri model jih najbolje obriše?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Primerjal sem U-Net in YOLOv8 na 37 tkivnih preparatih iz sedmih organov. Z Grad-CAM in SHAP sem zdravnikom pokazal, kaj modeli gledajo.',
  'recall: how much of the nuclei U-Net found': 'recall: delež jeder, ki jih je našel U-Net',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net je risal čistejše obrise, z recall 0,82 in IoU 0,63 (kako dobro se obrisi prekrivajo). YOLOv8 je pri podobni natančnosti potreboval približno 24 % manj časa.',
  'India’s space agency': 'Indijska vesoljska agencija',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Reševalni sateliti prestrezajo klice v sili. Ko njihovi signali dosežejo tla, so zelo šibki.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'V Ansys HFSS sem optimiziral simulirano antensko polje 16 × 16 in njegov snop usmerjal z dvema metodama, MVDR in LCMV.',
  'antennas in the simulation': 'anten v simulaciji',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Signal, ki bolje izstopa iz šuma: v simulaciji za več kot 20 %.',
  'Which TV adverts move people, and how much?': 'Kateri televizijski oglasi ljudi ganejo in kako močno?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'V Pythonu sem zgradil cevovod, ki očisti podatke iz anket in izvede analizo sentimenta odgovorov o več kot 200 oglasih.',
  'survey answers': 'odgovorov iz anket',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Kako močno je po mnenju ljudi vsak oglas nanje učinkoval, na več kot desetih lestvicah prepričljivosti.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Slike prikazujejo, za kaj je šlo pri posameznem delu. To niso podatki ali rezultati teh del.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Šest problemov in to, kar sem zgradil, da bi jih rešil. Izberite enega in ga preizkusite.',
  'The problem': 'Problem',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Odgovor je v bazi, a ga lahko iz nje dobijo le tisti, ki znajo SQL.',
  'What I built': 'Kaj sem zgradil',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Vprašate v preprosti angleščini. Sistem napiše SQL za bančno bazo z milijonom vrstic, ga preveri in vam ga pokaže.',
  'The result': 'Rezultat',
  '56 of 65': '56 od 65',
  'test questions right. Simple rules got 24.': 'testnih vprašanj s pravilnim odgovorom. Preprosta pravila: 24.',
  'Pick a question and watch the answer being built.': 'Izberite vprašanje in opazujte, kako nastaja odgovor.',
  'A script crashes, and somebody has to stop and find out why.':
    'Skripta se sesuje in nekdo se mora ustaviti in ugotoviti, zakaj.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Agenta, ki prebere napako, si zapomni vsak popravek, ki je deloval, in po potrebi napiše novega.',
  '0 LLM calls': '0 klicev LLM',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'za napako, ki jo je že kdaj odpravil. LLM pomeni veliki jezikovni model. Prikazano na eni vzorčni skripti, brez vaše odobritve pa se nič ne spremeni.',
  'Watch it find the bug, then press Approve fix.': 'Opazujte, kako najde napako, nato pritisnite »Dovoli popravek«.',
  'This dance classifier had mostly learned the tempo': 'Ta model za plese se je naučil predvsem tempo',
  'KTH group project': 'Skupinski projekt na KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Model po zvoku prepozna družabne plese. Ali pozna ples ali le hitrost?',
  'What we built': 'Kaj smo zgradili',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Test, ki isto glasbo predvaja malo hitreje ali počasneje, pri enaki višini tonov.',
  '82% to 18%': 'z 82 % na 18 %',
  'is how far the score falls when the music plays 10% faster.': 'tako pade rezultat, ko glasba igra 10 % hitreje.',
  'Drag the tempo and watch the red number.': 'Povlecite tempo in opazujte rdečo številko.',
  'Car paths that stay on the road': 'Poti avtov, ki ostanejo na cesti',
  'A model that guesses where cars go next often drives them off the road.':
    'Model, ki ugiba, kam bodo avti zapeljali, jih pogosto pošlje s ceste.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Generativni model, ki ga med ugibanjem usmerjajo preproste omejitve: kje je cesta in kaj avto zmore.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'poti upošteva omejitve ceste, hitrosti in pospeška. Brez njih je bilo takih 72 %.',
  'Switch the rules on and watch the red paths disappear.': 'Vklopite pravila in opazujte, kako rdeče poti izginejo.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'Preiskava CT ima na stotine rezin in majhen tumor je lahko spregledati.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Namizno orodje, ki na rezini označi tumor in poda približno velikost.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'rezultat zaznavanja na testnih rezinah. Nekateri testni pacienti so morda tudi v učnih podatkih. Iz projekta je nastal moj članek, pri katerem sem prvi avtor, na IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Temelji na 6.789 anotiranih rezinah. Velikost je približna, ne gre za medicinsko meritev.',
  'Where would you look for the tumour? Click on the scan.': 'Kje bi vi iskali tumor? Kliknite na posnetek.',
  'You first, then the model.': 'Najprej vi, nato model.',
  Type: 'Vrsta',
  'How sure it is': 'Gotovost modela',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Pravi posnetki iz javne zbirke z odgovori hibridne različice. Nekatere od njih je model morda videl med učenjem. To ni medicinski pripomoček.',
  'Team project at VIT': 'Ekipni projekt na VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Ko se nekdo poškoduje sam na nevarnem delovišču, lahko pomoč pride prepozno.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Nosljivi senzor, ki pošilja podatke o plinu, lokaciji in srčnem utripu, in zasnova naprave, ki zazna padec in se odzove.',
  '1 patent filed': '1 patentna prijava',
  'and one design patent registered, with teams at VIT.': 'in en registriran model, z ekipami na VIT.',
  'Switch between the two devices.': 'Preklapljajte med napravama.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Preprosta risba zamisli. Več o obeh napravah je v razdelku Raziskave.',
  'Next project:': 'Naslednji projekt:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Izberite znanje in poglejte, kje sem ga uporabil. Vsaka majhna oznaka je eno mesto.',
  'Tool calling': 'Klicanje orodij',
  'Human approval': 'Človeška odobritev',
  'Vector search': 'Vektorsko iskanje',
  Evaluation: 'Evalvacija',
  'State-space models': 'Modeli prostora stanj',
  Diffusion: 'Difuzijski modeli',
  Transformers: 'Transformerji',
  'Embedded systems': 'Vgrajeni sistemi',
  'Signal processing': 'Obdelava signalov',
  'Used here': 'Uporabljeno tukaj',
  English: 'Angleščina',
  Native: 'Materni jezik',
  Hindi: 'Hindijščina',
  Swedish: 'Švedščina',
  'Beginner, learning now': 'Začetnik, še se učim',
  citations: 'citatov',
  'Co-author': 'Soavtor',
  'First author': 'Prvi avtor',
  'Design patent registered': 'Registriran model',
  'Fall protection device': 'Naprava za zaščito pri padcu',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Škatla pod vsakim balkonom. Kamera zazna padajočo osebo, škatla nižje pa izstreli močno mrežo. Delal sem pri modelu, ki vidi padec.',
  'Design number': 'Številka modela',
  Registered: 'Registrirano',
  '28 October 2024': '28. oktober 2024',
  Office: 'Urad',
  'The Patent Office, India': 'Patentni urad, Indija',
  'See the certificate': 'Oglejte si potrdilo',
  'Patent filed': 'Patentna prijava',
  'Safety helmet and wearable': 'Zaščitna čelada in nosljivi senzor',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Na nevarnih delovnih mestih meri plin, lokacijo in srčni utrip ter pošilja podatke po radiu dolgega dosega.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Za leto 2027 iščete nekoga za strojno učenje ali agentne sisteme? Pišite mi.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Strojno učenje, agentni sistemi, uporabne raziskave: opišite mi delovno mesto. Običajno odgovorim v enem dnevu.',
  'The model reads the scan.': 'Model bere posnetek.',
  'The model marks another area.': 'Model označi drugo območje.',
  Adenocarcinoma: 'Adenokarcinom',
  'Small cell carcinoma': 'Drobnocelični karcinom',
  'Large cell carcinoma': 'Velikocelični karcinom',
  'Squamous cell carcinoma': 'Ploščatocelični karcinom',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Seveda, z veseljem! Harshit išče zaposlitev za polni delovni čas od poletja 2027 na področju strojnega učenja ali agentnih sistemov. Tukaj mu lahko pišete.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit išče zaposlitev za polni delovni čas od poletja 2027 na področju strojnega učenja ali agentnih sistemov, v Stockholmu ali kjer koli v Evropi.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit je raziskovalni pripravnik na Karolinska Institutet v Stockholmu. Do decembra 2026 je bil tudi inženir UI s krajšim delovnim časom v podjetju Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit bo magistrski študij zaključil junija 2027. Od junija 2026 je raziskovalni pripravnik na Karolinska, od julija do decembra 2026 je bil inženir UI s krajšim delovnim časom, pred tem pa je opravil tri krajše prakse.',
  'What kind of job is he looking for?': 'Kakšno delo išče?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'V podjetju Massive Dynamic Sweden je Harshit z majhno ekipo zgradil UI za dva prava izdelka za kibernetsko varnost. Vprašajte ga, kako daleč je prišel vsak od njiju.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate išče pljučne tumorje na posnetkih CT. Kliknite tja, kamor bi pogledali, nato pa poglejte, kaj označi model.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'To so njegove zaposlitve in prakse. Zelena luč pomeni, da tam še dela, rdeča pa, da je delo zaključeno.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Vsaka črta vodi od znanja do mesta, kjer ga je Harshit uporabil. Izberite eno in poglejte.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Naprava za zaščito pri padcu je model, registriran pri Patentnem uradu Indije. Kamere zaznajo padajočo osebo in sproži se mreža. Harshit je delal pri modelu umetne inteligence, ki vidi padec.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit je registriral en model in vložil eno patentno prijavo. Naprava za zaščito pri padcu je model, registriran pri Patentnem uradu Indije. Kamere zaznajo padajočo osebo in sproži se mreža. Harshit je delal pri modelu umetne inteligence, ki vidi padec.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Za agente Harshit uporablja LangGraph, klicanje orodij, RAG s hibridnim iskanjem, text-to-SQL, guardrails in evalvacijo.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Za strojno učenje Harshit uporablja PyTorch, flow matching, modele prostora stanj, difuzijske modele, transformerje, računalniški vid, Grad-CAM in SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Za inženirsko delo Harshit uporablja Python, SQL, FastAPI, PostgreSQL, Docker, MLflow in MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit uči modele, gradi agente in meri, kje se motijo.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit zaključuje magistrski študij strojnega učenja na KTH v Stockholmu. Na Karolinska Institutet uči generativne modele, ki posnemajo drobne gibe naših oči, ker je pravih posnetkov malo.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Leta 2026 je Harshit v podjetju Massive Dynamic Sweden gradil tudi agente UI, ki pripravljajo in pregledujejo varnostne politike, vsako spremembo pa odobri človek. V njegovih lastnih projektih agent popravlja kodo, drug sistem pa odgovarja na vprašanja iz baze z milijonom vrstic.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Pred tem se je Harshit ukvarjal s slikanjem raka v bolnišnici Tata Memorial Hospital ter z antenami in radarjem v indijskih agencijah za vesoljske in obrambne raziskave. Tam je delal s tkivnimi preparati in simulacijami anten.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit ima 16 člankov in poglavij v knjigah, pri osmih od njih je prvi avtor. Citirani so bili 190-krat.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit je imel sedem delovnih mest v raziskavah, industriji in študentski raketni ekipi, na Švedskem in v Indiji.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Za zaščitno čelado z nosljivim senzorjem je vložena patentna prijava. Na nevarnih delovnih mestih meri plin, lokacijo in srčni utrip ter pošilja podatke po radiu dolgega dosega.',
  '43,808.94': '43.808,94',
  'You and the model agree.': 'Z modelom se ujemate.',
  'The model marks this area.': 'Model označi to območje.',
  Gas: 'Plin',
  Location: 'Lokacija',
  Pulse: 'Utrip',
  'The camera on the 4th floor sees somebody fall.': 'Kamera v nadstropju 4 vidi, da nekdo pada.',
  'A signal runs down to the 2nd floor.': 'Signal steče navzdol do nadstropja 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Tam škatla iztegne dve teleskopski palici in razpre mrežo.',
  'The net catches the person.': 'Mreža ujame človeka.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Odgovarjajo na vprašanja na podlagi vaših podatkov, pripravljajo dokumente in popravljajo kodo. Nič se ne spremeni, dokler tega ne odobri človek.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Njegovi agenti odgovarjajo na vprašanja na podlagi podatkov, pripravljajo dokumente in popravljajo kodo. Nič se ne spremeni, dokler tega ne odobri človek.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'To vidi kamera v škatli. Model pregleda vsako sliko, ne zmeni se za ptico, najde osebo in ugotovi, da gre za padec. Nato se razpre mreža. Harshit je delal pri tem modelu.',
  'What the camera sees': 'Kaj vidi kamera',
  'Look at the whole picture once': 'Poglej celotno sliko samo enkrat',
  'Find the person, ignore the bird': 'Poišči osebo, prezri ptico',
  'It is a fall: open the net': 'To je padec: razpri mrežo',
  'A simulation. The design uses a YOLO model.': 'To je simulacija. Zasnova uporablja model YOLO.',
  'Finding this weak spot was the goal.': 'Cilj je bil najti prav to šibko točko.',
  '5,000+': '5.000+',
  0.82: '0,82',
  '99.9%': '99,9 %',
  Citations: 'Citati',
  'Papers and chapters': 'Članki in poglavja',
  'h-index': 'h-indeks',
  'i10-index': 'i10-indeks',
  'Every dot is one citation: another paper that refers to my work.':
    'Vsaka pika je en citat: drug članek, ki se sklicuje na moje delo.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Vsak krog je članek ali poglavje v knjigi. Večji ko je, pogosteje je citiran.',
  'I am the first author of these eight.': 'Pri teh osmih sem prvi avtor.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Šest člankov ima vsak vsaj šest citatov. To pomeni h-indeks 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Pet člankov ima vsak vsaj deset citatov. To pomeni i10-indeks 5.',
  'By topic': 'Po temi',
  'By year': 'Po letu',
  'Medical imaging': 'Medicinsko slikanje',
  'Internet of Things': 'Internet stvari',
  'Materials and electronics': 'Materiali in elektronika',
  'Book chapter': 'Poglavje v knjigi',
  Preprint: 'Prednatis',
  'Show all 17': 'Pokaži vseh 17',
  'Show fewer': 'Pokaži manj',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Vsaka pika je en citat. Harshitov h-indeks je 6: šest člankov ima vsak vsaj šest citatov. Njegov i10-indeks je 5.',
  'Done. The page speaks your language now.': 'Končano. Stran zdaj govori vaš jezik.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit študira na KTH od avgusta 2025. Pred tem je od leta 2021 do 2025 študiral na VIT v Indiji.',
};

export const drawnWords = {
  question: 'Vprašanja',
  plan: 'Načrt',
  search: 'Iskanje',
  code: 'Koda',
  data: 'Podatki',
  model: 'Model',
  check: 'Preverjanje',
  answer: 'Odgovori',
  board: 'Simuliran rezultat',
  retry: 'Nov poskus',
};

export const phrases = {
  show: ['pokažite mi', 'pelji me na', 'pokaži mi', 'pojdi na', 'pojdi k', 'prikaži', 'pokaži', 'odpri'],
  stop: ['stop', 'ustavi', 'nehaj'],
};
