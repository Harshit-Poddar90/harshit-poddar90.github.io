// Lithuanian. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Kalba',
  'Hire me': 'Susisiekti',
  About: 'Apie mane',
  Projects: 'Projektai',
  Agents: 'Agentai',
  Experience: 'Patirtis',
  Education: 'Išsilavinimas',
  Skills: 'Įgūdžiai',
  Research: 'Tyrimai',
  'I build AI agents, then try to break them.': 'Kuriu DI agentus, o tada bandau juos sulaužyti.',
  'Looking for a full-time role': 'Ieškau darbo visu etatu',
  'from summer 2027, anywhere in Europe': 'nuo 2027 m. vasaros bet kur Europoje',
  'Machine learning engineer': 'Mašininio mokymosi inžinierius',
  'AI engineer': 'DI inžinierius',
  'LLM agents and evaluation': 'LLM agentai ir vertinimas',
  'Generative models': 'Generatyviniai modeliai',
  'Computer vision': 'Kompiuterinė rega',
  'Download CV': 'Atsisiųsti CV',
  'About me': 'Apie mane',
  'Looking for': 'Ieškau',
  Studying: 'Studijos',
  Now: 'Dabar',
  Contact: 'Kontaktai',
  'Write to me': 'Parašykite man',
  or: 'arba',
  'Repairs code': 'Taiso kodą',
  'English to SQL': 'Iš anglų į SQL',
  'Car paths': 'Mašinų keliai',
  'Guesses car routes': 'Spėja, kur važiuos',
  'Dance or tempo': 'Šokis ar tempas',
  'Tests a music model': 'Tikrina muzikos modelį',
  'Finds tumours': 'Randa navikus',
  'Safety devices': 'Saugos įrenginiai',
  'Gas and falls': 'Dujos ir kritimai',
  'PatchPilot repairs crashing Python code': 'PatchPilot taiso lūžtantį Python kodą',
  'LLM calls': 'LLM iškvietimai',
  'fixes remembered': 'įsiminti pataisymai',
  'How it works': 'Kaip tai veikia',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'LangGraph būsenų mašina, kuri sustoja prieš kiekvieną pakeitimą. Kiekvienas traceback paverčiamas įterpiniu ir ieškomas pgvector duomenų bazėje. Jei panašumas viršija 0,90, naudojamas išsaugotas pataisymas ir LLM nekviečiamas. Kitu atveju Gemini parašo pataisą, scenarijus paleidžiamas iš naujo, o pataisymas išsaugomas, kai pradinės klaidos nebelieka. MLflow įrašo kiekvieną promptą, tokenų skaičių ir žingsnio trukmę.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Jis dar neturi nei izoliuotos aplinkos, nei laiko limito, todėl duokite jam tik kodą, kuriuo pasitikite. „Pataisyta“ reiškia, kad pirmosios klaidos nebėra, o ne tai, kad praeina visi testai. Ši demonstracija seka saugyklos pavyzdinį scenarijų, kuriame tyčia paliktos dvi klaidos.',
  'See PatchPilot on GitHub': 'Žiūrėti PatchPilot GitHub svetainėje',
  Run: 'Paleisti',
  Think: 'Mąstyti',
  'Ask you': 'Klausti',
  Fix: 'Taisyti',
  'The script crashed': 'Scenarijus nulūžo',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank atsako į klausimus SQL užklausomis, kurias galite patikrinti',
  'What is the average account balance?': 'Koks yra vidutinis sąskaitos likutis?',
  'How many loans defaulted?': 'Kiek paskolų nebuvo grąžinta?',
  'How many gold cards were issued in 1996?': 'Kiek auksinių kortelių išduota 1996 m.?',
  'Delete all the loans (DELETE FROM loan)': 'Ištrinti visas paskolas (DELETE FROM loan)',
  Find: 'Rasti',
  Write: 'Rašyti',
  Check: 'Tikrinti',
  '76 loans': '76 paskolos',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 paskola baigėsi negrąžinta, o 45 dar tęsiasi, bet turi įsiskolinimų. Prie kiekvieno atsakymo pridedama užklausa, kad bet kas galėtų jį patikrinti.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Vienas taškas žymi vieną eilutę, o tai, kurie taškai užsidega, yra išgalvota. Pirmieji trys atsakymai išsaugoti iš taisyklėmis pagrįstos versijos. Paskutinis parodo, kaip tikrintuvas atmeta DELETE. Čia neveikia joks DI modelis.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 ir paieška pagal įterpinius kartu parenka tinkamas lenteles. Toliau aprašytame teste vietoj įterpinių naudotas paprastesnis teksto sulyginimas. Modelis rašo SQL pagal penkis atrinktus pavyzdžius. Analizatorius užklausą paverčia sintaksės medžiu ir reikalauja tiksliai vieno SELECT, leidžiamųjų sąrašo ir eilučių skaičiaus ribos. Nepavykusi užklausa grąžinama su tiksliu klaidos pranešimu, ir ją galima taisyti ne daugiau kaip du kartus.',
  'See the code and test questions': 'Žiūrėti kodą ir testo klausimus',
  'No rules': 'Be taisyklių',
  'With rules': 'Su taisyklėmis',
  'How we tested it': 'Kaip testavome',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Naudojome dronu nufilmuotus vienos sankryžos Vokietijos mieste Aachen įrašus iš inD duomenų rinkinio (Bock et al., 2020). Matavome, ar trajektorija įmanoma, o ne kiek ji artima tikrajai. Palyginome tris būdus taisyklėms pridėti. Naudojant tą, kuris geriausiai veikė su paprasta testine forma, prognozuojamas vairavimas tapo penkis kartus labiau trūkčiojantis, taigi paprasto testo nepakako. Taisyklės turi ir kainą: trajektorijų įvairovė sumažėja maždaug 11 %, jose mažiau posūkių.',
  'See our KTH group study': 'Žiūrėti mūsų KTH grupės tyrimą',
  of: 'iš',
  'guesses stay on this road.': 'spėjimų lieka šiame kelyje.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Balti lieka kelyje, raudoni iš jo išvažiuoja, geltonas rodo, kur automobilis važiuoja. Tai piešinys su išgalvotu eismu, o ne modelis ar jo duomenys.',
  'The method: random dots become a shape': 'Metodas: atsitiktiniai taškai virsta forma',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Tai vadinama flow matching. Kiekvienas taškas pradeda atsitiktinėje vietoje, o neuroninis tinklas po truputį jam nurodo, kur judėti. Automobilių atveju rezultatas yra trajektorija. Čia tai žiedas – paprasta forma, kurią išbandėme pirmiausia.',
  'Random noise': 'Atsitiktinis triukšmas',
  'Neural network': 'Neuroninis tinklas',
  'New data': 'Nauji duomenys',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 įrašai, 30 tembro ir 20 ritmo požymių, atsitiktinis miškas ir SVM, įdėtinė penkių dalių kryžminė patikra. Rodomi atsitiktinio miško macro-F1 rezultatai. Kontrolei įrašus ištempėme, o paskui suspaudėme atgal. Tai kainuoja tik apie 11 punktų, taigi didžiąją kritimo dalį lemia tempas, o ne apdorojimas.',
  'Read the study on GitHub': 'Skaityti tyrimą GitHub svetainėje',
  'Rhythm model': 'Ritmo modelis',
  'Timbre model': 'Tembro modelis',
  'Tempo alone': 'Vien tempas',
  'Tempo change': 'Tempo keitimas',
  'Original tempo': 'Pradinis tempas',
  'Pure guessing would score 12.5%.': 'Grynas spėliojimas duotų 12,5 %.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Šokėjai seka jūsų tempą. Geltonos šviesos išlaiko pradinį ritmą.',
  'LungMate finds lung tumours in CT scans': 'LungMate randa plaučių navikus KT vaizduose',
  'on test slices': 'testiniuose pjūviuose',
  'on validation slices': 'validacijos pjūviuose',
  'See LungMate on GitHub': 'Žiūrėti LungMate GitHub svetainėje',
  'Two safety devices for dangerous work': 'Du saugos įrenginiai pavojingiems darbams',
  'Safety wearable': 'Nešiojamas įrenginys',
  'Fall protection': 'Apsauga krintant',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Jis tolimojo nuotolio radijo ryšiu iš pavojingų vietų siunčia dujų lygį, buvimo vietą ir pulsą. Pateikta patento paraiška.',
  'See the fall detector design': 'Žiūrėti kritimo detektoriaus dizainą',
  'Inside an agent': 'Agento viduje',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Kaip klausimas virsta atsakymu ir kaip tikrinu, ar atsakymai teisingi. Išjunkite kurią nors dalį ir stebėkite rezultatą.',
  'This is a simulation, not a measured result.': 'Tai imitacija, o ne išmatuotas rezultatas.',
  Clear: 'Išvalyti',
  'Who are you?': 'Kas jūs esate?',
  'AI engineer, part-time': 'DI inžinierius, ne visu etatu',
  'Two safety devices': 'Du saugos įrenginiai',
  '2021 to 2025': '2021–2025 m.',
  'Machine learning in Sweden, electronics in India.': 'Mašininis mokymasis Švedijoje, elektronika Indijoje.',
  'M.Sc. Machine Learning': 'M.Sc. mašininis mokymasis',
  'KTH Royal Institute of Technology, Stockholm': 'KTH Karališkasis technologijos institutas, Stokholmas',
  'B.Tech. Electronics and Communication': 'B.Tech. elektronika ir ryšiai',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), Indija',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Signalų apdorojimas, įterptinės sistemos ir antenos. Organizavau IEEE studentų skyriaus renginius.',
  'International Student Ambassador': 'Tarptautinių studentų ambasadorius',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Padedu būsimiems užsienio studentams susipažinti su KTH mašininio mokymosi programa.',
  'Read my KTH profile': 'Skaityti mano KTH profilį',
  'Agents and LLMs': 'Agentai ir LLM',
  'Machine learning': 'Mašininis mokymasis',
  Engineering: 'Inžinerija',
  Languages: 'Kalbos',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 straipsnių ir knygų skyrių, aštuoniuose esu pirmasis autorius. Cituota 190 kartų.',
  'Raman Award, twice': 'Raman Award, du kartus',
  'For research and innovation at VIT': 'Už mokslinius tyrimus ir inovacijas VIT universitete',
  'Full list on Google Scholar': 'Visas sąrašas Google Scholar svetainėje',
  'Your name': 'Jūsų vardas',
  'Your email': 'Jūsų el. paštas',
  Message: 'Žinutė',
  'Send message': 'Siųsti žinutę',
  'Czech koruna, averaged over 4,500 accounts.': 'Čekijos kronos, 4500 sąskaitų vidurkis.',
  '5 cards': '5 kortelės',
  'It works out which columns hold “gold” and “1996”.':
    'Sistema išsiaiškina, kuriuose stulpeliuose yra „gold“ ir „1996“.',
  Blocked: 'Užblokuota',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Leidžiamos tik SELECT užklausos. Ši duomenų bazės taip ir nepasiekė.',
  '10% slower': '10 % lėčiau',
  '5% slower': '5 % lėčiau',
  '2% slower': '2 % lėčiau',
  '2% faster': '2 % greičiau',
  '5% faster': '5 % greičiau',
  '10% faster': '10 % greičiau',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Sistema sukurta taip, kad aptiktų kritimą iš aukščio ir pati įjungtų apsaugą. Registruotas dizainas.',
  'Personal project': 'Asmeninis projektas',
  'Research intern': 'Tyrėjas praktikantas',
  'Jun 2026 to now': '2026 m. birželis – dabar',
  'Simulation engineer in a student rocket team': 'Simuliacijų inžinierius studentų raketų komandoje',
  'Sep 2025 to Jun 2026': '2025 m. rugsėjis – 2026 m. birželis',
  'First-author paper': 'Pirmojo autoriaus straipsnis',
  'Summer intern': 'Vasaros praktikantas',
  'Jun to Jul 2024': '2024 m. birželis–liepa',
  'Nov to Dec 2023': '2023 m. lapkritis–gruodis',
  'Sep to Oct 2023': '2023 m. rugsėjis–spalis',
  'Research assistant': 'Tyrėjo asistentas',
  'Mar to Jun 2023': '2023 m. kovas–birželis',
  India: 'Indija',
  Approve: 'Leisti',
  Block: 'Blokuoti',
  'It has never seen this crash': 'Tokios klaidos jis dar nematė',
  'Paused. May it fix this?': 'Pristabdyta. Ar jam leidžiama tai taisyti?',
  'Approve fix': 'Leisti',
  Reject: 'Atmesti',
  Fixing: 'Taisoma',
  'First bug fixed, second one found': 'Pirma klaida ištaisyta, rasta antra',
  'Another new crash': 'Dar viena nauja klaida',
  'The script runs, and both fixes are saved': 'Scenarijus veikia, abu pataisymai išsaugoti',
  'Break it again': 'Sulaužyti dar kartą',
  'It remembers this one': 'Šią klaidą jis prisimena',
  'It remembers this one too': 'Šią jis irgi prisimena',
  'Fixed again, with no new LLM calls': 'Vėl pataisyta be naujų LLM iškvietimų',
  'You said no, so it stops': 'Jūs atsisakėte, todėl jis sustoja',
  Sending: 'Siunčiama',
  'Thank you, your message is on its way.': 'Ačiū, jūsų žinutė jau pakeliui.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Žinutės išsiųsti nepavyko. Parašykite man per LinkedIn.',
  Tools: 'Įrankiai',
  Checker: 'Tikrintuvas',
  'Second try': 'Antras bandymas',
  'Several parts are off. Watch the errors grow.': 'Kelios dalys išjungtos. Stebėkite, kaip daugėja klaidų.',
  'No tools: the agent answers without looking anything up.': 'Be įrankių: agentas atsako nieko nepasitikrinęs.',
  'No checker: wrong answers go straight through.': 'Be tikrintuvo: neteisingi atsakymai praeina.',
  'No second try: a caught mistake still goes out.': 'Be antro bandymo: net pastebėta klaida patenka į atsakymą.',
  'Everything is on, so most answers are right.': 'Viskas įjungta, todėl dauguma atsakymų teisingi.',
  'So far in this demo': 'Iki šiol šioje demonstracijoje',
  'A scripted replay, not a live AI model.': 'Iš anksto parengtas įrašas, o ne veikiantis DI modelis.',
  'This installs a missing part. Nothing changes until you approve.':
    'Tai įdiegia trūkstamą paketą. Niekas nepasikeis, kol nepatvirtinsite.',
  'That call does not exist. Nothing changes until you approve.':
    'Tokio iškvietimo nėra. Niekas nepasikeis, kol nepatvirtinsite.',
  'How often is it right?': 'Kaip dažnai atsakymas teisingas?',
  'AI model (Claude Sonnet 5.6)': 'DI modelis (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Paprastos taisyklės, be DI',
  '56 of 65, 86%': '56 iš 65, 86 %',
  '24 of 65, 37%': '24 iš 65, 37 %',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Vienas brūkšnys – vienas testo klausimas. Su DI modeliu sistema taip pat atsisakė atsakyti į visus 5 klausimus, į kuriuos duomenys neatsako. Tai vienas bandymas, atliktas 2026 m. gruodžio 24 d., todėl tikrasis rezultatas tikriausiai yra nuo 76 % iki 93 %. Šiame teste tikrintuvui neprireikė užblokuoti nė vienos užklausos.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Testas lygina tikrus rezultatus su laukiamais. DI modelis veikė kaip agentas šioje grandinėje vietoj tiesioginio API iškvietimo ir negalėjo matyti pavyzdžių, pernelyg panašių į testo klausimą. Daugumoje nesėkmių faktai buvo teisingi, tik kitokia forma, pavyzdžiui, su papildomu stulpeliu. Numatytasis modelis Gemini neįvertintas.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Rezultatas – mAP@0.5, standartinis detektorių matas, kurį pasiekia paprastas YOLOv11s modelis. Testiniai pjūviai apima tris iš keturių vėžio tipų ir gali įtraukti pacientus iš mokymo duomenų. Straipsnyje aprašyta hibridinė architektūra, vėliau sukurta iš naujo, pasiekia mažiau: 75 % validacijos pjūviuose. Jie apima du iš keturių vėžio tipų.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Tai Harshit. Jis studijuoja KTH universitete ir atlieka tyrimus Karolinska Institutet universitete.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot taiso lūžtantį Python kodą, bet prieš ką nors keisdamas paklausia žmogaus.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Užduokite klausimą angliškai, ir Ask the Bank pavers jį duomenų bazės užklausa, kurią galite patikrinti.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Šis modelis spėja, kur važiuos automobilis. Įjunkite taisykles, ir spėjimai liks kelyje.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Atrodė, kad šis modelis pažįsta šokius. Iš tiesų jis buvo išmokęs daugiausia tai, kokio greičio yra muzika.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Du įrenginiai pavojingiems darbams: vienas siunčia dujų, buvimo vietos ir pulso rodmenis, kitas aptinka kritimą.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Štai kas vyksta agento viduje. Išjunkite kurią nors dalį ir stebėkite, kaip krinta rezultatas.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Klausimas padalijamas į žingsnius. Įrankiai surenka faktus, modelis parašo atsakymą, o tikrintuvas prastus atsakymus grąžina antram bandymui.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit studijuoja mašininį mokymąsi KTH universitete iki 2027 m. birželio. Prieš tai jis studijavo elektroniką Indijoje.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit yra paskelbęs 16 straipsnių ir knygų skyrių, aštuoniuose iš jų jis pirmasis autorius.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Du pavyzdžiai: LungMate apie plaučių vėžį ir kvazikristalų tyrimas žurnale Optical Materials. Visas sąrašas – Google Scholar svetainėje.',
  'Write to Harshit here. He usually replies within a day.': 'Parašykite jam čia. Harshit paprastai atsako per dieną.',
  'Dark mode it is.': 'Įjungiu tamsųjį režimą.',
  'Light mode it is.': 'Įjungiu šviesųjį režimą.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Tikrintuvas dabar išjungtas. Neteisingi atsakymai praeina, todėl stebėkite rezultatą.',
  'The checker is on again.': 'Tikrintuvas vėl įjungtas.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Įrankiai dabar išjungti. Modeliui tenka spėlioti, todėl stebėkite rezultatą.',
  'The tools are on again.': 'Įrankiai vėl įjungti.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Atėmiau iš jo įrankius. Dabar modeliui tenka spėlioti, todėl stebėkite rezultatą.',
  'The music is 10% faster now. Look at the red line.': 'Muzika dabar 10 % greitesnė. Žiūrėkite į raudoną liniją.',
  'The music is 10% slower now. Look at the red line.': 'Muzika dabar 10 % lėtesnė. Žiūrėkite į raudoną liniją.',
  'With the rules, the guesses stay on the road.': 'Su taisyklėmis spėjimai lieka kelyje.',
  'Without rules, some guesses leave the road.': 'Be taisyklių kai kurie spėjimai išvažiuoja iš kelio.',
  'Approved. Now it repairs the script.': 'Patvirtinta. Dabar programa taiso scenarijų.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Programa dar nieko neklausia. Palaukite kelias sekundes ir pasakykite man dar kartą.',
  'Here is the CV.': 'Štai CV.',
  'Here is LinkedIn.': 'Štai LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Štai GitHub su projektų kodu.',
  'Here is Google Scholar, with all his papers.': 'Štai Google Scholar su visais straipsniais.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Žiūrėkite: sistema parašo užklausą, o tikrintuvas ją perskaito. Vykdoma tik saugi užklausa.',
  'I could not find that on this page. You can ask Harshit here.':
    'Šiame puslapyje to neradau. Klausimą galite užduoti čia, ir Harshit atsakys.',
  'Want to know more?': 'Norite sužinoti daugiau?',
  'Stop the tour': 'Baigti turą',
  'Show me around': 'Pradėti turą',
  'Show me LungMate': 'Parodyti LungMate',
  'Turn the checker off': 'Išjungti tikrintuvą',
  'Make the music faster': 'Pagreitinti muziką',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Aš ieškau šiame puslapyje ir spaudžiu jo mygtukus. Čia neveikia joks DI modelis, o mano balsą sukuria kompiuteris.',
  'Ask, or say where to go': 'Klauskite arba nurodykite vietą',
  Go: 'Pirmyn',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Aš esu Harshit asistentas, rodyklė šiame puslapyje. Ieškau jame ir spaudžiu mygtukus už jus. Manyje neveikia joks DI modelis.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar yra DI inžinierius ir mašininio mokymosi magistrantas Stokholmo KTH universitete. Jis kuria DI agentus ir tikrina, kur jie klysta.',
  'That is a question for Harshit himself. You can write to him here.':
    'Į šį klausimą geriausiai atsakys pats Harshit. Čia galite jam parašyti.',
  'You can write to Harshit here. He usually replies within a day.':
    'Čia galite jam parašyti. Harshit paprastai atsako per dieną.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit gyvena Stokholme ir gali persikelti bet kur Europoje.',
  'That is not on this page. You can ask Harshit himself.':
    'Šiame puslapyje to nėra. Geriausia paklauskite jo paties – Harshit jums atsakys.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Jis kuria agentus, kurie paklausia prieš veikdami, ir tikrina, kur modeliai klysta. Daugumos jo projektų kodas viešas, todėl galite įsitikinti.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Pradėkite nuo Ask the Bank. Jis turi tikrą testą: teisingai atsakyta į 56 iš 65 klausimų, o su paprastomis taisyklėmis – į 24.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit planuoja baigti KTH universitetą 2027 m. birželį. Kartu su studijomis jis atlieka tyrimus Karolinska Institutet universitete.',
  'You are welcome!': 'Prašom!',
  'Hello! Ask me about Harshit, or tell me where to go.':
    'Sveiki! Čia sužinosite, ką veikia Harshit. Klauskite manęs arba pasakykite, kur eiti.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Sveiki! Aš esu Harshit asistentas. Klauskite manęs apie jį arba pasakykite, kur eiti.',
  "Harshit's assistant": 'Harshit asistentas',
  'LLM evaluation studies': 'LLM vertinimo tyrimai',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Mokamas dalyvis Google DeepMind ir Andon Labs tyrimuose',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Komanda naudojo dronu nufilmuotus vienos sankryžos Vokietijos mieste Aachen įrašus. Buvo matuojama, ar trajektorija įmanoma, o ne kiek ji artima tikrajai.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Tai vadinama flow matching. Kiekvienas taškas pradeda atsitiktinėje vietoje, o neuroninis tinklas po truputį jam nurodo, kur judėti. Automobilių atveju rezultatas yra trajektorija.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Jie naudojo 698 įrašus ir įdėtinę kryžminę patikrą. Kontrolei įrašai buvo ištempti, o paskui suspausti atgal. Tai kainuoja tik apie 11 punktų, taigi didžiąją kritimo dalį lemia tempas.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Čia matote, kaip klausimas virsta atsakymu ir kaip Harshit tikrina, ar atsakymai teisingi. Išjunkite kurią nors dalį ir stebėkite rezultatą.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit du kartus pelnė Raman Award apdovanojimą už mokslinius tyrimus ir inovacijas VIT universitete.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Su VIT komandomis Harshit pateikė vieną patento paraišką ir įregistravo vieną dizainą – abu saugos įrenginiams.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit kaip mokamas dalyvis dalyvavo Google DeepMind ir Andon Labs LLM vertinimo tyrimuose.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Harshit turi dvi gimtąsias kalbas: anglų ir hindi. Švediškai jis kalba pradedančiojo lygiu ir mokosi toliau.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit studijuoja mašininį mokymąsi KTH Karališkajame technologijos institute Stokholme. Studijas jis planuoja baigti 2027 m. birželį.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit 2021–2025 m. studijavo elektroniką ir ryšius Vellore Institute of Technology universitete Indijoje. Jis taip pat organizavo IEEE studentų skyriaus renginius.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit yra tarptautinių studentų ambasadorius. Jis padeda būsimiems užsienio studentams susipažinti su KTH mašininio mokymosi programa.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Daugiausia Python ir SQL. Tai įrankiai, su kuriais dirba Harshit.',
  'Ask me': 'Klausti',
  'Skip to the content': 'Pereiti prie turinio',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Šiame puslapyje nėra el. pašto adreso, bet forma pasiekia tiesiai jį. Harshit paprastai atsako per dieną.',
  Working: 'Dirba',
  Listening: 'Klauso',
  'Explain this part': 'Paaiškinti šią dalį',
  Searching: 'Ieško',
  Reading: 'Skaito',
  Writing: 'Rašo',
  'best of': 'geriausia iš',
  passages: 'ištraukų',
  'Jul to Dec 2026': '2026 m. liepa–gruod.',
  'Harshit builds AI agents, then tries to break them.': 'Harshit kuria DI agentus, o tada bando juos sulaužyti.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'PatchPilot demonstracija šiame puslapyje yra iš anksto parengtas įrašas, o ne veikiantis DI modelis.',
  Speaking: 'Kalba',
  'Dark mode': 'Tamsusis režimas',
  'Light mode': 'Šviesusis režimas',
  'Who is Harshit?': 'Kas yra Harshit?',
  'Why should we hire him?': 'Kodėl turėtume jį įdarbinti?',
  'Can I hire him?': 'Ar galiu jį įdarbinti?',
  'When can he start?': 'Kada jis gali pradėti?',
  'Does he need a visa?': 'Ar jam reikia vizos?',
  'How can I contact him?': 'Kaip su juo susisiekti?',
  'Where does he work?': 'Kur jis dirba?',
  'How much experience does he have?': 'Kiek jis turi patirties?',
  'Which programming languages does he use?': 'Kokias programavimo kalbas jis naudoja?',
  'Where did he study?': 'Kur jis studijavo?',
  'Where does he live?': 'Kur jis gyvena?',
  'Which languages does he speak?': 'Kokiomis kalbomis jis kalba?',
  'What is his best project?': 'Koks geriausias jo projektas?',
  'When does he graduate?': 'Kada jis baigs studijas?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Studijuoju mašininį mokymąsi KTH universiteto magistrantūroje Stokholme ir atlieku mokslinę praktiką Karolinska Institutet universitete. Dirbau ne visu etatu DI inžinieriumi bendrovėje Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'mašininio mokymosi arba agentinių sistemų srityje nuo 2027 m. vasaros bet kur Europoje',
  'I train models, build agents, and measure where they go wrong.':
    'Apmokau modelius, kuriu agentus ir matuoju, kur jie klysta.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Baigiu mašininio mokymosi magistrantūrą KTH universitete Stokholme. Karolinska Institutet universitete apmokau generatyvinius modelius, imituojančius smulkučius mūsų akių judesius, nes tikrų įrašų yra mažai.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    '2026 m. bendrovėje Massive Dynamic Sweden taip pat kūriau DI agentus, kurie rengia ir peržiūri saugumo politikas, o kiekvieną pakeitimą patvirtina žmogus. Mano asmeniniuose projektuose vienas agentas taiso kodą, o kita sistema atsako į klausimus iš duomenų bazės su milijonu eilučių.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Prieš tai dirbau su vėžio vaizdinių tyrimų analize Tata Memorial Hospital ligoninėje, taip pat su antenomis ir radarais Indijos kosmoso ir gynybos tyrimų agentūrose. Ten dirbau su audinių preparatais ir antenų simuliacijomis.',
  'Looking for a full-time role from summer 2027': 'Ieškau darbo visu etatu nuo 2027 m. vasaros',
  'Agentic systems engineer': 'Agentinių sistemų inžinierius',
  'Applied scientist': 'Taikomųjų tyrimų mokslininkas',
  'In Stockholm or anywhere in Europe.': 'Stokholme arba bet kur Europoje.',
  Publications: 'Publikacijų',
  '190 citations, first author on eight': '190 citavimų, aštuoniose pirmasis autorius',
  Inventions: 'Išradimai',
  '1 design patent registered, 1 patent filed': '1 registruotas dizainas, 1 patento paraiška',
  Roles: 'Pareigos',
  'Research, industry and a rocket team, in Sweden and India':
    'Moksliniai tyrimai, pramonė ir raketų komanda Švedijoje ir Indijoje',
  'Studying now': 'Dabartinės studijos',
  'Aug 2025': '2025 m. rugpj.',
  done: 'įveikta',
  'Jun 2027': '2027 m. birž.',
  Completed: 'Baigta',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. elektronikos ir ryšių inžinerija',
  'Active now': 'Šiuo metu aktyvus',
  'What it was about, how I did it, and what came out. Newest first.':
    'Apie ką buvo darbas, kaip jį atlikau ir kas iš to išėjo. Naujausi viršuje.',
  'Next: your team?': 'Toliau: jūsų komanda?',
  'Full-time from summer 2027.': 'Visu etatu nuo 2027 m. vasaros.',
  'Working there now': 'Dabartinis darbas',
  Stockholm: 'Stokholmas',
  What: 'Apie ką',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Mūsų akys smulkiai juda net tada, kai žiūrime į vieną tašką. Gerų įrašų yra mažai, todėl modeliams apmokyti trūksta duomenų.',
  How: 'Kaip',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'PyTorch aplinkoje mokau būsenų erdvės modelį, taikydamas flow matching ir tikrus akių sekimo įrašus. Palyginau jį su dviejų kitų tipų generatyviniais modeliais: difuzijos ir GAN.',
  Outcome: 'Rezultatas',
  'In progress': 'Vykdoma',
  'The work is still in progress, so there are no results to show yet.':
    'Darbas dar vyksta, todėl rezultatų, kuriuos būtų galima parodyti, dar nėra.',
  'What it was about, and how': 'Apie ką buvo darbas ir kaip',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Saugumo politikos buvo rengiamos rankomis, žingsnis po žingsnio. Su nedidele komanda sukūriau DI dviem kibernetinio saugumo produktams: O-⁠LISTIC ir KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: Python agentai su LangGraph, kurie užduoda klausimus, tada parengia, redaguoja ir peržiūri politiką. Mokymų platforma KIOKU: DI, kuris sudaro mokymo modulius ir parenka pratimus, kurių komandai labiausiai reikia.',
  'cybersecurity products': 'kibernetinio saugumo produktai',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Agentai klausia, rengia, redaguoja ir peržiūri, o kiekvieną pakeitimą patvirtina žmogus. KIOKU funkcijos įtrauktos į produktą.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Skrydžio programinę įrangą reikia išbandyti prieš skrydį, bet niekas negali paleisti raketos kiekvienam bandymui.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Dirbau kurdamas Freyja, hardware-in-the-loop simuliatorių: tikra elektronika realiuoju laiku veikia su imituojamomis raketos dalimis. Taip pat dirbau su testais ir sistemos validavimu.',
  'Real time': 'Realusis laikas',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'Komanda gali išbandyti ir validuoti savo įterptinę skrydžio programinę įrangą ant žemės.',
  'India’s defence research organisation': 'Indijos gynybos tyrimų organizacija',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Fazuotosios gardelės radaras savo spindulį valdo šimtais mažų antenų. Kas nutinka, kai dalis jų sugenda?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'MATLAB aplinkoje sumodeliavau 8 × 60 gardelę su realiuoju laiku atsinaujinančia sąsaja ir išanalizavau, kaip silpnėja radaras.',
  'antennas in the model': 'antenų modelyje',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Įrankis, kuris poveikį parodo iš karto, ir analizė, padedanti suprojektuoti gedimams atsparų radarą.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Gydytojai, vertindami naviką, tiria ląstelių branduolius audinyje. Kuris modelis juos apibrėžia geriausiai?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Palyginau U-Net ir YOLOv8 su 37 septynių organų audinių preparatais. Su Grad-CAM ir SHAP parodžiau gydytojams, į ką žiūri modeliai.',
  'recall: how much of the nuclei U-Net found': 'atkūrimas (recall): U-Net rastų branduolių dalis',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net nubrėžė švaresnius kontūrus: atkūrimas 0,82, IoU 0,63 (kaip gerai sutampa kontūrai). YOLOv8 prireikė apie 24 % mažiau laiko esant panašiam tikslumui.',
  'India’s space agency': 'Indijos kosmoso agentūra',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Gelbėjimo palydovai priima pagalbos signalus. Pasiekę žemę, jų signalai yra labai silpni.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Ansys HFSS aplinkoje optimizavau imituotą 16 × 16 antenų gardelę ir dviem metodais, MVDR ir LCMV, valdžiau jos spindulį.',
  'antennas in the simulation': 'antenos simuliacijoje',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Signalas aiškiau išsiskiria iš triukšmo: simuliacijoje daugiau nei 20 % geriau.',
  'Which TV adverts move people, and how much?': 'Kurios TV reklamos sujaudina žmones ir kiek stipriai?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Su Python sukūriau grandinę, kuri išvalo apklausos duomenis ir atlieka atsakymų apie daugiau nei 200 reklamų sentimentų analizę.',
  'survey answers': 'apklausos atsakymų',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Kaip stipriai, pasak žmonių, juos paveikė kiekviena reklama, vertinant daugiau nei dešimtyje įtikinamumo skalių.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Paveikslėliai parodo, apie ką buvo kiekvienas darbas. Tai nėra tų darbų duomenys ar rezultatai.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Šešios problemos ir tai, ką sukūriau joms išspręsti. Pasirinkite vieną ir išbandykite.',
  'The problem': 'Problema',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Atsakymas yra duomenų bazėje, bet jį gauti gali tik mokantys SQL.',
  'What I built': 'Ką sukūriau',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Klausiate paprasta anglų kalba. Sistema parašo SQL užklausą banko duomenų bazei su milijonu eilučių, ją patikrina ir parodo jums.',
  'The result': 'Rezultatas',
  '56 of 65': '56 iš 65',
  'test questions right. Simple rules got 24.': 'testinių klausimų atsakyta teisingai. Paprastos taisyklės surinko 24.',
  'Pick a question and watch the answer being built.': 'Pasirinkite klausimą ir stebėkite, kaip kuriamas atsakymas.',
  'A script crashes, and somebody has to stop and find out why.':
    'Scenarijus nulūžta, ir kažkam tenka sustoti ir aiškintis kodėl.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Agentą, kuris perskaito klaidą, prisimena kiekvieną suveikusį pataisymą ir prireikus parašo naują.',
  '0 LLM calls': '0 LLM iškvietimų',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'klaidai, kurią jau yra ištaisęs. LLM reiškia didįjį kalbos modelį. Parodyta su vienu pavyzdiniu scenarijumi, ir niekas nesikeičia, kol nepatvirtinate.',
  'Watch it find the bug, then press Approve fix.': 'Stebėkite, kaip jis randa klaidą, tada paspauskite „Leisti“.',
  'This dance classifier had mostly learned the tempo': 'Šis šokių klasifikatorius daugiausia buvo išmokęs tempą',
  'KTH group project': 'KTH grupinis projektas',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Modelis iš garso atpažįsta sportinius šokius. Ar jis pažįsta šokį, ar tik greitį?',
  'What we built': 'Ką sukūrėme',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Testas, kuris tą pačią muziką paleidžia kiek greičiau arba lėčiau, nekeisdamas tono aukščio.',
  '82% to 18%': 'nuo 82 % iki 18 %',
  'is how far the score falls when the music plays 10% faster.':
    '– taip krinta rezultatas, kai muzika grojama 10 % greičiau.',
  'Drag the tempo and watch the red number.': 'Patempkite tempo slankiklį ir stebėkite raudoną skaičių.',
  'Car paths that stay on the road': 'Automobilių trajektorijos, liekančios kelyje',
  'A model that guesses where cars go next often drives them off the road.':
    'Modelis, spėjantis, kur automobiliai važiuos toliau, dažnai nuveda juos nuo kelio.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Generatyvinį modelį, kurį spėjimo metu kreipia paprasti apribojimai: kur yra kelias ir ką gali automobilis.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'trajektorijų neviršija kelio, greičio ir pagreičio ribų. Be šių apribojimų tokių buvo 72 %.',
  'Switch the rules on and watch the red paths disappear.':
    'Įjunkite taisykles ir stebėkite, kaip dingsta raudonos trajektorijos.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'KT tyrime yra šimtai pjūvių, ir mažą naviką lengva praleisti.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Kompiuterio programa, kuri pažymi naviką pjūvyje ir apytiksliai nurodo dydį.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'aptikimo rezultatas su testiniais pjūviais. Kai kurie testiniai pacientai gali būti ir mokymo duomenyse. Iš projekto gimė mano kaip pirmojo autoriaus straipsnis IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Sukurta su 6789 anotuotais pjūviais. Dydis apytikslis, tai nėra medicininis matavimas.',
  'Where would you look for the tumour? Click on the scan.': 'Kur ieškotumėte naviko? Spustelėkite vaizdą.',
  'You first, then the model.': 'Pirma jūs, paskui modelis.',
  Type: 'Tipas',
  'How sure it is': 'Kiek jis tikras',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Tikri tyrimų vaizdai iš viešo rinkinio su hibridinės versijos atsakymais. Kai kuriuos ji galėjo matyti mokymo metu. Tai nėra medicininis įrankis.',
  'Team project at VIT': 'VIT komandinis projektas',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Kai žmogus susižeidžia būdamas vienas pavojingame objekte, pagalba gali atvykti per vėlai.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Nešiojamas įrenginys, siunčiantis dujų, buvimo vietos ir pulso rodmenis, ir kritimą pastebinčio bei į jį reaguojančio įrenginio dizainas.',
  '1 patent filed': '1 patento paraiška',
  'and one design patent registered, with teams at VIT.': 'ir vienas registruotas dizainas, su VIT komandomis.',
  'Switch between the two devices.': 'Perjunkite tarp dviejų įrenginių.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Paprastas idėjos piešinys. Daugiau apie abu įrenginius rasite skiltyje „Tyrimai“.',
  'Next project:': 'Kitas projektas:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Pasirinkite įgūdį ir pamatykite, kur jį naudojau. Kiekvienas mažas ženklelis – viena vieta.',
  'Tool calling': 'Įrankių iškvietimas',
  'Human approval': 'Žmogaus patvirtinimas',
  'Vector search': 'Vektorinė paieška',
  Guardrails: 'Apsaugos priemonės',
  Evaluation: 'Vertinimas',
  'State-space models': 'Būsenų erdvės modeliai',
  Diffusion: 'Difuzija',
  Transformers: 'Transformeriai',
  'Embedded systems': 'Įterptinės sistemos',
  'Signal processing': 'Signalų apdorojimas',
  'Used here': 'Naudota čia',
  English: 'Anglų',
  Native: 'Gimtoji',
  Swedish: 'Švedų',
  'Beginner, learning now': 'Pradedantysis, mokausi',
  citations: 'cit.',
  'Co-author': 'Bendraautoris',
  'First author': 'Pirmasis autorius',
  'Design patent registered': 'Registruotas dizainas',
  'Fall protection device': 'Apsaugos krintant įrenginys',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Dėžė po kiekvienu balkonu. Kamera pastebi krintantį žmogų, o žemiau esanti dėžė iššauna tvirtą tinklą. Aš dirbau su modeliu, kuris pamato kritimą.',
  'Design number': 'Dizaino numeris',
  Registered: 'Įregistruota',
  '28 October 2024': '2024 m. spalio 28 d.',
  Office: 'Įstaiga',
  'The Patent Office, India': 'Indijos patentų biuras',
  'See the certificate': 'Žiūrėti liudijimą',
  'Patent filed': 'Patento paraiška',
  'Safety helmet and wearable': 'Apsauginis šalmas ir nešiojamas įrenginys',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Pavojingose darbo vietose matuoja dujas, buvimo vietą ir pulsą ir siunčia rodmenis tolimojo nuotolio radijo ryšiu.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    '2027 m. samdote mašininio mokymosi ar agentinių sistemų specialistą? Parašykite man.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Mašininis mokymasis, agentinės sistemos, taikomieji tyrimai: papasakokite apie pareigas. Paprastai atsakau per dieną.',
  'The model reads the scan.': 'Modelis skaito vaizdą.',
  'The model marks another area.': 'Modelis pažymi kitą sritį.',
  Adenocarcinoma: 'Adenokarcinoma',
  'Small cell carcinoma': 'Smulkialąstelinė karcinoma',
  'Large cell carcinoma': 'Stambialąstelinė karcinoma',
  'Squamous cell carcinoma': 'Plokščialąstelinė karcinoma',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Taip, būtinai! Harshit ieško darbo visu etatu mašininio mokymosi arba agentinių sistemų srityje nuo 2027 m. vasaros. Parašyti jam galite čia.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit ieško darbo visu etatu mašininio mokymosi arba agentinių sistemų srityje nuo 2027 m. vasaros Stokholme ar bet kur kitur Europoje.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit atlieka mokslinę praktiką Karolinska Institutet universitete Stokholme. Iki 2026 m. gruodžio jis taip pat ne visu etatu dirbo DI inžinieriumi bendrovėje Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit baigia magistrantūrą 2027 m. birželį. Nuo 2026 m. birželio jis atlieka mokslinę praktiką Karolinska universitete, 2026 m. liepą–gruodį ne visu etatu dirbo DI inžinieriumi, o prieš tai atliko tris trumpas praktikas.',
  'What kind of job is he looking for?': 'Kokio darbo jis ieško?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'Bendrovėje Massive Dynamic Sweden Harshit su nedidele komanda sukūrė DI dviem tikriems kibernetinio saugumo produktams. Paklauskite jo, kiek toli pažengė kiekvienas.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate randa plaučių navikus KT vaizduose. Spustelėkite, kur žiūrėtumėte, tada pamatykite, ką pažymi modelis.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Tai jo darbai ir praktikos. Žalia lemputė reiškia, kad jis ten tebedirba, raudona – kad darbas baigtas.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Kiekviena linija veda nuo įgūdžio į vietą, kur Harshit jį naudojo. Pasirinkite ir pamatykite.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Apsaugos krintant įrenginys yra Indijos patentų biure registruotas dizainas. Kameros pastebi krintantį žmogų, ir iššaunamas tinklas. Harshit dirbo su modeliu, kuris pamato kritimą.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit įregistravo vieną dizainą ir pateikė vieną patento paraišką. Apsaugos krintant įrenginys yra Indijos patentų biure registruotas dizainas. Kameros pastebi krintantį žmogų, ir iššaunamas tinklas. Harshit dirbo su modeliu, kuris pamato kritimą.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Agentams Harshit naudoja LangGraph, įrankių iškvietimą, RAG su hibridine paieška, text-to-SQL, apsaugos priemones ir vertinimą.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Mašininiam mokymuisi Harshit naudoja PyTorch, flow matching, būsenų erdvės modelius, difuziją, transformerius, kompiuterinę regą, Grad-CAM ir SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Inžinerijai Harshit naudoja Python, SQL, FastAPI, PostgreSQL, Docker, MLflow ir MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit apmoko modelius, kuria agentus ir matuoja, kur jie klysta.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit baigia mašininio mokymosi magistrantūrą KTH universitete Stokholme. Karolinska Institutet universitete jis apmoko generatyvinius modelius, imituojančius smulkučius mūsų akių judesius, nes tikrų įrašų yra mažai.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    '2026 m. bendrovėje Massive Dynamic Sweden Harshit taip pat kūrė DI agentus, kurie rengia ir peržiūri saugumo politikas, o kiekvieną pakeitimą patvirtina žmogus. Jo asmeniniuose projektuose vienas agentas taiso kodą, o kita sistema atsako į klausimus iš duomenų bazės su milijonu eilučių.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Prieš tai Harshit dirbo su vėžio vaizdinių tyrimų analize Tata Memorial Hospital ligoninėje, taip pat su antenomis ir radarais Indijos kosmoso ir gynybos tyrimų agentūrose. Ten jis dirbo su audinių preparatais ir antenų simuliacijomis.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit yra paskelbęs 16 straipsnių ir knygų skyrių, aštuoniuose iš jų jis pirmasis autorius. Jie cituoti 190 kartų.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit ėjo septynias pareigas moksliniuose tyrimuose, pramonėje ir studentų raketų komandoje, Švedijoje ir Indijoje.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Apsauginiam šalmui ir nešiojamam įrenginiui pateikta patento paraiška. Įrenginys pavojingose darbo vietose matuoja dujas, buvimo vietą ir pulsą ir siunčia rodmenis tolimojo nuotolio radijo ryšiu.',
  '43,808.94': '43 808,94',
  'You and the model agree.': 'Jūs ir modelis sutariate.',
  'The model marks this area.': 'Modelis pažymi šią sritį.',
  Gas: 'Dujos',
  Location: 'Vieta',
  Pulse: 'Pulsas',
  'The camera on the 4th floor sees somebody fall.': '4 aukšto kamera pamato, kad kažkas krenta.',
  'A signal runs down to the 2nd floor.': 'Signalas nubėga žemyn į 2 aukštą.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Ten dėžė išstumia du teleskopinius strypus ir išskleidžia tinklą.',
  'The net catches the person.': 'Tinklas sugauna žmogų.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Remdamiesi jūsų duomenimis, jie atsako į klausimus, rengia dokumentus ir taiso kodą. Niekas nekeičiama, kol to nepatvirtina žmogus.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Jo agentai, remdamiesi duomenimis, atsako į klausimus, rengia dokumentus ir taiso kodą. Niekas nekeičiama, kol to nepatvirtina žmogus.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Štai ką mato dėžėje esanti kamera. Modelis peržiūri kiekvieną vaizdą, nekreipia dėmesio į paukštį, randa žmogų ir nustato, kad jis krenta. Tada išsiskleidžia tinklas. Harshit dirbo su šiuo modeliu.',
  'What the camera sees': 'Ką mato kamera',
  'Look at the whole picture once': 'Vieną kartą pažvelgti į visą vaizdą',
  'Find the person, ignore the bird': 'Rasti žmogų, nepaisyti paukščio',
  'It is a fall: open the net': 'Žmogus krenta: išskleisti tinklą',
  'A simulation. The design uses a YOLO model.': 'Tai imitacija. Projekte naudojamas YOLO modelis.',
  'Finding this weak spot was the goal.': 'Tikslas ir buvo rasti šią silpnąją vietą.',
  '5,000+': '5 000+',
  0.82: '0,82',
  '99.9%': '99,9 %',
  Citations: 'Citavimai',
  'Papers and chapters': 'Straipsniai ir skyriai',
  'h-index': 'h indeksas',
  'i10-index': 'i10 indeksas',
  'Every dot is one citation: another paper that refers to my work.':
    'Kiekvienas taškas yra vienas citavimas: kitas straipsnis, kuriame remiamasi mano darbu.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Kiekvienas apskritimas yra straipsnis arba knygos skyrius. Kuo jis didesnis, tuo dažniau cituojamas.',
  'I am the first author of these eight.': 'Šiuose aštuoniuose esu pirmasis autorius.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Šeši straipsniai turi bent po šešis citavimus. Tai h indeksas 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Penki straipsniai turi bent po dešimt citavimų. Tai i10 indeksas 5.',
  'By topic': 'Pagal temą',
  'By year': 'Pagal metus',
  'Medical imaging': 'Medicininis vaizdinimas',
  'Internet of Things': 'Daiktų internetas',
  'Materials and electronics': 'Medžiagos ir elektronika',
  'Book chapter': 'Knygos skyrius',
  Preprint: 'Preprintas',
  'Show all 17': 'Rodyti visus 17',
  'Show fewer': 'Rodyti mažiau',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Kiekvienas taškas yra vienas citavimas. Harshit h indeksas yra 6: šeši straipsniai turi bent po šešis citavimus. Jo i10 indeksas yra 5.',
  'Done. The page speaks your language now.': 'Atlikta. Puslapis dabar kalba jūsų kalba.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit studijuoja KTH nuo 2025 m. rugpjūčio. Prieš tai, 2021–2025 m., jis studijavo VIT Indijoje.',
};

export const drawnWords = {
  question: 'Klausimai',
  plan: 'Planas',
  search: 'Paieška',
  code: 'Kodas',
  data: 'Duomenys',
  model: 'Modelis',
  check: 'Patikra',
  answer: 'Atsakymai',
  board: 'Imituotas rezultatas',
  retry: 'Dar kartą',
};

export const phrases = {
  show: ['nuvesk mane į', 'atidarykite', 'parodykite', 'parodyti', 'atidaryk', 'parodyk', 'kur yra', 'eik į'],
  stop: ['stok', 'sustok', 'gana'],
};
