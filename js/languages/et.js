// Estonian. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Keel',
  'Hire me': 'Palgake mind',
  About: 'Minust',
  Projects: 'Projektid',
  Agents: 'Agendid',
  Experience: 'Kogemus',
  Education: 'Haridus',
  Skills: 'Oskused',
  Research: 'Teadustöö',
  'I build AI agents, then try to break them.': 'Ehitan tehisaruagente ja proovin neid siis katki teha.',
  'Looking for a full-time role': 'Otsin täiskohaga tööd',
  'from summer 2027, anywhere in Europe': 'alates 2027. aasta suvest, ükskõik kus Euroopas',
  'Machine learning engineer': 'Masinõppe insener',
  'AI engineer': 'Tehisaruinsener',
  'LLM agents and evaluation': 'LLM-agendid ja hindamine',
  'Generative models': 'Generatiivsed mudelid',
  'Computer vision': 'Masinnägemine',
  'Download CV': 'Laadi CV alla',
  'About me': 'Minust',
  'Looking for': 'Otsin',
  Studying: 'Õpingud',
  Now: 'Praegu',
  Contact: 'Kontakt',
  'Write to me': 'Kirjutage mulle',
  or: 'või',
  'Repairs code': 'Parandab koodi',
  'English to SQL': 'Inglise keelest SQL-i',
  'Car paths': 'Autode teekonnad',
  'Guesses car routes': 'Ennustab sõitu',
  'Dance or tempo': 'Tants või tempo',
  'Tests a music model': 'Testib muusikamudelit',
  'Finds tumours': 'Leiab kasvajad',
  'Safety devices': 'Ohutusseadmed',
  'Gas and falls': 'Gaas ja kukkumine',
  'PatchPilot repairs crashing Python code': 'PatchPilot parandab kokku jooksvat Pythoni koodi',
  'LLM calls': 'LLM-päringut',
  'fixes remembered': 'meelde jäetud parandust',
  'How it works': 'Kuidas see töötab',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'LangGraphi olekumasin, mis peatub enne iga muudatust. Iga traceback teisendatakse vektoriks ja seda otsitakse pgvectorist. Kui sarnasus on üle 0,90, kasutatakse salvestatud parandust uuesti ilma LLM-päringuta. Muidu kirjutab Gemini paiga, skript käivitatakse uuesti ja parandus salvestatakse, kui algne viga on kadunud. MLflow logib iga viiba, tokenite arvu ja sammu kestuse.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Sellel pole veel liivakasti ega ajapiirangut, seega andke sellele ainult koodi, mida usaldate. „Parandatud“ tähendab, et esimene viga on kadunud, mitte et kõik testid läbitakse. See demo järgib repositooriumis olevat näidisskripti, millesse on meelega pandud kaks viga.',
  'See PatchPilot on GitHub': 'Vaata PatchPiloti GitHubis',
  Run: 'Käivita',
  Think: 'Mõtle',
  'Ask you': 'Küsi',
  Fix: 'Paranda',
  'The script crashed': 'Skript jooksis kokku',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank vastab küsimustele SQL-iga, mida saate kontrollida',
  'What is the average account balance?': 'Kui suur on keskmine kontojääk?',
  'How many loans defaulted?': 'Mitu laenu jäi tagasi maksmata?',
  'How many gold cards were issued in 1996?': 'Mitu kuldkaarti väljastati 1996. aastal?',
  'Delete all the loans (DELETE FROM loan)': 'Kustuta kõik laenud (DELETE FROM loan)',
  Find: 'Otsi',
  Write: 'Kirjuta',
  Check: 'Kontrolli',
  '76 loans': '76 laenu',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 lõppes tasumata ja 45 kehtib veel, kuid on võlgnevuses. Iga vastusega on kaasas päring, nii et igaüks saab seda kontrollida.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Üks täpp tähistab üht rida ja see, millised täpid süttivad, on välja mõeldud. Kolm esimest vastust on salvestatud reeglipõhisest versioonist. Viimane näitab, kuidas kontrollija keeldub DELETE-käsku läbi laskmast. Ühtegi tehisarumudelit siin reaalajas ei käitata.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 ja vektorotsing valivad koos õiged tabelid. Allpool olevas testis kasutati vektorite asemel lihtsamat tekstivõrdlust. Mudel kirjutab SQL-i viie leitud näite põhjal. Parser teeb sellest süntaksipuu ning nõuab täpselt ühte SELECT-lauset, lubatud tabelite loendit ja ridade ülempiiri. Ebaõnnestunud päring saadetakse koos täpse veateatega tagasi kuni kaheks paranduseks.',
  'See the code and test questions': 'Vaata koodi ja testküsimusi',
  'No rules': 'Reegliteta',
  'With rules': 'Reeglitega',
  'How we tested it': 'Kuidas me testisime',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Kasutasime inD andmestikust (Bock jt, 2020) droonisalvestisi ühest ristmikust Saksamaal Aachenis. Mõõtsime, kas teekond on võimalik, mitte kui lähedal see on tegelikule. Võrdlesime kolme viisi reeglite lisamiseks. Lihtsal testkujundil kõige paremini toiminud viis muutis ennustatud sõidu viis korda jõnksutavamaks, seega lihtsast testist ei piisanud. Reeglitel on ka oma hind: teekonnad varieeruvad umbes 11% vähem ja pöörduvad harvemini.',
  'See our KTH group study': 'Vaata meie KTH rühmatööd',
  of: '/',
  'guesses stay on this road.': 'ennustust püsib sellel teel.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Valge püsib teel, punane sõidab teelt välja, kollane on auto tegelik teekond. See on joonis väljamõeldud liiklusega, mitte mudel ega selle andmed.',
  'The method: random dots become a shape': 'Meetod: juhuslikest täppidest saab kujund',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Selle nimi on flow matching. Iga täpp alustab juhuslikust kohast ja närvivõrk ütleb talle vähehaaval, kuhu poole liikuda. Autode puhul on tulemuseks teekond. Siin on see rõngas, lihtne kujund, mida me kõigepealt testisime.',
  'Random noise': 'Juhuslik müra',
  'Neural network': 'Närvivõrk',
  'New data': 'Uued andmed',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 klippi, 30 tämbri- ja 20 rütmitunnust, juhumets ja SVM, pesastatud viiekordne ristvalideerimine. Näidatud tulemused on juhumetsa makro-F1. Kontrollkatseks venitasime klippe ja siis venitasime need tagasi. See langetab tulemust vaid umbes 11 punkti, seega tuleneb suurem osa langusest tempost, mitte töötlusest.',
  'Read the study on GitHub': 'Loe uuringut GitHubis',
  'Rhythm model': 'Rütmimudel',
  'Timbre model': 'Tämbrimudel',
  'Tempo alone': 'Ainult tempo',
  'Tempo change': 'Tempo muutus',
  'Original tempo': 'Algne tempo',
  'Pure guessing would score 12.5%.': 'Puhas arvamine annaks 12,5%.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Tantsijad järgivad teie tempot. Kollased tuled hoiavad algset takti.',
  'LungMate finds lung tumours in CT scans': 'LungMate leiab KT-piltidelt kopsukasvajad',
  'on test slices': 'testlõikudel',
  'on validation slices': 'valideerimislõikudel',
  'See LungMate on GitHub': "Vaata LungMate'i GitHubis",
  'Two safety devices for dangerous work': 'Kaks ohutusseadet ohtlikuks tööks',
  'Safety wearable': 'Kantav ohutusseade',
  'Fall protection': 'Kukkumiskaitse',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'See edastab ohtlikelt objektidelt gaasitaseme, asukoha ja pulsi pika levialaga raadioside kaudu. Patenditaotlus on esitatud.',
  'See the fall detector design': 'Vaata kukkumisanduri disaini',
  'Inside an agent': 'Agendi sees',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Kuidas küsimusest saab vastus ja kuidas ma kontrollin, et vastused on õiged. Lülitage mõni osa välja ja jälgige tulemust.',
  'This is a simulation, not a measured result.': 'See on simulatsioon, mitte mõõdetud tulemus.',
  Clear: 'Tühjenda',
  'Who are you?': 'Kes te olete?',
  'AI engineer, part-time': 'Tehisaruinsener, osaline tööaeg',
  'Two safety devices': 'Kaks ohutusseadet',
  '2021 to 2025': '2021–2025',
  'Machine learning in Sweden, electronics in India.': 'Masinõpe Rootsis, elektroonika Indias.',
  'B.Tech. Electronics and Communication': 'B.Tech. elektroonika ja side alal',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Signaalitöötlus, sardsüsteemid ja antennid. Korraldasin IEEE tudengiharu üritusi.',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Aitan tulevastel välisüliõpilastel tutvuda KTH masinõppe õppekavaga.',
  'Read my KTH profile': 'Loe minu KTH profiili',
  'Agents and LLMs': 'Agendid ja LLM-id',
  'Machine learning': 'Masinõpe',
  Engineering: 'Tarkvaraarendus',
  Languages: 'Keeled',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 artiklit ja raamatupeatükki, neist kaheksas esimene autor. Viidatud 190 korda.',
  'Raman Award, twice': 'Raman Award, kaks korda',
  'For research and innovation at VIT': 'Teadustöö ja innovatsiooni eest VIT-s',
  'Full list on Google Scholar': 'Täielik loetelu Google Scholaris',
  'Your name': 'Teie nimi',
  'Your email': 'Teie e-posti aadress',
  Message: 'Sõnum',
  'Send message': 'Saada sõnum',
  'Czech koruna, averaged over 4,500 accounts.': 'Tšehhi krooni, 4 500 konto keskmine.',
  '5 cards': '5 kaarti',
  'It works out which columns hold “gold” and “1996”.': 'See selgitab välja, millistes veergudes on „gold“ ja „1996“.',
  Blocked: 'Blokeeritud',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Lubatud on ainult SELECT-päringud. See ei jõudnudki andmebaasi.',
  '10% slower': '10% aeglasem',
  '5% slower': '5% aeglasem',
  '2% slower': '2% aeglasem',
  '2% faster': '2% kiirem',
  '5% faster': '5% kiirem',
  '10% faster': '10% kiirem',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'See on kavandatud tuvastama kõrgelt kukkumist ja rakendama kaitse ise. Registreeritud disainilahendus.',
  'Personal project': 'Oma projekt',
  'Research intern': 'Teadustöö praktikant',
  'Jun 2026 to now': 'Juuni 2026 – praegu',
  'Simulation engineer in a student rocket team': 'Simulatsiooniinsener tudengite raketimeeskonnas',
  'Sep 2025 to Jun 2026': 'September 2025 – juuni 2026',
  'First-author paper': 'Artikkel esimese autorina',
  'Summer intern': 'Suvepraktikant',
  'Jun to Jul 2024': 'Juuni–juuli 2024',
  'Nov to Dec 2023': 'November–detsember 2023',
  'Sep to Oct 2023': 'September–oktoober 2023',
  'Research assistant': 'Teadusassistent',
  'Mar to Jun 2023': 'Märts–juuni 2023',
  Approve: 'Luba',
  Block: 'Blokeeri',
  'It has never seen this crash': 'Sellist krahhi pole see varem näinud',
  'Paused. May it fix this?': 'Peatatud. Kas see tohib selle parandada?',
  'Approve fix': 'Luba parandus',
  Reject: 'Keeldu',
  Fixing: 'Parandan',
  'First bug fixed, second one found': 'Esimene viga parandatud, leiti teine',
  'Another new crash': 'Veel üks uus krahh',
  'The script runs, and both fixes are saved': 'Skript töötab ja mõlemad parandused on salvestatud',
  'Break it again': 'Tee uuesti katki',
  'It remembers this one': 'Seda see mäletab',
  'It remembers this one too': 'Ka seda see mäletab',
  'Fixed again, with no new LLM calls': 'Jälle parandatud, uusi LLM-päringuid pole',
  'You said no, so it stops': 'Te ütlesite ei, seega see peatub',
  Sending: 'Saatmine',
  'Thank you, your message is on its way.': 'Aitäh, teie sõnum on teel.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Saatmine ei õnnestunud. Palun kirjutage mulle hoopis LinkedInis.',
  Tools: 'Tööriistad',
  Checker: 'Kontrollija',
  'Second try': 'Teine katse',
  'Several parts are off. Watch the errors grow.': 'Mitu osa on väljas. Vaadake, kuidas vigu tuleb juurde.',
  'No tools: the agent answers without looking anything up.': 'Tööriistadeta: agent vastab midagi järele vaatamata.',
  'No checker: wrong answers go straight through.': 'Kontrollijata: valed vastused lähevad otse läbi.',
  'No second try: a caught mistake still goes out.': 'Teise katseta: märgatud viga läheb ikkagi välja.',
  'Everything is on, so most answers are right.': 'Kõik on sees, seega on enamik vastuseid õiged.',
  'So far in this demo': 'Selles demos seni',
  'A scripted replay, not a live AI model.': 'Ette kirjutatud läbimäng, mitte töötav tehisarumudel.',
  'This installs a missing part. Nothing changes until you approve.':
    'See paigaldab puuduva osa. Midagi ei muutu enne, kui te selle lubate.',
  'That call does not exist. Nothing changes until you approve.':
    'Sellist väljakutset pole olemas. Midagi ei muutu enne, kui te selle lubate.',
  'How often is it right?': 'Kui tihti see õigesti vastab?',
  'AI model (Claude Sonnet 5.6)': 'Tehisarumudel (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Lihtsad reeglid, ilma tehisaruta',
  '56 of 65, 86%': '56/65, 86%',
  '24 of 65, 37%': '24/65, 37%',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Üks kriips on üks testküsimus. Tehisarumudeliga keeldus see ka vastamast kõigile 5 küsimusele, millele andmete põhjal vastata ei saa. See on üksainus läbimine, tehtud 24. detsembril 2026, seega on tegelik tulemus tõenäoliselt 76% ja 93% vahel. Selles testis ei pidanud kontrollija ühtegi päringut blokeerima.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Test võrdleb tegelikke tulemusi oodatutega. Tehisarumudel töötas selles töövoos agendina otsese API-päringu asemel ega näinud näiteid, mis olid mõne testküsimusega liiga sarnased. Enamikus eksimustes olid faktid õiged, kuid teisel kujul, näiteks lisaveeruga. Vaikemudelit Gemini pole hinnatud.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Tulemus on mAP@0.5, detektorite standardmõõdik, ja see on saadud tavalise YOLOv11s-mudeliga. Testlõigud katavad neljast vähitüübist kolme ja võivad sisaldada patsiente treeningandmetest. Artikli hübriidmudel, mis hiljem uuesti ehitati, saab madalama tulemuse: 75% valideerimislõikudel. Need hõlmavad kahte neljast vähitüübist.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'See on Harshit. Ta õpib KTH-s ja teeb teadustööd Karolinska Institutetis.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot parandab kokku jooksvat Pythoni koodi, kuid küsib enne millegi muutmist inimeselt.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Esitage küsimus inglise keeles ja Ask the Bank teeb sellest andmebaasipäringu, mida saate kontrollida.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'See mudel ennustab, kuhu auto järgmisena sõidab. Lülitage reeglid sisse ja ennustused püsivad teel.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'See mudel paistis tantse tundvat. Tegelikult oli see õppinud peamiselt seda, kui kiire oli muusika.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Kaks seadet ohtlikuks tööks: üks saadab gaasi, asukoha ja pulsi näite, teine tuvastab kukkumise.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Vaadake, mis toimub agendi sees. Lülitage mõni osa välja ja jälgige, kuidas tulemus langeb.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Küsimus jagatakse sammudeks. Tööriistad toovad faktid, mudel kirjutab vastuse ja kontrollija saadab halvad vastused teiseks katseks tagasi.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit õpib KTH-s masinõpet juunini 2027. Enne seda õppis ta Indias elektroonikat.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshitil on 16 artiklit ja raamatupeatükki ning neist kaheksas on ta esimene autor.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Kaks näidet: LungMate, mis käsitleb kopsuvähki, ja kvaasikristallide uuring ajakirjas Optical Materials. Täielik loetelu on Google Scholaris.',
  'Write to Harshit here. He usually replies within a day.':
    'Kirjutage Harshitile siin. Tavaliselt vastab ta ühe päeva jooksul.',
  'Dark mode it is.': 'Nüüd on tume režiim.',
  'Light mode it is.': 'Nüüd on hele režiim.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Kontrollija on nüüd väljas. Valed vastused pääsevad läbi, seega jälgige tulemust.',
  'The checker is on again.': 'Kontrollija on jälle sees.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Tööriistad on nüüd väljas. Mudel peab arvama, seega jälgige tulemust.',
  'The tools are on again.': 'Tööriistad on jälle sees.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Võtsin talt tööriistad ära. Nüüd peab mudel arvama, seega jälgige tulemust.',
  'The music is 10% faster now. Look at the red line.': 'Muusika on nüüd 10% kiirem. Vaadake punast joont.',
  'The music is 10% slower now. Look at the red line.': 'Muusika on nüüd 10% aeglasem. Vaadake punast joont.',
  'With the rules, the guesses stay on the road.': 'Reeglitega püsivad ennustused teel.',
  'Without rules, some guesses leave the road.': 'Ilma reegliteta sõidab osa ennustusi teelt välja.',
  'Approved. Now it repairs the script.': 'Lubatud. Nüüd see parandab skripti.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'See ei küsi veel midagi. Oodake mõni sekund ja öelge mulle siis uuesti.',
  'Here is the CV.': 'Siin on CV.',
  'Here is LinkedIn.': 'Siin on LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Siin on GitHub koos projektide koodiga.',
  'Here is Google Scholar, with all his papers.': 'Siin on Google Scholar koos kõigi artiklitega.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Vaadake: see kirjutab päringu ja kontrollija loeb selle läbi. Käivitatakse ainult ohutu päring.',
  'I could not find that on this page. You can ask Harshit here.':
    'Ma ei leidnud seda sellelt lehelt. Võite siin Harshitilt küsida.',
  'Want to know more?': 'Kas soovite rohkem teada?',
  'Stop the tour': 'Lõpeta ringkäik',
  'Show me around': 'Tee ringkäik',
  'Show me LungMate': "Näita LungMate'i",
  'Turn the checker off': 'Lülita kontrollija välja',
  'Make the music faster': 'Tee muusika kiiremaks',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Ma otsin sellelt lehelt ja vajutan selle nuppe. Siin ei tööta ühtegi tehisarumudelit ja mu hääle loob arvuti.',
  'Ask, or say where to go': 'Küsi või ütle, kuhu minna',
  Go: 'Mine',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Olen Harshiti abiline, see nool siin lehel. Ma otsin teie eest lehelt ja vajutan selle nuppe. Minu sees ei tööta ühtegi tehisarumudelit.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar on tehisaruinsener ja masinõppe magistrant Stockholmis KTH-s. Ta ehitab tehisaruagente ja testib, kus need alt veavad.',
  'That is a question for Harshit himself. You can write to him here.':
    'See on küsimus Harshitile endale. Võite talle siin kirjutada.',
  'You can write to Harshit here. He usually replies within a day.':
    'Võite Harshitile siin kirjutada. Tavaliselt vastab ta ühe päeva jooksul.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit elab Stockholmis ja on valmis kolima ükskõik kuhu Euroopas.',
  'That is not on this page. You can ask Harshit himself.': 'Seda sellel lehel pole. Võite küsida Harshitilt endalt.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Ta ehitab agente, mis küsivad enne tegutsemist, ja testib, kus mudelid alt veavad. Enamiku tema projektide kood on avalik, nii et saate ise kontrollida.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Alustage projektist Ask the Bank. Selle taga on päris test: 65 küsimusest 56 õigesti, lihtsate reeglitega aga 24.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit lõpetab KTH eeldatavalt juunis 2027. Õpingute kõrvalt teeb ta teadustööd Karolinska Institutetis.',
  'You are welcome!': 'Võtke heaks!',
  'Hello! Ask me about Harshit, or tell me where to go.': 'Tere! Küsige minult Harshiti kohta või öelge, kuhu minna.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Tere! Olen Harshiti abiline. Küsige minult tema kohta või öelge, kuhu minna.',
  "Harshit's assistant": 'Harshiti abiline',
  'LLM evaluation studies': 'LLM-ide hindamise uuringud',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Osalesin tasustatud osalejana Google DeepMindi ja Andon Labsi uuringutes',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Meeskond kasutas droonisalvestisi ühest ristmikust Saksamaal Aachenis. Nad mõõtsid, kas teekond on võimalik, mitte kui lähedal see on tegelikule.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Selle nimi on flow matching. Iga täpp alustab juhuslikust kohast ja närvivõrk ütleb talle vähehaaval, kuhu poole liikuda. Autode puhul on tulemuseks teekond.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Nad kasutasid 698 klippi ja pesastatud ristvalideerimist. Kontrollkatseks venitasid nad klippe ja siis venitasid need tagasi. See langetab tulemust vaid umbes 11 punkti, seega tuleneb suurem osa langusest tempost.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Siin näete, kuidas küsimusest saab vastus ja kuidas Harshit kontrollib, et vastused on õiged. Lülitage mõni osa välja ja jälgige tulemust.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit on kaks korda võitnud auhinna Raman Award, teadustöö ja innovatsiooni eest VIT-s.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'VIT-s esitas Harshit koos meeskondadega ühe patenditaotluse ja registreeris ühe disainilahenduse. Mõlemad on seotud ohutusseadmetega.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit on osalenud tasustatud osalejana Google DeepMindi ja Andon Labsi LLM-ide hindamise uuringutes.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Harshiti emakeeled on inglise ja hindi keel. Rootsi keelt oskab ta algtasemel ja õpib edasi.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit õpib masinõpet Stockholmis ülikoolis KTH Royal Institute of Technology. Eeldatavalt lõpetab ta juunis 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit õppis aastatel 2021–2025 elektroonikat ja sidet Indias ülikoolis Vellore Institute of Technology. Ta korraldas ka IEEE tudengiharu üritusi.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit on International Student Ambassador. Ta aitab tulevastel välisüliõpilastel tutvuda KTH masinõppe õppekavaga.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Peamiselt Python ja SQL. Need on tööriistad, millega Harshit töötab.',
  'Ask me': 'Küsi minult',
  'Skip to the content': 'Liigu sisu juurde',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Sellel lehel pole e-posti aadressi, kuid vorm läheb otse Harshitile. Tavaliselt vastab ta ühe päeva jooksul.',
  Working: 'Töötab',
  Listening: 'Kuulab',
  'Explain this part': 'Selgita seda osa',
  Searching: 'Otsib',
  Reading: 'Loeb',
  Writing: 'Kirjutab',
  'best of': 'parim',
  passages: 'tekstikoha seast',
  'Jul to Dec 2026': 'Juuli–dets 2026',
  'Harshit builds AI agents, then tries to break them.':
    'Harshit ehitab tehisaruagente ja proovib neid siis katki teha.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'Selle lehe PatchPiloti demo on ette kirjutatud läbimäng, mitte töötav tehisarumudel.',
  Speaking: 'Räägib',
  'Dark mode': 'Tume režiim',
  'Light mode': 'Hele režiim',
  'Who is Harshit?': 'Kes on Harshit?',
  'Why should we hire him?': 'Miks peaksime ta palkama?',
  'Can I hire him?': 'Kas saan ta tööle võtta?',
  'When can he start?': 'Millal ta saab alustada?',
  'Does he need a visa?': 'Kas ta vajab viisat?',
  'How can I contact him?': 'Kuidas saan temaga ühendust?',
  'Where does he work?': 'Kus ta töötab?',
  'How much experience does he have?': 'Kui palju kogemust tal on?',
  'Which programming languages does he use?': 'Milliseid programmeerimiskeeli ta kasutab?',
  'Where did he study?': 'Kus ta õppis?',
  'Where does he live?': 'Kus ta elab?',
  'Which languages does he speak?': 'Milliseid keeli ta räägib?',
  'What is his best project?': 'Mis on tema parim projekt?',
  'When does he graduate?': 'Millal ta lõpetab?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Õpin Stockholmis KTH-s masinõppe magistriõppes ja olen Karolinska Institutetis teadustöö praktikant. Töötasin osalise koormusega tehisaruinsenerina ettevõttes Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'masinõppe või agentsüsteemide alal alates 2027. aasta suvest, ükskõik kus Euroopas',
  'I train models, build agents, and measure where they go wrong.':
    'Treenin mudeleid, ehitan agente ja mõõdan, kus nad eksivad.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Lõpetan Stockholmis KTH-s masinõppe magistrantuuri. Karolinska Institutetis treenin generatiivseid mudeleid, mis jäljendavad meie silmade tehtavaid tillukesi liigutusi, sest päris salvestisi on vähe.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    '2026. aastal ehitasin ka ettevõttes Massive Dynamic Sweden tehisaruagente, mis koostavad ja vaatavad üle turvapoliitikaid, ning inimene kinnitab iga muudatuse. Minu enda projektides parandab üks agent koodi ja teine süsteem vastab küsimustele miljoni reaga andmebaasi põhjal.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Enne seda töötasin vähi pildindusega Tata Memorial Hospitalis ning antennide ja radaritega India kosmose- ja kaitseuuringute asutustes. Seal töötasin koeslaidide ja antennisimulatsioonidega.',
  'Looking for a full-time role from summer 2027': 'Otsin täiskohaga tööd alates 2027. aasta suvest',
  'Agentic systems engineer': 'Agentsüsteemide insener',
  'Applied scientist': 'Rakendusteadlane',
  'In Stockholm or anywhere in Europe.': 'Stockholmis või ükskõik kus Euroopas.',
  Publications: 'Publikatsiooni',
  '190 citations, first author on eight': '190 viidet, kaheksas esimene autor',
  Inventions: 'Leiutised',
  '1 design patent registered, 1 patent filed': '1 registreeritud disainilahendus, 1 patenditaotlus',
  Roles: 'Ametikohta',
  'Research, industry and a rocket team, in Sweden and India': 'Teadus, tööstus ja raketimeeskond, Rootsis ja Indias',
  'Studying now': 'Praegu õpin',
  'Aug 2025': 'aug 2025',
  done: 'tehtud',
  'Jun 2027': 'juuni 2027',
  Completed: 'Lõpetatud',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. elektroonika ja sidetehnika',
  'Active now': 'Praegu tegev',
  'What it was about, how I did it, and what came out. Newest first.':
    'Millega oli tegu, kuidas ma seda tegin ja mis sellest välja tuli. Uuemad eespool.',
  'Next: your team?': 'Järgmisena: teie meeskond?',
  'Full-time from summer 2027.': 'Täiskohaga alates 2027. aasta suvest.',
  'Working there now': 'Töötan seal praegu',
  What: 'Mis',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Meie silmad teevad tillukesi liigutusi ka siis, kui vaatame üht punkti. Häid salvestisi on vähe, seega pole mudelite treenimiseks piisavalt andmeid.',
  How: 'Kuidas',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Treenin PyTorchis flow matching meetodiga olekuruumi mudelit päris silmajälgimise salvestistel. Võrdlesin seda kahe muud tüüpi generatiivse mudeliga: difusioon ja GAN.',
  Outcome: 'Tulemus',
  'In progress': 'Töös',
  'The work is still in progress, so there are no results to show yet.':
    'Töö on veel pooleli, seega näidata pole veel midagi.',
  'What it was about, and how': 'Millega oli tegu ja kuidas',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Turvapoliitikaid koostati käsitsi, samm-sammult. Ehitasin väikese meeskonnaga tehisaru kahele küberturbetootele: O-⁠LISTIC ja KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: LangGraphiga tehtud Pythoni agendid, mis esitavad küsimusi ning seejärel koostavad, toimetavad ja vaatavad üle turvapoliitika. KIOKU, koolitusplatvorm: tehisaru, mis paneb kokku koolitusmooduleid ja valib harjutused, mida meeskond kõige rohkem vajab.',
  'cybersecurity products': 'küberturbetoodet',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Agendid küsivad, koostavad, toimetavad ja vaatavad üle ning inimene kinnitab iga muudatuse. KIOKU funktsioonid liideti tootesse.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Lennutarkvara tuleb enne lendu testida, kuid iga testi jaoks ei saa raketti startida.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Töötasin Freyja kallal, mis on hardware-in-the-loop-simulaator: päris elektroonika töötab reaalajas koos simuleeritud raketiosadega. Töötasin ka testide ja süsteemi valideerimise kallal.',
  'Real time': 'Reaalajas',
  'hardware in the loop': 'riistvara juhtahelas',
  'The team can test and validate its embedded flight software on the ground.':
    'Meeskond saab oma sardlennutarkvara maapeal testida ja valideerida.',
  'India’s defence research organisation': 'India kaitseuuringute organisatsioon',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Faseeritud antennivõrega radar suunab oma kiirt sadade väikeste antennidega. Mis juhtub, kui mõni neist rikki läheb?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Modelleerisin MATLABis 8 × 60 antennivõre koos reaalajas uueneva kasutajaliidesega ja analüüsisin, kuidas radar nõrgeneb.',
  'antennas in the model': 'antenni mudelis',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Tööriist, mis näitab mõju kohe, ja analüüs, mis aitab projekteerida rikkeid taluvat radarit.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Arstid uurivad koes rakutuumi, et hinnata kasvajat. Milline mudel piiritleb neid kõige paremini?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Võrdlesin U-Neti ja YOLOv8 37 koeslaidil seitsmest elundist. Näitasin Grad-CAMi ja SHAPi abil arstidele, mida mudelid vaatavad.',
  'recall: how much of the nuclei U-Net found': 'saagis: kui suure osa tuumadest U-Net leidis',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net joonistas puhtamad piirjooned: saagis 0,82 ja IoU 0,63 (kui hästi piirjooned kattuvad). YOLOv8 vajas sarnase täpsuse juures umbes 24% vähem aega.',
  'India’s space agency': 'India kosmoseagentuur',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Päästesatelliidid püüavad kinni hädasignaale. Maapinnale jõudes on nende signaalid väga nõrgad.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Optimeerisin Ansys HFSS-is simuleeritud 16 × 16 antennivõre ja suunasin selle kiirt kahe meetodiga, MVDR ja LCMV.',
  'antennas in the simulation': 'antenni simulatsioonis',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Signaal, mis eristub mürast selgemalt: simulatsioonis üle 20% parem.',
  'Which TV adverts move people, and how much?': 'Millised telereklaamid inimesi liigutavad ja kui palju?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Ehitasin Pythoni töövoo, mis puhastab küsitlusandmed ja teeb meelsusanalüüsi vastustele, mis käivad rohkem kui 200 reklaami kohta.',
  'survey answers': 'küsitlusvastust',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Kui tugevalt iga reklaam inimeste sõnul neid liigutas, enam kui kümnel veenmise skaalal.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Pildid näitavad, millega iga töö puhul tegu oli. Need ei ole nende tööde andmed ega tulemused.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Kuus probleemi ja see, mida ma nende lahendamiseks ehitasin. Valige üks ja proovige.',
  'The problem': 'Probleem',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Vastus on andmebaasis, kuid selle saavad sealt kätte ainult SQL-i oskajad.',
  'What I built': 'Mida ma ehitasin',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Küsite lihtsas inglise keeles. See kirjutab SQL-päringu miljoni reaga pangaandmebaasile, kontrollib selle üle ja näitab teile.',
  'The result': 'Lõpptulemus',
  '56 of 65': '56 / 65',
  'test questions right. Simple rules got 24.': 'testküsimust õigesti. Lihtsad reeglid said õigeks 24.',
  'Pick a question and watch the answer being built.': 'Valige küsimus ja vaadake, kuidas vastus valmib.',
  'A script crashes, and somebody has to stop and find out why.':
    'Skript jookseb kokku ja keegi peab töö katkestama ning põhjuse välja uurima.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Agent, mis loeb veateadet, jätab meelde iga toiminud paranduse ja kirjutab vajaduse korral uue.',
  '0 LLM calls': '0 LLM-päringut',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'vea jaoks, mille see on varem parandanud. LLM tähendab suurt keelemudelit. Näidatud ühe näidisskripti põhjal ja midagi ei muutu enne, kui te selle lubate.',
  'Watch it find the bug, then press Approve fix.': 'Vaadake, kuidas see vea leiab, ja vajutage siis „Luba parandus“.',
  'This dance classifier had mostly learned the tempo': 'See tantsude klassifitseerija oli õppinud peamiselt tempot',
  'KTH group project': 'KTH rühmaprojekt',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Mudel tunneb heli järgi ära võistlustantse. Kas ta tunneb tantsu või ainult tempot?',
  'What we built': 'Mida me ehitasime',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Test, mis mängib sama muusikat veidi kiiremini või aeglasemalt, sama helikõrgusega.',
  '82% to 18%': '82%-lt 18%-le',
  'is how far the score falls when the music plays 10% faster.': 'langeb tulemus, kui muusika mängib 10% kiiremini.',
  'Drag the tempo and watch the red number.': 'Lohistage tempot ja jälgige punast arvu.',
  'Car paths that stay on the road': 'Autode teekonnad, mis püsivad teel',
  'A model that guesses where cars go next often drives them off the road.':
    'Mudel, mis ennustab autode edasist liikumist, juhib need sageli teelt välja.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Generatiivne mudel, mida ennustamise ajal juhivad lihtsad piirangud: kus on tee ja milleks auto on võimeline.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'teekondadest peab kinni tee, kiiruse ja kiirenduse piiridest. Ilma nendeta oli see näitaja 72%.',
  'Switch the rules on and watch the red paths disappear.':
    'Lülitage reeglid sisse ja vaadake, kuidas punased teekonnad kaovad.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'KT-uuringus on sadu lõike ja väike kasvaja võib kergesti märkamata jääda.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Töölauarakendus, mis märgib lõigul kasvaja ja annab ligikaudse suuruse.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'tuvastustulemus testlõikudel. Mõned testpatsiendid võivad olla ka treeningandmetes. Projektist sai minu esimese autorina kirjutatud artikkel konverentsil IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Aluseks on 6 789 annoteeritud lõiku. Suurus on ligikaudne, mitte meditsiiniline mõõtmine.',
  'Where would you look for the tumour? Click on the scan.': 'Kust te kasvajat otsiksite? Klõpsake pildil.',
  'You first, then the model.': 'Enne teie, siis mudel.',
  Type: 'Tüüp',
  'How sure it is': 'Kui kindel mudel on',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Päris uuringupildid avalikust kogust koos hübriidversiooni vastustega. Mõnda neist võis see treenimisel näha. Ei ole meditsiiniline tööriist.',
  'Team project at VIT': 'Meeskonnaprojekt VIT-s',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Kui keegi saab ohtlikul objektil üksi olles viga, võib abi jõuda liiga hilja.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Kantav seade, mis saadab gaasi, asukoha ja pulsi näite, ning kukkumist märkava ja sellele reageeriva seadme disain.',
  '1 patent filed': '1 patenditaotlus',
  'and one design patent registered, with teams at VIT.':
    'ja üks registreeritud disainilahendus, meeskonnatööna VIT-s.',
  'Switch between the two devices.': 'Vahetage kahe seadme vahel.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Lihtne joonis ideest. Mõlema seadme kohta on rohkem teadustöö jaotises.',
  'Next project:': 'Järgmine projekt:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Valige oskus ja vaadake, kus ma olen seda kasutanud. Iga väike märk on üks koht.',
  'Tool calling': 'Tööriistade kutsumine',
  'Human approval': 'Inimese kinnitus',
  'Vector search': 'Vektorotsing',
  Guardrails: 'Kaitsepiirded',
  Evaluation: 'Hindamine',
  'State-space models': 'Olekuruumi mudelid',
  Diffusion: 'Difusioon',
  Transformers: 'Transformerid',
  'Embedded systems': 'Sardsüsteemid',
  'Signal processing': 'Signaalitöötlus',
  'Used here': 'Kasutatud siin',
  English: 'Inglise keel',
  Native: 'Emakeel',
  Hindi: 'Hindi keel',
  Swedish: 'Rootsi keel',
  'Beginner, learning now': 'Algaja, õpin praegu',
  citations: 'viidet',
  'Co-author': 'Kaasautor',
  'First author': 'Esimene autor',
  'Design patent registered': 'Registreeritud disainilahendus',
  'Fall protection device': 'Kukkumiskaitseseade',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Kast iga rõdu all. Kaamera märkab kukkuvat inimest ja allpool asuv kast paiskab välja tugeva võrgu. Töötasin kukkumist tuvastava mudeli kallal.',
  'Design number': 'Disainilahenduse number',
  Registered: 'Registreeritud',
  '28 October 2024': '28. oktoobril 2024',
  Office: 'Amet',
  'The Patent Office, India': 'Patendiamet, India',
  'See the certificate': 'Vaata tunnistust',
  'Patent filed': 'Patenditaotlus esitatud',
  'Safety helmet and wearable': 'Kaitsekiiver ja kantav seade',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Mõõdab ohtlikel töökohtadel gaasi, asukohta ja pulssi ning saadab näidud pika levialaga raadioside kaudu.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Otsite 2027. aastal inimest masinõppe või agentsüsteemide alale? Kirjutage mulle.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Masinõpe, agentsüsteemid, rakendusuuringud: rääkige mulle ametikohast. Tavaliselt vastan päeva jooksul.',
  'The model reads the scan.': 'Mudel loeb uuringupilti.',
  'The model marks another area.': 'Mudel märgib teise piirkonna.',
  Adenocarcinoma: 'Adenokartsinoom',
  'Small cell carcinoma': 'Väikerakk-kartsinoom',
  'Large cell carcinoma': 'Suurrakk-kartsinoom',
  'Squamous cell carcinoma': 'Lamerakk-kartsinoom',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Jah, palun! Harshit otsib alates 2027. aasta suvest täiskohaga tööd masinõppe või agentsüsteemide alal. Võite talle siin kirjutada.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit otsib alates 2027. aasta suvest täiskohaga tööd masinõppe või agentsüsteemide alal, Stockholmis või ükskõik kus Euroopas.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit on Stockholmis Karolinska Institutetis teadustöö praktikant. Kuni detsembrini 2026 oli ta ka ettevõttes Massive Dynamic Sweden osalise koormusega tehisaruinsener.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit lõpetab magistriõppe juunis 2027. Alates juunist 2026 on ta olnud Karolinska Institutetis teadustöö praktikant, juulist detsembrini 2026 oli ta osalise koormusega tehisaruinsener ja enne seda läbis kolm lühikest praktikat.',
  'What kind of job is he looking for?': 'Millist tööd ta otsib?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'Ettevõttes Massive Dynamic Sweden ehitas Harshit koos väikese meeskonnaga tehisaru kahele päris küberturbetootele. Küsige temalt, kui kaugele kumbki jõudis.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate leiab KT-piltidelt kopsukasvajad. Klõpsake kohal, kust teie otsiksite, ja vaadake siis, mille mudel märgib.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Need on tema töökohad ja praktikad. Roheline tuli tähendab, et ta töötab seal veel, punane, et see on lõppenud.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Iga joon viib oskusest kohta, kus Harshit on seda kasutanud. Valige üks ja vaadake.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Kukkumiskaitseseade on India patendiametis registreeritud disainilahendus. Kaamerad märkavad kukkuvat inimest ja välja paiskub võrk. Harshit töötas kukkumist tuvastava mudeli kallal.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit on registreerinud ühe disainilahenduse ja taotlenud üht patenti. Kukkumiskaitseseade on India patendiametis registreeritud disainilahendus. Kaamerad märkavad kukkuvat inimest ja välja paiskub võrk. Harshit töötas kukkumist tuvastava mudeli kallal.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Agentide jaoks kasutab Harshit neid: LangGraph, tööriistade kutsumine, hübriidotsinguga RAG, text-to-SQL, kaitsepiirded ja hindamine.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Masinõppes kasutab Harshit neid: PyTorch, flow matching, olekuruumi mudelid, difusioon, transformerid, masinnägemine, Grad-CAM ja SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Inseneritöös kasutab Harshit neid: Python, SQL, FastAPI, PostgreSQL, Docker, MLflow ja MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit treenib mudeleid, ehitab agente ja mõõdab, kus nad eksivad.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit lõpetab Stockholmis KTH-s masinõppe magistrantuuri. Karolinska Institutetis treenib ta generatiivseid mudeleid, mis jäljendavad meie silmade tehtavaid tillukesi liigutusi, sest päris salvestisi on vähe.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    '2026. aastal ehitas Harshit ka ettevõttes Massive Dynamic Sweden tehisaruagente, mis koostavad ja vaatavad üle turvapoliitikaid, ning inimene kinnitab iga muudatuse. Tema enda projektides parandab üks agent koodi ja teine süsteem vastab küsimustele miljoni reaga andmebaasi põhjal.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Enne seda töötas Harshit vähi pildindusega Tata Memorial Hospitalis ning antennide ja radaritega India kosmose- ja kaitseuuringute asutustes. Seal töötas ta koeslaidide ja antennisimulatsioonidega.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshitil on 16 artiklit ja raamatupeatükki, neist kaheksas on ta esimene autor. Neid on viidatud 190 korda.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshitil on olnud seitse ametikohta teaduses, tööstuses ja tudengite raketimeeskonnas, Rootsis ja Indias.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Kaitsekiivri ja kantava seadme kohta on esitatud patenditaotlus. See mõõdab ohtlikel töökohtadel gaasi, asukohta ja pulssi ning saadab näidud pika levialaga raadioside kaudu.',
  '43,808.94': '43 808,94',
  'You and the model agree.': 'Teie ja mudel olete ühel meelel.',
  'The model marks this area.': 'Mudel märgib selle piirkonna.',
  Gas: 'Gaas',
  Location: 'Asukoht',
  Pulse: 'Pulss',
  'The camera on the 4th floor sees somebody fall.': '4. korruse kaamera näeb, et keegi kukub.',
  'A signal runs down to the 2nd floor.': 'Signaal liigub alla 2. korrusele.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Seal lükkab kast välja kaks teleskoopvarrast ja avab võrgu.',
  'The net catches the person.': 'Võrk püüab inimese kinni.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Nad vastavad teie andmete põhjal küsimustele, koostavad dokumente ja parandavad koodi. Midagi ei muutu enne, kui inimene on selle heaks kiitnud.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Tema agendid vastavad andmete põhjal küsimustele, koostavad dokumente ja parandavad koodi. Midagi ei muutu enne, kui inimene on selle heaks kiitnud.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Seda näeb kastis olev kaamera. Mudel vaatab iga pilti, jätab linnu tähelepanuta, leiab inimese ja otsustab, et ta kukub. Siis avaneb võrk. Harshit töötas selle mudeli kallal.',
  'What the camera sees': 'Mida kaamera näeb',
  'Look at the whole picture once': 'Vaata tervet pilti üks kord',
  'Find the person, ignore the bird': 'Leia inimene, eira lindu',
  'It is a fall: open the net': 'Inimene kukub: ava võrk',
  'A simulation. The design uses a YOLO model.': 'See on simulatsioon. Lahendus kasutab YOLO mudelit.',
  'Finding this weak spot was the goal.': 'Eesmärk oligi see nõrk koht üles leida.',
  '5,000+': '5 000+',
  0.82: '0,82',
  '99.9%': '99,9%',
  Citations: 'Viited',
  'Papers and chapters': 'Artiklid ja peatükid',
  'h-index': 'h-indeks',
  'i10-index': 'i10-indeks',
  'Every dot is one citation: another paper that refers to my work.':
    'Iga täpp on üks viide: teine artikkel, mis viitab minu tööle.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Iga ring on artikkel või raamatu peatükk. Mida suurem see on, seda rohkem sellele viidatakse.',
  'I am the first author of these eight.': 'Neil kaheksal olen esimene autor.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Kuuel artiklil on igaühel vähemalt kuus viidet. See teeb h-indeksiks 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Viiel artiklil on igaühel vähemalt kümme viidet. See teeb i10-indeksiks 5.',
  'By topic': 'Teema järgi',
  'By year': 'Aasta järgi',
  'Medical imaging': 'Meditsiiniline pildindus',
  'Internet of Things': 'Asjade internet',
  'Materials and electronics': 'Materjalid ja elektroonika',
  'Book chapter': 'Raamatu peatükk',
  Preprint: 'Eeltrükk',
  'Show all 17': 'Näita kõiki 17',
  'Show fewer': 'Näita vähem',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Iga täpp on üks viide. Harshiti h-indeks on 6: kuuel artiklil on igaühel vähemalt kuus viidet. Tema i10-indeks on 5.',
  'Done. The page speaks your language now.': 'Valmis. Leht räägib nüüd teie keelt.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit õpib KTH-s alates 2025. aasta augustist. Enne seda õppis ta VIT-is Indias, aastatel 2021–2025.',
};

export const drawnWords = {
  question: 'Küsimused',
  plan: 'Plaan',
  search: 'Otsing',
  code: 'Kood',
  data: 'Andmed',
  model: 'Mudel',
  check: 'Kontroll',
  answer: 'Vastused',
  board: 'Simuleeritud tulemus',
  retry: 'Uus katse',
};

export const phrases = {
  show: ['näita mulle', 'vii mind', 'näita', 'liigu', 'mine', 'ava'],
  stop: ['stopp', 'peatu', 'lõpeta'],
};
