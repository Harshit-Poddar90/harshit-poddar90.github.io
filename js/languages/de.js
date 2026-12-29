// German. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Sprache',
  'Hire me': 'Kontakt',
  About: 'Über mich',
  Projects: 'Projekte',
  Agents: 'Agenten',
  Experience: 'Erfahrung',
  Education: 'Ausbildung',
  Skills: 'Skills',
  Research: 'Forschung',
  'I build AI agents, then try to break them.': 'Ich baue KI-⁠Agenten und teste, wann sie versagen.',
  'Looking for a full-time role': 'Ich suche eine Vollzeitstelle',
  'from summer 2027, anywhere in Europe': 'ab Sommer 2027, überall in Europa',
  'Machine learning engineer': 'Machine-Learning-Ingenieur',
  'AI engineer': 'KI-Ingenieur',
  'LLM agents and evaluation': 'LLM-Agenten und Evaluation',
  'Generative models': 'Generative Modelle',
  'Computer vision': 'Computer Vision',
  'Download CV': 'Lebenslauf (Englisch)',
  'About me': 'Über mich',
  'Looking for': 'Gesucht',
  Studying: 'Studium',
  Now: 'Aktuell',
  Contact: 'Kontakt',
  'Write to me': 'Schreiben Sie mir',
  or: 'oder',
  'Repairs code': 'Repariert Code',
  'English to SQL': 'Englisch zu SQL',
  'Car paths': 'Fahrwege',
  'Guesses car routes': 'Sagt Wege voraus',
  'Dance or tempo': 'Tanz oder Tempo',
  'Tests a music model': 'Testet ein Musikmodell',
  'Finds tumours': 'Findet Tumore',
  'Safety devices': 'Schutzgeräte',
  'Gas and falls': 'Gas und Stürze',
  'PatchPilot repairs crashing Python code': 'PatchPilot repariert abstürzenden Python-Code',
  'LLM calls': 'LLM-Aufrufe',
  'fixes remembered': 'gemerkte Lösungen',
  'How it works': 'So funktioniert es',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'Ein Zustandsautomat in LangGraph, der vor jeder Änderung anhält. Jeder Traceback wird in einen Vektor umgewandelt und in pgvector gesucht. Ab einer Ähnlichkeit von 0,90 wird die gespeicherte Lösung wiederverwendet, ohne LLM-Aufruf. Sonst schreibt Gemini einen Patch, das Skript läuft erneut, und die Lösung wird gespeichert, sobald der ursprüngliche Fehler weg ist. MLflow protokolliert jeden Prompt, die Zahl der Tokens und die Zeit pro Schritt.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Er hat noch keine Sandbox und kein Zeitlimit, geben Sie ihm also nur Code, dem Sie vertrauen. „Behoben“ heißt, dass der erste Fehler weg ist, nicht, dass jeder Test bestanden wird. Die Demo folgt dem Beispielskript im Repository, in das zwei Fehler eingebaut sind.',
  'See PatchPilot on GitHub': 'PatchPilot auf GitHub ansehen',
  Run: 'Start',
  Think: 'Denken',
  'Ask you': 'Fragen',
  Fix: 'Beheben',
  'The script crashed': 'Das Skript ist abgestürzt',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank beantwortet Fragen mit SQL, das Sie prüfen können',
  'What is the average account balance?': 'Wie hoch ist der durchschnittliche Kontostand?',
  'How many loans defaulted?': 'Wie viele Kredite sind ausgefallen?',
  'How many gold cards were issued in 1996?': 'Wie viele Goldkarten wurden 1996 ausgegeben?',
  'Delete all the loans (DELETE FROM loan)': 'Alle Kredite löschen (DELETE FROM loan)',
  Find: 'Suchen',
  Write: 'Schreiben',
  Check: 'Prüfen',
  '76 loans': '76 Kredite',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 endeten unbezahlt, 45 laufen noch, sind aber im Rückstand. Zu jeder Antwort gehört die Abfrage, damit jeder sie prüfen kann.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Ein Punkt steht für eine Zeile, und welche Punkte leuchten, ist erfunden. Die ersten drei Antworten sind gespeichert und stammen aus der regelbasierten Version. Die letzte zeigt, wie der Prüfer ein DELETE ablehnt. Hier läuft kein KI-Modell live.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 und Vektorsuche wählen gemeinsam die richtigen Tabellen. Der Test unten nutzte statt Embeddings einen einfacheren Textvergleich. Das Modell schreibt SQL anhand von fünf abgerufenen Beispielen. Ein Parser macht daraus einen Syntaxbaum und erzwingt genau ein SELECT, eine Liste erlaubter Tabellen und eine Obergrenze für Zeilen. Eine fehlgeschlagene Abfrage geht mit der genauen Fehlermeldung zurück, für höchstens zwei Korrekturen.',
  'See the code and test questions': 'Code und Testfragen ansehen',
  'No rules': 'Ohne Regeln',
  'With rules': 'Mit Regeln',
  'How we tested it': 'So haben wir getestet',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Wir haben Drohnenaufnahmen einer Kreuzung in Aachen aus dem inD-Datensatz verwendet (Bock et al., 2020). Gemessen haben wir, ob ein Weg möglich ist, nicht wie nah er am echten liegt. Wir haben drei Wege verglichen, die Regeln einzubauen. Der beste Weg bei einer einfachen Testform machte die vorhergesagte Fahrt fünfmal ruckeliger, der einfache Test reichte also nicht. Die Regeln haben auch einen Preis: Die Wege variieren etwa 11 % weniger und biegen seltener ab.',
  'See our KTH group study': 'Unsere Gruppenstudie an der KTH',
  of: 'von',
  'guesses stay on this road.': 'Vorhersagen bleiben auf der Straße.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Weiß bleibt, Rot verlässt die Straße, Gelb ist der tatsächliche Weg. Das ist eine Zeichnung mit erfundenem Verkehr, nicht das Modell oder seine Daten.',
  'The method: random dots become a shape': 'Die Methode: Aus zufälligen Punkten wird eine Form',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Sie heißt Flow Matching. Jeder Punkt beginnt an einer zufälligen Stelle, und ein neuronales Netz sagt ihm Stück für Stück, wohin er sich bewegen soll. Bei Autos entsteht ein Fahrweg. Hier ist es ein Ring, die einfache Form, die wir zuerst getestet haben.',
  'Random noise': 'Zufälliges Rauschen',
  'Neural network': 'Neuronales Netz',
  'New data': 'Neue Daten',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 Clips, 30 Klangfarben- und 20 Rhythmusmerkmale, ein Random Forest und eine SVM, verschachtelte fünffache Kreuzvalidierung. Gezeigt ist der Macro-F1-Wert des Random Forest. Zur Kontrolle haben wir Clips gestreckt und wieder zurückgestreckt. Das kostet nur etwa 11 Punkte, der größte Teil des Einbruchs kommt also vom Tempo, nicht von der Bearbeitung.',
  'Read the study on GitHub': 'Studie auf GitHub lesen',
  'Rhythm model': 'Rhythmusmodell',
  'Timbre model': 'Klangmodell',
  'Tempo alone': 'Nur Tempo',
  'Tempo change': 'Tempo ändern',
  'Original tempo': 'Originaltempo',
  'Pure guessing would score 12.5%.': 'Reines Raten ergäbe 12,5 %.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Die Tanzenden folgen Ihrem Tempo. Die gelben Lichter halten den ursprünglichen Takt.',
  'LungMate finds lung tumours in CT scans': 'LungMate findet Lungentumore in CT-Bildern',
  'on test slices': 'bei Testbildern',
  'on validation slices': 'bei Validierungsbildern',
  'See LungMate on GitHub': 'LungMate auf GitHub ansehen',
  'Two safety devices for dangerous work': 'Zwei Schutzgeräte für gefährliche Arbeit',
  'Safety wearable': 'Tragbarer Sensor',
  'Fall protection': 'Absturzschutz',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Es sendet Gaswerte, Standort und Puls von gefährlichen Orten über Funk mit großer Reichweite. Patent angemeldet.',
  'See the fall detector design': 'Design des Sturzmelders ansehen',
  'Inside an agent': 'Im Inneren eines Agenten',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Wie aus einer Frage eine Antwort wird und wie ich prüfe, ob die Antworten stimmen. Schalten Sie ein Teil aus und beobachten Sie den Wert.',
  'This is a simulation, not a measured result.': 'Das ist eine Simulation, kein gemessenes Ergebnis.',
  Clear: 'Leeren',
  'Who are you?': 'Wer sind Sie?',
  'AI engineer, part-time': 'KI-Ingenieur, Teilzeit',
  'Two safety devices': 'Zwei Schutzgeräte',
  '2021 to 2025': '2021 bis 2025',
  'Machine learning in Sweden, electronics in India.': 'Machine Learning in Schweden, Elektronik in Indien.',
  'B.Tech. Electronics and Communication': 'B.Tech. Elektronik und Kommunikation',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), Indien',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Signalverarbeitung, eingebettete Systeme und Antennen. Veranstaltungen für die IEEE-Studierendengruppe organisiert.',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Ich helfe künftigen internationalen Studierenden, das Machine-Learning-Programm der KTH kennenzulernen.',
  'Read my KTH profile': 'Mein KTH-Profil lesen',
  'Agents and LLMs': 'Agenten und LLMs',
  Engineering: 'Entwicklung',
  Languages: 'Sprachen',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 Artikel und Buchkapitel, davon acht als Erstautor. 190-mal zitiert.',
  'Raman Award, twice': 'Raman Award, zweimal',
  'For research and innovation at VIT': 'Für Forschung und Innovation am VIT',
  'Full list on Google Scholar': 'Vollständige Liste auf Google Scholar',
  'Your name': 'Ihr Name',
  'Your email': 'Ihre E-Mail-Adresse',
  Message: 'Nachricht',
  'Send message': 'Nachricht senden',
  'Czech koruna, averaged over 4,500 accounts.': 'Tschechische Kronen, Durchschnitt über 4.500 Konten.',
  '5 cards': '5 Karten',
  'It works out which columns hold “gold” and “1996”.': 'Es findet heraus, welche Spalten „gold“ und „1996“ enthalten.',
  Blocked: 'Blockiert',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Nur SELECT-Abfragen sind erlaubt. Diese hat die Datenbank nie erreicht.',
  '10% slower': '10 % langsamer',
  '5% slower': '5 % langsamer',
  '2% slower': '2 % langsamer',
  '2% faster': '2 % schneller',
  '5% faster': '5 % schneller',
  '10% faster': '10 % schneller',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Es soll einen Sturz aus der Höhe erkennen und den Schutz selbst auslösen. Eingetragenes Design.',
  'Personal project': 'Eigenes Projekt',
  'Research intern': 'Forschungspraktikant',
  'Jun 2026 to now': 'Juni 2026 bis heute',
  'Simulation engineer in a student rocket team': 'Simulationsingenieur in einem studentischen Raketenteam',
  'Sep 2025 to Jun 2026': 'September 2025 bis Juni 2026',
  'First-author paper': 'Paper als Erstautor',
  'Summer intern': 'Sommerpraktikant',
  'Jun to Jul 2024': 'Juni bis Juli 2024',
  'Nov to Dec 2023': 'November bis Dezember 2023',
  'Sep to Oct 2023': 'September bis Oktober 2023',
  'Research assistant': 'Forschungsassistent',
  'Mar to Jun 2023': 'März bis Juni 2023',
  India: 'Indien',
  Approve: 'Erlauben',
  Block: 'Blockieren',
  'It has never seen this crash': 'Diesen Absturz kennt er noch nicht',
  'Paused. May it fix this?': 'Pausiert. Darf er das beheben?',
  'Approve fix': 'Erlauben',
  Reject: 'Ablehnen',
  Fixing: 'Wird behoben',
  'First bug fixed, second one found': 'Erster Fehler behoben, zweiter gefunden',
  'Another new crash': 'Noch ein neuer Absturz',
  'The script runs, and both fixes are saved': 'Das Skript läuft, beide Lösungen sind gespeichert',
  'Break it again': 'Noch einmal kaputt machen',
  'It remembers this one': 'Daran erinnert er sich',
  'It remembers this one too': 'Auch daran erinnert er sich',
  'Fixed again, with no new LLM calls': 'Wieder behoben, ohne neue LLM-Aufrufe',
  'You said no, so it stops': 'Sie haben abgelehnt, also hält er an',
  Sending: 'Wird gesendet',
  'Thank you, your message is on its way.': 'Danke, Ihre Nachricht ist unterwegs.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Das hat nicht geklappt. Bitte schreiben Sie mir auf LinkedIn.',
  Tools: 'Werkzeuge',
  Checker: 'Prüfer',
  'Second try': 'Zweiter Versuch',
  'Several parts are off. Watch the errors grow.': 'Mehrere Teile sind aus. Die Fehler nehmen zu.',
  'No tools: the agent answers without looking anything up.':
    'Ohne Werkzeuge: Der Agent antwortet, ohne etwas nachzuschlagen.',
  'No checker: wrong answers go straight through.': 'Ohne Prüfer: Falsche Antworten gehen direkt durch.',
  'No second try: a caught mistake still goes out.': 'Ohne zweiten Versuch: Ein erkannter Fehler geht trotzdem hinaus.',
  'Everything is on, so most answers are right.': 'Alles ist an, deshalb sind die meisten Antworten richtig.',
  'So far in this demo': 'Bisher in dieser Demo',
  'A scripted replay, not a live AI model.': 'Ein vorbereiteter Ablauf, kein laufendes KI-Modell.',
  'This installs a missing part. Nothing changes until you approve.':
    'Das installiert ein fehlendes Paket. Nichts ändert sich, bis Sie zustimmen.',
  'That call does not exist. Nothing changes until you approve.':
    'Diesen Aufruf gibt es nicht. Nichts ändert sich, bis Sie zustimmen.',
  'How often is it right?': 'Wie oft stimmt es?',
  'AI model (Claude Sonnet 5.6)': 'KI-Modell (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Einfache Regeln, keine KI',
  '56 of 65, 86%': '56 von 65, 86 %',
  '24 of 65, 37%': '24 von 65, 37 %',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Ein Strich ist eine Testfrage. Mit dem KI-Modell lehnte es auch alle 5 Fragen ab, die sich mit den Daten nicht beantworten lassen. Das ist ein einziger Lauf vom 24. Dezember 2026, der wahre Wert liegt also wahrscheinlich zwischen 76 % und 93 %. Die Prüfung musste dabei keine Abfrage blockieren.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Der Test vergleicht echte Ergebnisse mit den erwarteten. Das KI-Modell lief als Agent in dieser Pipeline, anstelle eines direkten API-Aufrufs, und sah keine Beispiele, die einer Testfrage zu ähnlich waren. Die meisten Fehler hatten die richtigen Fakten in anderer Form, etwa mit einer zusätzlichen Spalte. Das Standardmodell Gemini ist nicht bewertet.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Der Wert ist mAP@0.5, ein Standardmaß für Detektoren, von einem einfachen YOLOv11s-Modell. Die Testbilder decken drei der vier Krebsarten ab und können Patienten aus den Trainingsdaten enthalten. Das Hybridmodell aus dem Paper, später neu gebaut, liegt darunter: 75 % bei Validierungsbildern. Sie decken zwei der vier Krebsarten ab.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Das ist Harshit. Er studiert an der KTH und forscht am Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot repariert abstürzenden Python-Code, fragt aber einen Menschen, bevor er etwas ändert.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Stellen Sie eine Frage auf Englisch, und Ask the Bank macht daraus eine Datenbankabfrage, die Sie prüfen können.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Dieses Modell sagt voraus, wohin ein Auto fährt. Schalten Sie die Regeln ein, und die Vorhersagen bleiben auf der Straße.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Dieses Modell schien die Tänze zu kennen. In Wirklichkeit hatte es vor allem gelernt, wie schnell die Musik war.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Zwei Geräte für gefährliche Arbeit: Das eine sendet Werte für Gas, Standort und Puls, das andere erkennt einen Sturz.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Das passiert in einem Agenten. Schalten Sie einen Teil aus, und der Wert sinkt.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Eine Frage wird in Schritte zerlegt. Werkzeuge holen die Fakten, ein Modell schreibt die Antwort, und ein Prüfer schickt schlechte Antworten für einen zweiten Versuch zurück.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit studiert bis Juni 2027 maschinelles Lernen an der KTH. Davor hat er in Indien Elektronik studiert.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit hat 16 Paper und Buchkapitel und ist bei acht davon Erstautor.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Zwei Beispiele: LungMate, über Lungenkrebs, und eine Studie zu Quasikristallen in Optical Materials. Die ganze Liste steht bei Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Schreiben Sie Harshit hier. Er antwortet meist innerhalb eines Tages.',
  'Dark mode it is.': 'Jetzt im Dunkelmodus.',
  'Light mode it is.': 'Jetzt im Hellmodus.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Der Prüfer ist jetzt aus. Falsche Antworten kommen durch, achten Sie auf den Wert.',
  'The checker is on again.': 'Der Prüfer ist wieder an.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Die Werkzeuge sind jetzt aus. Das Modell muss raten, achten Sie auf den Wert.',
  'The tools are on again.': 'Die Werkzeuge sind wieder an.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Ich habe ihm die Werkzeuge weggenommen. Jetzt muss das Modell raten, achten Sie auf den Wert.',
  'The music is 10% faster now. Look at the red line.':
    'Die Musik ist jetzt 10 % schneller. Achten Sie auf die rote Linie.',
  'The music is 10% slower now. Look at the red line.':
    'Die Musik ist jetzt 10 % langsamer. Achten Sie auf die rote Linie.',
  'With the rules, the guesses stay on the road.': 'Mit den Regeln bleiben die Vorhersagen auf der Straße.',
  'Without rules, some guesses leave the road.': 'Ohne Regeln verlassen einige Vorhersagen die Straße.',
  'Approved. Now it repairs the script.': 'Genehmigt. Jetzt repariert er das Skript.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Er fragt noch nicht. Warten Sie ein paar Sekunden, und sagen Sie es mir noch einmal.',
  'Here is the CV.': 'Hier ist der Lebenslauf.',
  'Here is LinkedIn.': 'Hier ist LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Hier ist GitHub, mit dem Code der Projekte.',
  'Here is Google Scholar, with all his papers.': 'Hier ist Google Scholar, mit allen Papern.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Schauen Sie: Es schreibt die Abfrage, und ein Prüfer liest sie. Nur eine sichere Abfrage läuft.',
  'I could not find that on this page. You can ask Harshit here.':
    'Das habe ich auf dieser Seite nicht gefunden. Sie können Harshit hier fragen.',
  'Want to know more?': 'Möchten Sie mehr wissen?',
  'Stop the tour': 'Rundgang beenden',
  'Show me around': 'Rundgang starten',
  'Show me LungMate': 'LungMate zeigen',
  'Turn the checker off': 'Prüfer ausschalten',
  'Make the music faster': 'Musik schneller machen',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Ich durchsuche diese Seite und drücke ihre Knöpfe. Hier läuft kein KI-Modell, und meine Stimme ist computererzeugt.',
  'Ask, or say where to go': 'Fragen oder Ziel nennen',
  Go: 'Los',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Ich bin Harshits Assistent, der Pfeil auf dieser Seite. Ich durchsuche sie und drücke die Knöpfe für Sie. In mir läuft kein KI-Modell.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar ist KI-Ingenieur und Masterstudent in maschinellem Lernen an der KTH in Stockholm. Er baut KI-Agenten und testet, wo sie versagen.',
  'That is a question for Harshit himself. You can write to him here.':
    'Das fragen Sie am besten Harshit selbst. Sie können ihm hier schreiben.',
  'You can write to Harshit here. He usually replies within a day.':
    'Sie können Harshit hier schreiben. Er antwortet meist innerhalb eines Tages.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit lebt in Stockholm und ist offen für einen Umzug innerhalb Europas.',
  'That is not on this page. You can ask Harshit himself.':
    'Das steht nicht auf dieser Seite. Fragen Sie Harshit am besten selbst.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Er baut Agenten, die fragen, bevor sie handeln, und testet, wo Modelle versagen. Der Code der meisten seiner Projekte ist öffentlich, Sie können ihn prüfen.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Fangen Sie mit Ask the Bank an. Dahinter steht ein echter Test: 56 von 65 Fragen richtig, gegenüber 24 mit einfachen Regeln.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit schließt sein Studium an der KTH voraussichtlich im Juni 2027 ab. Neben dem Studium forscht er am Karolinska Institutet.',
  'You are welcome!': 'Gern geschehen!',
  'Hello! Ask me about Harshit, or tell me where to go.':
    'Hallo! Fragen Sie mich nach Harshit, oder sagen Sie mir, wohin.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Hallo! Ich bin Harshits Assistent. Fragen Sie mich nach ihm, oder sagen Sie mir, wohin.',
  "Harshit's assistant": 'Harshits Assistent',
  'LLM evaluation studies': 'Studien zur Evaluation von LLMs',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Bezahlter Teilnehmer, für Google DeepMind und Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Das Team hat Drohnenaufnahmen einer Kreuzung in Aachen verwendet. Gemessen wurde, ob ein Weg möglich ist, nicht wie nah er am echten liegt.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Sie heißt Flow Matching. Jeder Punkt beginnt an einer zufälligen Stelle, und ein neuronales Netz sagt ihm Stück für Stück, wohin er sich bewegen soll. Bei Autos entsteht ein Fahrweg.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Sie haben 698 Ausschnitte und verschachtelte Kreuzvalidierung verwendet. Zur Kontrolle wurden Ausschnitte gedehnt und wieder zurückgedehnt. Das kostet nur etwa 11 Punkte, der Einbruch kommt also vor allem vom Tempo.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Hier sehen Sie, wie aus einer Frage eine Antwort wird und wie Harshit prüft, ob die Antworten stimmen. Schalten Sie einen Teil aus, und beobachten Sie den Wert.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit hat den Raman Award zweimal gewonnen, für Forschung und Innovation am VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Mit Teams am VIT hat Harshit ein Patent angemeldet und ein Design eintragen lassen, beide für Sicherheitsgeräte.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit hat als bezahlter Teilnehmer an Studien zur Evaluation von Sprachmodellen teilgenommen, für Google DeepMind und Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Harshits Muttersprachen sind Englisch und Hindi. Sein Schwedisch ist auf Anfängerniveau, und er lernt weiter.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit studiert maschinelles Lernen an der KTH in Stockholm. Er wird seinen Abschluss voraussichtlich im Juni 2027 machen.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit hat von 2021 bis 2025 Elektronik und Kommunikation am Vellore Institute of Technology in Indien studiert. Er hat auch Veranstaltungen für das IEEE Student Chapter organisiert.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit ist International Student Ambassador. Er hilft künftigen internationalen Studierenden, das Programm für maschinelles Lernen an der KTH kennenzulernen.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Vor allem Python und SQL. Das sind die Werkzeuge, mit denen Harshit arbeitet.',
  'Ask me': 'Fragen',
  'Skip to the content': 'Zum Inhalt springen',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Auf dieser Seite steht keine E-Mail-Adresse, aber das Formular geht direkt an Harshit. Er antwortet meist innerhalb eines Tages.',
  Working: 'Arbeitet',
  Listening: 'Hört zu',
  'Explain this part': 'Diesen Teil erklären',
  Searching: 'Sucht',
  Reading: 'Liest',
  Writing: 'Schreibt',
  'best of': 'beste von',
  passages: 'Textstellen',
  'Jul to Dec 2026': 'Juli bis Dez. 2026',
  'Harshit builds AI agents, then tries to break them.': 'Harshit baut KI-Agenten und testet, wann sie versagen.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'Die PatchPilot-Demo auf dieser Seite ist ein vorbereiteter Ablauf, kein laufendes KI-Modell.',
  Speaking: 'Spricht',
  'Dark mode': 'Dunkler Modus',
  'Light mode': 'Heller Modus',
  'Who is Harshit?': 'Wer ist Harshit?',
  'Why should we hire him?': 'Warum sollten wir ihn einstellen?',
  'Can I hire him?': 'Kann ich ihn einstellen?',
  'When can he start?': 'Wann kann er anfangen?',
  'Does he need a visa?': 'Braucht er ein Visum?',
  'How can I contact him?': 'Wie kann ich ihn kontaktieren?',
  'Where does he work?': 'Wo arbeitet er?',
  'How much experience does he have?': 'Wie viel Erfahrung hat er?',
  'Which programming languages does he use?': 'Welche Programmiersprachen nutzt er?',
  'Where did he study?': 'Wo hat er studiert?',
  'Where does he live?': 'Wo wohnt er?',
  'Which languages does he speak?': 'Welche Sprachen spricht er?',
  'What is his best project?': 'Was ist sein bestes Projekt?',
  'When does he graduate?': 'Wann macht er seinen Abschluss?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Masterstudent in maschinellem Lernen an der KTH in Stockholm und Forschungspraktikant am Karolinska Institutet. Zuvor KI-Ingenieur in Teilzeit bei Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'im maschinellen Lernen oder für agentische Systeme, ab Sommer 2027, überall in Europa',
  'I train models, build agents, and measure where they go wrong.':
    'Ich trainiere Modelle, baue Agenten und messe, wo sie Fehler machen.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Ich schließe gerade meinen Master in maschinellem Lernen an der KTH in Stockholm ab. Am Karolinska Institutet trainiere ich generative Modelle, die die winzigen Bewegungen unserer Augen nachahmen, weil echte Aufnahmen selten sind.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    '2026 habe ich außerdem bei Massive Dynamic Sweden KI-Agenten gebaut, die Sicherheitsrichtlinien entwerfen und prüfen, und ein Mensch genehmigt jede Änderung. In meinen eigenen Projekten repariert ein Agent Code, und ein anderes System beantwortet Fragen aus einer Datenbank mit einer Million Zeilen.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Davor habe ich am Tata Memorial Hospital an der Bildanalyse bei Krebs gearbeitet sowie an Antennen und Radar bei Indiens Raumfahrt- und Verteidigungsforschung. Dort habe ich mit Gewebeschnitten und Antennensimulationen gearbeitet.',
  'Looking for a full-time role from summer 2027': 'Ich suche ab Sommer 2027 eine Vollzeitstelle',
  'Agentic systems engineer': 'Ingenieur für agentische Systeme',
  'Applied scientist': 'Applied Scientist',
  'In Stockholm or anywhere in Europe.': 'In Stockholm oder anderswo in Europa.',
  Publications: 'Publikationen',
  '190 citations, first author on eight': '190 Zitationen, bei acht Erstautor',
  Inventions: 'Erfindungen',
  '1 design patent registered, 1 patent filed': '1 Design eingetragen, 1 Patent angemeldet',
  Roles: 'Stationen',
  'Research, industry and a rocket team, in Sweden and India':
    'Forschung, Industrie und ein Raketenteam, in Schweden und Indien',
  'Studying now': 'Laufendes Studium',
  'Aug 2025': 'Aug. 2025',
  done: 'geschafft',
  'Jun 2027': 'Juni 2027',
  Completed: 'Abgeschlossen',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. Elektronik und Kommunikationstechnik',
  'Active now': 'Derzeit aktiv',
  'What it was about, how I did it, and what came out. Newest first.':
    'Worum es ging, wie ich es gemacht habe und was dabei herauskam. Das Neueste zuerst.',
  'Next: your team?': 'Als Nächstes: Ihr Team?',
  'Full-time from summer 2027.': 'Vollzeit ab Sommer 2027.',
  'Working there now': 'Arbeitet derzeit dort',
  What: 'Was',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Unsere Augen machen winzige Bewegungen, auch wenn wir auf einen einzigen Punkt schauen. Gute Aufnahmen sind selten, daher gibt es zu wenige Daten, um Modelle zu trainieren.',
  How: 'Wie',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Training eines Zustandsraummodells mit Flow Matching in PyTorch, auf echten Eye-Tracking-Aufnahmen. Es mit zwei anderen Arten generativer Modelle verglichen: Diffusion und GAN.',
  Outcome: 'Ergebnis',
  'In progress': 'In Arbeit',
  'The work is still in progress, so there are no results to show yet.':
    'Die Arbeit läuft noch, daher gibt es noch keine Ergebnisse zu zeigen.',
  'What it was about, and how': 'Worum es ging, und wie',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Sicherheitsrichtlinien entstanden von Hand, Schritt für Schritt. Mit einem kleinen Team die KI für zwei Cybersicherheitsprodukte gebaut: O-⁠LISTIC und KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: Python-Agenten mit LangGraph, die Fragen stellen und dann eine Richtlinie entwerfen, bearbeiten und prüfen. KIOKU, eine Trainingsplattform: KI, die Trainingsmodule zusammenstellt und die Übungen auswählt, die ein Team am meisten braucht.',
  'cybersecurity products': 'Cybersicherheits­produkte',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Die Agenten fragen, entwerfen, bearbeiten und prüfen, und ein Mensch genehmigt jede Änderung. Die KIOKU-Funktionen wurden in das Produkt übernommen.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Flugsoftware muss getestet sein, bevor sie fliegt, aber niemand kann für jeden Test eine Rakete starten.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'An Freyja gearbeitet, einem Hardware-in-the-Loop-Simulator: Echte Elektronik läuft in Echtzeit gegen simulierte Raketenteile. Auch an den Tests und der Systemvalidierung gearbeitet.',
  'Real time': 'Echtzeit',
  'hardware in the loop': 'Hardware in the Loop',
  'The team can test and validate its embedded flight software on the ground.':
    'Das Team kann seine eingebettete Flugsoftware am Boden testen und validieren.',
  'India’s defence research organisation': 'Indiens Organisation für Verteidigungsforschung',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Ein Phased-Array-Radar lenkt seinen Strahl mit Hunderten kleiner Antennen. Was passiert, wenn einige davon ausfallen?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Eine Antennengruppe mit 8 × 60 Elementen in MATLAB modelliert, mit einer Oberfläche, die sich live aktualisiert, und analysiert, wie das Radar schwächer wird.',
  'antennas in the model': 'Antennen im Modell',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Ein Werkzeug, das die Wirkung sofort zeigt, und eine Analyse, die hilft, ein fehlertolerantes Radar zu entwerfen.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Ärztinnen und Ärzte untersuchen Zellkerne im Gewebe, um einen Tumor zu beurteilen. Welches Modell umrandet sie am besten?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'U-Net mit YOLOv8 auf 37 Gewebeschnitten aus sieben Organen verglichen. Mit Grad-CAM und SHAP den Klinikern gezeigt, worauf die Modelle schauen.',
  'recall: how much of the nuclei U-Net found': 'Recall: Anteil der Zellkerne, die U-Net gefunden hat',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net zeichnete die saubereren Umrisse, mit 0,82 Recall und 0,63 IoU (wie gut sich die Umrisse decken). YOLOv8 brauchte bei ähnlicher Präzision etwa 24 % weniger Zeit.',
  'India’s space agency': 'Indiens Raumfahrtbehörde',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Rettungssatelliten empfangen Notrufe. Deren Signale sind sehr schwach, wenn sie den Boden erreichen.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Eine simulierte Antennengruppe mit 16 × 16 Elementen in Ansys HFSS optimiert und ihren Strahl mit zwei Verfahren gelenkt, MVDR und LCMV.',
  'antennas in the simulation': 'Antennen in der Simulation',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Ein Signal, das sich klarer vom Rauschen abhebt: in der Simulation um mehr als 20 % besser.',
  'Which TV adverts move people, and how much?': 'Welche TV-Spots bewegen Menschen, und wie stark?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Eine Python-Pipeline gebaut, die Umfragedaten bereinigt und eine Sentimentanalyse der Antworten zu mehr als 200 Werbespots durchführt.',
  'survey answers': 'Umfrageantworten',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Wie stark Menschen nach eigener Aussage von jedem Spot bewegt wurden, auf mehr als zehn Skalen der Überzeugungskraft.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Die Bilder zeigen, worum es bei jeder Stelle ging. Sie sind keine Daten oder Ergebnisse aus der Arbeit.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Sechs Probleme und was ich gebaut habe, um sie zu lösen. Wählen Sie eines und probieren Sie es aus.',
  'The problem': 'Das Problem',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Die Antwort steht in der Datenbank, aber nur wer SQL kann, bekommt sie heraus.',
  'What I built': 'Was ich gebaut habe',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Sie fragen in einfachem Englisch. Es schreibt das SQL für eine Bankdatenbank mit einer Million Zeilen, prüft es und zeigt es Ihnen.',
  'The result': 'Das Ergebnis',
  '56 of 65': '56 von 65',
  'test questions right. Simple rules got 24.': 'Testfragen richtig. Einfache Regeln kamen auf 24.',
  'Pick a question and watch the answer being built.': 'Wählen Sie eine Frage und sehen Sie, wie die Antwort entsteht.',
  'A script crashes, and somebody has to stop and find out why.':
    'Ein Skript stürzt ab, und jemand muss innehalten und herausfinden, warum.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Ein Agent, der den Absturz liest, sich jede erfolgreiche Lösung merkt und bei Bedarf eine neue schreibt.',
  '0 LLM calls': '0 LLM-Aufrufe',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'für einen Fehler, den er schon einmal behoben hat. LLM bedeutet großes Sprachmodell. An einem Beispielskript gezeigt, und nichts ändert sich, bis Sie zustimmen.',
  'Watch it find the bug, then press Approve fix.':
    'Sehen Sie zu, wie er den Fehler findet, und drücken Sie dann auf Erlauben.',
  'This dance classifier had mostly learned the tempo': 'Dieses Modell für Tänze hatte vor allem das Tempo gelernt',
  'KTH group project': 'Gruppenprojekt an der KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Ein Modell erkennt Gesellschaftstänze am Klang. Kennt es den Tanz oder nur das Tempo?',
  'What we built': 'Was wir gebaut haben',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Ein Test, der dieselbe Musik etwas schneller oder langsamer abspielt, bei gleicher Tonhöhe.',
  '82% to 18%': 'Von 82 % auf 18 %',
  'is how far the score falls when the music plays 10% faster.':
    'so tief fällt der Wert, wenn die Musik 10 % schneller läuft.',
  'Drag the tempo and watch the red number.': 'Ziehen Sie am Tempo und achten Sie auf die rote Zahl.',
  'Car paths that stay on the road': 'Fahrwege, die auf der Straße bleiben',
  'A model that guesses where cars go next often drives them off the road.':
    'Ein Modell, das vorhersagt, wohin Autos als Nächstes fahren, lässt sie oft von der Straße abkommen.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Ein generatives Modell, das beim Vorhersagen durch einfache Grenzen gelenkt wird: wo die Straße ist und was ein Auto kann.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'der Wege halten die Grenzen für Straße, Geschwindigkeit und Beschleunigung ein. Ohne sie waren es 72 %.',
  'Switch the rules on and watch the red paths disappear.':
    'Schalten Sie die Regeln ein, und die roten Wege verschwinden.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'Ein CT-Scan hat Hunderte Schnittbilder, und ein kleiner Tumor wird leicht übersehen.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Ein Desktop-Werkzeug, das den Tumor in einem Schnittbild markiert und eine ungefähre Größe angibt.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'Detektionswert auf Testbildern. Einige Testpatienten können auch in den Trainingsdaten vorkommen. Aus dem Projekt wurde mein Paper als Erstautor bei IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Grundlage sind 6.789 annotierte Schnittbilder. Die Größe ist ungefähr, keine medizinische Messung.',
  'Where would you look for the tumour? Click on the scan.':
    'Wo würden Sie den Tumor suchen? Klicken Sie auf die Aufnahme.',
  'You first, then the model.': 'Erst Sie, dann das Modell.',
  Type: 'Typ',
  'How sure it is': 'Wie sicher es ist',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Echte Aufnahmen aus einer öffentlichen Sammlung, mit den Antworten der Hybridversion. Einige davon kann sie im Training gesehen haben. Kein medizinisches Werkzeug.',
  'Team project at VIT': 'Teamprojekt am VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Wenn sich jemand allein an einem gefährlichen Arbeitsplatz verletzt, kommt Hilfe womöglich zu spät.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Ein tragbarer Sensor, der Werte für Gas, Standort und Puls sendet, und der Entwurf eines Geräts, das einen Sturz erkennt und reagiert.',
  '1 patent filed': '1 Patent angemeldet',
  'and one design patent registered, with teams at VIT.': 'und ein Design eingetragen, in Teams am VIT.',
  'Switch between the two devices.': 'Zwischen den beiden Geräten wechseln.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Eine einfache Zeichnung der Idee. Mehr zu beiden Geräten finden Sie unter Forschung.',
  'Next project:': 'Nächstes Projekt:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Wählen Sie einen Skill, um zu sehen, wo ich ihn eingesetzt habe. Jede kleine Markierung steht für einen Ort.',
  'Tool calling': 'Tool Calling',
  'Human approval': 'Freigabe durch Menschen',
  'Vector search': 'Vektorsuche',
  'Flow matching': 'Flow Matching',
  'State-space models': 'Zustandsraummodelle',
  Transformers: 'Transformer',
  'Embedded systems': 'Eingebettete Systeme',
  'Signal processing': 'Signalverarbeitung',
  'Used here': 'Hier eingesetzt',
  English: 'Englisch',
  Native: 'Muttersprache',
  Swedish: 'Schwedisch',
  'Beginner, learning now': 'Anfänger, lerne gerade',
  citations: 'Zitationen',
  'Co-author': 'Mitautor',
  'First author': 'Erstautor',
  'Design patent registered': 'Eingetragenes Design',
  'Fall protection device': 'Absturzschutzgerät',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Ein Kasten unter jedem Balkon. Eine Kamera erkennt eine stürzende Person, und ein Kasten weiter unten schießt ein starkes Netz heraus. Ich habe an dem Modell gearbeitet, das den Sturz erkennt.',
  'Design number': 'Designnummer',
  Registered: 'Eingetragen',
  '28 October 2024': '28. Oktober 2024',
  Office: 'Amt',
  'The Patent Office, India': 'Indisches Patentamt',
  'See the certificate': 'Urkunde ansehen',
  'Patent filed': 'Patent angemeldet',
  'Safety helmet and wearable': 'Schutzhelm mit tragbarem Sensor',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Misst Gas, Standort und Puls an gefährlichen Arbeitsplätzen und sendet die Werte über Funk mit großer Reichweite.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Besetzen Sie 2027 eine Stelle für maschinelles Lernen oder agentische Systeme? Schreiben Sie mir.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Maschinelles Lernen, agentische Systeme, angewandte Forschung: Erzählen Sie mir von der Stelle. Ich antworte meist innerhalb eines Tages.',
  'The model reads the scan.': 'Das Modell liest die Aufnahme.',
  'The model marks another area.': 'Das Modell markiert einen anderen Bereich.',
  Adenocarcinoma: 'Adenokarzinom',
  'Small cell carcinoma': 'Kleinzelliges Karzinom',
  'Large cell carcinoma': 'Großzelliges Karzinom',
  'Squamous cell carcinoma': 'Plattenepithelkarzinom',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Ja, bitte! Harshit sucht ab Sommer 2027 eine Vollzeitstelle im maschinellen Lernen oder für agentische Systeme. Sie können ihm hier schreiben.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit sucht ab Sommer 2027 eine Vollzeitstelle im maschinellen Lernen oder für agentische Systeme, in Stockholm oder anderswo in Europa.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit ist Forschungspraktikant am Karolinska Institutet in Stockholm. Bis Dezember 2026 war er auch KI-Ingenieur in Teilzeit bei Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit schließt seinen Master im Juni 2027 ab. Seit Juni 2026 ist er Forschungspraktikant am Karolinska, von Juli bis Dezember 2026 war er KI-Ingenieur in Teilzeit, und davor hat er drei kurze Praktika gemacht.',
  'What kind of job is he looking for?': 'Was für eine Stelle sucht er?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'Bei Massive Dynamic Sweden hat Harshit mit einem kleinen Team die KI für zwei echte Cybersicherheitsprodukte gebaut. Fragen Sie ihn, wie weit jedes davon gekommen ist.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate findet Lungentumore in CT-Bildern. Klicken Sie dorthin, wo Sie suchen würden, und sehen Sie dann, was das Modell markiert.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Das sind seine Stellen und Praktika. Ein grünes Licht heißt, dass er dort noch arbeitet, ein rotes, dass die Station abgeschlossen ist.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Jede Linie führt von einem Skill zu dem Ort, an dem Harshit ihn eingesetzt hat. Wählen Sie einen aus und schauen Sie.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Das Absturzschutzgerät ist ein eingetragenes Design beim indischen Patentamt. Kameras erkennen eine stürzende Person, und ein Netz schießt heraus. Harshit hat an dem Modell gearbeitet, das den Sturz erkennt.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit hat ein Design eintragen lassen und ein Patent angemeldet. Das Absturzschutzgerät ist ein eingetragenes Design beim indischen Patentamt. Kameras erkennen eine stürzende Person, und ein Netz schießt heraus. Harshit hat an dem Modell gearbeitet, das den Sturz erkennt.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Für Agenten nutzt Harshit LangGraph, Tool Calling, RAG mit hybrider Suche, Text-to-SQL, Guardrails und Evaluation.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Für maschinelles Lernen nutzt Harshit PyTorch, Flow Matching, Zustandsraummodelle, Diffusion, Transformer, Computer Vision, Grad-CAM und SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Für die Entwicklung nutzt Harshit Python, SQL, FastAPI, PostgreSQL, Docker, MLflow und MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit trainiert Modelle, baut Agenten und misst, wo sie Fehler machen.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit schließt gerade seinen Master in maschinellem Lernen an der KTH in Stockholm ab. Am Karolinska Institutet trainiert er generative Modelle, die die winzigen Bewegungen unserer Augen nachahmen, weil echte Aufnahmen selten sind.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    '2026 hat Harshit außerdem bei Massive Dynamic Sweden KI-Agenten gebaut, die Sicherheitsrichtlinien entwerfen und prüfen, und ein Mensch genehmigt jede Änderung. In seinen eigenen Projekten repariert ein Agent Code, und ein anderes System beantwortet Fragen aus einer Datenbank mit einer Million Zeilen.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Davor hat Harshit am Tata Memorial Hospital an der Bildanalyse bei Krebs gearbeitet sowie an Antennen und Radar bei Indiens Raumfahrt- und Verteidigungsforschung. Dort hat er mit Gewebeschnitten und Antennensimulationen gearbeitet.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit hat 16 Paper und Buchkapitel und ist bei acht davon Erstautor. Sie wurden 190-mal zitiert.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit hatte sieben Stationen in Forschung, Industrie und einem studentischen Raketenteam, in Schweden und Indien.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Für den Schutzhelm mit tragbarem Sensor ist ein Patent angemeldet. Er misst Gas, Standort und Puls an gefährlichen Arbeitsplätzen und sendet die Werte über Funk mit großer Reichweite.',
  '43,808.94': '43.808,94',
  'You and the model agree.': 'Sie und das Modell sind sich einig.',
  'The model marks this area.': 'Das Modell markiert diesen Bereich.',
  Location: 'Standort',
  Pulse: 'Puls',
  'The camera on the 4th floor sees somebody fall.': 'Die Kamera auf Etage 4 sieht, dass jemand fällt.',
  'A signal runs down to the 2nd floor.': 'Ein Signal läuft hinunter zu Etage 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Dort fährt der Kasten zwei Teleskopstangen aus und spannt ein Netz.',
  'The net catches the person.': 'Das Netz fängt die Person auf.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Die Agenten beantworten Fragen anhand Ihrer Daten, entwerfen Dokumente und reparieren Code. Nichts wird geändert, bevor ein Mensch zustimmt.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Seine Agenten beantworten Fragen anhand von Daten, entwerfen Dokumente und reparieren Code. Nichts wird geändert, bevor ein Mensch zustimmt.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Das sieht die Kamera im Kasten. Das Modell prüft jedes Bild, ignoriert den Vogel, findet die Person und erkennt, dass sie stürzt. Dann öffnet sich das Netz. Harshit hat an diesem Modell gearbeitet.',
  'What the camera sees': 'Was die Kamera sieht',
  'Look at the whole picture once': 'Das ganze Bild einmal ansehen',
  'Find the person, ignore the bird': 'Person finden, Vogel ignorieren',
  'It is a fall: open the net': 'Es ist ein Sturz: Netz öffnen',
  'A simulation. The design uses a YOLO model.': 'Eine Simulation. Der Entwurf nutzt ein YOLO-Modell.',
  'Finding this weak spot was the goal.': 'Ziel war es, genau diese Schwachstelle zu finden.',
  '5,000+': '5.000+',
  0.82: '0,82',
  '99.9%': '99,9 %',
  Citations: 'Zitationen',
  'Papers and chapters': 'Paper und Buchkapitel',
  'h-index': 'h-Index',
  'i10-index': 'i10-Index',
  'Every dot is one citation: another paper that refers to my work.':
    'Jeder Punkt ist eine Zitation: ein anderes Paper, das auf meine Arbeit verweist.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Jeder Kreis ist ein Paper oder ein Buchkapitel. Je größer er ist, desto öfter wurde es zitiert.',
  'I am the first author of these eight.': 'Bei diesen acht bin ich Erstautor.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Sechs Paper haben jeweils mindestens sechs Zitationen. Das ergibt einen h-Index von 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Fünf Paper haben jeweils mindestens zehn Zitationen. Das ergibt einen i10-Index von 5.',
  'By topic': 'Nach Thema',
  'By year': 'Nach Jahr',
  'Medical imaging': 'Medizinische Bildgebung',
  'Internet of Things': 'Internet der Dinge',
  'Materials and electronics': 'Materialien und Elektronik',
  'Book chapter': 'Buchkapitel',
  Preprint: 'Preprint',
  'Show all 17': 'Alle 17 zeigen',
  'Show fewer': 'Weniger zeigen',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Jeder Punkt ist eine Zitation. Harshits h-Index ist 6: Sechs Paper haben jeweils mindestens sechs Zitationen. Sein i10-Index ist 5.',
  'Done. The page speaks your language now.': 'Fertig. Die Seite spricht jetzt Ihre Sprache.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit studiert seit August 2025 an der KTH. Davor studierte er von 2021 bis 2025 am VIT in Indien.',
};

export const drawnWords = {
  question: 'Fragen',
  plan: 'Plan',
  search: 'Suche',
  code: 'Code',
  data: 'Daten',
  model: 'Modell',
  check: 'Prüfen',
  answer: 'Antwort',
  board: 'Simulierter Wert',
  retry: 'Neuer Versuch',
};

export const phrases = {
  show: ['zeig mir', 'zeige mir', 'zeigen sie mir', 'zeige', 'geh zu', 'gehe zu', 'öffne', 'bring mich zu'],
  stop: ['stopp', 'anhalten'],
};
