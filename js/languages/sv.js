// Swedish. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Språk',
  'Hire me': 'Anställ mig',
  About: 'Om mig',
  Projects: 'Projekt',
  Agents: 'Agenter',
  Experience: 'Erfarenhet',
  Education: 'Utbildning',
  Skills: 'Kompetens',
  Research: 'Forskning',
  'I build AI agents, then try to break them.': 'Jag bygger AI-⁠agenter och försöker knäcka dem.',
  'Looking for a full-time role': 'Söker ett heltidsjobb',
  'from summer 2027, anywhere in Europe': 'från sommaren 2027, var som helst i Europa',
  'Machine learning engineer': 'Maskininlärningsingenjör',
  'AI engineer': 'AI-ingenjör',
  'LLM agents and evaluation': 'LLM-agenter och utvärdering',
  'Generative models': 'Generativa modeller',
  'Computer vision': 'Datorseende',
  'Download CV': 'Ladda ner CV (engelska)',
  'About me': 'Om mig',
  'Looking for': 'Söker',
  Studying: 'Studerar',
  Now: 'Just nu',
  Contact: 'Kontakt',
  'Write to me': 'Skriv till mig',
  or: 'eller',
  'Repairs code': 'Lagar kod',
  'English to SQL': 'Engelska till SQL',
  'Car paths': 'Bilars vägval',
  'Guesses car routes': 'Gissar körning',
  'Dance or tempo': 'Dans eller tempo',
  'Tests a music model': 'Testar en musikmodell',
  'Finds tumours': 'Hittar tumörer',
  'Safety devices': 'Arbetsskydd',
  'Gas and falls': 'Gas och fall',
  'PatchPilot repairs crashing Python code': 'PatchPilot lagar Python-kod som kraschar',
  'LLM calls': 'LLM-anrop',
  'fixes remembered': 'lösningar i minnet',
  'How it works': 'Så fungerar det',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'En tillståndsmaskin i LangGraph som pausar före varje ändring. Varje felspårning görs om till en vektor och söks upp i pgvector. Över 0,90 i likhet återanvänds den sparade lösningen och inget LLM-anrop görs. Annars skriver Gemini en rättning, skriptet körs om, och rättningen sparas när det ursprungliga felet är borta. MLflow loggar varje prompt, antal tokens och tid per steg.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Den har ingen sandlåda eller tidsgräns än, så ge den bara kod du litar på. ”Rättat” betyder att det första felet är borta, inte att alla tester går igenom. Demon följer exempelskriptet i kodförrådet, där två fel har planterats.',
  'See PatchPilot on GitHub': 'Se PatchPilot på GitHub',
  Run: 'Kör',
  Think: 'Tänk',
  'Ask you': 'Fråga dig',
  Fix: 'Laga',
  'The script crashed': 'Skriptet kraschade',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank svarar på frågor med SQL som du kan kontrollera',
  'What is the average account balance?': 'Vad är det genomsnittliga saldot?',
  'How many loans defaulted?': 'Hur många lån har inte betalats som de ska?',
  'How many gold cards were issued in 1996?': 'Hur många guldkort gavs ut 1996?',
  'Delete all the loans (DELETE FROM loan)': 'Radera alla lån (DELETE FROM loan)',
  Find: 'Hitta',
  Write: 'Skriv',
  Check: 'Granska',
  '76 loans': '76 lån',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 avslutades obetalda och 45 löper fortfarande, men med skuld. SQL-frågan följer med varje svar, så att vem som helst kan kontrollera det.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'En prick står för en rad, och vilka prickar som lyser är påhittat. De tre första svaren är sparade från den regelbaserade versionen. Det sista visar hur granskaren stoppar en DELETE. Ingen AI-modell körs live här.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 och vektorsökning väljer tillsammans rätt tabeller. Testet nedan använde en enklare textjämförelse i stället för embeddings. Modellen skriver SQL utifrån fem hämtade exempel. En parser gör om frågan till ett syntaxträd och kräver en enda SELECT, en lista över tillåtna tabeller och ett tak för antalet rader. En misslyckad fråga skickas tillbaka med det exakta felet, för högst två rättningar.',
  'See the code and test questions': 'Se koden och testfrågorna',
  'No rules': 'Utan regler',
  'With rules': 'Med regler',
  'How we tested it': 'Så testade vi det',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Vi använde drönarinspelningar av en korsning i Aachen i Tyskland, från datasetet inD (Bock et al., 2020). Vi mätte om en färdväg är möjlig, inte hur nära den verkliga den ligger. Vi jämförde tre sätt att lägga till reglerna. Det som fungerade bäst på en enkel testform gjorde den förutsagda körningen fem gånger ryckigare, så det enkla testet räckte inte. Reglerna har också ett pris: färdvägarna varierar ungefär 11 % mindre, med färre svängar.',
  'See our KTH group study': 'Se vår gruppstudie från KTH',
  of: 'av',
  'guesses stay on this road.': 'gissningar håller sig på vägen.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Vita stannar kvar, röda hamnar utanför, gul är vart bilen kör. Det här är en teckning med påhittad trafik, inte modellen eller dess data.',
  'The method: random dots become a shape': 'Metoden: slumpade prickar blir en form',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Den kallas flow matching. Varje prick börjar på en slumpad plats, och ett neuralt nätverk säger åt vilket håll den ska röra sig, lite i taget. För bilar blir resultatet en färdväg. Här är det en ring, den enkla formen vi testade först.',
  'Random noise': 'Slumpat brus',
  'Neural network': 'Neuralt nätverk',
  'New data': 'Nya data',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 klipp, 30 klangmått och 20 rytmmått, en random forest och en SVM, nästlad femdelad korsvalidering. Poängen är macro-F1 för random forest. Som kontroll drog vi ut klippen och drog sedan ihop dem igen. Det kostar bara runt 11 poäng, så det mesta av raset beror på tempot, inte på bearbetningen.',
  'Read the study on GitHub': 'Läs studien på GitHub',
  'Rhythm model': 'Rytmmodell',
  'Timbre model': 'Klangmodell',
  'Tempo alone': 'Bara tempo',
  'Tempo change': 'Ändra tempo',
  'Original tempo': 'Ursprungligt tempo',
  'Pure guessing would score 12.5%.': 'Ren gissning skulle ge 12,5 %.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Dansarna följer ditt tempo. De gula lamporna håller den ursprungliga takten.',
  'LungMate finds lung tumours in CT scans': 'LungMate hittar lungtumörer i skiktröntgen',
  'on test slices': 'på testbilder',
  'on validation slices': 'på valideringsbilder',
  'See LungMate on GitHub': 'Se LungMate på GitHub',
  'Two safety devices for dangerous work': 'Två skydd för farligt arbete',
  'Safety wearable': 'Bärbar sensor',
  'Fall protection': 'Fallskydd',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Den skickar gasnivåer, position och puls från farliga platser via radio med lång räckvidd. Patentansökan inlämnad.',
  'See the fall detector design': 'Se fallskyddets design',
  'Inside an agent': 'Inuti en agent',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Så blir en fråga ett svar, och så kontrollerar jag att svaren stämmer. Stäng av en del och följ poängen.',
  'This is a simulation, not a measured result.': 'Det här är en simulering, inte ett uppmätt resultat.',
  Clear: 'Rensa',
  'Who are you?': 'Vem är du?',
  'AI engineer, part-time': 'AI-ingenjör, deltid',
  'Two safety devices': 'Två skydd',
  '2021 to 2025': '2021 till 2025',
  'Machine learning in Sweden, electronics in India.': 'Maskininlärning i Sverige, elektronik i Indien.',
  'M.Sc. Machine Learning': 'Master i maskininlärning',
  'KTH Royal Institute of Technology, Stockholm': 'KTH, Stockholm',
  'B.Tech. Electronics and Communication': 'B.Tech. i elektronik och kommunikation',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), Indien',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Signalbehandling, inbyggda system och antenner. Ordnade evenemang för IEEE:s studentförening.',
  'International Student Ambassador': 'International Student Ambassador',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Jag hjälper blivande internationella studenter att lära känna KTH:s masterprogram i maskininlärning.',
  'Read my KTH profile': 'Läs min KTH-profil',
  'Agents and LLMs': 'Agenter och LLM:er',
  'Machine learning': 'Maskininlärning',
  Engineering: 'Utveckling',
  Languages: 'Språk',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 artiklar och bokkapitel, förstaförfattare till åtta. Citerade 190 gånger.',
  'Raman Award, twice': 'Raman Award, två gånger',
  'For research and innovation at VIT': 'För forskning och innovation vid VIT',
  'Full list on Google Scholar': 'Hela listan på Google Scholar',
  'Your name': 'Ditt namn',
  'Your email': 'Din e-post',
  Message: 'Meddelande',
  'Send message': 'Skicka meddelande',
  'Czech koruna, averaged over 4,500 accounts.': 'Tjeckiska kronor, i snitt över 4 500 konton.',
  '5 cards': '5 kort',
  'It works out which columns hold “gold” and “1996”.':
    'Den räknar ut vilka kolumner som innehåller ”gold” och ”1996”.',
  Blocked: 'Stoppad',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Bara SELECT-frågor är tillåtna. Den här nådde aldrig databasen.',
  '10% slower': '10 % långsammare',
  '5% slower': '5 % långsammare',
  '2% slower': '2 % långsammare',
  '2% faster': '2 % snabbare',
  '5% faster': '5 % snabbare',
  '10% faster': '10 % snabbare',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Den är tänkt att upptäcka ett fall från höjd och utlösa skyddet på egen hand. Registrerad design.',
  'Personal project': 'Eget projekt',
  'Research intern': 'Forskningspraktikant',
  'Jun 2026 to now': 'juni 2026 till nu',
  'Simulation engineer in a student rocket team': 'Simuleringsingenjör i ett studentlag för raketer',
  'Sep 2025 to Jun 2026': 'september 2025 till juni 2026',
  'First-author paper': 'Artikel som förstaförfattare',
  'Summer intern': 'Sommarpraktikant',
  'Jun to Jul 2024': 'juni till juli 2024',
  'Nov to Dec 2023': 'november till december 2023',
  'Sep to Oct 2023': 'september till oktober 2023',
  'Research assistant': 'Forskningsassistent',
  'Mar to Jun 2023': 'mars till juni 2023',
  India: 'Indien',
  Approve: 'Godkänn',
  Block: 'Stoppa',
  'It has never seen this crash': 'Den har aldrig sett den här kraschen',
  'Paused. May it fix this?': 'Pausad. Får den laga det här?',
  'Approve fix': 'Godkänn',
  Reject: 'Avvisa',
  Fixing: 'Lagar',
  'First bug fixed, second one found': 'Första felet lagat, ett till hittat',
  'Another new crash': 'En ny krasch till',
  'The script runs, and both fixes are saved': 'Skriptet fungerar och båda lösningarna är sparade',
  'Break it again': 'Ha sönder det igen',
  'It remembers this one': 'Den minns den här',
  'It remembers this one too': 'Den minns den här också',
  'Fixed again, with no new LLM calls': 'Lagat igen, utan nya LLM-anrop',
  'You said no, so it stops': 'Du sa nej, så den stannar',
  Sending: 'Skickar',
  'Thank you, your message is on its way.': 'Tack, ditt meddelande är på väg.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Det gick inte fram. Skriv till mig på LinkedIn i stället.',
  Tools: 'Verktyg',
  Checker: 'Granskare',
  'Second try': 'Nytt försök',
  'Several parts are off. Watch the errors grow.': 'Flera delar är av. Se hur felen ökar.',
  'No tools: the agent answers without looking anything up.': 'Utan verktyg: agenten svarar utan att slå upp något.',
  'No checker: wrong answers go straight through.': 'Utan granskare: fel svar går rakt igenom.',
  'No second try: a caught mistake still goes out.': 'Utan nytt försök: ett upptäckt fel skickas ändå ut.',
  'Everything is on, so most answers are right.': 'Allt är på, så de flesta svaren är rätt.',
  'So far in this demo': 'Hittills i demon',
  'A scripted replay, not a live AI model.': 'En färdig uppspelning, inte en AI-modell live.',
  'This installs a missing part. Nothing changes until you approve.':
    'Det här installerar en del som saknas. Inget ändras förrän du godkänner.',
  'That call does not exist. Nothing changes until you approve.':
    'Det anropet finns inte. Inget ändras förrän du godkänner.',
  'How often is it right?': 'Hur ofta blir det rätt?',
  'AI model (Claude Sonnet 5.6)': 'AI-modell (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Enkla regler, ingen AI',
  '56 of 65, 86%': '56 av 65, 86 %',
  '24 of 65, 37%': '24 av 65, 37 %',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Ett streck är en testfråga. Med AI-modellen sa den också nej till alla 5 frågor som datan inte kan besvara. Det här är en enda körning, från den 24 december 2026, så det sanna värdet ligger troligen mellan 76 % och 93 %. I testet behövde kontrollen inte stoppa någon fråga.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Testet jämför verkliga resultat med de förväntade. AI-modellen kördes som en agent i den här pipelinen, i stället för via ett direkt API-anrop, och fick inte se exempel som låg för nära en testfråga. De flesta missarna hade rätt fakta i en annan form, till exempel en extra kolumn. Standardmodellen Gemini har inte utvärderats.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Poängen är mAP@0.5, ett standardmått för detektorer, från en vanlig YOLOv11s-modell. Testbilderna täcker tre av de fyra cancertyperna och kan innehålla patienter från träningsdatan. Artikelns hybridmodell, som byggdes om senare, får lägre poäng: 75 % på valideringsbilder. De täcker två av de fyra cancertyperna.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Det här är Harshit. Han studerar på KTH och forskar på Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot lagar Python-kod som kraschar, men frågar en människa innan den ändrar något.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Ställ en fråga på engelska, så gör Ask the Bank om den till en databasfråga som du kan granska.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Den här modellen gissar vart en bil är på väg. Slå på reglerna, så håller sig gissningarna på vägen.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Den här modellen verkade kunna sina danser. Egentligen hade den mest lärt sig hur snabb musiken var.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Två enheter för farligt arbete: den ena skickar värden för gas, plats och puls, den andra upptäcker ett fall.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Det här händer inuti en agent. Stäng av en del och se poängen sjunka.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'En fråga delas upp i steg. Verktyg hämtar fakta, en modell skriver svaret, och en granskare skickar tillbaka dåliga svar för ett nytt försök.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit läser maskininlärning på KTH till juni 2027. Innan dess läste han elektronik i Indien.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit har 16 artiklar och bokkapitel och är förstaförfattare till åtta.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Två exempel: LungMate, om lungcancer, och en studie av kvasikristaller i Optical Materials. Hela listan finns på Google Scholar.',
  'Write to Harshit here. He usually replies within a day.': 'Skriv till Harshit här. Han svarar oftast inom en dag.',
  'Dark mode it is.': 'Mörkt läge, varsågod.',
  'Light mode it is.': 'Ljust läge, varsågod.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Nu är granskaren av. Fel svar slinker igenom, så håll koll på poängen.',
  'The checker is on again.': 'Granskaren är på igen.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Nu är verktygen av. Modellen måste gissa, så håll koll på poängen.',
  'The tools are on again.': 'Verktygen är på igen.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Jag tog dess verktyg. Nu måste modellen gissa, så håll koll på poängen.',
  'The music is 10% faster now. Look at the red line.': 'Nu går musiken 10 % snabbare. Titta på den röda linjen.',
  'The music is 10% slower now. Look at the red line.': 'Nu går musiken 10 % långsammare. Titta på den röda linjen.',
  'With the rules, the guesses stay on the road.': 'Med reglerna håller sig gissningarna på vägen.',
  'Without rules, some guesses leave the road.': 'Utan regler hamnar några gissningar utanför vägen.',
  'Approved. Now it repairs the script.': 'Godkänt. Nu lagar den skriptet.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Den frågar inte än. Ge den några sekunder och säg till mig igen.',
  'Here is the CV.': 'Här är CV:t.',
  'Here is LinkedIn.': 'Här är LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Här är GitHub, med koden till projekten.',
  'Here is Google Scholar, with all his papers.': 'Här är Google Scholar, med alla artiklar.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Titta: den skriver frågan och en granskare läser den. Bara en säker fråga körs.',
  'I could not find that on this page. You can ask Harshit here.':
    'Det hittade jag inte på sidan. Du kan fråga Harshit här.',
  'Want to know more?': 'Vill du veta mer?',
  'Stop the tour': 'Avbryt turen',
  'Show me around': 'Visa mig runt',
  'Show me LungMate': 'Visa mig LungMate',
  'Turn the checker off': 'Stäng av granskaren',
  'Make the music faster': 'Gör musiken snabbare',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Jag söker på sidan och trycker på dess knappar. Ingen AI-modell körs här, och min röst är datorgjord.',
  'Ask, or say where to go': 'Fråga, eller säg vart',
  Go: 'Kör',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Jag är Harshits assistent, pilen på den här sidan. Jag söker på den och trycker på knapparna åt dig. Ingen AI-modell körs i mig.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar är AI-ingenjör och masterstudent i maskininlärning på KTH i Stockholm. Han bygger AI-agenter och testar var de går sönder.',
  'That is a question for Harshit himself. You can write to him here.':
    'Den frågan får du ställa till Harshit själv. Du kan skriva till honom här.',
  'You can write to Harshit here. He usually replies within a day.':
    'Du kan skriva till Harshit här. Han svarar oftast inom en dag.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit bor i Stockholm och är öppen för att flytta vart som helst i Europa.',
  'That is not on this page. You can ask Harshit himself.': 'Det står inte på sidan. Du kan fråga Harshit själv.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Han bygger agenter som frågar innan de agerar, och han testar var modeller går sönder. Koden till de flesta av hans projekt är öppen, så du kan kontrollera.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Börja med Ask the Bank. Det har ett riktigt test bakom sig: 56 av 65 frågor rätt, mot 24 med enkla regler.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit räknar med att ta examen från KTH i juni 2027. Vid sidan av studierna forskar han på Karolinska Institutet.',
  'You are welcome!': 'Varsågod!',
  'Hello! Ask me about Harshit, or tell me where to go.': 'Hej! Fråga mig om Harshit, eller säg vart du vill.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Hej! Jag är Harshits assistent. Fråga mig om honom, eller säg vart du vill.',
  "Harshit's assistant": 'Harshits assistent',
  'LLM evaluation studies': 'Studier om utvärdering av LLM:er',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Betald deltagare, för Google DeepMind och Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Gruppen använde drönarinspelningar av en korsning i Aachen i Tyskland. De mätte om en färdväg är möjlig, inte hur nära den verkliga den ligger.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Den kallas flow matching. Varje prick börjar på en slumpad plats, och ett neuralt nätverk säger åt vilket håll den ska röra sig, lite i taget. För bilar blir resultatet en färdväg.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'De använde 698 klipp och nästlad korsvalidering. Som kontroll drog de ut klipp och drog sedan ihop dem igen. Det kostar bara ungefär 11 poäng, så det mesta av raset kommer från tempot.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Här ser du hur en fråga blir ett svar, och hur Harshit kontrollerar att svaren stämmer. Stäng av en del och följ poängen.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit har fått Raman Award två gånger, för forskning och innovation på VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Med grupper på VIT har Harshit lämnat in en patentansökan och registrerat en design, båda för säkerhetsapparater.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit har varit betald deltagare i studier om utvärdering av språkmodeller, för Google DeepMind och Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Harshits modersmål är engelska och hindi. Hans svenska är på nybörjarnivå, och han lär sig.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit läser maskininlärning på KTH i Stockholm. Han räknar med att ta examen i juni 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit läste elektronik och kommunikation på Vellore Institute of Technology i Indien, 2021 till 2025. Han ordnade också evenemang för IEEE Student Chapter.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit är International Student Ambassador. Han hjälper blivande internationella studenter att lära känna KTH:s program i maskininlärning.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Mest Python och SQL. Det här är verktygen Harshit arbetar med.',
  'Ask me': 'Fråga mig',
  'Skip to the content': 'Hoppa till innehållet',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Det finns ingen mejladress på sidan, men formuläret går direkt till Harshit. Han svarar oftast inom en dag.',
  Working: 'Arbetar',
  Listening: 'Lyssnar',
  'Explain this part': 'Förklara den här delen',
  Searching: 'Söker',
  Reading: 'Läser',
  Writing: 'Skriver',
  'best of': 'bäst av',
  passages: 'textstycken',
  'Jul to Dec 2026': 'juli till dec 2026',
  'Harshit builds AI agents, then tries to break them.': 'Harshit bygger AI-agenter och försöker sedan knäcka dem.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'PatchPilot-demon på sidan är en färdig uppspelning, inte en AI-modell live.',
  Speaking: 'Talar',
  'Dark mode': 'Mörkt läge',
  'Light mode': 'Ljust läge',
  'Who is Harshit?': 'Vem är Harshit?',
  'Why should we hire him?': 'Varför ska vi anställa honom?',
  'Can I hire him?': 'Kan jag anställa honom?',
  'When can he start?': 'När kan han börja?',
  'Does he need a visa?': 'Behöver han visum?',
  'How can I contact him?': 'Hur kontaktar jag honom?',
  'Where does he work?': 'Var jobbar han?',
  'How much experience does he have?': 'Hur mycket erfarenhet har han?',
  'Which programming languages does he use?': 'Vilka programmeringsspråk använder han?',
  'Where did he study?': 'Var har han studerat?',
  'Where does he live?': 'Var bor han?',
  'Which languages does he speak?': 'Vilka språk talar han?',
  'What is his best project?': 'Vilket är hans bästa projekt?',
  'When does he graduate?': 'När tar han examen?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Student på masterprogrammet i maskininlärning vid KTH i Stockholm och forskningspraktikant vid Karolinska Institutet. Har arbetat som AI-ingenjör på deltid på Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'inom maskininlärning eller agentiska system, från sommaren 2027, var som helst i Europa',
  'I train models, build agents, and measure where they go wrong.':
    'Jag tränar modeller, bygger agenter och mäter var de går fel.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Jag avslutar min master i maskininlärning vid KTH i Stockholm. På Karolinska Institutet tränar jag generativa modeller som härmar de små rörelser som våra ögon gör, eftersom riktiga inspelningar är sällsynta.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Under 2026 byggde jag också AI-agenter på Massive Dynamic Sweden som skriver utkast till och granskar säkerhetspolicyer, och en människa godkänner varje ändring. I mina egna projekt lagar en agent kod, och ett annat system svarar på frågor utifrån en databas med en miljon rader.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Innan dess arbetade jag med bildanalys av cancer på Tata Memorial Hospital och med antenner och radar vid Indiens myndigheter för rymd- och försvarsforskning. Där arbetade jag med vävnadssnitt och antennsimuleringar.',
  'Looking for a full-time role from summer 2027': 'Söker ett heltidsjobb från sommaren 2027',
  'Agentic systems engineer': 'Ingenjör för agentiska system',
  'In Stockholm or anywhere in Europe.': 'I Stockholm eller var som helst i Europa.',
  Publications: 'Publikationer',
  '190 citations, first author on eight': '190 citeringar, förstaförfattare till åtta',
  Inventions: 'Uppfinningar',
  '1 design patent registered, 1 patent filed': '1 design registrerad, 1 patentansökan inlämnad',
  Roles: 'Roller',
  'Research, industry and a rocket team, in Sweden and India':
    'Forskning, näringsliv och ett raketlag, i Sverige och Indien',
  'Studying now': 'Studerar nu',
  'Aug 2025': 'aug 2025',
  done: 'klart',
  'Jun 2027': 'juni 2027',
  Completed: 'Avslutat',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. i elektronik och kommunikationsteknik',
  'Active now': 'Aktiv nu',
  'What it was about, how I did it, and what came out. Newest first.':
    'Vad det handlade om, hur jag gjorde och vad det gav. Nyast först.',
  'Next: your team?': 'Härnäst: ert team?',
  'Full-time from summer 2027.': 'Heltid från sommaren 2027.',
  'Working there now': 'Arbetar där nu',
  What: 'Vad',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Våra ögon gör små rörelser även när vi tittar på en enda punkt. Bra inspelningar är sällsynta, så det finns för lite data för att träna modeller.',
  How: 'Hur',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Tränar en tillståndsmodell med flow matching i PyTorch, på riktiga inspelningar från ögonspårning. Jämförde den med två andra typer av generativa modeller: diffusion och GAN.',
  Outcome: 'Resultat',
  'In progress': 'Pågår',
  'The work is still in progress, so there are no results to show yet.':
    'Arbetet pågår fortfarande, så det finns inga resultat att visa än.',
  'What it was about, and how': 'Vad det handlade om, och hur',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Säkerhetspolicyer togs fram för hand, steg för steg. Byggde med ett litet team AI:n i två cybersäkerhetsprodukter: O-⁠LISTIC och KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: Python-agenter med LangGraph som ställer frågor och sedan skriver, redigerar och granskar en policy. KIOKU, en utbildningsplattform: AI som sätter ihop utbildningsmoduler och väljer de övningar ett team behöver mest.',
  'cybersecurity products': 'cybersäkerhetsprodukter',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Agenterna frågar, skriver, redigerar och granskar, och en människa godkänner varje ändring. KIOKU-funktionerna byggdes in i produkten.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Flygmjukvara måste testas innan den flyger, men ingen kan skjuta upp en raket för varje test.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Arbetade med Freyja, en simulator med hårdvara i slingan: riktig elektronik körs mot simulerade raketdelar i realtid. Arbetade också med testerna och systemvalideringen.',
  'Real time': 'Realtid',
  'hardware in the loop': 'hårdvara i slingan',
  'The team can test and validate its embedded flight software on the ground.':
    'Teamet kan testa och validera sin inbyggda flygmjukvara på marken.',
  'India’s defence research organisation': 'Indiens organisation för försvarsforskning',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'En gruppantennradar styr sin stråle med hundratals små antenner. Vad händer när några av dem går sönder?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Modellerade en antennmatris på 8 × 60 i MATLAB med ett gränssnitt som uppdateras direkt, och analyserade hur radarn blir svagare.',
  'antennas in the model': 'antenner i modellen',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Ett verktyg som visar effekten direkt, och en analys som hjälper till att konstruera en radar som tål fel.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Läkare studerar cellkärnor i vävnad för att bedöma en tumör. Vilken modell ritar bäst ut deras konturer?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Jämförde U-Net med YOLOv8 på 37 vävnadssnitt från sju organ. Använde Grad-CAM och SHAP för att visa läkare vad modellerna tittar på.',
  'recall: how much of the nuclei U-Net found': 'recall: andelen cellkärnor som U-Net hittade',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net ritade renare konturer, med 0,82 i recall och 0,63 i IoU (hur väl konturerna överlappar). YOLOv8 behövde ungefär 24 % mindre tid vid liknande precision.',
  'India’s space agency': 'Indiens rymdstyrelse',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Räddningssatelliter fångar upp nödsignaler. Signalerna är mycket svaga när de når marken.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Optimerade en simulerad antennmatris på 16 × 16 i Ansys HFSS och styrde dess stråle med två metoder, MVDR och LCMV.',
  'antennas in the simulation': 'antenner i simuleringen',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'En signal som framträder tydligare ur bruset: över 20 % bättre i simuleringen.',
  'Which TV adverts move people, and how much?': 'Vilka tv-reklamfilmer berör människor, och hur mycket?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Byggde en pipeline i Python som rensar enkätdata och gör sentimentanalys av svaren på över 200 reklamfilmer.',
  'survey answers': 'enkätsvar',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Hur starkt människor uppgav att varje reklamfilm berörde dem, på fler än tio skalor för övertalningsförmåga.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Bilderna visar vad varje jobb handlade om. De är inte data eller resultat från jobben.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Sex problem, och det jag byggde för att lösa dem. Välj ett och prova.',
  'The problem': 'Problemet',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Svaret finns i databasen, men bara de som kan SQL får ut det.',
  'What I built': 'Det jag byggde',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Du frågar på vanlig engelska. Den skriver SQL för en bankdatabas med en miljon rader, kontrollerar frågan och visar den för dig.',
  'The result': 'Resultatet',
  '56 of 65': '56 av 65',
  'test questions right. Simple rules got 24.': 'testfrågor rätt. Enkla regler fick 24.',
  'Pick a question and watch the answer being built.': 'Välj en fråga och se svaret växa fram.',
  'A script crashes, and somebody has to stop and find out why.':
    'Ett skript kraschar, och någon måste stanna upp och ta reda på varför.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'En agent som läser kraschen, minns varje lösning som har fungerat och skriver en ny när det behövs.',
  '0 LLM calls': '0 LLM-anrop',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'för ett fel som den har rättat förut. LLM betyder stor språkmodell. Visat på ett exempelskript, och inget ändras förrän du godkänner.',
  'Watch it find the bug, then press Approve fix.': 'Se den hitta felet och tryck sedan på Godkänn.',
  'This dance classifier had mostly learned the tempo': 'Den här dansklassificeraren hade mest lärt sig tempot',
  'KTH group project': 'Grupprojekt på KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'En modell känner igen sällskapsdanser på ljudet. Kan den dansen, eller bara farten?',
  'What we built': 'Det vi byggde',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Ett test som spelar samma musik lite snabbare eller långsammare, i samma tonhöjd.',
  '82% to 18%': 'Från 82 % till 18 %',
  'is how far the score falls when the music plays 10% faster.':
    'så mycket faller poängen när musiken går 10 % snabbare.',
  'Drag the tempo and watch the red number.': 'Dra i tempot och följ den röda siffran.',
  'Car paths that stay on the road': 'Färdvägar som håller sig på vägen',
  'A model that guesses where cars go next often drives them off the road.':
    'En modell som gissar vart bilar ska härnäst låter dem ofta köra av vägen.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'En generativ modell som styrs av enkla gränser medan den gissar: var vägen går och vad en bil klarar.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'av färdvägarna håller sig inom gränserna för väg, fart och acceleration. Utan gränserna var det 72 %.',
  'Switch the rules on and watch the red paths disappear.': 'Slå på reglerna och se de röda färdvägarna försvinna.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'En skiktröntgen har hundratals bilder, och en liten tumör är lätt att missa.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Ett skrivbordsverktyg som markerar tumören i en bild och ger en ungefärlig storlek.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'detektionspoäng på testbilder. Vissa patienter i testdatan kan också finnas i träningsdatan. Projektet blev min artikel som förstaförfattare vid IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Byggt på 6 789 märkta bilder. Storleken är ungefärlig, inte ett medicinskt mått.',
  'Where would you look for the tumour? Click on the scan.': 'Var skulle du leta efter tumören? Klicka på bilden.',
  'You first, then the model.': 'Du först, sedan modellen.',
  Type: 'Typ',
  'How sure it is': 'Hur säker den är',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Riktiga bilder från en offentlig samling, med hybridversionens svar. Den kan ha sett några av dem under träningen. Inget medicinskt verktyg.',
  'Team project at VIT': 'Grupprojekt på VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'När någon skadar sig ensam på en farlig arbetsplats kan hjälpen komma för sent.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'En bärbar sensor som skickar värden för gas, position och puls, och en design för en enhet som upptäcker ett fall och reagerar.',
  '1 patent filed': '1 patentansökan inlämnad',
  'and one design patent registered, with teams at VIT.': 'och en design registrerad, i grupp på VIT.',
  'Switch between the two devices.': 'Växla mellan de två enheterna.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'En enkel teckning av idén. Mer om båda enheterna finns under Forskning.',
  'Next project:': 'Nästa projekt:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Välj en färdighet för att se var jag har använt den. Varje litet märke är en plats.',
  'Tool calling': 'Verktygsanrop',
  'Human approval': 'Mänskligt godkännande',
  'Vector search': 'Vektorsökning',
  Guardrails: 'Skyddsregler',
  Evaluation: 'Utvärdering',
  'State-space models': 'Tillståndsmodeller',
  'Embedded systems': 'Inbyggda system',
  'Signal processing': 'Signalbehandling',
  'Used here': 'Användes här',
  English: 'Engelska',
  Native: 'Modersmål',
  Swedish: 'Svenska',
  'Beginner, learning now': 'Nybörjare, lär mig nu',
  citations: 'citeringar',
  'Co-author': 'Medförfattare',
  'First author': 'Förstaförfattare',
  'Design patent registered': 'Registrerad design',
  'Fall protection device': 'Fallskyddsanordning',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'En låda under varje balkong. En kamera upptäcker en person som faller, och en låda längre ner skjuter ut ett starkt nät. Jag arbetade med modellen som ser fallet.',
  'Design number': 'Designnummer',
  Registered: 'Registrerad',
  '28 October 2024': '28 oktober 2024',
  Office: 'Myndighet',
  'The Patent Office, India': 'Indiens patentverk',
  'See the certificate': 'Se intyget',
  'Patent filed': 'Patentansökan inlämnad',
  'Safety helmet and wearable': 'Skyddshjälm och bärbar sensor',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Mäter gas, position och puls på farliga arbetsplatser och skickar värdena via radio med lång räckvidd.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Ska ni anställa inom maskininlärning eller agentiska system 2027? Skriv till mig.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Maskininlärning, agentiska system, tillämpad forskning: berätta om tjänsten. Jag svarar oftast inom en dag.',
  'The model reads the scan.': 'Modellen läser bilden.',
  'The model marks another area.': 'Modellen markerar ett annat område.',
  Adenocarcinoma: 'Adenokarcinom',
  'Small cell carcinoma': 'Småcellig cancer',
  'Large cell carcinoma': 'Storcellig cancer',
  'Squamous cell carcinoma': 'Skivepitelcancer',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Ja, gärna! Harshit söker ett heltidsjobb inom maskininlärning eller agentiska system från sommaren 2027. Du kan skriva till honom här.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit söker ett heltidsjobb inom maskininlärning eller agentiska system från sommaren 2027, i Stockholm eller någon annanstans i Europa.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit är forskningspraktikant på Karolinska Institutet i Stockholm. Till december 2026 var han också AI-ingenjör på deltid på Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit blir klar med sin master i juni 2027. Han har varit forskningspraktikant på Karolinska sedan juni 2026, var AI-ingenjör på deltid från juli till december 2026 och gjorde tre korta praktikperioder innan dess.',
  'What kind of job is he looking for?': 'Vilken typ av jobb söker han?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'På Massive Dynamic Sweden byggde Harshit och ett litet team AI:n i två riktiga cybersäkerhetsprodukter. Fråga honom hur långt var och en kom.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate hittar lungtumörer i skiktröntgenbilder. Klicka där du skulle leta och se sedan vad modellen markerar.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Det här är hans jobb och praktikperioder. En grön lampa betyder att han fortfarande arbetar där, en röd att det är avslutat.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Varje linje går från en färdighet till platsen där Harshit har använt den. Välj en och se.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Fallskyddsanordningen är en registrerad design hos Indiens patentverk. Kameror upptäcker en person som faller, och ett nät skjuts ut. Harshit arbetade med modellen som ser fallet.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit har registrerat en design och ansökt om ett patent. Fallskyddsanordningen är en registrerad design hos Indiens patentverk. Kameror upptäcker en person som faller, och ett nät skjuts ut. Harshit arbetade med modellen som ser fallet.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'För agenter använder Harshit LangGraph, verktygsanrop, RAG med hybridsökning, text-till-SQL, skyddsregler och utvärdering.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'För maskininlärning använder Harshit PyTorch, flow matching, tillståndsmodeller, diffusion, transformers, datorseende, Grad-CAM och SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'För utveckling använder Harshit Python, SQL, FastAPI, PostgreSQL, Docker, MLflow och MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit tränar modeller, bygger agenter och mäter var de går fel.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit avslutar sin master i maskininlärning på KTH i Stockholm. På Karolinska Institutet tränar han generativa modeller som härmar de små rörelser som våra ögon gör, eftersom riktiga inspelningar är sällsynta.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Under 2026 byggde Harshit också AI-agenter på Massive Dynamic Sweden som skriver utkast till och granskar säkerhetspolicyer, och en människa godkänner varje ändring. I hans egna projekt lagar en agent kod, och ett annat system svarar på frågor utifrån en databas med en miljon rader.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Innan dess arbetade Harshit med bildanalys av cancer på Tata Memorial Hospital och med antenner och radar vid Indiens myndigheter för rymd- och försvarsforskning. Där arbetade han med vävnadssnitt och antennsimuleringar.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit har 16 artiklar och bokkapitel och är förstaförfattare till åtta. De har citerats 190 gånger.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit har haft sju roller inom forskning, näringsliv och ett raketlag för studenter, i Sverige och Indien.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Skyddshjälmen med bärbar sensor har en inlämnad patentansökan. Den mäter gas, position och puls på farliga arbetsplatser och skickar värdena via radio med lång räckvidd.',
  '43,808.94': '43 808,94',
  'You and the model agree.': 'Du och modellen är överens.',
  'The model marks this area.': 'Modellen markerar det här området.',
  Location: 'Position',
  Pulse: 'Puls',
  'The camera on the 4th floor sees somebody fall.': 'Kameran på våning 4 ser att någon faller.',
  'A signal runs down to the 2nd floor.': 'En signal går ner till våning 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Där skjuter lådan ut två teleskopstänger och öppnar ett nät.',
  'The net catches the person.': 'Nätet fångar personen.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'De svarar på frågor utifrån dina data, skriver utkast till dokument och lagar kod. Ingenting ändras förrän en människa godkänner det.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Hans agenter svarar på frågor utifrån data, skriver utkast till dokument och lagar kod. Ingenting ändras förrän en människa godkänner det.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Det här ser kameran i lådan. Modellen tittar på varje bild, ignorerar fågeln, hittar personen och avgör att det är ett fall. Sedan öppnas nätet. Harshit arbetade med den här modellen.',
  'What the camera sees': 'Vad kameran ser',
  'Look at the whole picture once': 'Titta på hela bilden en gång',
  'Find the person, ignore the bird': 'Hitta personen, ignorera fågeln',
  'It is a fall: open the net': 'Personen faller: öppna nätet',
  'A simulation. The design uses a YOLO model.': 'En simulering. Designen använder en YOLO-modell.',
  'Finding this weak spot was the goal.': 'Målet var just att hitta den här svaga punkten.',
  '5,000+': '5 000+',
  0.82: '0,82',
  '99.9%': '99,9 %',
  Citations: 'Citeringar',
  'Papers and chapters': 'Artiklar och kapitel',
  'h-index': 'h-index',
  'i10-index': 'i10-index',
  'Every dot is one citation: another paper that refers to my work.':
    'Varje prick är en citering: en annan artikel som hänvisar till mitt arbete.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Varje cirkel är en artikel eller ett bokkapitel. Ju större den är, desto oftare citeras den.',
  'I am the first author of these eight.': 'Jag är förstaförfattare till dessa åtta.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Sex artiklar har minst sex citeringar var. Det ger ett h-index på 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Fem artiklar har minst tio citeringar var. Det ger ett i10-index på 5.',
  'By topic': 'Efter ämne',
  'By year': 'Efter år',
  'Medical imaging': 'Medicinsk bildanalys',
  'Internet of Things': 'Sakernas internet',
  'Materials and electronics': 'Material och elektronik',
  'Book chapter': 'Bokkapitel',
  Preprint: 'Preprint',
  'Show all 17': 'Visa alla 17',
  'Show fewer': 'Visa färre',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Varje prick är en citering. Harshits h-index är 6: sex artiklar har minst sex citeringar var. Hans i10-index är 5.',
  'Done. The page speaks your language now.': 'Klart. Nu talar sidan ditt språk.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit har studerat vid KTH sedan augusti 2025. Dessförinnan studerade han vid VIT i Indien, från 2021 till 2025.',
};

export const drawnWords = {
  question: 'Frågor',
  plan: 'Plan',
  search: 'Sök',
  code: 'Kod',
  data: 'Data',
  model: 'Modell',
  check: 'Granska',
  answer: 'Svar',
  board: 'Simulerat resultat',
  retry: 'Försök igen',
};

export const phrases = {
  show: ['visa mig', 'visa', 'gå till', 'öppna', 'ta mig till'],
  stop: ['stopp', 'stoppa', 'sluta'],
};
