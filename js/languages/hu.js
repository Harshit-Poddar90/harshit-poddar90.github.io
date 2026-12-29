// Hungarian. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Nyelv',
  'Hire me': 'Kapcsolat',
  About: 'Rólam',
  Projects: 'Projektek',
  Agents: 'Ügynökök',
  Experience: 'Tapasztalat',
  Education: 'Tanulmányok',
  Skills: 'Készségek',
  Research: 'Kutatás',
  'I build AI agents, then try to break them.': 'AI-⁠ügynököket építek, aztán tesztelem, mikor hibáznak.',
  'Looking for a full-time role': 'Teljes munkaidős állást keresek',
  'from summer 2027, anywhere in Europe': '2027 nyarától, bárhol Európában',
  'Machine learning engineer': 'Gépi tanulási mérnök',
  'AI engineer': 'AI-mérnök',
  'LLM agents and evaluation': 'LLM-ügynökök és kiértékelés',
  'Generative models': 'Generatív modellek',
  'Computer vision': 'Gépi látás',
  'Download CV': 'Önéletrajz (angol)',
  'About me': 'Rólam',
  'Looking for': 'Amit keresek',
  Studying: 'Tanulmányok',
  Now: 'Jelenleg',
  Contact: 'Kapcsolat',
  'Write to me': 'Írjon nekem',
  or: 'vagy',
  'Repairs code': 'Kódot javít',
  'English to SQL': 'Angolból SQL',
  'Car paths': 'Autók útja',
  'Guesses car routes': 'Útvonalat jósol',
  'Dance or tempo': 'Tánc vagy tempó',
  'Tests a music model': 'Zenei modellt tesztel',
  'Finds tumours': 'Daganatot keres',
  'Safety devices': 'Védőeszközök',
  'Gas and falls': 'Gáz és esés',
  'PatchPilot repairs crashing Python code': 'A PatchPilot kijavítja az összeomló Python-kódot',
  'LLM calls': 'LLM-hívás',
  'fixes remembered': 'megjegyzett javítás',
  'How it works': 'Így működik',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'LangGraph-állapotgép, amely minden módosítás előtt megáll. Minden tracebackből beágyazás készül, és a rendszer ezt keresi meg a pgvectorban. 0,90 feletti hasonlóságnál a tárolt javítást használja újra, LLM-hívás nélkül. Egyébként a Gemini ír egy javítást, a szkript újra lefut, és a javítás akkor mentődik el, ha az eredeti hiba eltűnt. Az MLflow minden promptot, tokenszámot és lépésidőt rögzít.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Még nincs sandboxa és időkorlátja, ezért csak olyan kódot adjon neki, amelyben megbízik. A „javítva” azt jelenti, hogy az első hiba eltűnt, nem azt, hogy minden teszt sikeres. Ez a demó a repository példaszkriptjét követi, amelybe két hibát szándékosan beépítettünk.',
  'See PatchPilot on GitHub': 'PatchPilot a GitHubon',
  Run: 'Futtat',
  Think: 'Gondolkodik',
  'Ask you': 'Megkérdezi',
  Fix: 'Javít',
  'The script crashed': 'A szkript összeomlott',
  'Ask the Bank answers questions with SQL you can check':
    'Az Ask the Bank ellenőrizhető SQL-lel válaszol a kérdésekre',
  'What is the average account balance?': 'Mennyi az átlagos számlaegyenleg?',
  'How many loans defaulted?': 'Hány hitelt nem fizettek vissza?',
  'How many gold cards were issued in 1996?': 'Hány aranykártyát adtak ki 1996-ban?',
  'Delete all the loans (DELETE FROM loan)': 'Az összes hitel törlése (DELETE FROM loan)',
  Find: 'Keres',
  Write: 'Ír',
  Check: 'Ellenőriz',
  '76 loans': '76 hitel',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 lezárult, de nem fizették vissza, 45 még fut, de tartozással. Minden válaszhoz tartozik a lekérdezés is, így bárki ellenőrizheti.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Egy pont egy sort jelöl, és hogy melyik pontok világítanak, az kitalált. Az első három válasz a szabályalapú változatból lett elmentve. Az utolsó azt mutatja, ahogy az ellenőr elutasít egy DELETE utasítást. Itt nem fut élő AI-modell.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'A BM25 és a beágyazásalapú keresés együtt választja ki a megfelelő táblákat. Az alábbi teszt beágyazások helyett egyszerűbb szövegegyezést használt. A modell öt előkeresett példa alapján írja meg az SQL-t. Egy parser szintaxisfává alakítja, és kikényszeríti, hogy egyetlen SELECT legyen, csak engedélyezett elemekkel és korlátozott sorszámmal. A sikertelen lekérdezés a pontos hibaüzenettel kerül vissza, legfeljebb két javításra.',
  'See the code and test questions': 'Kód és tesztkérdések megtekintése',
  'No rules': 'Szabályok nélkül',
  'With rules': 'Szabályokkal',
  'How we tested it': 'Hogyan teszteltük',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'A németországi Aachen egyik kereszteződésének drónfelvételeit használtuk az inD adathalmazból (Bock et al., 2020). Azt mértük, hogy egy útvonal lehetséges-e, nem azt, hogy mennyire áll közel a valódihoz. Háromféleképpen próbáltuk beépíteni a szabályokat. Amelyik egy egyszerű tesztalakzaton a legjobban működött, az ötször rángatózóbbá tette a megjósolt vezetést, tehát az egyszerű teszt nem volt elég. A szabályoknak ára is van: az útvonalak körülbelül 11%-kal kevésbé változatosak, kevesebb kanyarral.',
  'See our KTH group study': 'KTH-s csoportos tanulmányunk',
  of: '/',
  'guesses stay on this road.': 'előrejelzés marad az úton.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'A fehér az úton marad, a piros letér róla, a sárga az autó valódi útja. Ez egy kitalált forgalmat mutató rajz, nem a modell vagy annak adatai.',
  'The method: random dots become a shape': 'A módszer: véletlenszerű pontokból alakzat lesz',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'A neve flow matching. Minden pont véletlenszerű helyről indul, és egy neurális háló apránként megmondja neki, merre mozduljon. Autóknál az eredmény egy útvonal. Itt egy gyűrű, az az egyszerű alakzat, amelyet először teszteltünk.',
  'Random noise': 'Véletlen zaj',
  'Neural network': 'Neurális háló',
  'New data': 'Új adat',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 hangrészlet, 30 hangszín- és 20 ritmusjellemző, random forest és SVM, egymásba ágyazott ötszörös keresztvalidáció. A látható pontszámok a random forest macro-F1 értékei. Kontrollként a részleteket megnyújtottuk, majd vissza is alakítottuk. Ez csak körülbelül 11 pontba kerül, tehát a visszaesés nagy része a tempóból ered, nem a feldolgozásból.',
  'Read the study on GitHub': 'A tanulmány a GitHubon',
  'Rhythm model': 'Ritmusmodell',
  'Timbre model': 'Hangszínmodell',
  'Tempo alone': 'Csak a tempó',
  'Tempo change': 'Tempóváltás',
  'Original tempo': 'Eredeti tempó',
  'Pure guessing would score 12.5%.': 'Puszta találgatással 12,5% jönne ki.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'A táncosok az Ön tempóját követik. A sárga fények az eredeti ütemet tartják.',
  'LungMate finds lung tumours in CT scans': 'A LungMate tüdődaganatokat talál CT-felvételeken',
  'on test slices': 'a tesztszeleteken',
  'on validation slices': 'a validációs szeleteken',
  'See LungMate on GitHub': 'LungMate a GitHubon',
  'Two safety devices for dangerous work': 'Két védőeszköz veszélyes munkákhoz',
  'Safety wearable': 'Viselhető védőeszköz',
  'Fall protection': 'Zuhanásvédelem',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Veszélyes helyszínekről küld gázszinteket, helyzetet és pulzust nagy hatótávolságú rádión. Szabadalmi bejelentés benyújtva.',
  'See the fall detector design': 'Az esésérzékelő terve',
  'Inside an agent': 'Egy ügynök belseje',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Hogyan lesz egy kérdésből válasz, és hogyan ellenőrzöm, hogy a válaszok helyesek. Kapcsoljon ki egy elemet, és figyelje a pontszámot.',
  'This is a simulation, not a measured result.': 'Ez szimuláció, nem mért eredmény.',
  Clear: 'Törlés',
  'Who are you?': 'Kicsoda Ön?',
  'AI engineer, part-time': 'AI-mérnök, részmunkaidőben',
  'Two safety devices': 'Két védőeszköz',
  '2021 to 2025': '2021–2025',
  'Machine learning in Sweden, electronics in India.': 'Gépi tanulás Svédországban, elektronika Indiában.',
  'M.Sc. Machine Learning': 'M.Sc. gépi tanulás',
  'KTH Royal Institute of Technology, Stockholm': 'KTH Királyi Műszaki Egyetem, Stockholm',
  'B.Tech. Electronics and Communication': 'B.Tech. elektronika és hírközlés',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Jelfeldolgozás, beágyazott rendszerek és antennák. Rendezvényeket szerveztem az IEEE hallgatói csoportjában.',
  'International Student Ambassador': 'Nemzetközi hallgatói nagykövet',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Segítek a leendő nemzetközi hallgatóknak megismerni a KTH gépi tanulás szakát.',
  'Read my KTH profile': 'KTH-s profilom',
  'Agents and LLMs': 'Ügynökök és LLM-ek',
  'Machine learning': 'Gépi tanulás',
  Engineering: 'Fejlesztés',
  Languages: 'Nyelvek',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 cikk és könyvfejezet, ebből nyolcban első szerző. 190 hivatkozás.',
  'Raman Award, twice': 'Raman Award, kétszer',
  'For research and innovation at VIT': 'Kutatásért és innovációért a VIT-en',
  'Full list on Google Scholar': 'Teljes lista a Google Scholaron',
  'Your name': 'Az Ön neve',
  'Your email': 'Az Ön e-mail-címe',
  Message: 'Üzenet',
  'Send message': 'Üzenet küldése',
  'Czech koruna, averaged over 4,500 accounts.': 'Cseh korona, 4500 számla átlaga.',
  '5 cards': '5 kártya',
  'It works out which columns hold “gold” and “1996”.': 'Kideríti, mely oszlopokban szerepel a „gold” és az „1996”.',
  Blocked: 'Letiltva',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Csak SELECT lekérdezés engedélyezett. Ez el sem jutott az adatbázisig.',
  '10% slower': '10%-kal lassabb',
  '5% slower': '5%-kal lassabb',
  '2% slower': '2%-kal lassabb',
  '2% faster': '2%-kal gyorsabb',
  '5% faster': '5%-kal gyorsabb',
  '10% faster': '10%-kal gyorsabb',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Arra tervezték, hogy észlelje a magasból való zuhanást, és magától bekapcsolja a védelmet. Lajstromozott formatervezési minta.',
  'Personal project': 'Saját projekt',
  'Research intern': 'Kutatógyakornok',
  'Jun 2026 to now': '2026. júniustól máig',
  'Simulation engineer in a student rocket team': 'Szimulációs mérnök egy hallgatói rakétacsapatban',
  'Sep 2025 to Jun 2026': '2025. szept. – 2026. jún.',
  'First-author paper': 'Elsőszerzős cikk',
  'Summer intern': 'Nyári gyakornok',
  'Jun to Jul 2024': '2024. június–július',
  'Nov to Dec 2023': '2023. november–december',
  'Sep to Oct 2023': '2023. szeptember–október',
  'Research assistant': 'Kutatási asszisztens',
  'Mar to Jun 2023': '2023. március–június',
  Approve: 'Engedélyezés',
  Block: 'Letiltás',
  'It has never seen this crash': 'Ezt a hibát még sosem látta',
  'Paused. May it fix this?': 'Megállt. Kijavíthatja?',
  'Approve fix': 'Engedélyezem',
  Reject: 'Elutasítom',
  Fixing: 'Javítás folyik',
  'First bug fixed, second one found': 'Első hiba kijavítva, jött egy második',
  'Another new crash': 'Újabb ismeretlen hiba',
  'The script runs, and both fixes are saved': 'A szkript fut, mindkét javítás elmentve',
  'Break it again': 'Rontsa el újra',
  'It remembers this one': 'Erre már emlékszik',
  'It remembers this one too': 'Erre is emlékszik',
  'Fixed again, with no new LLM calls': 'Újra kijavítva, új LLM-hívás nélkül',
  'You said no, so it stops': 'Ön nemet mondott, ezért leáll',
  Sending: 'Küldés',
  'Thank you, your message is on its way.': 'Köszönöm, az üzenete úton van.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Ez nem sikerült. Kérem, írjon inkább a LinkedInen.',
  Tools: 'Eszközök',
  Checker: 'Ellenőr',
  'Second try': 'Második próba',
  'Several parts are off. Watch the errors grow.': 'Több elem ki van kapcsolva. Figyelje, hogyan szaporodnak a hibák.',
  'No tools: the agent answers without looking anything up.':
    'Eszközök nélkül: az ügynök úgy válaszol, hogy semminek nem néz utána.',
  'No checker: wrong answers go straight through.': 'Ellenőr nélkül: a rossz válaszok egyenesen átjutnak.',
  'No second try: a caught mistake still goes out.': 'Második próba nélkül: az észrevett hiba is kimegy.',
  'Everything is on, so most answers are right.': 'Minden be van kapcsolva, ezért a legtöbb válasz helyes.',
  'So far in this demo': 'Eddig ebben a demóban',
  'A scripted replay, not a live AI model.': 'Előre megírt visszajátszás, nem élő AI-modell.',
  'This installs a missing part. Nothing changes until you approve.':
    'Ez egy hiányzó csomagot telepít. Semmi sem változik, amíg Ön nem engedélyezi.',
  'That call does not exist. Nothing changes until you approve.':
    'Ilyen függvényhívás nem létezik. Semmi sem változik, amíg Ön nem engedélyezi.',
  'How often is it right?': 'Milyen gyakran ad helyes választ?',
  'AI model (Claude Sonnet 5.6)': 'AI-modell (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Egyszerű szabályok, AI nélkül',
  '56 of 65, 86%': '65-ből 56, 86%',
  '24 of 65, 37%': '65-ből 24, 37%',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Egy vonal egy tesztkérdés. Az AI-modellel a rendszer mind az 5 olyan kérdést is elutasította, amelyre az adatokból nem lehet válaszolni. Ez egyetlen futás 2026. december 24-én, ezért a valódi eredmény valószínűleg 76% és 93% között van. Ebben a tesztben az ellenőrnek egyetlen lekérdezést sem kellett letiltania.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'A teszt a valódi eredményeket a várt eredményekkel veti össze. Az AI-modell ügynökként futott ebben a folyamatban, élő API-hívás helyett, és nem láthatott a tesztkérdésekhez túl hasonló példákat. A legtöbb hibás válasz a helyes tényeket tartalmazta más formában, például egy plusz oszloppal. Az alapértelmezett modellt, a Geminit még nem pontoztuk.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'A pontszám mAP@0.5, a detektorok szokásos mérőszáma, egy sima YOLOv11s modellel. A tesztszeletek a négy ráktípusból hármat fednek le, és lehetnek köztük a tanítóadatokban szereplő betegek. A cikk hibrid felépítése, később újra megépítve, gyengébben teljesít: 75% a validációs szeleteken. Ezek a négy ráktípusból kettőt fednek le.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Ő Harshit. A KTH-n tanul, és a Karolinska Institutetnél kutat.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'A PatchPilot kijavítja az összeomló Python-kódot, de mielőtt bármit módosítana, megkérdez egy embert.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Tegyen fel egy kérdést angolul, és az Ask the Bank ellenőrizhető adatbázis-lekérdezést készít belőle.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Ez a modell megjósolja, merre halad tovább egy autó. Kapcsolja be a szabályokat, és az előrejelzések az úton maradnak.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Úgy tűnt, hogy ez a modell ismeri a táncokat. Valójában főleg azt tanulta meg, milyen gyors a zene.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Két eszköz veszélyes munkákhoz: az egyik gáz-, helyzet- és pulzusadatokat küld, a másik az esést érzékeli.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Ez történik egy ügynök belsejében. Kapcsoljon ki egy elemet, és figyelje, hogyan esik a pontszám.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'A kérdést lépésekre bontjuk. Az eszközök összegyűjtik a tényeket, egy modell megírja a választ, az ellenőr pedig a rossz válaszokat visszaküldi egy második próbára.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit 2027 júniusáig gépi tanulást tanul a KTH-n. Előtte elektronikát tanult Indiában.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshitnak 16 cikke és könyvfejezete van, ebből nyolcban ő az első szerző.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Két példa: a LungMate a tüdőrákról, és egy tanulmány a kvázikristályokról az Optical Materials folyóiratban. A teljes lista a Google Scholaron található.',
  'Write to Harshit here. He usually replies within a day.':
    'Itt írhat Harshitnak. Általában egy napon belül válaszol.',
  'Dark mode it is.': 'Rendben, sötét mód.',
  'Light mode it is.': 'Rendben, világos mód.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Az ellenőr most ki van kapcsolva. A rossz válaszok átjutnak, úgyhogy figyelje a pontszámot.',
  'The checker is on again.': 'Az ellenőr újra be van kapcsolva.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Az eszközök most ki vannak kapcsolva. A modellnek találgatnia kell, úgyhogy figyelje a pontszámot.',
  'The tools are on again.': 'Az eszközök újra be vannak kapcsolva.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Elvettem tőle az eszközöket. A modellnek most találgatnia kell, úgyhogy figyelje a pontszámot.',
  'The music is 10% faster now. Look at the red line.': 'A zene most 10%-kal gyorsabb. Nézze a piros vonalat.',
  'The music is 10% slower now. Look at the red line.': 'A zene most 10%-kal lassabb. Nézze a piros vonalat.',
  'With the rules, the guesses stay on the road.': 'A szabályokkal az előrejelzések az úton maradnak.',
  'Without rules, some guesses leave the road.': 'Szabályok nélkül néhány előrejelzés letér az útról.',
  'Approved. Now it repairs the script.': 'Engedélyezve. Most kijavítja a szkriptet.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Még nem kér engedélyt. Várjon néhány másodpercet, aztán szóljon újra.',
  'Here is the CV.': 'Itt az önéletrajz.',
  'Here is LinkedIn.': 'Itt a LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Itt a GitHub, a projektek kódjával.',
  'Here is Google Scholar, with all his papers.': 'Itt a Google Scholar, az összes cikkel.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Figyeljen: a rendszer megírja a lekérdezést, az ellenőr pedig elolvassa. Csak biztonságos lekérdezés fut le.',
  'I could not find that on this page. You can ask Harshit here.':
    'Ezt nem találtam ezen az oldalon. Itt megkérdezheti Harshitot.',
  'Want to know more?': 'Szeretne többet megtudni?',
  'Stop the tour': 'Bemutató leállítása',
  'Show me around': 'Vezessen körbe',
  'Show me LungMate': 'LungMate megnyitása',
  'Turn the checker off': 'Ellenőr kikapcsolása',
  'Make the music faster': 'Gyorsabb zene',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Átkutatom ezt az oldalt, és megnyomom a gombjait. Itt nem fut AI-modell, a hangomat pedig számítógép állítja elő.',
  'Ask, or say where to go': 'Kérdés vagy úti cél',
  Go: 'Mehet',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Harshit asszisztense vagyok, a nyíl ezen az oldalon. Átkutatom az oldalt, és megnyomom a gombokat Ön helyett. Bennem nem fut AI-modell.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar AI-mérnök, a stockholmi KTH gépi tanulás mesterszakos hallgatója. AI-ügynököket épít, és teszteli, hol hibáznak.',
  'That is a question for Harshit himself. You can write to him here.':
    'Ezt érdemes magától Harshittól megkérdezni. Itt írhat neki.',
  'You can write to Harshit here. He usually replies within a day.':
    'Itt írhat Harshitnak. Általában egy napon belül válaszol.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit Stockholmban él, és Európán belül bárhová szívesen költözik.',
  'That is not on this page. You can ask Harshit himself.':
    'Ez nem szerepel az oldalon. Megkérdezheti magát Harshitot.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Olyan ügynököket épít, amelyek kérdeznek, mielőtt cselekszenek, és teszteli, hol hibáznak a modellek. A legtöbb projektjének kódja nyilvános, így ellenőrizheti.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Kezdje az Ask the Bank projekttel. Valódi teszt áll mögötte: 65 kérdésből 56 helyes, egyszerű szabályokkal viszont csak 24.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit várhatóan 2027 júniusában végez a KTH-n. Tanulmányai mellett a Karolinska Institutetnél kutat.',
  'You are welcome!': 'Szívesen!',
  'Hello! Ask me about Harshit, or tell me where to go.':
    'Üdvözlöm! Kérdezzen Harshitról, vagy mondja meg, hová menjek.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Üdvözlöm! Harshit asszisztense vagyok. Kérdezzen róla, vagy mondja meg, hová menjek.',
  "Harshit's assistant": 'Harshit asszisztense',
  'LLM evaluation studies': 'LLM-kiértékelő vizsgálatok',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Fizetett résztvevő a Google DeepMind és az Andon Labs vizsgálataiban',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'A csapat a németországi Aachen egyik kereszteződésének drónfelvételeit használta. Azt mérték, hogy egy útvonal lehetséges-e, nem azt, hogy mennyire áll közel a valódihoz.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'A neve flow matching. Minden pont véletlenszerű helyről indul, és egy neurális háló apránként megmondja neki, merre mozduljon. Autóknál az eredmény egy útvonal.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    '698 hangrészletet és egymásba ágyazott keresztvalidációt használtak. Kontrollként a részleteket megnyújtották, majd vissza is alakították. Ez csak körülbelül 11 pontba kerül, tehát a visszaesés nagy része a tempóból ered.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Itt láthatja, hogyan lesz egy kérdésből válasz, és hogyan ellenőrzi Harshit, hogy a válaszok helyesek. Kapcsoljon ki egy elemet, és figyelje a pontszámot.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit kétszer nyerte el a Raman Awardot, a VIT-en végzett kutatásért és innovációért.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Harshit a VIT-en csapatban dolgozva egy szabadalmi bejelentést tett, és egy formatervezési mintát lajstromoztatott, mindkettőt védőeszközökre.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit fizetett résztvevőként vett részt LLM-kiértékelő vizsgálatokban a Google DeepMind és az Andon Labs számára.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Harshit anyanyelvi szinten beszél angolul és hindiül. Svédül kezdő szinten tud, és most tanulja.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit gépi tanulást tanul a stockholmi KTH Királyi Műszaki Egyetemen. Várhatóan 2027 júniusában diplomázik.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit 2021 és 2025 között elektronikát és hírközlést tanult az indiai Vellore Institute of Technology egyetemen. Rendezvényeket is szervezett az IEEE hallgatói csoportjában.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit nemzetközi hallgatói nagykövet. Segít a leendő nemzetközi hallgatóknak megismerni a KTH gépi tanulás szakát.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Főleg Python és SQL. Ezekkel az eszközökkel dolgozik Harshit.',
  'Ask me': 'Kérdezzen',
  'Skip to the content': 'Ugrás a tartalomra',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Ezen az oldalon nincs e-mail-cím, de az űrlap közvetlenül Harshithoz érkezik. Általában egy napon belül válaszol.',
  Working: 'Dolgozik',
  Listening: 'Figyel',
  'Explain this part': 'Rész magyarázata',
  Searching: 'Keres',
  Reading: 'Olvas',
  Writing: 'Ír',
  'best of': 'legjobb ebből:',
  passages: 'szövegrész',
  'Jul to Dec 2026': '2026. júl.–dec.',
  'Harshit builds AI agents, then tries to break them.': 'Harshit AI-ügynököket épít, aztán teszteli, mikor hibáznak.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'Az oldalon látható PatchPilot-demó előre megírt visszajátszás, nem élő AI-modell.',
  Speaking: 'Beszél',
  'Dark mode': 'Sötét mód',
  'Light mode': 'Világos mód',
  'Who is Harshit?': 'Ki az a Harshit?',
  'Why should we hire him?': 'Miért vegyük fel őt?',
  'Can I hire him?': 'Felvehetem őt?',
  'When can he start?': 'Mikor tud kezdeni?',
  'Does he need a visa?': 'Kell neki vízum?',
  'How can I contact him?': 'Hogyan érhetem el?',
  'Where does he work?': 'Hol dolgozik?',
  'How much experience does he have?': 'Mennyi tapasztalata van?',
  'Which programming languages does he use?': 'Milyen programnyelveket használ?',
  'Where did he study?': 'Hol tanult?',
  'Where does he live?': 'Hol lakik?',
  'Which languages does he speak?': 'Milyen nyelveken beszél?',
  'What is his best project?': 'Melyik a legjobb projektje?',
  'When does he graduate?': 'Mikor diplomázik?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Gépi tanulás mesterszakos hallgató a stockholmi KTH-n és kutatógyakornok a Karolinska Institutetnél. Részmunkaidős AI-mérnökként dolgoztam a Massive Dynamic Swedennél.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'gépi tanulás vagy ügynökalapú rendszerek területén, 2027 nyarától, bárhol Európában',
  'I train models, build agents, and measure where they go wrong.':
    'Modelleket tanítok, ügynököket építek, és mérem, hol hibáznak.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'A gépi tanulás mesterszakot fejezem be a stockholmi KTH-n. A Karolinska Institutetnél olyan generatív modelleket tanítok, amelyek a szemünk apró mozgásait utánozzák, mert valódi felvételből kevés van.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    '2026-ban a Massive Dynamic Swedennél AI-ügynököket is építettem, amelyek biztonsági szabályzatokat fogalmaznak meg és ellenőriznek, és minden módosítást ember hagy jóvá. Saját projektjeimben egy ügynök kódot javít, egy másik rendszer pedig egy egymillió soros adatbázisból válaszol kérdésekre.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Azelőtt daganatos betegségek képalkotó vizsgálataival foglalkoztam a Tata Memorial Hospital kórházban, valamint antennákkal és radarokkal India űr- és védelmi kutatási szervezeteinél. Ezeken a helyeken szövettani metszetekkel és antennaszimulációkkal dolgoztam.',
  'Looking for a full-time role from summer 2027': 'Teljes munkaidős állást keresek 2027 nyarától',
  'Agentic systems engineer': 'Ügynökalapú rendszerek mérnöke',
  'Applied scientist': 'Alkalmazott kutató',
  'In Stockholm or anywhere in Europe.': 'Stockholmban vagy bárhol Európában.',
  Publications: 'Publikáció',
  '190 citations, first author on eight': '190 hivatkozás, nyolcban első szerző',
  Inventions: 'Találmányok',
  '1 design patent registered, 1 patent filed': '1 lajstromozott formatervezési minta, 1 szabadalmi bejelentés',
  Roles: 'Pozíció',
  'Research, industry and a rocket team, in Sweden and India':
    'Kutatás, ipar és egy rakétacsapat, Svédországban és Indiában',
  'Studying now': 'Jelenlegi tanulmányok',
  'Aug 2025': '2025. aug.',
  done: 'kész',
  'Jun 2027': '2027. jún.',
  Completed: 'Lezárult',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. elektronikai és híradástechnikai mérnök',
  'Active now': 'Jelenleg aktív',
  'What it was about, how I did it, and what came out. Newest first.':
    'Miről szólt, hogyan csináltam, és mi lett belőle. A legújabbak elöl.',
  'Next: your team?': 'Következő: az Ön csapata?',
  'Full-time from summer 2027.': 'Teljes munkaidőben 2027 nyarától.',
  'Working there now': 'Jelenlegi munkahely',
  What: 'Miről szólt',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'A szemünk akkor is apró mozgásokat végez, amikor egyetlen pontra nézünk. Jó felvételből kevés van, ezért nincs elég adat a modellek tanításához.',
  How: 'Hogyan',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'PyTorchban flow matching módszerrel egy állapottér-modellt tanítok, valódi szemkövetéses felvételeken. Összevetettem két másik generatív modelltípussal: diffúziós modellel és GAN-nal.',
  Outcome: 'Eredmény',
  'In progress': 'Folyamatban',
  'The work is still in progress, so there are no results to show yet.':
    'A munka még folyamatban van, ezért még nincs bemutatható eredmény.',
  'What it was about, and how': 'Miről szólt, és hogyan',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'A biztonsági szabályzatok kézzel, lépésről lépésre készültek. Egy kis csapattal megépítettem a mesterséges intelligenciát két kiberbiztonsági termékhez: ezek az O-⁠LISTIC és a KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: LangGraphra épülő Python-ügynökök, amelyek kérdéseket tesznek fel, majd megfogalmazzák, szerkesztik és ellenőrzik a szabályzatot. KIOKU, egy képzési platform: AI, amely képzési modulokat állít össze, és kiválasztja a csapatnak leginkább szükséges gyakorlatokat.',
  'cybersecurity products': 'kiberbiztonsági termék',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Az ügynökök kérdeznek, fogalmaznak, szerkesztenek és ellenőriznek, és minden módosítást ember hagy jóvá. A KIOKU funkciói bekerültek a termékbe.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'A repülésvezérlő szoftvert repülés előtt tesztelni kell, de nem lehet minden teszthez rakétát indítani.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'A Freyja hardware-in-the-loop szimulátoron dolgoztam: valódi elektronika fut szimulált rakétaelemekkel, valós időben. A teszteken és a rendszer validálásán is dolgoztam.',
  'Real time': 'Valós idő',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'A csapat a földön tesztelheti és validálhatja a beágyazott repülésvezérlő szoftverét.',
  'India’s defence research organisation': 'India védelmi kutatási szervezete',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'A fázisvezérelt antennarácsos radar több száz kis antennával irányítja a nyalábját. Mi történik, ha közülük néhány meghibásodik?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'MATLAB-ban egy 8 × 60 elemes antennarácsot modelleztem élőben frissülő felülettel, és elemeztem, hogyan gyengül a radar.',
  'antennas in the model': 'antenna a modellben',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Egy eszköz, amely azonnal megmutatja a hatást, és egy elemzés, amely segít hibatűrő radart tervezni.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Az orvosok a szövet sejtmagjait vizsgálják a daganat megítéléséhez. Melyik modell rajzolja körül őket a legjobban?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'A U-Net és a YOLOv8 összehasonlítása hét szervből származó 37 szövettani metszeten. Grad-CAM és SHAP segítségével megmutattam a klinikusoknak, mit néznek a modellek.',
  'recall: how much of the nuclei U-Net found': 'érzékenység (recall): a U-Net által megtalált sejtmagok aránya',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'A U-Net tisztább körvonalakat rajzolt, 0,82 recall és 0,63 IoU értékkel (mennyire fedik egymást a körvonalak). A YOLOv8-nak körülbelül 24%-kal kevesebb időre volt szüksége, hasonló pontosság mellett.',
  'India’s space agency': 'India űrügynöksége',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'A mentőműholdak fogják a vészjelzéseket. Ezek a jelek nagyon gyengék, mire leérnek a földre.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Egy szimulált 16 × 16 elemes antennarácsot optimalizáltam Ansys HFSS-ben, és két módszerrel, MVDR-rel és LCMV-vel irányítottam a nyalábját.',
  'antennas in the simulation': 'antenna a szimulációban',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'A jel tisztábban kiemelkedik a zajból: a szimulációban több mint 20%-kal jobban.',
  'Which TV adverts move people, and how much?': 'Mely tévéreklámok hatnak az emberekre, és mennyire?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Python-folyamatot építettem, amely megtisztítja a felmérés adatait, és hangulatelemzést végez a több mint 200 reklámra adott válaszokon.',
  'survey answers': 'válasz a felmérésben',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Mennyire hatott az emberekre saját bevallásuk szerint az egyes reklámok, a meggyőzés több mint tíz skáláján.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'A képek azt mutatják, miről szólt az egyes munka. Nem a munkák adatai vagy eredményei.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Hat probléma, és amit a megoldásukra építettem. Válasszon egyet, és próbálja ki.',
  'The problem': 'A probléma',
  'The answer is in the database, but only people who know SQL can get it out.':
    'A válasz ott van az adatbázisban, de csak az tudja kinyerni, aki ismeri az SQL-t.',
  'What I built': 'Amit építettem',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Ön egyszerű angol nyelven kérdez. A rendszer SQL-t ír egy egymillió soros banki adatbázishoz, ellenőrzi, és megmutatja Önnek.',
  'The result': 'Az eredmény',
  '56 of 65': '56 / 65',
  'test questions right. Simple rules got 24.': 'tesztkérdés helyes. Az egyszerű szabályok 24-et értek el.',
  'Pick a question and watch the answer being built.': 'Válasszon egy kérdést, és nézze, hogyan épül fel a válasz.',
  'A script crashes, and somebody has to stop and find out why.':
    'Egy szkript összeomlik, és valakinek meg kell állnia kideríteni, miért.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Egy ügynököt, amely elolvassa a hibát, emlékszik minden bevált javításra, és ha kell, újat ír.',
  '0 LLM calls': '0 LLM-hívás',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'olyan hibánál, amelyet már kijavított. Az LLM nagy nyelvi modellt jelent. Egy példaszkripten bemutatva, és semmi sem változik, amíg Ön jóvá nem hagyja.',
  'Watch it find the bug, then press Approve fix.':
    'Nézze meg, ahogy megtalálja a hibát, majd nyomja meg az „Engedélyezem” gombot.',
  'This dance classifier had mostly learned the tempo': 'Ez a táncosztályozó főleg a tempót tanulta meg',
  'KTH group project': 'KTH-s csoportprojekt',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Egy modell hang alapján nevezi meg a társastáncokat. A táncot ismeri, vagy csak a sebességet?',
  'What we built': 'Amit építettünk',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Egy teszt, amely ugyanazt a zenét kicsit gyorsabban vagy lassabban játssza le, azonos hangmagasságon.',
  '82% to 18%': '82%-ról 18%-ra',
  'is how far the score falls when the music plays 10% faster.':
    'ennyit esik az eredmény, ha a zene 10%-kal gyorsabban szól.',
  'Drag the tempo and watch the red number.': 'Húzza el a tempót, és figyelje a piros számot.',
  'Car paths that stay on the road': 'Útvonalak, amelyek az úton maradnak',
  'A model that guesses where cars go next often drives them off the road.':
    'Az a modell, amely megjósolja, merre mennek tovább az autók, gyakran levezeti őket az útról.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Generatív modellt, amelyet jóslás közben egyszerű korlátok terelnek: hol van az út, és mire képes egy autó.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'az útvonalak közül tartja be az út, a sebesség és a gyorsulás korlátait. Ezek nélkül 72% volt.',
  'Switch the rules on and watch the red paths disappear.':
    'Kapcsolja be a szabályokat, és nézze, ahogy eltűnnek a piros útvonalak.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'Egy CT-felvétel több száz szeletből áll, és egy kis daganat könnyen elkerüli a figyelmet.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Asztali eszköz, amely megjelöli a daganatot egy szeleten, és durva méretet ad.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'detektálási eredmény a tesztszeleteken. Egyes tesztbetegek a tanítóadatokban is szerepelhetnek. A projektből lett az elsőszerzős cikkem: IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    '6789 annotált szelet alapján készült. A méret csak közelítő, nem orvosi mérés.',
  'Where would you look for the tumour? Click on the scan.': 'Ön hol keresné a daganatot? Kattintson a felvételre.',
  'You first, then the model.': 'Először Ön, aztán a modell.',
  Type: 'Típus',
  'How sure it is': 'Mennyire biztos',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Valódi felvételek egy nyilvános gyűjteményből, a hibrid változat válaszaival. Némelyiket a tanítás során is láthatta. Nem orvosi eszköz.',
  'Team project at VIT': 'Csapatprojekt a VIT-en',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Ha valaki egyedül sérül meg egy veszélyes munkaterületen, a segítség túl későn érkezhet.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Egy viselhető eszköz, amely gáz-, hely- és pulzusadatokat küld, és egy készülék terve, amely észleli a zuhanást, és reagál.',
  '1 patent filed': '1 szabadalmi bejelentés',
  'and one design patent registered, with teams at VIT.':
    'és egy lajstromozott formatervezési minta, VIT-es csapatokkal.',
  'Switch between the two devices.': 'Váltson a két eszköz között.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Egyszerű vázlat az ötletről. A két eszközről több is olvasható a „Kutatás” részben.',
  'Next project:': 'Következő projekt:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Válasszon egy készséget, és nézze meg, hol használtam. Minden kis jel egy hely.',
  'Human approval': 'Emberi jóváhagyás',
  'Vector search': 'Vektoros keresés',
  Evaluation: 'Kiértékelés',
  'State-space models': 'Állapottér-modellek',
  Diffusion: 'Diffúzió',
  Transformers: 'Transzformerek',
  'Embedded systems': 'Beágyazott rendszerek',
  'Signal processing': 'Jelfeldolgozás',
  'Used here': 'Itt használtam',
  English: 'Angol',
  Native: 'Anyanyelvi',
  Swedish: 'Svéd',
  'Beginner, learning now': 'Kezdő, most tanulom',
  citations: 'hivatkozás',
  'Co-author': 'Társszerző',
  'First author': 'Első szerző',
  'Design patent registered': 'Lajstromozott formatervezési minta',
  'Fall protection device': 'Zuhanásvédelmi eszköz',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Minden erkély alatt egy doboz. Egy kamera észleli a zuhanó embert, és egy lejjebb lévő doboz erős hálót lő ki. Én a zuhanást felismerő modellen dolgoztam.',
  'Design number': 'Lajstromszám',
  Registered: 'Lajstromozva',
  '28 October 2024': '2024. október 28.',
  Office: 'Hivatal',
  'The Patent Office, India': 'India Szabadalmi Hivatala',
  'See the certificate': 'Tanúsítvány megtekintése',
  'Patent filed': 'Szabadalmi bejelentés',
  'Safety helmet and wearable': 'Védősisak és viselhető eszköz',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Veszélyes munkahelyeken méri a gázt, a helyzetet és a pulzust, és nagy hatótávolságú rádión küldi el az adatokat.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    '2027-ben gépi tanulásra vagy ügynökalapú rendszerekre keres embert? Írjon nekem.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Gépi tanulás, ügynökalapú rendszerek, alkalmazott kutatás: meséljen a pozícióról. Általában egy napon belül válaszolok.',
  'The model reads the scan.': 'A modell olvassa a felvételt.',
  'The model marks another area.': 'A modell másik területet jelöl meg.',
  Adenocarcinoma: 'Adenokarcinóma',
  'Small cell carcinoma': 'Kissejtes karcinóma',
  'Large cell carcinoma': 'Nagysejtes karcinóma',
  'Squamous cell carcinoma': 'Laphámsejtes karcinóma',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Igen, örömmel! Harshit 2027 nyarától teljes munkaidős állást keres a gépi tanulás vagy az ügynökalapú rendszerek területén. Itt írhat neki.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit 2027 nyarától teljes munkaidős állást keres a gépi tanulás vagy az ügynökalapú rendszerek területén, Stockholmban vagy bárhol Európában.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit kutatógyakornok a stockholmi Karolinska Institutetnél. 2026 decemberéig részmunkaidős AI-mérnök is volt a Massive Dynamic Swedennél.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit 2027 júniusában fejezi be a mesterszakot. 2026 júniusa óta kutatógyakornok a Karolinska Institutetnél, 2026 júliusától decemberéig részmunkaidős AI-mérnök volt, azelőtt pedig három rövid szakmai gyakorlaton vett részt.',
  'What kind of job is he looking for?': 'Milyen munkát keres?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'A Massive Dynamic Swedennél Harshit egy kis csapattal két valódi kiberbiztonsági termékhez építette meg a mesterséges intelligenciát. Kérdezze meg tőle, meddig jutottak az egyes termékek.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'A LungMate tüdődaganatokat keres CT-felvételeken. Kattintson oda, ahová Ön nézne, majd nézze meg, mit jelöl meg a modell.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Ezek az ő munkái és szakmai gyakorlatai. A zöld fény azt jelenti, hogy még ott dolgozik, a piros azt, hogy lezárult.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Minden vonal egy készségtől oda vezet, ahol Harshit használta. Válasszon egyet, és nézze meg.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'A zuhanásvédelmi eszköz India Szabadalmi Hivatalánál lajstromozott formatervezési minta. A kamerák észlelik a zuhanó embert, és kilövődik egy háló. Harshit a zuhanást felismerő modellen dolgozott.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit egy formatervezési mintát lajstromoztatott, és egy szabadalmat jelentett be. A zuhanásvédelmi eszköz India Szabadalmi Hivatalánál lajstromozott formatervezési minta. A kamerák észlelik a zuhanó embert, és kilövődik egy háló. Harshit a zuhanást felismerő modellen dolgozott.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Az ügynökökhöz Harshit ezeket használja: LangGraph, tool calling, RAG hibrid kereséssel, text-to-SQL, guardrails és kiértékelés.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'A gépi tanuláshoz Harshit ezeket használja: PyTorch, flow matching, állapottér-modellek, diffúzió, transzformerek, gépi látás, Grad-CAM és SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'A mérnöki munkához Harshit ezeket használja: Python, SQL, FastAPI, PostgreSQL, Docker, MLflow és MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit modelleket tanít, ügynököket épít, és méri, hol hibáznak.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit a gépi tanulás mesterszakot fejezi be a stockholmi KTH-n. A Karolinska Institutetnél olyan generatív modelleket tanít, amelyek a szemünk apró mozgásait utánozzák, mert valódi felvételből kevés van.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    '2026-ban Harshit a Massive Dynamic Swedennél AI-ügynököket is épített, amelyek biztonsági szabályzatokat fogalmaznak meg és ellenőriznek, és minden módosítást ember hagy jóvá. Saját projektjeiben egy ügynök kódot javít, egy másik rendszer pedig egy egymillió soros adatbázisból válaszol kérdésekre.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Azelőtt Harshit daganatos betegségek képalkotó vizsgálataival foglalkozott a Tata Memorial Hospital kórházban, valamint antennákkal és radarokkal India űr- és védelmi kutatási szervezeteinél. Ezeken a helyeken szövettani metszetekkel és antennaszimulációkkal dolgozott.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshitnak 16 cikke és könyvfejezete van, ebből nyolcban ő az első szerző. Összesen 190 hivatkozást kaptak.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshitnak hét pozíciója volt a kutatásban, az iparban és egy hallgatói rakétacsapatban, Svédországban és Indiában.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'A védősisakra és a viselhető eszközre szabadalmi bejelentést tettek. Veszélyes munkahelyeken méri a gázt, a helyzetet és a pulzust, és nagy hatótávolságú rádión küldi el az adatokat.',
  '43,808.94': '43 808,94',
  'You and the model agree.': 'Ön és a modell egyetértenek.',
  'The model marks this area.': 'A modell ezt a területet jelöli meg.',
  Gas: 'Gáz',
  Location: 'Helyzet',
  Pulse: 'Pulzus',
  'The camera on the 4th floor sees somebody fall.': 'A 4. emeleti kamera látja, hogy valaki leesik.',
  'A signal runs down to the 2nd floor.': 'A jel lefut a 2. emeletre.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Ott a doboz kitol két teleszkópos rudat, és kinyit egy hálót.',
  'The net catches the person.': 'A háló elkapja az embert.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Az Ön adatai alapján válaszolnak kérdésekre, dokumentumokat fogalmaznak meg és kódot javítanak. Semmi sem változik, amíg egy ember jóvá nem hagyja.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Harshit ügynökei adatok alapján válaszolnak kérdésekre, dokumentumokat fogalmaznak meg és kódot javítanak. Semmi sem változik, amíg egy ember jóvá nem hagyja.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Ezt látja a dobozban lévő kamera. A modell minden képet megnéz, a madarat figyelmen kívül hagyja, megtalálja az embert, és megállapítja, hogy zuhan. Ekkor kinyílik a háló. Harshit ezen a modellen dolgozott.',
  'What the camera sees': 'Amit a kamera lát',
  'Look at the whole picture once': 'Egy pillantással átnézi a teljes képet',
  'Find the person, ignore the bird': 'Megtalálja az embert, kiszűri a madarat',
  'It is a fall: open the net': 'Ez zuhanás: kinyitja a hálót',
  'A simulation. The design uses a YOLO model.': 'Ez szimuláció. A terv YOLO-modellt használ.',
  'Finding this weak spot was the goal.': 'Éppen ennek a gyenge pontnak a megtalálása volt a cél.',
  '5,000+': '5 000+',
  0.82: '0,82',
  '99.9%': '99,9%',
  Citations: 'Hivatkozások',
  'Papers and chapters': 'Cikkek és fejezetek',
  'h-index': 'h-index',
  'i10-index': 'i10-index',
  'Every dot is one citation: another paper that refers to my work.':
    'Minden pont egy hivatkozás: egy másik cikk, amely az én munkámra utal.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Minden kör egy cikk vagy könyvfejezet. Minél nagyobb, annál többen hivatkoznak rá.',
  'I am the first author of these eight.': 'Ennek a nyolcnak én vagyok az első szerzője.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Hat cikkre egyenként legalább hat hivatkozás érkezett. Ez 6-os h-indexet jelent.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Öt cikkre egyenként legalább tíz hivatkozás érkezett. Ez 5-ös i10-indexet jelent.',
  'By topic': 'Téma szerint',
  'By year': 'Év szerint',
  'Medical imaging': 'Orvosi képalkotás',
  'Internet of Things': 'A dolgok internete',
  'Materials and electronics': 'Anyagok és elektronika',
  'Book chapter': 'Könyvfejezet',
  Preprint: 'Preprint',
  'Show all 17': 'Mind a 17 mutatása',
  'Show fewer': 'Kevesebb mutatása',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Minden pont egy hivatkozás. Harshit h-indexe 6: hat cikkre egyenként legalább hat hivatkozás érkezett. Az i10-indexe 5.',
  'Done. The page speaks your language now.': 'Kész. Az oldal most már az Ön nyelvén beszél.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit 2025 augusztusa óta tanul a KTH-n. Előtte 2021 és 2025 között az indiai VIT-en tanult.',
};

export const drawnWords = {
  question: 'Kérdések',
  plan: 'Terv',
  search: 'Keresés',
  code: 'Kód',
  data: 'Adatok',
  model: 'Modell',
  check: 'Ellenőrzés',
  answer: 'Válaszok',
  board: 'Szimulált eredmény',
  retry: 'Új próba',
};

export const phrases = {
  show: ['nyissa meg', 'nyisd meg', 'mutassa', 'mutasd', 'vigyél', 'vigyen', 'ugorj', 'menj'],
  stop: ['stop', 'állj', 'elég'],
};
