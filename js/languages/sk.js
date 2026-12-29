// Slovak. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Jazyk',
  'Hire me': 'Kontakt',
  About: 'O mne',
  Projects: 'Projekty',
  Agents: 'Agenti',
  Experience: 'Skúsenosti',
  Education: 'Vzdelanie',
  Skills: 'Zručnosti',
  Research: 'Výskum',
  'I build AI agents, then try to break them.': 'Vytváram AI agentov a potom sa ich snažím pokaziť.',
  'Looking for a full-time role': 'Hľadám prácu na plný úväzok',
  'from summer 2027, anywhere in Europe': 'od leta 2027, kdekoľvek v Európe',
  'Machine learning engineer': 'Inžinier strojového učenia',
  'AI engineer': 'AI inžinier',
  'LLM agents and evaluation': 'LLM agenti a evaluácia',
  'Generative models': 'Generatívne modely',
  'Computer vision': 'Počítačové videnie',
  'Download CV': 'Stiahnuť životopis',
  'About me': 'O mne',
  'Looking for': 'Hľadám',
  Studying: 'Štúdium',
  Now: 'Teraz',
  Contact: 'Kontakt',
  'Write to me': 'Napíšte mi',
  or: 'alebo',
  'Repairs code': 'Opravuje kód',
  'English to SQL': 'Z angličtiny do SQL',
  'Car paths': 'Trasy áut',
  'Guesses car routes': 'Predpovedá jazdu',
  'Dance or tempo': 'Tanec či tempo',
  'Tests a music model': 'Testuje hudobný model',
  'Finds tumours': 'Hľadá nádory',
  'Safety devices': 'Ochranné zariadenia',
  'Gas and falls': 'Plyn a pády',
  'PatchPilot repairs crashing Python code': 'PatchPilot opravuje padajúci kód v Pythone',
  'LLM calls': 'volania LLM',
  'fixes remembered': 'zapamätané opravy',
  'How it works': 'Ako to funguje',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'Stavový automat v LangGraph, ktorý sa pozastaví pred každou zmenou. Každý traceback sa prevedie na embedding a vyhľadá v pgvector. Pri podobnosti nad 0,90 sa použije uložená oprava bez volania LLM. Inak Gemini napíše záplatu, skript sa spustí znova a oprava sa uloží, keď pôvodná chyba zmizne. MLflow zaznamenáva každý prompt, počet tokenov a čas jednotlivých krokov.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Zatiaľ nemá sandbox ani časový limit, preto mu dávajte len kód, ktorému dôverujete. „Opravené“ znamená, že prvá chyba je preč, nie že prejdú všetky testy. Táto ukážka vychádza z príkladového skriptu v repozitári, do ktorého sú zámerne vložené dve chyby.',
  'See PatchPilot on GitHub': 'Pozrieť PatchPilot na GitHube',
  Run: 'Spustiť',
  Think: 'Premyslieť',
  'Ask you': 'Opýtať sa',
  Fix: 'Opraviť',
  'The script crashed': 'Skript spadol',
  'Ask the Bank answers questions with SQL you can check': 'Ask the Bank odpovedá pomocou SQL, ktoré si môžete overiť',
  'What is the average account balance?': 'Aký je priemerný zostatok na účte?',
  'How many loans defaulted?': 'Koľko úverov nebolo splatených?',
  'How many gold cards were issued in 1996?': 'Koľko zlatých kariet bolo vydaných v roku 1996?',
  'Delete all the loans (DELETE FROM loan)': 'Vymazať všetky úvery (DELETE FROM loan)',
  Find: 'Nájsť',
  Write: 'Napísať',
  Check: 'Overiť',
  '76 loans': '76 úverov',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 sa skončilo bez splatenia a 45 ešte beží, no s dlhom. Ku každej odpovedi patrí aj dopyt, takže si ju môže ktokoľvek overiť.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Jedna bodka znamená jeden riadok. To, ktoré bodky sa rozsvietia, je vymyslené. Prvé tri odpovede sú uložené z verzie založenej na pravidlách. Posledná ukazuje, ako overovač odmietne DELETE. Nebeží tu žiadny živý AI model.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 a vyhľadávanie pomocou embeddingov spolu vyberajú správne tabuľky. Test nižšie používal namiesto embeddingov jednoduchšie porovnávanie textu. Model píše SQL na základe piatich vyhľadaných príkladov. Parser ho premení na syntaktický strom a vynúti jeden SELECT, zoznam povolených položiek a limit riadkov. Neúspešný dopyt sa vráti s presným znením chyby, najviac na dve opravy.',
  'See the code and test questions': 'Pozrieť kód a testovacie otázky',
  'No rules': 'Bez pravidiel',
  'With rules': 'S pravidlami',
  'How we tested it': 'Ako sme to testovali',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Použili sme záznamy z dronu z jednej križovatky v nemeckom Aachene z datasetu inD (Bock et al., 2020). Merali sme, či je trasa možná, nie ako blízko je k skutočnej. Porovnali sme tri spôsoby, ako pridať pravidlá. Ten, ktorý najlepšie fungoval na jednoduchom testovacom tvare, spôsobil, že predpovedaná jazda bola päťkrát trhanejšia, takže jednoduchý test nestačil. Pravidlá majú aj svoju cenu: trasy sú asi o 11 % menej rozmanité a je v nich menej odbočení.',
  'See our KTH group study': 'Pozrieť našu skupinovú štúdiu z KTH',
  of: 'z',
  'guesses stay on this road.': 'predpovedí zostáva na tejto ceste.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Biela zostáva na ceste, červená z nej vybočí, žltá je skutočná trasa auta. Je to kresba s vymyslenou premávkou, nie model ani jeho dáta.',
  'The method: random dots become a shape': 'Metóda: z náhodných bodov vznikne tvar',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Volá sa flow matching. Každý bod začína na náhodnom mieste a neurónová sieť mu po malých krokoch hovorí, ktorým smerom sa má pohnúť. Pri autách je výsledkom trasa. Tu je to prstenec, jednoduchý tvar, ktorý sme testovali ako prvý.',
  'Random noise': 'Náhodný šum',
  'Neural network': 'Neurónová sieť',
  'New data': 'Nové dáta',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 nahrávok, 30 príznakov farby zvuku a 20 rytmických príznakov, náhodný les a SVM, vnorená päťnásobná krížová validácia. Zobrazené skóre je macro-F1 pre náhodný les. Na kontrolu sme nahrávky natiahli a potom ich vrátili späť. To stojí len asi 11 bodov, takže väčšinu prepadu spôsobuje tempo, nie samotné spracovanie.',
  'Read the study on GitHub': 'Prečítať štúdiu na GitHube',
  'Rhythm model': 'Rytmický model',
  'Timbre model': 'Model farby zvuku',
  'Tempo alone': 'Iba tempo',
  'Tempo change': 'Zmena tempa',
  'Original tempo': 'Pôvodné tempo',
  'Pure guessing would score 12.5%.': 'Čisté hádanie by dosiahlo 12,5 %.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Tanečníci sa riadia vaším tempom. Žlté svetlá držia pôvodný rytmus.',
  'LungMate finds lung tumours in CT scans': 'LungMate hľadá nádory pľúc na CT snímkach',
  'on test slices': 'na testovacích rezoch',
  'on validation slices': 'na validačných rezoch',
  'See LungMate on GitHub': 'Pozrieť LungMate na GitHube',
  'Two safety devices for dangerous work': 'Dve ochranné zariadenia na nebezpečnú prácu',
  'Safety wearable': 'Nositeľný senzor',
  'Fall protection': 'Ochrana pri páde',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Z nebezpečných pracovísk posiela hodnoty plynov, polohu a pulz cez rádio s dlhým dosahom. Podaná patentová prihláška.',
  'See the fall detector design': 'Pozrieť dizajn detektora pádu',
  'Inside an agent': 'Vnútri agenta',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Ako sa z otázky stane odpoveď a ako overujem, že odpovede sú správne. Vypnite niektorú časť a sledujte skóre.',
  'This is a simulation, not a measured result.': 'Toto je simulácia, nie nameraný výsledok.',
  Clear: 'Vymazať',
  'Who are you?': 'Kto ste?',
  'AI engineer, part-time': 'AI inžinier, čiastočný úväzok',
  'Two safety devices': 'Dve ochranné zariadenia',
  '2021 to 2025': '2021 až 2025',
  'Machine learning in Sweden, electronics in India.': 'Strojové učenie vo Švédsku, elektronika v Indii.',
  'M.Sc. Machine Learning': 'M.Sc. strojové učenie',
  'KTH Royal Institute of Technology, Stockholm': 'KTH Royal Institute of Technology, Štokholm',
  'B.Tech. Electronics and Communication': 'B.Tech. elektronika a komunikačná technika',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Spracovanie signálov, vstavané systémy a antény. Organizoval som podujatia pre študentskú pobočku IEEE.',
  'International Student Ambassador': 'Ambasádor pre zahraničných študentov',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Pomáham budúcim zahraničným študentom spoznať program strojového učenia na KTH.',
  'Read my KTH profile': 'Prečítať môj profil na KTH',
  'Agents and LLMs': 'Agenti a LLM',
  'Machine learning': 'Strojové učenie',
  Engineering: 'Vývoj',
  Languages: 'Jazyky',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 článkov a kapitol v knihách, v ôsmich som prvý autor. 190 citácií.',
  'Raman Award, twice': 'Raman Award, dvakrát',
  'For research and innovation at VIT': 'Za výskum a inovácie na VIT',
  'Full list on Google Scholar': 'Celý zoznam na Google Scholar',
  'Your name': 'Vaše meno',
  'Your email': 'Váš e-mail',
  Message: 'Správa',
  'Send message': 'Odoslať správu',
  'Czech koruna, averaged over 4,500 accounts.': 'České koruny, priemer zo 4 500 účtov.',
  '5 cards': '5 kariet',
  'It works out which columns hold “gold” and “1996”.': 'Zistí, v ktorých stĺpcoch sú hodnoty „gold“ a „1996“.',
  Blocked: 'Zablokované',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Povolené sú len dopyty SELECT. Tento sa k databáze vôbec nedostal.',
  '10% slower': 'o 10 % pomalšie',
  '5% slower': 'o 5 % pomalšie',
  '2% slower': 'o 2 % pomalšie',
  '2% faster': 'o 2 % rýchlejšie',
  '5% faster': 'o 5 % rýchlejšie',
  '10% faster': 'o 10 % rýchlejšie',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Má rozpoznať pád z výšky a samo spustiť ochranu. Zapísaný dizajn.',
  'Personal project': 'Vlastný projekt',
  'Research intern': 'Výskumný stážista',
  'Jun 2026 to now': 'jún 2026 – súčasnosť',
  'Simulation engineer in a student rocket team': 'Simulačný inžinier v študentskom raketovom tíme',
  'Sep 2025 to Jun 2026': 'september 2025 až jún 2026',
  'First-author paper': 'Článok ako prvý autor',
  'Summer intern': 'Letný stážista',
  'Jun to Jul 2024': 'jún až júl 2024',
  'Nov to Dec 2023': 'november až december 2023',
  'Sep to Oct 2023': 'september až október 2023',
  'Research assistant': 'Výskumný asistent',
  'Mar to Jun 2023': 'marec až jún 2023',
  Approve: 'Schváliť',
  Block: 'Zablokovať',
  'It has never seen this crash': 'Túto chybu ešte nikdy nevidel',
  'Paused. May it fix this?': 'Pozastavené. Smie to opraviť?',
  'Approve fix': 'Schváliť opravu',
  Reject: 'Zamietnuť',
  Fixing: 'Opravuje sa',
  'First bug fixed, second one found': 'Prvá chyba opravená, našla sa druhá',
  'Another new crash': 'Ďalší nový pád',
  'The script runs, and both fixes are saved': 'Skript beží a obe opravy sú uložené',
  'Break it again': 'Znova ho pokaziť',
  'It remembers this one': 'Túto si pamätá',
  'It remembers this one too': 'Aj túto si pamätá',
  'Fixed again, with no new LLM calls': 'Znova opravené, bez nových volaní LLM',
  'You said no, so it stops': 'Odmietli ste, preto končí',
  Sending: 'Odosiela sa',
  'Thank you, your message is on its way.': 'Ďakujem, vaša správa je na ceste.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Správu sa nepodarilo odoslať. Napíšte mi, prosím, na LinkedIne.',
  Tools: 'Nástroje',
  Checker: 'Overovač',
  'Second try': 'Druhý pokus',
  'Several parts are off. Watch the errors grow.': 'Viacero častí je vypnutých. Sledujte, ako pribúdajú chyby.',
  'No tools: the agent answers without looking anything up.':
    'Bez nástrojov: agent odpovedá bez toho, aby si niečo vyhľadal.',
  'No checker: wrong answers go straight through.': 'Bez overovača: nesprávne odpovede prejdú rovno ďalej.',
  'No second try: a caught mistake still goes out.': 'Bez druhého pokusu: zachytená chyba sa aj tak odošle.',
  'Everything is on, so most answers are right.': 'Všetko je zapnuté, takže väčšina odpovedí je správna.',
  'So far in this demo': 'Doteraz v tejto ukážke',
  'A scripted replay, not a live AI model.': 'Vopred pripravený priebeh, nie živý AI model.',
  'This installs a missing part. Nothing changes until you approve.':
    'Toto doinštaluje chýbajúcu časť. Kým to neschválite, nič sa nezmení.',
  'That call does not exist. Nothing changes until you approve.':
    'Také volanie neexistuje. Kým to neschválite, nič sa nezmení.',
  'How often is it right?': 'Ako často má pravdu?',
  'Simple rules, no AI': 'Jednoduché pravidlá, bez AI',
  '56 of 65, 86%': '56 zo 65, 86 %',
  '24 of 65, 37%': '24 zo 65, 37 %',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Jedna čiarka je jedna testovacia otázka. S AI modelom navyše odmietol všetkých 5 otázok, na ktoré sa z dát nedá odpovedať. Ide o jediný beh z 24. decembra 2026, takže skutočné skóre je pravdepodobne medzi 76 % a 93 %. V tomto teste overovač nemusel zablokovať žiadny dopyt.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Test porovnáva skutočné výsledky s očakávanými. AI model bežal ako agent v rámci tohto systému namiesto živého volania API a nevidel príklady, ktoré sa príliš podobali testovacej otázke. Väčšina chýb obsahovala správne fakty v inej podobe, napríklad so stĺpcom navyše. Predvolený model Gemini zatiaľ nebol vyhodnotený.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Skóre je mAP@0.5, štandardná miera pre detektory, a dosiahol ho obyčajný model YOLOv11s. Testovacie rezy pokrývajú tri zo štyroch typov rakoviny a môžu zahŕňať pacientov z trénovacích dát. Hybridný návrh z článku, neskôr postavený znova, dosahuje menej: 75 % na validačných rezoch. Pokrývajú dva zo štyroch typov rakoviny.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Toto je Harshit. Študuje na KTH a venuje sa výskumu na Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot opravuje padajúci kód v Pythone, ale skôr než niečo zmení, opýta sa človeka.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Položte otázku po anglicky a Ask the Bank ju premení na databázový dopyt, ktorý si môžete overiť.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Tento model predpovedá, kam auto pôjde ďalej. Zapnite pravidlá a predpovede zostanú na ceste.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Zdalo sa, že tento model pozná tance. V skutočnosti sa naučil hlavne to, aká rýchla je hudba.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Dve zariadenia na nebezpečnú prácu: jedno posiela údaje o plyne, polohe a pulze, druhé rozpozná pád.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Toto sa deje vnútri agenta. Vypnite niektorú časť a sledujte, ako skóre klesne.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Otázka sa rozdelí na kroky. Nástroje získajú fakty, model napíše odpoveď a overovač vráti zlé odpovede na druhý pokus.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit študuje strojové učenie na KTH do júna 2027. Predtým študoval elektroniku v Indii.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit má 16 článkov a kapitol v knihách a v ôsmich z nich je prvým autorom.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Dva príklady: LungMate, o rakovine pľúc, a štúdia o kvázikryštáloch v časopise Optical Materials. Celý zoznam je na Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Tu môžete Harshitovi napísať. Zvyčajne odpovie do jedného dňa.',
  'Dark mode it is.': 'Zapínam tmavý režim.',
  'Light mode it is.': 'Zapínam svetlý režim.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Overovač je teraz vypnutý. Nesprávne odpovede prejdú, sledujte skóre.',
  'The checker is on again.': 'Overovač je znova zapnutý.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Nástroje sú teraz vypnuté. Model musí hádať, sledujte skóre.',
  'The tools are on again.': 'Nástroje sú znova zapnuté.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Vzal som mu nástroje. Model teraz musí hádať, sledujte skóre.',
  'The music is 10% faster now. Look at the red line.':
    'Hudba je teraz o 10 % rýchlejšia. Pozrite sa na červenú čiaru.',
  'The music is 10% slower now. Look at the red line.': 'Hudba je teraz o 10 % pomalšia. Pozrite sa na červenú čiaru.',
  'With the rules, the guesses stay on the road.': 'S pravidlami zostávajú predpovede na ceste.',
  'Without rules, some guesses leave the road.': 'Bez pravidiel niektoré predpovede vybočia z cesty.',
  'Approved. Now it repairs the script.': 'Schválené. Teraz opraví skript.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Ešte sa nepýta. Dajte mu pár sekúnd a potom mi to povedzte znova.',
  'Here is the CV.': 'Tu je životopis.',
  'Here is LinkedIn.': 'Tu je LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Tu je GitHub s kódom projektov.',
  'Here is Google Scholar, with all his papers.': 'Tu je Google Scholar so všetkými článkami.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Sledujte: napíše dopyt a overovač si ho prečíta. Spustí sa len bezpečný dopyt.',
  'I could not find that on this page. You can ask Harshit here.':
    'Na tejto stránke som to nenašiel. Tu sa môžete opýtať Harshita.',
  'Want to know more?': 'Chcete vedieť viac?',
  'Stop the tour': 'Ukončiť prehliadku',
  'Show me around': 'Spustiť prehliadku',
  'Show me LungMate': 'Ukázať LungMate',
  'Turn the checker off': 'Vypnúť overovač',
  'Make the music faster': 'Zrýchliť hudbu',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Prehľadávam túto stránku a stláčam jej tlačidlá. Nebeží tu žiadny AI model a môj hlas vytvára počítač.',
  'Ask, or say where to go': 'Otázka alebo cieľ',
  Go: 'Prejsť',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Som Harshitov asistent, šípka na tejto stránke. Prehľadávam ju a stláčam za vás tlačidlá. Nebeží vo mne žiadny AI model.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar je AI inžinier a študent magisterského programu strojového učenia na KTH v Štokholme. Vytvára AI agentov a testuje, kde zlyhávajú.',
  'That is a question for Harshit himself. You can write to him here.':
    'To je otázka priamo pre Harshita. Tu mu môžete napísať.',
  'You can write to Harshit here. He usually replies within a day.':
    'Tu môžete Harshitovi napísať. Zvyčajne odpovie do jedného dňa.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit žije v Štokholme a rád sa presťahuje kamkoľvek v Európe.',
  'That is not on this page. You can ask Harshit himself.':
    'To na tejto stránke nie je. Môžete sa opýtať priamo Harshita.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Vytvára agentov, ktorí sa pred konaním opýtajú, a testuje, kde modely zlyhávajú. Kód väčšiny jeho projektov je verejný, takže si to môžete overiť.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Začnite projektom Ask the Bank. Má za sebou skutočný test: 56 zo 65 otázok správne, oproti 24 s jednoduchými pravidlami.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit predpokladá, že KTH ukončí v júni 2027. Popri štúdiu sa venuje výskumu na Karolinska Institutet.',
  'You are welcome!': 'Nie je za čo!',
  'Hello! Ask me about Harshit, or tell me where to go.':
    'Dobrý deň! Opýtajte sa ma na Harshita alebo mi povedzte, kam mám ísť.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Dobrý deň! Som Harshitov asistent. Opýtajte sa ma na neho alebo mi povedzte, kam mám ísť.',
  "Harshit's assistant": 'Harshitov asistent',
  'LLM evaluation studies': 'Štúdie evaluácie LLM',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Platená účasť pre Google DeepMind a Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Tím použil záznamy z dronu z jednej križovatky v nemeckom Aachene. Meral, či je trasa možná, nie ako blízko je k skutočnej.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Volá sa flow matching. Každý bod začína na náhodnom mieste a neurónová sieť mu po malých krokoch hovorí, ktorým smerom sa má pohnúť. Pri autách je výsledkom trasa.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Použili 698 nahrávok a vnorenú krížovú validáciu. Na kontrolu nahrávky natiahli a potom ich vrátili späť. To stojí len asi 11 bodov, takže väčšinu prepadu spôsobuje tempo.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Tu vidíte, ako sa z otázky stane odpoveď a ako Harshit overuje, že odpovede sú správne. Vypnite niektorú časť a sledujte skóre.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit dvakrát získal ocenenie Raman Award za výskum a inovácie na VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'V tímoch na VIT Harshit podal jednu patentovú prihlášku a zapísal jeden dizajn, obe pre bezpečnostné zariadenia.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit sa ako platený účastník zapojil do štúdií evaluácie LLM pre Google DeepMind a Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Harshitove materinské jazyky sú angličtina a hindčina. Po švédsky hovorí na začiatočníckej úrovni a stále sa učí.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit študuje strojové učenie na KTH Royal Institute of Technology v Štokholme. Predpokladá, že štúdium ukončí v júni 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit študoval od roku 2021 do roku 2025 elektroniku a komunikačnú techniku na Vellore Institute of Technology v Indii. Organizoval aj podujatia pre študentskú pobočku IEEE.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit je ambasádorom pre zahraničných študentov. Pomáha budúcim zahraničným študentom spoznať program strojového učenia na KTH.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Najmä Python a SQL. S týmito nástrojmi Harshit pracuje.',
  'Ask me': 'Opýtajte sa',
  'Skip to the content': 'Preskočiť na obsah',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Na tejto stránke nie je e-mailová adresa, ale formulár ide priamo Harshitovi. Zvyčajne odpovie do jedného dňa.',
  Working: 'Pracuje',
  Listening: 'Počúva',
  'Explain this part': 'Vysvetliť túto časť',
  Searching: 'Hľadá',
  Reading: 'Číta',
  Writing: 'Píše',
  'best of': 'najlepší z',
  passages: 'úryvkov',
  'Jul to Dec 2026': 'júl – dec. 2026',
  'Harshit builds AI agents, then tries to break them.': 'Harshit vytvára AI agentov a potom sa ich snaží pokaziť.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'Ukážka PatchPilot na tejto stránke je vopred pripravený priebeh, nie živý AI model.',
  Speaking: 'Hovorí',
  'Dark mode': 'Tmavý režim',
  'Light mode': 'Svetlý režim',
  'Who is Harshit?': 'Kto je Harshit?',
  'Why should we hire him?': 'Prečo by sme ho mali prijať?',
  'Can I hire him?': 'Môžem ho zamestnať?',
  'When can he start?': 'Kedy môže nastúpiť?',
  'Does he need a visa?': 'Potrebuje víza?',
  'How can I contact him?': 'Ako ho môžem kontaktovať?',
  'Where does he work?': 'Kde pracuje?',
  'How much experience does he have?': 'Koľko má skúseností?',
  'Which programming languages does he use?': 'Aké programovacie jazyky používa?',
  'Where did he study?': 'Kde študoval?',
  'Where does he live?': 'Kde býva?',
  'Which languages does he speak?': 'Akými jazykmi hovorí?',
  'What is his best project?': 'Aký je jeho najlepší projekt?',
  'When does he graduate?': 'Kedy skončí štúdium?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Študujem strojové učenie v magisterskom programe na KTH v Štokholme a som výskumný stážista na Karolinska Institutet. Pracoval som ako AI inžinier na čiastočný úväzok v Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'v oblasti strojového učenia alebo agentových systémov, od leta 2027, kdekoľvek v Európe',
  'I train models, build agents, and measure where they go wrong.':
    'Trénujem modely, vytváram agentov a meriam, kde sa mýlia.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Dokončujem magisterské štúdium strojového učenia na KTH v Štokholme. Na Karolinska Institutet trénujem generatívne modely, ktoré napodobňujú drobné pohyby našich očí, pretože skutočných záznamov je málo.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'V roku 2026 som v Massive Dynamic Sweden vytváral aj AI agentov, ktorí navrhujú a kontrolujú bezpečnostné politiky, a každú zmenu schvaľuje človek. V mojich vlastných projektoch agent opravuje kód a iný systém odpovedá na otázky z databázy s miliónom riadkov.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Predtým som sa venoval zobrazovaniu nádorov v Tata Memorial Hospital a anténam a radarom v indických agentúrach pre vesmírny a obranný výskum. Pracoval som tam s tkanivovými preparátmi a simuláciami antén.',
  'Looking for a full-time role from summer 2027': 'Hľadám prácu na plný úväzok od leta 2027',
  'Agentic systems engineer': 'Inžinier agentových systémov',
  'In Stockholm or anywhere in Europe.': 'V Štokholme alebo kdekoľvek v Európe.',
  Publications: 'Publikácií',
  '190 citations, first author on eight': '190 citácií, v ôsmich prvý autor',
  Inventions: 'Vynálezy',
  '1 design patent registered, 1 patent filed': '1 zapísaný dizajn, 1 patentová prihláška',
  Roles: 'Pozícií',
  'Research, industry and a rocket team, in Sweden and India': 'Výskum, priemysel a raketový tím, vo Švédsku a v Indii',
  'Studying now': 'Teraz študujem',
  'Aug 2025': 'aug 2025',
  done: 'hotovo',
  'Jun 2027': 'jún 2027',
  Completed: 'Ukončené',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. Elektronika a komunikačná technika',
  'Active now': 'Aktívny',
  'What it was about, how I did it, and what came out. Newest first.':
    'O čo išlo, ako som to urobil a čo z toho vzišlo. Od najnovších.',
  'Next: your team?': 'Ďalej: váš tím?',
  'Full-time from summer 2027.': 'Na plný úväzok od leta 2027.',
  'Working there now': 'Stále tam pracujem',
  Stockholm: 'Štokholm',
  What: 'O čo išlo',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Naše oči robia drobné pohyby, aj keď sa pozeráme na jeden bod. Dobrých záznamov je málo, takže na trénovanie modelov chýbajú dáta.',
  How: 'Ako',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Trénujem v PyTorch stavový model metódou flow matching na skutočných záznamoch zo sledovania očí. Porovnal som ho s dvoma inými typmi generatívnych modelov: difúznym a GAN.',
  Outcome: 'Výsledok',
  'In progress': 'Prebieha',
  'The work is still in progress, so there are no results to show yet.':
    'Práca stále prebieha, takže zatiaľ nie sú žiadne výsledky na ukázanie.',
  'What it was about, and how': 'O čo išlo a ako',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Bezpečnostné politiky vznikali ručne, krok za krokom. V malom tíme som vytvoril AI pre dva produkty kybernetickej bezpečnosti: O-⁠LISTIC a KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: agenti v Pythone s LangGraph, ktorí kladú otázky a potom politiku navrhujú, upravujú a kontrolujú. KIOKU, tréningová platforma: AI, ktorá skladá tréningové moduly a vyberá cvičenia, ktoré tím najviac potrebuje.',
  'cybersecurity products': 'produkty kybernetickej bezpečnosti',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Agenti sa pýtajú, navrhujú, upravujú a kontrolujú a každú zmenu schvaľuje človek. Funkcie KIOKU boli začlenené do produktu.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Letový softvér treba otestovať skôr, než poletí, ale nikto nemôže pre každý test vypustiť raketu.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Pracoval som na Freyja, simulátore typu hardware-in-the-loop: skutočná elektronika v reálnom čase spolupracuje so simulovanými časťami rakety. Pracoval som aj na testoch a validácii systému.',
  'Real time': 'Reálny čas',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'Tím môže svoj vstavaný letový softvér testovať a validovať na zemi.',
  'India’s defence research organisation': 'Indická organizácia pre obranný výskum',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Radar s fázovaným anténnym radom riadi svoj lúč pomocou stoviek malých antén. Čo sa stane, keď niektoré z nich zlyhajú?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Vymodeloval som v MATLABe pole 8 × 60 s rozhraním, ktoré sa aktualizuje naživo, a analyzoval, ako radar slabne.',
  'antennas in the model': 'antén v modeli',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Nástroj, ktorý hneď ukáže dopad, a analýza, ktorá pomáha navrhnúť radar odolný voči poruchám.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Lekári skúmajú bunkové jadrá v tkanive, aby posúdili nádor. Ktorý model ich obkreslí najlepšie?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Porovnal som U-Net a YOLOv8 na 37 tkanivových preparátoch zo siedmich orgánov. Pomocou Grad-CAM a SHAP som lekárom ukázal, na čo sa modely pozerajú.',
  'recall: how much of the nuclei U-Net found': 'recall: podiel jadier, ktoré U-Net našiel',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net kreslil čistejšie obrysy, s recall 0,82 a IoU 0,63 (ako dobre sa obrysy prekrývajú). YOLOv8 potreboval pri podobnej presnosti asi o 24 % menej času.',
  'India’s space agency': 'Indická vesmírna agentúra',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Záchranné družice zachytávajú tiesňové volania. Keď ich signály dorazia na zem, sú veľmi slabé.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Optimalizoval som v Ansys HFSS simulovaný anténny rad 16 × 16 a jeho lúč riadil dvoma metódami, MVDR a LCMV.',
  'antennas in the simulation': 'antén v simulácii',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Signál, ktorý lepšie vystupuje zo šumu: v simulácii o viac ako 20 %.',
  'Which TV adverts move people, and how much?': 'Ktoré televízne reklamy ľudí zasiahnu a ako veľmi?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Vytvoril som v Pythone pipeline, ktorá čistí dáta z prieskumu a robí analýzu sentimentu odpovedí k viac ako 200 reklamám.',
  'survey answers': 'odpovedí z prieskumu',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Ako silno podľa ľudí na nich ktorá reklama zapôsobila, na viac ako desiatich škálach presvedčivosti.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Obrázky ukazujú, o čom bola ktorá práca. Nie sú to dáta ani výsledky z týchto prác.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Šesť problémov a to, čo som vytvoril, aby som ich vyriešil. Jeden si vyberte a vyskúšajte.',
  'The problem': 'Problém',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Odpoveď je v databáze, ale dostať ju z nej dokáže len ten, kto pozná SQL.',
  'What I built': 'Čo som vytvoril',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Opýtate sa bežnou angličtinou. Systém napíše SQL pre bankovú databázu s miliónom riadkov, skontroluje ho a ukáže vám ho.',
  'The result': 'Výsledok',
  '56 of 65': '56 zo 65',
  'test questions right. Simple rules got 24.': 'testovacích otázok správne. Jednoduché pravidlá ich zvládli 24.',
  'Pick a question and watch the answer being built.': 'Vyberte otázku a sledujte, ako vzniká odpoveď.',
  'A script crashes, and somebody has to stop and find out why.':
    'Skript spadne a niekto sa musí zastaviť a zistiť prečo.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Agenta, ktorý si prečíta chybu, pamätá si každú opravu, ktorá zabrala, a keď treba, napíše novú.',
  '0 LLM calls': '0 volaní LLM',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'pri chybe, ktorú už raz opravil. LLM znamená veľký jazykový model. Ukázané na jednom príkladovom skripte a bez vášho schválenia sa nič nezmení.',
  'Watch it find the bug, then press Approve fix.': 'Sledujte, ako nájde chybu, a potom stlačte „Schváliť opravu“.',
  'This dance classifier had mostly learned the tempo': 'Tento klasifikátor tancov sa naučil hlavne tempo',
  'KTH group project': 'Skupinový projekt na KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Model rozpoznáva spoločenské tance podľa zvuku. Pozná tanec, alebo len rýchlosť?',
  'What we built': 'Čo sme vytvorili',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Test, ktorý pustí tú istú hudbu o niečo rýchlejšie alebo pomalšie, v rovnakej výške tónu.',
  '82% to 18%': 'z 82 % na 18 %',
  'is how far the score falls when the music plays 10% faster.': 'tak klesne skóre, keď hudba hrá o 10 % rýchlejšie.',
  'Drag the tempo and watch the red number.': 'Potiahnite tempo a sledujte červené číslo.',
  'Car paths that stay on the road': 'Trasy áut, ktoré zostávajú na ceste',
  'A model that guesses where cars go next often drives them off the road.':
    'Model, ktorý odhaduje, kam autá pôjdu, ich často pošle mimo cesty.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Generatívny model, ktorý počas odhadovania riadia jednoduché obmedzenia: kde je cesta a čo auto dokáže.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'trás dodržiava limity cesty, rýchlosti a zrýchlenia. Bez nich to bolo 72 %.',
  'Switch the rules on and watch the red paths disappear.': 'Zapnite pravidlá a sledujte, ako červené trasy zmiznú.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'CT vyšetrenie má stovky rezov a malý nádor sa dá ľahko prehliadnuť.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Desktopový nástroj, ktorý v reze označí nádor a uvedie približnú veľkosť.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'detekčné skóre na testovacích rezoch. Niektorí testovací pacienti môžu byť aj v trénovacích dátach. Z projektu vznikol môj článok ako prvého autora na IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Vychádza zo 6 789 anotovaných rezov. Veľkosť je približná, nejde o lekárske meranie.',
  'Where would you look for the tumour? Click on the scan.': 'Kde by ste nádor hľadali vy? Kliknite na snímku.',
  'You first, then the model.': 'Najprv vy, potom model.',
  Type: 'Typ',
  'How sure it is': 'Istota modelu',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Skutočné snímky z verejnej zbierky s odpoveďami hybridnej verzie. Niektoré z nich mohol model vidieť pri trénovaní. Nie je to lekársky nástroj.',
  'Team project at VIT': 'Tímový projekt na VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Keď sa niekto zraní sám na nebezpečnom pracovisku, pomoc môže prísť príliš neskoro.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Nositeľný senzor, ktorý posiela údaje o plyne, polohe a pulze, a návrh zariadenia, ktoré zaznamená pád a zareaguje.',
  '1 patent filed': '1 patentová prihláška',
  'and one design patent registered, with teams at VIT.': 'a jeden zapísaný dizajn, v tímoch na VIT.',
  'Switch between the two devices.': 'Prepínajte medzi oboma zariadeniami.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Jednoduchá kresba nápadu. Viac o oboch zariadeniach nájdete v časti Výskum.',
  'Next project:': 'Ďalší projekt:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Vyberte zručnosť a uvidíte, kde som ju použil. Každá malá značka je jedno miesto.',
  'Tool calling': 'Volanie nástrojov',
  'Human approval': 'Schvaľovanie človekom',
  'Vector search': 'Vektorové vyhľadávanie',
  Evaluation: 'Evaluácia',
  'State-space models': 'Stavové modely',
  Diffusion: 'Difúzne modely',
  Transformers: 'Transformery',
  'Embedded systems': 'Vstavané systémy',
  'Signal processing': 'Spracovanie signálov',
  'Used here': 'Použité tu',
  English: 'Angličtina',
  Native: 'Materinský jazyk',
  Hindi: 'Hindčina',
  Swedish: 'Švédčina',
  'Beginner, learning now': 'Začiatočník, stále sa učím',
  citations: 'citácií',
  'Co-author': 'Spoluautor',
  'First author': 'Prvý autor',
  'Design patent registered': 'Zapísaný dizajn',
  'Fall protection device': 'Zariadenie na ochranu pri páde',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Skrinka pod každým balkónom. Kamera zaznamená padajúceho človeka a skrinka nižšie vystrelí pevnú sieť. Pracoval som na modeli, ktorý pád vidí.',
  'Design number': 'Číslo dizajnu',
  Registered: 'Zapísané',
  '28 October 2024': '28. októbra 2024',
  Office: 'Úrad',
  'The Patent Office, India': 'Patentový úrad, India',
  'See the certificate': 'Pozrieť osvedčenie',
  'Patent filed': 'Patentová prihláška',
  'Safety helmet and wearable': 'Ochranná prilba a nositeľný senzor',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Meria plyn, polohu a pulz na nebezpečných pracoviskách a posiela údaje cez rádio s dlhým dosahom.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Hľadáte na rok 2027 niekoho na strojové učenie alebo agentové systémy? Napíšte mi.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Strojové učenie, agentové systémy, aplikovaný výskum: opíšte mi tú pozíciu. Zvyčajne odpovedám do jedného dňa.',
  'The model reads the scan.': 'Model číta snímku.',
  'The model marks another area.': 'Model označil inú oblasť.',
  Adenocarcinoma: 'Adenokarcinóm',
  'Small cell carcinoma': 'Malobunkový karcinóm',
  'Large cell carcinoma': 'Veľkobunkový karcinóm',
  'Squamous cell carcinoma': 'Skvamocelulárny karcinóm',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Áno, prosím! Harshit hľadá prácu na plný úväzok od leta 2027 v oblasti strojového učenia alebo agentových systémov. Tu mu môžete napísať.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit hľadá prácu na plný úväzok od leta 2027 v oblasti strojového učenia alebo agentových systémov, v Štokholme alebo kdekoľvek v Európe.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit je výskumný stážista na Karolinska Institutet v Štokholme. Do decembra 2026 bol aj AI inžinierom na čiastočný úväzok v Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit dokončí magisterské štúdium v júni 2027. Od júna 2026 je výskumným stážistom na Karolinska, od júla do decembra 2026 bol AI inžinierom na čiastočný úväzok a predtým absolvoval tri krátke stáže.',
  'What kind of job is he looking for?': 'Akú prácu hľadá?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'V Massive Dynamic Sweden vytvoril Harshit s malým tímom AI pre dva skutočné produkty kybernetickej bezpečnosti. Opýtajte sa ho, kam sa ktorý z nich dostal.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate hľadá nádory pľúc na CT snímkach. Kliknite tam, kam by ste sa pozreli, a potom sa pozrite, čo označí model.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Toto sú jeho pracovné pozície a stáže. Zelené svetlo znamená, že tam stále pracuje, červené, že je to už ukončené.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Každá čiara vedie od zručnosti k miestu, kde ju Harshit použil. Jednu si vyberte a uvidíte.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Zariadenie na ochranu pri páde je dizajn zapísaný na Patentovom úrade v Indii. Kamery zaznamenajú padajúceho človeka a vystrelí sa sieť. Harshit pracoval na modeli, ktorý pád vidí.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit má jeden zapísaný dizajn a podal jednu patentovú prihlášku. Zariadenie na ochranu pri páde je dizajn zapísaný na Patentovom úrade v Indii. Kamery zaznamenajú padajúceho človeka a vystrelí sa sieť. Harshit pracoval na modeli, ktorý pád vidí.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Pri agentoch Harshit používa LangGraph, volanie nástrojov, RAG s hybridným vyhľadávaním, text-to-SQL, guardrails a evaluáciu.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Pri strojovom učení Harshit používa PyTorch, flow matching, stavové modely, difúzne modely, transformery, počítačové videnie, Grad-CAM a SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Pri inžinierskej práci Harshit používa Python, SQL, FastAPI, PostgreSQL, Docker, MLflow a MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit trénuje modely, vytvára agentov a meria, kde sa mýlia.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit dokončuje magisterské štúdium strojového učenia na KTH v Štokholme. Na Karolinska Institutet trénuje generatívne modely, ktoré napodobňujú drobné pohyby našich očí, pretože skutočných záznamov je málo.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'V roku 2026 Harshit v Massive Dynamic Sweden vytváral aj AI agentov, ktorí navrhujú a kontrolujú bezpečnostné politiky, a každú zmenu schvaľuje človek. V jeho vlastných projektoch agent opravuje kód a iný systém odpovedá na otázky z databázy s miliónom riadkov.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Predtým sa Harshit venoval zobrazovaniu nádorov v Tata Memorial Hospital a anténam a radarom v indických agentúrach pre vesmírny a obranný výskum. Pracoval tam s tkanivovými preparátmi a simuláciami antén.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit má 16 článkov a kapitol v knihách a v ôsmich z nich je prvým autorom. Majú 190 citácií.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit zastával sedem pozícií vo výskume, v priemysle a v študentskom raketovom tíme, vo Švédsku a v Indii.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Na ochrannú prilbu s nositeľným senzorom je podaná patentová prihláška. Meria plyn, polohu a pulz na nebezpečných pracoviskách a posiela údaje cez rádio s dlhým dosahom.',
  '43,808.94': '43 808,94',
  'You and the model agree.': 'S modelom sa zhodujete.',
  'The model marks this area.': 'Model označil túto oblasť.',
  Gas: 'Plyn',
  Location: 'Poloha',
  Pulse: 'Pulz',
  'The camera on the 4th floor sees somebody fall.': 'Kamera na poschodí 4 vidí, že niekto padá.',
  'A signal runs down to the 2nd floor.': 'Signál beží dole na poschodie 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Tam skrinka vysunie dve teleskopické tyče a roztvorí sieť.',
  'The net catches the person.': 'Sieť človeka zachytí.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Odpovedajú na otázky podľa vašich dát, pripravujú dokumenty a opravujú kód. Nič sa nezmení, kým to neschváli človek.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Jeho agenti odpovedajú na otázky podľa dát, pripravujú dokumenty a opravujú kód. Nič sa nezmení, kým to neschváli človek.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Toto vidí kamera v skrinke. Model sa pozrie na každú snímku, vtáka ignoruje, nájde človeka a vyhodnotí, že ide o pád. Potom sa roztvorí sieť. Harshit na tomto modeli pracoval.',
  'What the camera sees': 'Čo vidí kamera',
  'Look at the whole picture once': 'Pozrieť sa raz na celú snímku',
  'Find the person, ignore the bird': 'Nájsť človeka, ignorovať vtáka',
  'It is a fall: open the net': 'Je to pád: roztvoriť sieť',
  'A simulation. The design uses a YOLO model.': 'Toto je simulácia. Návrh používa model YOLO.',
  'Finding this weak spot was the goal.': 'Cieľom bolo nájsť práve toto slabé miesto.',
  '5,000+': '5 000+',
  0.82: '0,82',
  '99.9%': '99,9 %',
  Citations: 'Citácie',
  'Papers and chapters': 'Články a kapitoly',
  'h-index': 'h-index',
  'i10-index': 'i10-index',
  'Every dot is one citation: another paper that refers to my work.':
    'Každá bodka je jedna citácia: iný článok, ktorý odkazuje na moju prácu.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Každý kruh je článok alebo kapitola v knihe. Čím je väčší, tým je citovanejší.',
  'I am the first author of these eight.': 'Pri týchto ôsmich som prvý autor.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Šesť článkov má každý aspoň šesť citácií. To dáva h-index 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Päť článkov má každý aspoň desať citácií. To dáva i10-index 5.',
  'By topic': 'Podľa témy',
  'By year': 'Podľa roka',
  'Medical imaging': 'Medicínske zobrazovanie',
  'Internet of Things': 'Internet vecí',
  'Materials and electronics': 'Materiály a elektronika',
  'Book chapter': 'Kapitola v knihe',
  Preprint: 'Preprint',
  'Show all 17': 'Zobraziť všetkých 17',
  'Show fewer': 'Zobraziť menej',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Každá bodka je jedna citácia. Harshitov h-index je 6: šesť článkov má každý aspoň šesť citácií. Jeho i10-index je 5.',
  'Done. The page speaks your language now.': 'Hotovo. Stránka teraz hovorí vaším jazykom.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit študuje na KTH od augusta 2025. Predtým študoval v rokoch 2021 až 2025 na VIT v Indii.',
};

export const drawnWords = {
  question: 'Otázky',
  plan: 'Plán',
  search: 'Hľadanie',
  code: 'Kód',
  data: 'Dáta',
  model: 'Model',
  check: 'Overenie',
  answer: 'Odpovede',
  board: 'Simulovaný výsledok',
  retry: 'Skúsiť znova',
};

export const phrases = {
  show: ['vezmi ma na', 'ukážte mi', 'prejdi na', 'ukáž mi', 'choď na', 'zobraz', 'otvor', 'ukáž'],
  stop: ['stop', 'stoj', 'zastav'],
};
