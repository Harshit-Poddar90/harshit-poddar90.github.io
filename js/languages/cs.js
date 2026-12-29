// Czech. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Jazyk',
  'Hire me': 'Kontakt',
  About: 'O mně',
  Projects: 'Projekty',
  Agents: 'Agenti',
  Experience: 'Zkušenosti',
  Education: 'Vzdělání',
  Skills: 'Dovednosti',
  Research: 'Výzkum',
  'I build AI agents, then try to break them.': 'Stavím AI agenty a pak se je snažím rozbít.',
  'Looking for a full-time role': 'Hledám práci na plný úvazek',
  'from summer 2027, anywhere in Europe': 'od léta 2027, kdekoli v Evropě',
  'Machine learning engineer': 'Inženýr strojového učení',
  'AI engineer': 'AI inženýr',
  'LLM agents and evaluation': 'LLM agenti a evaluace',
  'Generative models': 'Generativní modely',
  'Computer vision': 'Počítačové vidění',
  'Download CV': 'Stáhnout CV',
  'About me': 'O mně',
  'Looking for': 'Co hledám',
  Studying: 'Studium',
  Now: 'Nyní',
  Contact: 'Kontakt',
  'Write to me': 'Napište mi',
  or: 'nebo',
  'Repairs code': 'Opravuje kód',
  'English to SQL': 'Z angličtiny do SQL',
  'Car paths': 'Trasy aut',
  'Guesses car routes': 'Odhaduje jízdu',
  'Dance or tempo': 'Tanec, nebo tempo',
  'Tests a music model': 'Testuje hudební model',
  'Finds tumours': 'Hledá nádory',
  'Safety devices': 'Ochranné pomůcky',
  'Gas and falls': 'Plyn a pády',
  'PatchPilot repairs crashing Python code': 'PatchPilot opravuje padající kód v Pythonu',
  'LLM calls': 'volání LLM',
  'fixes remembered': 'zapamatované opravy',
  'How it works': 'Jak to funguje',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'Stavový automat v LangGraph, který se zastaví před každou změnou. Každý traceback se převede na embedding a vyhledá v pgvector. Při podobnosti nad 0,90 se znovu použije uložená oprava bez volání LLM. Jinak Gemini napíše patch, skript se spustí znovu a oprava se uloží, jakmile původní chyba zmizí. MLflow zaznamenává každý prompt, počet tokenů a dobu každého kroku.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Zatím nemá sandbox ani časový limit, takže mu dávejte jen kód, kterému věříte. „Opraveno“ znamená, že zmizela první chyba, ne že projdou všechny testy. Toto demo sleduje ukázkový skript z repozitáře, do kterého jsou záměrně vložené dvě chyby.',
  'See PatchPilot on GitHub': 'PatchPilot na GitHubu',
  Run: 'Spustí',
  Think: 'Přemýšlí',
  'Ask you': 'Zeptá se',
  Fix: 'Opraví',
  'The script crashed': 'Skript spadl',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank odpovídá na otázky pomocí SQL, které si můžete zkontrolovat',
  'What is the average account balance?': 'Jaký je průměrný zůstatek na účtu?',
  'How many loans defaulted?': 'Kolik úvěrů nebylo splaceno?',
  'How many gold cards were issued in 1996?': 'Kolik zlatých karet bylo vydáno v roce 1996?',
  'Delete all the loans (DELETE FROM loan)': 'Smazat všechny úvěry (DELETE FROM loan)',
  Find: 'Najde',
  Write: 'Napíše',
  Check: 'Ověří',
  '76 loans': '76 úvěrů',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 skončilo nesplacených a 45 stále běží, ale s dluhem. Ke každé odpovědi patří dotaz, takže si ji může každý ověřit.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Jedna tečka znamená jeden řádek a to, které tečky se rozsvítí, je vymyšlené. První tři odpovědi jsou uložené z verze založené na pravidlech. Poslední ukazuje, jak kontrolor odmítne DELETE. Neběží tu žádný živý AI model.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 a vyhledávání pomocí embeddingů společně vyberou správné tabulky. Test níže použil místo embeddingů jednodušší porovnávání textu. Model píše SQL podle pěti vyhledaných příkladů. Parser z něj udělá syntaktický strom a vynutí jeden SELECT, seznam povolených tabulek a strop počtu řádků. Neúspěšný dotaz se vrátí i s přesnou chybou, nejvýše ke dvěma opravám.',
  'See the code and test questions': 'Kód a testovací otázky',
  'No rules': 'Bez pravidel',
  'With rules': 'S pravidly',
  'How we tested it': 'Jak jsme to testovali',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Použili jsme záznamy z dronu z jedné křižovatky v německých Cáchách z datové sady inD (Bock et al., 2020). Měřili jsme, zda je trasa možná, ne jak blízko je té skutečné. Porovnali jsme tři způsoby, jak pravidla přidat. Ten, který fungoval nejlépe na jednoduchém testovacím tvaru, způsobil, že předpovězená jízda byla pětkrát trhanější, takže jednoduchý test nestačil. Pravidla mají i svou cenu: trasy jsou asi o 11 % méně rozmanité a méně často zatáčejí.',
  'See our KTH group study': 'Naše skupinová studie z KTH',
  of: 'z',
  'guesses stay on this road.': 'odhadů zůstává na této silnici.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Bílé zůstávají, červené sjíždějí ze silnice a žlutá ukazuje, kam auto opravdu jede. Je to kresba s vymyšleným provozem, ne model ani jeho data.',
  'The method: random dots become a shape': 'Metoda: z náhodných bodů vznikne tvar',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Říká se tomu flow matching. Každý bod začíná na náhodném místě a neuronová síť mu po malých krocích říká, kam se má pohnout. U aut je výsledkem trasa. Tady je to prstenec, jednoduchý tvar, který jsme testovali jako první.',
  'Random noise': 'Náhodný šum',
  'Neural network': 'Neuronová síť',
  'New data': 'Nová data',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 ukázek, 30 příznaků barvy zvuku a 20 příznaků rytmu, náhodný les a SVM, vnořená pětinásobná křížová validace. Uvedené hodnoty jsou macro-F1 pro náhodný les. Pro kontrolu jsme ukázky natáhli a pak zase vrátili na původní délku. To stojí jen asi 11 bodů, takže za většinu propadu může tempo, ne samotné zpracování.',
  'Read the study on GitHub': 'Studie na GitHubu',
  'Rhythm model': 'Model rytmu',
  'Timbre model': 'Model barvy zvuku',
  'Tempo alone': 'Jen tempo',
  'Tempo change': 'Změna tempa',
  'Original tempo': 'Původní tempo',
  'Pure guessing would score 12.5%.': 'Čisté hádání by dalo 12,5 %.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Tanečníci se řídí vaším tempem. Žlutá světla drží původní rytmus.',
  'LungMate finds lung tumours in CT scans': 'LungMate hledá nádory plic na CT snímcích',
  'on test slices': 'na testovacích řezech',
  'on validation slices': 'na validačních řezech',
  'See LungMate on GitHub': 'LungMate na GitHubu',
  'Two safety devices for dangerous work': 'Dvě ochranná zařízení pro nebezpečnou práci',
  'Safety wearable': 'Nositelný senzor',
  'Fall protection': 'Ochrana proti pádu',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Z nebezpečných míst posílá hodnoty plynů, polohu a tep rádiem s dlouhým dosahem. Podána patentová přihláška.',
  'See the fall detector design': 'Návrh detektoru pádu',
  'Inside an agent': 'Uvnitř agenta',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Jak se z otázky stane odpověď a jak ověřuji, že jsou odpovědi správné. Vypněte jednu část a sledujte skóre.',
  'This is a simulation, not a measured result.': 'Toto je simulace, ne naměřený výsledek.',
  Clear: 'Vymazat',
  'Who are you?': 'Kdo jste?',
  'AI engineer, part-time': 'AI inženýr, částečný úvazek',
  'Two safety devices': 'Dvě ochranná zařízení',
  '2021 to 2025': '2021–2025',
  'Machine learning in Sweden, electronics in India.': 'Strojové učení ve Švédsku, elektronika v Indii.',
  'B.Tech. Electronics and Communication': 'B.Tech. Elektronika a komunikace',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), Indie',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Zpracování signálů, vestavěné systémy a antény. Pořádal jsem akce pro studentskou pobočku IEEE.',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Pomáhám budoucím zahraničním studentům poznat program Machine Learning na KTH.',
  'Read my KTH profile': 'Můj profil na KTH',
  'Agents and LLMs': 'Agenti a LLM',
  'Machine learning': 'Strojové učení',
  Engineering: 'Vývoj',
  Languages: 'Jazyky',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 článků a kapitol v knihách, u osmi jako první autor. 190 citací.',
  'Raman Award, twice': 'Raman Award, dvakrát',
  'For research and innovation at VIT': 'Za výzkum a inovace na VIT',
  'Full list on Google Scholar': 'Úplný seznam na Google Scholar',
  'Your name': 'Vaše jméno',
  'Your email': 'Váš e-mail',
  Message: 'Zpráva',
  'Send message': 'Odeslat zprávu',
  'Czech koruna, averaged over 4,500 accounts.': 'Českých korun, průměr ze 4 500 účtů.',
  '5 cards': '5 karet',
  'It works out which columns hold “gold” and “1996”.': 'Systém sám zjistí, ve kterých sloupcích jsou „gold“ a „1996“.',
  Blocked: 'Zablokováno',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Povolené jsou jen dotazy SELECT. Tento se k databázi vůbec nedostal.',
  '10% slower': 'o 10 % pomaleji',
  '5% slower': 'o 5 % pomaleji',
  '2% slower': 'o 2 % pomaleji',
  '2% faster': 'o 2 % rychleji',
  '5% faster': 'o 5 % rychleji',
  '10% faster': 'o 10 % rychleji',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Má rozpoznat pád z výšky a samo spustit ochranu. Zapsaný průmyslový vzor.',
  'Personal project': 'Vlastní projekt',
  'Research intern': 'Výzkumný stážista',
  'Jun 2026 to now': 'od června 2026',
  'Simulation engineer in a student rocket team': 'Inženýr simulací ve studentském raketovém týmu',
  'Sep 2025 to Jun 2026': 'září 2025 – červen 2026',
  'First-author paper': 'Článek jako první autor',
  'Summer intern': 'Letní stážista',
  'Jun to Jul 2024': 'červen – červenec 2024',
  'Nov to Dec 2023': 'listopad – prosinec 2023',
  'Sep to Oct 2023': 'září – říjen 2023',
  'Research assistant': 'Výzkumný asistent',
  'Mar to Jun 2023': 'březen – červen 2023',
  India: 'Indie',
  Approve: 'Povolit',
  Block: 'Zablokovat',
  'It has never seen this crash': 'Tuto chybu ještě neviděl',
  'Paused. May it fix this?': 'Pozastaveno. Smí to opravit?',
  'Approve fix': 'Schválit',
  Reject: 'Zamítnout',
  Fixing: 'Opravuje se',
  'First bug fixed, second one found': 'První chyba opravena, nalezena druhá',
  'Another new crash': 'Další nová chyba',
  'The script runs, and both fixes are saved': 'Skript běží a obě opravy jsou uložené',
  'Break it again': 'Znovu rozbít',
  'It remembers this one': 'Tuhle si pamatuje',
  'It remembers this one too': 'Tuhle si pamatuje taky',
  'Fixed again, with no new LLM calls': 'Znovu opraveno, bez nových volání LLM',
  'You said no, so it stops': 'Řekli jste ne, takže končí',
  Sending: 'Odesílá se',
  'Thank you, your message is on its way.': 'Děkuji, vaše zpráva je na cestě.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Odeslání se nezdařilo. Napište mi prosím na LinkedInu.',
  Tools: 'Nástroje',
  Checker: 'Kontrolor',
  'Second try': 'Druhý pokus',
  'Several parts are off. Watch the errors grow.': 'Několik částí je vypnutých. Sledujte, jak přibývá chyb.',
  'No tools: the agent answers without looking anything up.':
    'Bez nástrojů: agent odpovídá, aniž by si cokoli vyhledal.',
  'No checker: wrong answers go straight through.': 'Bez kontrolora: špatné odpovědi projdou rovnou dál.',
  'No second try: a caught mistake still goes out.': 'Bez druhého pokusu: i odhalená chyba se dostane ven.',
  'Everything is on, so most answers are right.': 'Všechno je zapnuté, takže většina odpovědí je správně.',
  'So far in this demo': 'Zatím v tomto demu',
  'A scripted replay, not a live AI model.': 'Předem připravené přehrání, ne živý AI model.',
  'This installs a missing part. Nothing changes until you approve.':
    'Tím se nainstaluje chybějící balíček. Dokud to neschválíte, nic se nezmění.',
  'That call does not exist. Nothing changes until you approve.':
    'Takové volání neexistuje. Dokud to neschválíte, nic se nezmění.',
  'How often is it right?': 'Jak často má pravdu?',
  'Simple rules, no AI': 'Jednoduchá pravidla, bez AI',
  '56 of 65, 86%': '56 z 65, 86 %',
  '24 of 65, 37%': '24 z 65, 37 %',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Jedna čárka je jedna testovací otázka. S AI modelem systém také odmítl odpovědět na všech 5 otázek, na které data odpověď nedávají. Jde o jediný běh z 24. prosince 2026, takže skutečná úspěšnost je pravděpodobně mezi 76 % a 93 %. V tomto testu kontrolor nemusel zablokovat žádný dotaz.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Test porovnává skutečné výsledky s očekávanými. AI model běžel jako agent uvnitř této pipeline místo živého volání API a neviděl příklady příliš podobné testovacím otázkám. Většina chybných odpovědí obsahovala správná fakta v jiné podobě, například se sloupcem navíc. Výchozí model Gemini hodnocen nebyl.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Skóre je mAP@0.5, standardní metrika pro detektory, a dosáhl ho obyčejný model YOLOv11s. Testovací řezy pokrývají tři ze čtyř typů rakoviny a mohou zahrnovat pacienty z trénovacích dat. Hybridní návrh z článku, později postavený znovu, dosahuje horšího výsledku: 75 % na validačních řezech. Pokrývají dva ze čtyř typů rakoviny.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Toto je Harshit. Studuje na KTH a dělá výzkum v Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot opravuje padající kód v Pythonu, ale než cokoli změní, zeptá se člověka.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Položte otázku v angličtině a Ask the Bank z ní udělá databázový dotaz, který si můžete zkontrolovat.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Tento model odhaduje, kam auto pojede dál. Zapněte pravidla a odhady zůstanou na silnici.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Zdálo se, že tento model tance zná. Ve skutečnosti se naučil hlavně to, jak rychlá je hudba.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Dvě zařízení pro nebezpečnou práci: jedno posílá údaje o plynu, poloze a tepu, druhé rozpozná pád.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Takto to vypadá uvnitř agenta. Vypněte některou část a sledujte, jak skóre klesne.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Otázka se rozdělí na kroky. Nástroje získají fakta, model napíše odpověď a kontrolor vrací špatné odpovědi k druhému pokusu.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit studuje strojové učení na KTH do června 2027. Předtím studoval elektroniku v Indii.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit má 16 článků a kapitol v knihách a u osmi z nich je prvním autorem.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Dva příklady: LungMate o rakovině plic a studie o kvazikrystalech v Optical Materials. Celý seznam je na Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Tady můžete Harshitovi napsat. Obvykle odpovídá do jednoho dne.',
  'Dark mode it is.': 'Zapínám tmavý režim.',
  'Light mode it is.': 'Zapínám světlý režim.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Kontrolor je teď vypnutý. Špatné odpovědi projdou, tak sledujte skóre.',
  'The checker is on again.': 'Kontrolor je zase zapnutý.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Nástroje jsou teď vypnuté. Model musí hádat, tak sledujte skóre.',
  'The tools are on again.': 'Nástroje jsou zase zapnuté.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Vzal jsem mu nástroje. Model teď musí hádat, tak sledujte skóre.',
  'The music is 10% faster now. Look at the red line.': 'Hudba je teď o 10 % rychlejší. Podívejte se na červenou čáru.',
  'The music is 10% slower now. Look at the red line.': 'Hudba je teď o 10 % pomalejší. Podívejte se na červenou čáru.',
  'With the rules, the guesses stay on the road.': 'S pravidly zůstávají odhady na silnici.',
  'Without rules, some guesses leave the road.': 'Bez pravidel některé odhady sjedou ze silnice.',
  'Approved. Now it repairs the script.': 'Schváleno. Teď skript opraví.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Ještě se neptá. Počkejte pár sekund a řekněte mi to znovu.',
  'Here is the CV.': 'Tady je CV.',
  'Here is LinkedIn.': 'Tady je LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Tady je GitHub s kódem projektů.',
  'Here is Google Scholar, with all his papers.': 'Tady je Google Scholar se všemi články.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Sledujte: systém napíše dotaz a kontrolor si ho přečte. Spustí se jen bezpečný dotaz.',
  'I could not find that on this page. You can ask Harshit here.':
    'To jsem na této stránce nenašel. Můžete se tady zeptat Harshita.',
  'Want to know more?': 'Chcete vědět víc?',
  'Stop the tour': 'Ukončit prohlídku',
  'Show me around': 'Proveďte mě',
  'Show me LungMate': 'Ukázat LungMate',
  'Turn the checker off': 'Vypnout kontrolora',
  'Make the music faster': 'Zrychlit hudbu',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Prohledávám tuto stránku a mačkám na ní tlačítka. Neběží tu žádný AI model a můj hlas vytváří počítač.',
  'Ask, or say where to go': 'Zeptejte se nebo řekněte kam',
  Go: 'Jít',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Jsem Harshitův asistent, šipka na této stránce. Prohledávám ji a mačkám za vás tlačítka. Neběží ve mně žádný AI model.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar je AI inženýr a magisterský student strojového učení na KTH ve Stockholmu. Staví AI agenty a testuje, kde selhávají.',
  'That is a question for Harshit himself. You can write to him here.':
    'To je otázka přímo pro Harshita. Můžete mu napsat tady.',
  'You can write to Harshit here. He usually replies within a day.':
    'Harshitovi můžete napsat tady. Obvykle odpovídá do jednoho dne.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit žije ve Stockholmu a je ochoten se přestěhovat kamkoli v Evropě.',
  'That is not on this page. You can ask Harshit himself.': 'To na této stránce není. Můžete se zeptat přímo Harshita.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Staví agenty, kteří se ptají, než něco udělají, a testuje, kde modely selhávají. Kód většiny jeho projektů je veřejný, takže si to můžete ověřit.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Začněte u Ask the Bank. Stojí za ním skutečný test: 56 z 65 otázek správně, oproti 24 s jednoduchými pravidly.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit by měl KTH dokončit v červnu 2027. Vedle studia dělá výzkum v Karolinska Institutet.',
  'You are welcome!': 'Rádo se stalo!',
  'Hello! Ask me about Harshit, or tell me where to go.':
    'Dobrý den! Zeptejte se mě na Harshita nebo mi řekněte, kam přejít.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Dobrý den! Jsem Harshitův asistent. Zeptejte se mě na něj nebo mi řekněte, kam přejít.',
  "Harshit's assistant": 'Harshitův asistent',
  'LLM evaluation studies': 'Studie evaluace LLM',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Účast jako placený účastník, pro Google DeepMind a Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Tým použil záznamy z dronu z jedné křižovatky v německých Cáchách. Měřili, zda je trasa možná, ne jak blízko je té skutečné.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Říká se tomu flow matching. Každý bod začíná na náhodném místě a neuronová síť mu po malých krocích říká, kam se má pohnout. U aut je výsledkem trasa.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Použili 698 ukázek a vnořenou křížovou validaci. Pro kontrolu ukázky natáhli a pak zase vrátili na původní délku. To stojí jen asi 11 bodů, takže za většinu propadu může tempo.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Tady vidíte, jak se z otázky stane odpověď a jak Harshit ověřuje, že jsou odpovědi správné. Vypněte některou část a sledujte skóre.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit dvakrát získal ocenění Raman Award za výzkum a inovace na VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'S týmy na VIT podal Harshit jednu patentovou přihlášku a nechal zapsat jeden průmyslový vzor, obojí pro ochranná zařízení.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit se jako placený účastník zapojil do studií evaluace LLM pro Google DeepMind a Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Harshitovy rodné jazyky jsou angličtina a hindština. Švédsky umí na úrovni začátečníka a stále se učí.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit studuje strojové učení na KTH Royal Institute of Technology ve Stockholmu. Studium by měl dokončit v červnu 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit studoval elektroniku a komunikaci na Vellore Institute of Technology v Indii, a to od roku 2021 do roku 2025. Pořádal také akce pro studentskou pobočku IEEE.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit je International Student Ambassador. Pomáhá budoucím zahraničním studentům poznat program strojového učení na KTH.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Hlavně Python a SQL. To jsou nástroje, se kterými Harshit pracuje.',
  'Ask me': 'Zeptejte se',
  'Skip to the content': 'Přejít na obsah',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Na této stránce není žádná e-mailová adresa, ale formulář jde přímo Harshitovi. Obvykle odpovídá do jednoho dne.',
  Working: 'Pracuje',
  Listening: 'Poslouchá',
  'Explain this part': 'Vysvětlit tuto část',
  Searching: 'Hledá',
  Reading: 'Čte',
  Writing: 'Píše',
  'best of': 'nejlepší z',
  passages: 'pasáží',
  'Jul to Dec 2026': 'červenec – prosinec 2026',
  'Harshit builds AI agents, then tries to break them.': 'Harshit staví AI agenty a pak se je snaží rozbít.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'Demo PatchPilot na této stránce je předem připravené přehrání, ne živý AI model.',
  Speaking: 'Mluví',
  'Dark mode': 'Tmavý režim',
  'Light mode': 'Světlý režim',
  'Who is Harshit?': 'Kdo je Harshit?',
  'Why should we hire him?': 'Proč bychom ho měli zaměstnat?',
  'Can I hire him?': 'Můžu ho zaměstnat?',
  'When can he start?': 'Kdy může nastoupit?',
  'Does he need a visa?': 'Potřebuje vízum?',
  'How can I contact him?': 'Jak ho můžu kontaktovat?',
  'Where does he work?': 'Kde pracuje?',
  'How much experience does he have?': 'Jaké má zkušenosti?',
  'Which programming languages does he use?': 'Jaké programovací jazyky používá?',
  'Where did he study?': 'Kde studoval?',
  'Where does he live?': 'Kde bydlí?',
  'Which languages does he speak?': 'Jakými jazyky mluví?',
  'What is his best project?': 'Jaký je jeho nejlepší projekt?',
  'When does he graduate?': 'Kdy dokončí studium?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Studuji magisterský obor strojové učení (M.Sc.) na KTH ve Stockholmu a jsem výzkumný stážista v Karolinska Institutet. Pracoval jsem jako AI inženýr na částečný úvazek v Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'v oblasti strojového učení nebo agentních systémů, od léta 2027, kdekoli v Evropě',
  'I train models, build agents, and measure where they go wrong.':
    'Trénuji modely, stavím agenty a měřím, kde chybují.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Dokončuji magisterské studium strojového učení na KTH ve Stockholmu. V Karolinska Institutet trénuji generativní modely, které napodobují drobné pohyby našich očí, protože skutečných záznamů je málo.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'V roce 2026 jsem také v Massive Dynamic Sweden stavěl AI agenty, kteří navrhují a kontrolují bezpečnostní směrnice, a každou změnu schvaluje člověk. V mých vlastních projektech agent opravuje kód a jiný systém odpovídá na otázky z databáze s milionem řádků.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Předtím jsem se věnoval zobrazování nádorů v Tata Memorial Hospital a anténám a radarům v indických výzkumných agenturách pro vesmír a obranu. Pracoval jsem tam s tkáňovými preparáty a simulacemi antén.',
  'Looking for a full-time role from summer 2027': 'Hledám práci na plný úvazek od léta 2027',
  'Agentic systems engineer': 'Inženýr agentních systémů',
  'In Stockholm or anywhere in Europe.': 'Ve Stockholmu nebo kdekoli v Evropě.',
  Publications: 'Publikací',
  '190 citations, first author on eight': '190 citací, u osmi první autor',
  Inventions: 'Vynálezy',
  '1 design patent registered, 1 patent filed': '1 zapsaný průmyslový vzor, 1 patentová přihláška',
  Roles: 'Pozic',
  'Research, industry and a rocket team, in Sweden and India': 'Výzkum, průmysl a raketový tým, ve Švédsku a Indii',
  'Studying now': 'Právě studuji',
  'Aug 2025': 'srp 2025',
  done: 'hotovo',
  'Jun 2027': 'čvn 2027',
  Completed: 'Ukončeno',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. Elektronika a komunikační technika',
  'Active now': 'Aktivní',
  'What it was about, how I did it, and what came out. Newest first.':
    'O co šlo, jak jsem to udělal a co z toho vzešlo. Od nejnovějších.',
  'Next: your team?': 'Další: váš tým?',
  'Full-time from summer 2027.': 'Na plný úvazek od léta 2027.',
  'Working there now': 'Stále tam pracuji',
  What: 'O co šlo',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Naše oči dělají drobné pohyby, i když se díváme do jednoho bodu. Dobrých záznamů je málo, takže na trénování modelů chybí data.',
  How: 'Jak',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Trénuji v PyTorch stavový model metodou flow matching na skutečných záznamech ze sledování očí. Porovnal jsem ho se dvěma dalšími typy generativních modelů: difuzním a GAN.',
  Outcome: 'Výsledek',
  'In progress': 'Probíhá',
  'The work is still in progress, so there are no results to show yet.':
    'Práce stále probíhá, takže zatím nejsou žádné výsledky k ukázání.',
  'What it was about, and how': 'O co šlo a jak',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Bezpečnostní směrnice vznikaly ručně, krok za krokem. S malým týmem jsem postavil AI pro dva produkty z oblasti kybernetické bezpečnosti: O-⁠LISTIC a KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: agenti v Pythonu s LangGraph, kteří kladou otázky a potom směrnici navrhují, upravují a kontrolují. KIOKU, tréninková platforma: AI, která skládá školicí moduly a vybírá cvičení, která tým nejvíc potřebuje.',
  'cybersecurity products': 'produkty kybernetické bezpečnosti',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Agenti se ptají, navrhují, upravují a kontrolují a každou změnu schvaluje člověk. Funkce KIOKU byly začleněny do produktu.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Letový software je potřeba otestovat dřív, než poletí, ale nikdo nemůže kvůli každému testu vypustit raketu.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Pracoval jsem na Freyja, simulátoru typu hardware-in-the-loop: skutečná elektronika v reálném čase spolupracuje se simulovanými částmi rakety. Pracoval jsem také na testech a validaci systému.',
  'Real time': 'Reálný čas',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'Tým může svůj vestavěný letový software testovat a validovat na zemi.',
  'India’s defence research organisation': 'Indická organizace pro obranný výzkum',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Radar s fázovanou anténní řadou řídí svůj paprsek pomocí stovek malých antén. Co se stane, když některé z nich selžou?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Vymodeloval jsem v MATLABu pole 8 × 60 s rozhraním, které se aktualizuje živě, a analyzoval, jak radar slábne.',
  'antennas in the model': 'antén v modelu',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Nástroj, který hned ukáže dopad, a analýza, která pomáhá navrhnout radar odolný vůči poruchám.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Lékaři zkoumají buněčná jádra v tkáni, aby posoudili nádor. Který model je obkreslí nejlépe?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Porovnal jsem U-Net a YOLOv8 na 37 tkáňových preparátech ze sedmi orgánů. Pomocí Grad-CAM a SHAP jsem lékařům ukázal, na co se modely dívají.',
  'recall: how much of the nuclei U-Net found': 'recall: podíl jader, která U-Net našel',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net kreslil čistší obrysy, s recall 0,82 a IoU 0,63 (jak dobře se obrysy překrývají). YOLOv8 potřeboval při podobné přesnosti asi o 24 % méně času.',
  'India’s space agency': 'Indická vesmírná agentura',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Záchranné družice zachycují tísňová volání. Když jejich signály dorazí k zemi, jsou velmi slabé.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Optimalizoval jsem v Ansys HFSS simulované anténní pole 16 × 16 a jeho paprsek řídil dvěma metodami, MVDR a LCMV.',
  'antennas in the simulation': 'antén v simulaci',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Signál, který lépe vystupuje ze šumu: v simulaci o více než 20 %.',
  'Which TV adverts move people, and how much?': 'Které televizní reklamy lidi zasáhnou a jak moc?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Postavil jsem v Pythonu pipeline, která čistí data z dotazníků a provádí analýzu sentimentu odpovědí k více než 200 reklamám.',
  'survey answers': 'odpovědí v dotaznících',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Jak silně podle lidí na ně která reklama zapůsobila, na více než deseti škálách přesvědčivosti.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Obrázky ukazují, o čem která práce byla. Nejsou to data ani výsledky z těchto prací.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Šest problémů a to, co jsem postavil, abych je vyřešil. Jeden si vyberte a vyzkoušejte.',
  'The problem': 'Problém',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Odpověď je v databázi, ale dostat ji z ní umí jen ten, kdo zná SQL.',
  'What I built': 'Co jsem postavil',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Zeptáte se běžnou angličtinou. Systém napíše SQL pro bankovní databázi s milionem řádků, zkontroluje ho a ukáže vám ho.',
  'The result': 'Výsledek',
  '56 of 65': '56 z 65',
  'test questions right. Simple rules got 24.': 'testovacích otázek správně. Jednoduchá pravidla jich zvládla 24.',
  'Pick a question and watch the answer being built.': 'Vyberte otázku a sledujte, jak vzniká odpověď.',
  'A script crashes, and somebody has to stop and find out why.':
    'Skript spadne a někdo se musí zastavit a zjistit proč.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Agenta, který si přečte chybu, pamatuje si každou opravu, která zabrala, a když je potřeba, napíše novou.',
  '0 LLM calls': '0 volání LLM',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'u chyby, kterou už jednou opravil. LLM znamená velký jazykový model. Ukázáno na jednom příkladovém skriptu a bez vašeho schválení se nic nezmění.',
  'Watch it find the bug, then press Approve fix.': 'Sledujte, jak najde chybu, a pak stiskněte „Schválit“.',
  'This dance classifier had mostly learned the tempo': 'Tento klasifikátor tanců se naučil hlavně tempo',
  'KTH group project': 'Skupinový projekt na KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Model poznává společenské tance podle zvuku. Zná tanec, nebo jen rychlost?',
  'What we built': 'Co jsme postavili',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Test, který přehraje tutéž hudbu o něco rychleji nebo pomaleji, ve stejné výšce tónu.',
  '82% to 18%': 'z 82 % na 18 %',
  'is how far the score falls when the music plays 10% faster.': 'tak klesne skóre, když hudba hraje o 10 % rychleji.',
  'Drag the tempo and watch the red number.': 'Posuňte tempo a sledujte červené číslo.',
  'Car paths that stay on the road': 'Trasy aut, které zůstávají na silnici',
  'A model that guesses where cars go next often drives them off the road.':
    'Model, který odhaduje, kam auta pojedou, je často pošle mimo silnici.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Generativní model, který během odhadování řídí jednoduchá omezení: kde je silnice a co auto dokáže.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'tras dodržuje meze silnice, rychlosti a zrychlení. Bez nich to bylo 72 %.',
  'Switch the rules on and watch the red paths disappear.': 'Zapněte pravidla a sledujte, jak červené trasy zmizí.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'CT vyšetření má stovky řezů a malý nádor lze snadno přehlédnout.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Desktopový nástroj, který v řezu označí nádor a udá přibližnou velikost.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'detekční skóre na testovacích řezech. Někteří testovací pacienti mohou být i v trénovacích datech. Z projektu vznikl můj článek jako prvního autora na IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Vznikl na 6 789 anotovaných řezech. Velikost je přibližná, nejde o lékařské měření.',
  'Where would you look for the tumour? Click on the scan.': 'Kde byste nádor hledali vy? Klikněte na snímek.',
  'You first, then the model.': 'Nejdřív vy, potom model.',
  Type: 'Typ',
  'How sure it is': 'Jistota modelu',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Skutečné snímky z veřejné sbírky s odpověďmi hybridní verze. Některé z nich mohl model vidět při trénování. Nejde o lékařský nástroj.',
  'Team project at VIT': 'Týmový projekt na VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Když se někdo zraní sám na nebezpečném pracovišti, pomoc může přijít příliš pozdě.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Nositelný senzor, který posílá údaje o plynu, poloze a tepu, a návrh zařízení, které zaznamená pád a zareaguje.',
  '1 patent filed': '1 patentová přihláška',
  'and one design patent registered, with teams at VIT.': 'a jeden zapsaný průmyslový vzor, s týmy na VIT.',
  'Switch between the two devices.': 'Přepínejte mezi oběma zařízeními.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Jednoduchá kresba nápadu. Více o obou zařízeních najdete v části Výzkum.',
  'Next project:': 'Další projekt:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Vyberte dovednost a uvidíte, kde jsem ji použil. Každá malá značka je jedno místo.',
  'Human approval': 'Schvalování člověkem',
  'Vector search': 'Vektorové vyhledávání',
  Evaluation: 'Evaluace',
  'State-space models': 'Stavové modely',
  Diffusion: 'Difuzní modely',
  Transformers: 'Transformery',
  'Embedded systems': 'Vestavěné systémy',
  'Signal processing': 'Zpracování signálů',
  'Used here': 'Použito zde',
  English: 'Angličtina',
  Native: 'Rodný jazyk',
  Hindi: 'Hindština',
  Swedish: 'Švédština',
  'Beginner, learning now': 'Začátečník, stále se učím',
  citations: 'citací',
  'Co-author': 'Spoluautor',
  'First author': 'První autor',
  'Design patent registered': 'Zapsaný průmyslový vzor',
  'Fall protection device': 'Zařízení na ochranu proti pádu',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Skříňka pod každým balkonem. Kamera zaznamená padajícího člověka a skříňka níže vystřelí pevnou síť. Pracoval jsem na modelu, který pád vidí.',
  'Design number': 'Číslo vzoru',
  Registered: 'Zapsáno',
  '28 October 2024': '28. října 2024',
  Office: 'Úřad',
  'The Patent Office, India': 'Patentový úřad, Indie',
  'See the certificate': 'Zobrazit osvědčení',
  'Patent filed': 'Patentová přihláška',
  'Safety helmet and wearable': 'Ochranná přilba a nositelný senzor',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Měří plyn, polohu a tep na nebezpečných pracovištích a posílá údaje rádiem s dlouhým dosahem.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Hledáte na rok 2027 někoho na strojové učení nebo agentní systémy? Napište mi.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Strojové učení, agentní systémy, aplikovaný výzkum: popište mi tu pozici. Obvykle odpovídám do jednoho dne.',
  'The model reads the scan.': 'Model čte snímek.',
  'The model marks another area.': 'Model označil jinou oblast.',
  Adenocarcinoma: 'Adenokarcinom',
  'Small cell carcinoma': 'Malobuněčný karcinom',
  'Large cell carcinoma': 'Velkobuněčný karcinom',
  'Squamous cell carcinoma': 'Spinocelulární karcinom',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Ano, prosím! Harshit hledá práci na plný úvazek od léta 2027 v oblasti strojového učení nebo agentních systémů. Můžete mu napsat tady.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit hledá práci na plný úvazek od léta 2027 v oblasti strojového učení nebo agentních systémů, ve Stockholmu nebo kdekoli v Evropě.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit je výzkumný stážista v Karolinska Institutet ve Stockholmu. Do prosince 2026 byl také AI inženýrem na částečný úvazek v Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit dokončí magisterské studium v červnu 2027. Od června 2026 je výzkumným stážistou v Karolinska, od července do prosince 2026 byl AI inženýrem na částečný úvazek a předtím absolvoval tři krátké stáže.',
  'What kind of job is he looking for?': 'Jakou práci hledá?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'V Massive Dynamic Sweden postavil Harshit s malým týmem AI pro dva skutečné produkty z oblasti kybernetické bezpečnosti. Zeptejte se ho, jak daleko se každý z nich dostal.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate hledá nádory plic na CT snímcích. Klikněte tam, kam byste se podívali, a pak se podívejte, co označí model.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Tohle jsou jeho pracovní pozice a stáže. Zelené světlo znamená, že tam stále pracuje, červené, že už je to ukončené.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Každá čára vede od dovednosti k místu, kde ji Harshit použil. Jednu si vyberte a uvidíte.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Zařízení na ochranu proti pádu je průmyslový vzor zapsaný u Patentového úřadu v Indii. Kamery zaznamenají padajícího člověka a vystřelí se síť. Harshit pracoval na modelu, který pád vidí.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit má jeden zapsaný průmyslový vzor a podal jednu patentovou přihlášku. Zařízení na ochranu proti pádu je průmyslový vzor zapsaný u Patentového úřadu v Indii. Kamery zaznamenají padajícího člověka a vystřelí se síť. Harshit pracoval na modelu, který pád vidí.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Pro agenty Harshit používá LangGraph, tool calling, RAG s hybridním vyhledáváním, text-to-SQL, guardrails a evaluaci.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Pro strojové učení Harshit používá PyTorch, flow matching, stavové modely, difuzní modely, transformery, počítačové vidění, Grad-CAM a SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Pro inženýrskou práci Harshit používá Python, SQL, FastAPI, PostgreSQL, Docker, MLflow a MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit trénuje modely, staví agenty a měří, kde chybují.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit dokončuje magisterské studium strojového učení na KTH ve Stockholmu. V Karolinska Institutet trénuje generativní modely, které napodobují drobné pohyby našich očí, protože skutečných záznamů je málo.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'V roce 2026 Harshit také v Massive Dynamic Sweden stavěl AI agenty, kteří navrhují a kontrolují bezpečnostní směrnice, a každou změnu schvaluje člověk. V jeho vlastních projektech agent opravuje kód a jiný systém odpovídá na otázky z databáze s milionem řádků.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Předtím se Harshit věnoval zobrazování nádorů v Tata Memorial Hospital a anténám a radarům v indických výzkumných agenturách pro vesmír a obranu. Pracoval tam s tkáňovými preparáty a simulacemi antén.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit má 16 článků a kapitol v knihách a u osmi z nich je prvním autorem. Byly citovány 190krát.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit zastával sedm pozic ve výzkumu, v průmyslu a ve studentském raketovém týmu, ve Švédsku a Indii.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Na ochrannou přilbu s nositelným senzorem je podána patentová přihláška. Měří plyn, polohu a tep na nebezpečných pracovištích a posílá údaje rádiem s dlouhým dosahem.',
  '43,808.94': '43 808,94',
  'You and the model agree.': 'Shodujete se s modelem.',
  'The model marks this area.': 'Model označil tuto oblast.',
  Gas: 'Plyn',
  Location: 'Poloha',
  Pulse: 'Tep',
  'The camera on the 4th floor sees somebody fall.': 'Kamera v patře 4 vidí, že někdo padá.',
  'A signal runs down to the 2nd floor.': 'Signál běží dolů do patra 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Tam skříňka vysune dvě teleskopické tyče a rozevře síť.',
  'The net catches the person.': 'Síť člověka zachytí.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Odpovídají na otázky podle vašich dat, připravují dokumenty a opravují kód. Nic se nezmění, dokud to neschválí člověk.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Jeho agenti odpovídají na otázky podle dat, připravují dokumenty a opravují kód. Nic se nezmění, dokud to neschválí člověk.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Toto vidí kamera ve skříňce. Model se podívá na každý snímek, ptáka ignoruje, najde člověka a vyhodnotí, že jde o pád. Potom se rozevře síť. Harshit na tomto modelu pracoval.',
  'What the camera sees': 'Co vidí kamera',
  'Look at the whole picture once': 'Podívá se na celý snímek jen jednou',
  'Find the person, ignore the bird': 'Najde člověka, ptáka ignoruje',
  'It is a fall: open the net': 'Je to pád: rozevře síť',
  'A simulation. The design uses a YOLO model.': 'Toto je simulace. Návrh zařízení počítá s modelem YOLO.',
  'Finding this weak spot was the goal.': 'Cílem bylo najít právě toto slabé místo.',
  '5,000+': '5 000+',
  0.82: '0,82',
  '99.9%': '99,9 %',
  Citations: 'Citace',
  'Papers and chapters': 'Články a kapitoly',
  'h-index': 'h-index',
  'i10-index': 'i10-index',
  'Every dot is one citation: another paper that refers to my work.':
    'Každá tečka je jedna citace: jiný článek, který odkazuje na mou práci.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Každý kruh je článek nebo kapitola v knize. Čím je větší, tím je citovanější.',
  'I am the first author of these eight.': 'U těchto osmi jsem první autor.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Šest článků má každý alespoň šest citací. To dává h-index 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Pět článků má každý alespoň deset citací. To dává i10-index 5.',
  'By topic': 'Podle tématu',
  'By year': 'Podle roku',
  'Medical imaging': 'Lékařské zobrazování',
  'Internet of Things': 'Internet věcí',
  'Materials and electronics': 'Materiály a elektronika',
  'Book chapter': 'Kapitola v knize',
  Preprint: 'Preprint',
  'Show all 17': 'Zobrazit všech 17',
  'Show fewer': 'Zobrazit méně',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Každá tečka je jedna citace. Harshitův h-index je 6: šest článků má každý alespoň šest citací. Jeho i10-index je 5.',
  'Done. The page speaks your language now.': 'Hotovo. Stránka teď mluví vaším jazykem.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit studuje na KTH od srpna 2025. Předtím studoval v letech 2021 až 2025 na VIT v Indii.',
};

export const drawnWords = {
  question: 'Otázky',
  plan: 'Plán',
  search: 'Hledání',
  code: 'Kód',
  data: 'Data',
  model: 'Model',
  check: 'Kontrola',
  answer: 'Odpovědi',
  board: 'Simulovaný výsledek',
  retry: 'Nový pokus',
};

export const phrases = {
  show: ['přejdi na', 'přejít na', 'ukažte', 'jdi na', 'otevři', 'ukázat', 'zobraz', 'ukaž'],
  stop: ['stop', 'zastav', 'přestaň'],
};
