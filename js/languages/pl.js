// Polish. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Język',
  'Hire me': 'Kontakt',
  About: 'O mnie',
  Projects: 'Projekty',
  Agents: 'Agenty',
  Experience: 'Doświadczenie',
  Education: 'Edukacja',
  Skills: 'Umiejętności',
  Research: 'Badania',
  'I build AI agents, then try to break them.': 'Buduję agenty AI, a potem próbuję je zepsuć.',
  'Looking for a full-time role': 'Szukam pracy na pełny etat',
  'from summer 2027, anywhere in Europe': 'od lata 2027 r., w dowolnym miejscu w Europie',
  'Machine learning engineer': 'Inżynier uczenia maszynowego',
  'AI engineer': 'Inżynier AI',
  'LLM agents and evaluation': 'Agenty LLM i ewaluacja',
  'Generative models': 'Modele generatywne',
  'Computer vision': 'Widzenie komputerowe',
  'Download CV': 'Pobierz CV',
  'About me': 'O mnie',
  'Looking for': 'Szukam',
  Studying: 'Studia',
  Now: 'Obecnie',
  Contact: 'Kontakt',
  'Write to me': 'Napisz do mnie',
  or: 'lub',
  'Repairs code': 'Naprawia kod',
  'English to SQL': 'Z angielskiego na SQL',
  'Car paths': 'Trasy aut',
  'Guesses car routes': 'Przewiduje jazdę',
  'Dance or tempo': 'Taniec czy tempo',
  'Tests a music model': 'Test modelu muzyki',
  'Finds tumours': 'Wykrywa guzy',
  'Safety devices': 'Sprzęt ochronny',
  'Gas and falls': 'Gaz i upadki',
  'PatchPilot repairs crashing Python code': 'PatchPilot naprawia kod w Pythonie, który się wysypuje',
  'LLM calls': 'wywołania LLM',
  'fixes remembered': 'zapamiętane poprawki',
  'How it works': 'Jak to działa',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'Maszyna stanów w LangGraph, która zatrzymuje się przed każdą zmianą. Każdy traceback jest zamieniany na embedding i wyszukiwany w pgvector. Przy podobieństwie powyżej 0,90 używana jest zapisana poprawka, bez wywołania LLM. W przeciwnym razie Gemini pisze łatkę, skrypt rusza ponownie, a poprawka zostaje zapisana, gdy pierwotny błąd zniknie. MLflow rejestruje każdy prompt, liczbę tokenów i czas każdego kroku.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Nie ma jeszcze piaskownicy ani limitu czasu, więc dawaj mu tylko kod, któremu ufasz. „Naprawione” znaczy, że zniknął pierwszy błąd, a nie że przechodzą wszystkie testy. To demo odtwarza przykładowy skrypt z repozytorium, w którym celowo umieszczono dwa błędy.',
  'See PatchPilot on GitHub': 'Zobacz PatchPilot na GitHubie',
  Run: 'Uruchom',
  Think: 'Myśli',
  'Ask you': 'Pyta Cię',
  Fix: 'Naprawia',
  'The script crashed': 'Skrypt się wysypał',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank odpowiada na pytania za pomocą SQL, który możesz sprawdzić',
  'What is the average account balance?': 'Jakie jest średnie saldo konta?',
  'How many loans defaulted?': 'Ile kredytów nie zostało spłaconych?',
  'How many gold cards were issued in 1996?': 'Ile złotych kart wydano w 1996 r.?',
  'Delete all the loans (DELETE FROM loan)': 'Usuń wszystkie kredyty (DELETE FROM loan)',
  Find: 'Znajdź',
  Write: 'Napisz',
  Check: 'Sprawdź',
  '76 loans': '76 kredytów',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 zakończyło się bez spłaty, a 45 nadal trwa, ale z zaległościami. Do każdej odpowiedzi dołączone jest zapytanie, więc każdy może to sprawdzić.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Jedna kropka to jeden wiersz, a to, które kropki się świecą, jest zmyślone. Pierwsze trzy odpowiedzi są zapisane z wersji opartej na regułach. Ostatnia pokazuje, jak weryfikator odrzuca DELETE. Nie działa tu żaden model AI na żywo.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 i wyszukiwanie po embeddingach razem wybierają właściwe tabele. W teście poniżej zamiast embeddingów użyto prostszego dopasowania tekstu. Model pisze SQL na podstawie pięciu wyszukanych przykładów. Parser zamienia go w drzewo składniowe i wymusza jedno polecenie SELECT, listę dozwolonych tabel i limit wierszy. Nieudane zapytanie wraca z dokładnym błędem, z maksymalnie dwiema próbami naprawy.',
  'See the code and test questions': 'Zobacz kod i pytania testowe',
  'No rules': 'Bez reguł',
  'With rules': 'Z regułami',
  'How we tested it': 'Jak to testowaliśmy',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Użyliśmy nagrań z drona z jednego skrzyżowania w Akwizgranie w Niemczech, ze zbioru danych inD (Bock et al., 2020). Mierzyliśmy, czy trasa jest możliwa, a nie jak bliska jest prawdziwej. Porównaliśmy trzy sposoby dodania reguł. Ten, który najlepiej działał na prostym kształcie testowym, sprawił, że przewidywana jazda była pięć razy bardziej szarpana, więc prosty test nie wystarczył. Reguły mają też swoją cenę: trasy są o około 11% mniej zróżnicowane i rzadziej skręcają.',
  'See our KTH group study': 'Zobacz nasze badanie grupowe z KTH',
  of: 'z',
  'guesses stay on this road.': 'prognoz zostaje na tej drodze.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Białe zostają, czerwone zjeżdżają z drogi, a żółta to rzeczywista trasa samochodu. To rysunek ze zmyślonym ruchem, a nie model ani jego dane.',
  'The method: random dots become a shape': 'Metoda: losowe punkty układają się w kształt',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Nazywa się to flow matching. Każdy punkt zaczyna w losowym miejscu, a sieć neuronowa mówi mu, w którą stronę się przesuwać, krok po kroku. W przypadku samochodów powstaje trasa. Tutaj to pierścień, prosty kształt, który przetestowaliśmy najpierw.',
  'Random noise': 'Losowy szum',
  'Neural network': 'Sieć neuronowa',
  'New data': 'Nowe dane',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 nagrań, 30 cech barwy dźwięku i 20 cech rytmu, las losowy i SVM, zagnieżdżona pięciokrotna walidacja krzyżowa. Pokazane wyniki to macro-F1 dla lasu losowego. W ramach kontroli rozciągaliśmy nagrania, a potem przywracaliśmy je do pierwotnej długości. To kosztuje tylko około 11 punktów, więc załamanie wyników wynika głównie z tempa, a nie z przetwarzania.',
  'Read the study on GitHub': 'Przeczytaj badanie na GitHubie',
  'Rhythm model': 'Model rytmu',
  'Timbre model': 'Model barwy',
  'Tempo alone': 'Samo tempo',
  'Tempo change': 'Zmiana tempa',
  'Original tempo': 'Oryginalne tempo',
  'Pure guessing would score 12.5%.': 'Czyste zgadywanie dałoby 12,5%.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Tancerze dopasowują się do Twojego tempa. Żółte światła trzymają pierwotny rytm.',
  'LungMate finds lung tumours in CT scans': 'LungMate wykrywa guzy płuc na obrazach TK',
  'on test slices': 'na przekrojach testowych',
  'on validation slices': 'na przekrojach walidacyjnych',
  'See LungMate on GitHub': 'Zobacz LungMate na GitHubie',
  'Two safety devices for dangerous work': 'Dwa urządzenia chroniące przy niebezpiecznej pracy',
  'Safety wearable': 'Czujnik ubieralny',
  'Fall protection': 'Ochrona przed upadkiem',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Przesyła z niebezpiecznych miejsc stężenia gazów, położenie i tętno przez radio dalekiego zasięgu. Zgłoszenie patentowe.',
  'See the fall detector design': 'Zobacz projekt detektora upadku',
  'Inside an agent': 'Wnętrze agenta',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Jak z pytania powstaje odpowiedź i jak sprawdzam, czy odpowiedzi są poprawne. Wyłącz jedną część i obserwuj wynik.',
  'This is a simulation, not a measured result.': 'To symulacja, a nie zmierzony wynik.',
  Clear: 'Wyczyść',
  'Who are you?': 'Kim jesteś?',
  'AI engineer, part-time': 'Inżynier AI, część etatu',
  'Two safety devices': 'Dwa urządzenia ochronne',
  '2021 to 2025': '2021–2025',
  'Machine learning in Sweden, electronics in India.': 'Uczenie maszynowe w Szwecji, elektronika w Indiach.',
  'KTH Royal Institute of Technology, Stockholm': 'KTH Royal Institute of Technology, Sztokholm',
  'B.Tech. Electronics and Communication': 'B.Tech. Elektronika i komunikacja',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), Indie',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Przetwarzanie sygnałów, systemy wbudowane i anteny. Organizowałem wydarzenia dla studenckiego koła IEEE.',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Pomagam przyszłym studentom z zagranicy poznać program Machine Learning na KTH.',
  'Read my KTH profile': 'Przeczytaj mój profil na KTH',
  'Agents and LLMs': 'Agenty i LLM',
  'Machine learning': 'Uczenie maszynowe',
  Engineering: 'Inżynieria',
  Languages: 'Języki',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 artykułów i rozdziałów w książkach, w ośmiu jako pierwszy autor. 190 cytowań.',
  'Raman Award, twice': 'Raman Award, dwukrotnie',
  'For research and innovation at VIT': 'Za badania i innowacje na VIT',
  'Full list on Google Scholar': 'Pełna lista w Google Scholar',
  'Your name': 'Imię i nazwisko',
  'Your email': 'Twój e-mail',
  Message: 'Wiadomość',
  'Send message': 'Wyślij wiadomość',
  'Czech koruna, averaged over 4,500 accounts.': 'Koron czeskich, średnia z 4500 kont.',
  '5 cards': '5 kart',
  'It works out which columns hold “gold” and “1996”.': 'System sam ustala, w których kolumnach są „gold” i „1996”.',
  Blocked: 'Zablokowane',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Dozwolone są tylko zapytania SELECT. To zapytanie nigdy nie dotarło do bazy danych.',
  '10% slower': '10% wolniej',
  '5% slower': '5% wolniej',
  '2% slower': '2% wolniej',
  '2% faster': '2% szybciej',
  '5% faster': '5% szybciej',
  '10% faster': '10% szybciej',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Ma wykrywać upadek z wysokości i samo uruchamiać zabezpieczenie. Zarejestrowany wzór przemysłowy.',
  'Personal project': 'Własny projekt',
  'Research intern': 'Stażysta naukowy',
  'Jun 2026 to now': 'od czerwca 2026 r.',
  'Simulation engineer in a student rocket team': 'Inżynier symulacji w studenckim zespole rakietowym',
  'Sep 2025 to Jun 2026': 'wrzesień 2025 – czerwiec 2026',
  'First-author paper': 'Artykuł jako pierwszy autor',
  'Summer intern': 'Stażysta letni',
  'Jun to Jul 2024': 'czerwiec – lipiec 2024',
  'Nov to Dec 2023': 'listopad – grudzień 2023',
  'Sep to Oct 2023': 'wrzesień – październik 2023',
  'Research assistant': 'Asystent badawczy',
  'Mar to Jun 2023': 'marzec – czerwiec 2023',
  India: 'Indie',
  Approve: 'Zezwól',
  Block: 'Zablokuj',
  'It has never seen this crash': 'Tego błędu jeszcze nie widział',
  'Paused. May it fix this?': 'Pauza. Pozwolisz to naprawić?',
  'Approve fix': 'Zatwierdź',
  Reject: 'Odrzuć',
  Fixing: 'Naprawianie',
  'First bug fixed, second one found': 'Pierwszy błąd naprawiony, znaleziono drugi',
  'Another new crash': 'Kolejny nowy błąd',
  'The script runs, and both fixes are saved': 'Skrypt działa, a obie poprawki są zapisane',
  'Break it again': 'Zepsuj jeszcze raz',
  'It remembers this one': 'Ten błąd już pamięta',
  'It remembers this one too': 'Ten też pamięta',
  'Fixed again, with no new LLM calls': 'Znów naprawione, bez nowych wywołań LLM',
  'You said no, so it stops': 'Nie ma Twojej zgody, więc się zatrzymuje',
  Sending: 'Wysyłanie',
  'Thank you, your message is on its way.': 'Dziękuję, Twoja wiadomość jest w drodze.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Nie udało się wysłać. Napisz do mnie na LinkedInie.',
  Tools: 'Narzędzia',
  Checker: 'Weryfikator',
  'Second try': 'Druga próba',
  'Several parts are off. Watch the errors grow.': 'Kilka części jest wyłączonych. Zobacz, jak przybywa błędów.',
  'No tools: the agent answers without looking anything up.':
    'Bez narzędzi: agent odpowiada, niczego nie sprawdzając w źródłach.',
  'No checker: wrong answers go straight through.': 'Bez weryfikatora: błędne odpowiedzi przechodzą prosto dalej.',
  'No second try: a caught mistake still goes out.': 'Bez drugiej próby: wykryty błąd i tak trafia do odpowiedzi.',
  'Everything is on, so most answers are right.': 'Wszystko jest włączone, więc większość odpowiedzi jest poprawna.',
  'So far in this demo': 'Dotąd w tym demo',
  'A scripted replay, not a live AI model.': 'Przygotowane odtworzenie, a nie model AI na żywo.',
  'This installs a missing part. Nothing changes until you approve.':
    'To instaluje brakujący pakiet. Nic się nie zmieni bez Twojej zgody.',
  'That call does not exist. Nothing changes until you approve.':
    'Takie wywołanie nie istnieje. Nic się nie zmieni bez Twojej zgody.',
  'How often is it right?': 'Jak często ma rację?',
  'AI model (Claude Sonnet 5.6)': 'Model AI (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Proste reguły, bez AI',
  '56 of 65, 86%': '56 z 65, 86%',
  '24 of 65, 37%': '24 z 65, 37%',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Jedna kreska to jedno pytanie testowe. Z modelem AI system odmówił też odpowiedzi na wszystkie 5 pytań, na które dane nie pozwalają odpowiedzieć. To jeden przebieg, z 24 grudnia 2026 r., więc prawdziwy wynik leży prawdopodobnie między 76% a 93%. W tym teście weryfikator nie musiał blokować żadnego zapytania.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Test porównuje rzeczywiste wyniki z oczekiwanymi. Model AI działał jako agent w tym potoku, w miejsce wywołania API na żywo, i nie widział przykładów zbyt podobnych do pytań testowych. Większość błędnych odpowiedzi zawierała właściwe fakty w innym układzie, na przykład z dodatkową kolumną. Domyślny model, Gemini, nie został oceniony.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Wynik to mAP@0.5, standardowa miara dla detektorów, uzyskana przez zwykły model YOLOv11s. Przekroje testowe obejmują trzy z czterech typów nowotworu i mogą pochodzić od pacjentów z danych treningowych. Hybrydowa architektura z artykułu, zbudowana później od nowa, wypada słabiej: 75% na przekrojach walidacyjnych. Obejmują one dwa z czterech typów raka.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'To jest Harshit. Studiuje na KTH i prowadzi badania w Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot naprawia wysypujący się kod w Pythonie, ale pyta człowieka, zanim cokolwiek zmieni.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Zadaj pytanie po angielsku, a Ask the Bank zamieni je w zapytanie do bazy danych, które możesz sprawdzić.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Ten model przewiduje, dokąd pojedzie samochód. Włącz reguły, a prognozy zostaną na drodze.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Wydawało się, że ten model zna się na tańcach. W rzeczywistości nauczył się głównie tego, jak szybka jest muzyka.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Dwa urządzenia do niebezpiecznej pracy: jedno przesyła odczyty gazu, położenia i tętna, drugie wykrywa upadek.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Tak wygląda wnętrze agenta. Wyłącz jedną część i zobacz, jak spada wynik.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Pytanie jest dzielone na kroki. Narzędzia pobierają fakty, model pisze odpowiedź, a weryfikator odsyła złe odpowiedzi do drugiej próby.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit studiuje uczenie maszynowe na KTH do czerwca 2027 roku. Wcześniej studiował elektronikę w Indiach.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit ma 16 artykułów i rozdziałów w książkach, a w ośmiu z nich jest pierwszym autorem.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Dwa przykłady: LungMate, o raku płuca, i badanie kwazikryształów w Optical Materials. Pełna lista jest w Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Tutaj możesz napisać do Harshita. Zwykle odpisuje w ciągu jednego dnia.',
  'Dark mode it is.': 'Włączam tryb ciemny.',
  'Light mode it is.': 'Włączam tryb jasny.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Weryfikator jest teraz wyłączony. Błędne odpowiedzi przechodzą, więc obserwuj wynik.',
  'The checker is on again.': 'Weryfikator jest znów włączony.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Narzędzia są teraz wyłączone. Model musi zgadywać, więc obserwuj wynik.',
  'The tools are on again.': 'Narzędzia są znów włączone.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Zabrałem mu narzędzia. Model musi teraz zgadywać, więc obserwuj wynik.',
  'The music is 10% faster now. Look at the red line.': 'Muzyka jest teraz o 10% szybsza. Spójrz na czerwoną linię.',
  'The music is 10% slower now. Look at the red line.': 'Muzyka jest teraz o 10% wolniejsza. Spójrz na czerwoną linię.',
  'With the rules, the guesses stay on the road.': 'Z regułami prognozy zostają na drodze.',
  'Without rules, some guesses leave the road.': 'Bez reguł część prognoz zjeżdża z drogi.',
  'Approved. Now it repairs the script.': 'Zatwierdzone. Teraz naprawia skrypt.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Jeszcze nie pyta o zgodę. Odczekaj kilka sekund i powiedz mi to jeszcze raz.',
  'Here is the CV.': 'Oto CV.',
  'Here is LinkedIn.': 'Oto LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Oto GitHub z kodem projektów.',
  'Here is Google Scholar, with all his papers.': 'Oto Google Scholar ze wszystkimi artykułami.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Patrz: system pisze zapytanie, a weryfikator je czyta. Wykonuje się tylko bezpieczne zapytanie.',
  'I could not find that on this page. You can ask Harshit here.':
    'Nie mogę tego znaleźć na tej stronie. Możesz tutaj zapytać Harshita.',
  'Want to know more?': 'Chcesz wiedzieć więcej?',
  'Stop the tour': 'Zakończ zwiedzanie',
  'Show me around': 'Oprowadź mnie',
  'Show me LungMate': 'Pokaż LungMate',
  'Turn the checker off': 'Wyłącz weryfikator',
  'Make the music faster': 'Przyspiesz muzykę',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Przeszukuję tę stronę i naciskam jej przyciski. Nie działa tu żaden model AI, a mój głos tworzy komputer.',
  'Ask, or say where to go': 'Zapytaj lub podaj cel',
  Go: 'Idź',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Jestem asystentem Harshita, strzałką na tej stronie. Przeszukuję ją i naciskam za Ciebie przyciski. Nie działa we mnie żaden model AI.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar jest inżynierem AI i studentem studiów magisterskich z uczenia maszynowego na KTH w Sztokholmie. Buduje agenty AI i sprawdza, gdzie zawodzą.',
  'That is a question for Harshit himself. You can write to him here.':
    'To pytanie do samego Harshita. Tutaj możesz do niego napisać.',
  'You can write to Harshit here. He usually replies within a day.':
    'Tutaj możesz napisać do Harshita. Zwykle odpisuje w ciągu jednego dnia.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit mieszka w Sztokholmie i może przeprowadzić się w dowolne miejsce w Europie.',
  'That is not on this page. You can ask Harshit himself.':
    'Tego nie ma na tej stronie. Możesz zapytać samego Harshita.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Buduje agenty, które pytają, zanim zadziałają, i sprawdza, gdzie modele zawodzą. Kod większości jego projektów jest publiczny, więc można to sprawdzić.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Zacznij od Ask the Bank. Stoi za nim prawdziwy test: 56 z 65 pytań poprawnie, wobec 24 przy prostych regułach.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit planuje ukończyć KTH w czerwcu 2027 roku. Równolegle ze studiami prowadzi badania w Karolinska Institutet.',
  'You are welcome!': 'Proszę bardzo!',
  'Hello! Ask me about Harshit, or tell me where to go.': 'Cześć! Zapytaj mnie o Harshita albo powiedz, dokąd przejść.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Cześć! Jestem asystentem Harshita. Zapytaj mnie o niego albo powiedz, dokąd przejść.',
  "Harshit's assistant": 'Asystent Harshita',
  'LLM evaluation studies': 'Badania ewaluacyjne LLM',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Udział jako płatny uczestnik, dla Google DeepMind i Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Zespół użył nagrań z drona z jednego skrzyżowania w Akwizgranie w Niemczech. Mierzono, czy trasa jest możliwa, a nie jak bliska jest prawdziwej.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Nazywa się to flow matching. Każdy punkt zaczyna w losowym miejscu, a sieć neuronowa mówi mu, w którą stronę się przesuwać, krok po kroku. W przypadku samochodów powstaje trasa.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Użyli 698 nagrań i zagnieżdżonej walidacji krzyżowej. W ramach kontroli rozciągali nagrania, a potem przywracali je do pierwotnej długości. To kosztuje tylko około 11 punktów, więc załamanie wyników wynika głównie z tempa.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Tutaj widać, jak z pytania powstaje odpowiedź i jak Harshit sprawdza, czy odpowiedzi są poprawne. Wyłącz jedną część i obserwuj wynik.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit dwukrotnie zdobył nagrodę Raman Award za badania i innowacje na VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Z zespołami na VIT Harshit złożył jedno zgłoszenie patentowe i zarejestrował jeden wzór przemysłowy, oba dotyczące urządzeń ochronnych.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit brał udział jako płatny uczestnik w badaniach ewaluacyjnych LLM dla Google DeepMind i Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Ojczyste języki Harshita to angielski i hindi. Szwedzki zna na poziomie początkującym i wciąż się uczy.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit studiuje uczenie maszynowe na KTH Royal Institute of Technology w Sztokholmie. Planuje ukończyć studia w czerwcu 2027 roku.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit studiował elektronikę i komunikację w Vellore Institute of Technology w Indiach, od 2021 do 2025 roku. Organizował też wydarzenia dla studenckiego koła IEEE.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit jest International Student Ambassador. Pomaga przyszłym studentom z zagranicy poznać program uczenia maszynowego na KTH.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Głównie Python i SQL. To narzędzia, z którymi pracuje Harshit.',
  'Ask me': 'Zapytaj mnie',
  'Skip to the content': 'Przejdź do treści',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Na tej stronie nie ma adresu e-mail, ale formularz trafia prosto do Harshita. Zwykle odpisuje w ciągu jednego dnia.',
  Working: 'Pracuje',
  Listening: 'Słucha',
  'Explain this part': 'Wyjaśnij tę część',
  Searching: 'Szuka',
  Reading: 'Czyta',
  Writing: 'Pisze',
  'best of': 'najlepszy z',
  passages: 'fragmentów',
  'Jul to Dec 2026': 'lipiec – grudzień 2026',
  'Harshit builds AI agents, then tries to break them.': 'Harshit buduje agenty AI, a potem próbuje je zepsuć.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'Demo PatchPilot na tej stronie to przygotowane odtworzenie, a nie model AI na żywo.',
  Speaking: 'Mówi',
  'Dark mode': 'Tryb ciemny',
  'Light mode': 'Tryb jasny',
  'Who is Harshit?': 'Kim jest Harshit?',
  'Why should we hire him?': 'Dlaczego warto go zatrudnić?',
  'Can I hire him?': 'Czy mogę go zatrudnić?',
  'When can he start?': 'Kiedy może zacząć?',
  'Does he need a visa?': 'Czy potrzebuje wizy?',
  'How can I contact him?': 'Jak się z nim skontaktować?',
  'Where does he work?': 'Gdzie pracuje?',
  'How much experience does he have?': 'Jakie ma doświadczenie?',
  'Which programming languages does he use?': 'Jakich języków programowania używa?',
  'Where did he study?': 'Gdzie studiował?',
  'Where does he live?': 'Gdzie mieszka?',
  'Which languages does he speak?': 'Jakimi językami mówi?',
  'What is his best project?': 'Jaki jest jego najlepszy projekt?',
  'When does he graduate?': 'Kiedy kończy studia?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Studiuję uczenie maszynowe na studiach magisterskich (M.Sc.) na KTH w Sztokholmie i jestem stażystą naukowym w Karolinska Institutet. Pracowałem jako inżynier AI na część etatu w Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'w uczeniu maszynowym lub systemach agentowych, od lata 2027 r., w dowolnym miejscu w Europie',
  'I train models, build agents, and measure where they go wrong.':
    'Trenuję modele, buduję agenty i mierzę, gdzie się mylą.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Kończę studia magisterskie z uczenia maszynowego na KTH w Sztokholmie. W Karolinska Institutet trenuję modele generatywne, które naśladują drobne ruchy naszych oczu, bo prawdziwych nagrań jest mało.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'W 2026 r. budowałem też w Massive Dynamic Sweden agenty AI, które piszą i sprawdzają polityki bezpieczeństwa, a każdą zmianę zatwierdza człowiek. W moich własnych projektach agent naprawia kod, a inny system odpowiada na pytania na podstawie bazy danych z milionem wierszy.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Wcześniej zajmowałem się obrazowaniem nowotworów w Tata Memorial Hospital oraz antenami i radarami w indyjskich agencjach badawczych zajmujących się kosmosem i obronnością. Pracowałem tam z preparatami tkankowymi i symulacjami anten.',
  'Looking for a full-time role from summer 2027': 'Szukam pracy na pełny etat od lata 2027 r.',
  'Agentic systems engineer': 'Inżynier systemów agentowych',
  'In Stockholm or anywhere in Europe.': 'W Sztokholmie lub gdziekolwiek w Europie.',
  Publications: 'Publikacji',
  '190 citations, first author on eight': '190 cytowań, w ośmiu jako pierwszy autor',
  Inventions: 'Wynalazki',
  '1 design patent registered, 1 patent filed': '1 zarejestrowany wzór przemysłowy, 1 zgłoszenie patentowe',
  Roles: 'Stanowisk',
  'Research, industry and a rocket team, in Sweden and India':
    'Badania, przemysł i zespół rakietowy, w Szwecji i Indiach',
  'Studying now': 'W trakcie studiów',
  'Aug 2025': 'sie 2025',
  done: 'ukończone',
  'Jun 2027': 'cze 2027',
  Completed: 'Zakończone',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. Elektronika i inżynieria komunikacyjna',
  'Active now': 'Obecnie aktywny',
  'What it was about, how I did it, and what came out. Newest first.':
    'Czego dotyczyła praca, jak ją wykonałem i co z niej wyszło. Od najnowszych.',
  'Next: your team?': 'Dalej: Twój zespół?',
  'Full-time from summer 2027.': 'Pełny etat od lata 2027 r.',
  'Working there now': 'Obecnie tam pracuję',
  Stockholm: 'Sztokholm',
  What: 'Zadanie',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Nasze oczy wykonują drobne ruchy, nawet gdy patrzymy w jeden punkt. Dobrych nagrań jest mało, więc brakuje danych do trenowania modeli.',
  How: 'Jak',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Trenuję w PyTorch model przestrzeni stanów metodą flow matching, na prawdziwych nagraniach z eye trackingu. Porównałem go z dwoma innymi rodzajami modeli generatywnych: dyfuzyjnym i GAN.',
  Outcome: 'Efekt',
  'In progress': 'W toku',
  'The work is still in progress, so there are no results to show yet.':
    'Praca wciąż trwa, więc nie ma jeszcze wyników do pokazania.',
  'What it was about, and how': 'Czego dotyczyła praca i jak przebiegała',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Polityki bezpieczeństwa powstawały ręcznie, krok po kroku. W małym zespole zbudowałem AI do dwóch produktów z dziedziny cyberbezpieczeństwa: O-⁠LISTIC i KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: agenty w Pythonie z LangGraph, które zadają pytania, a potem piszą, redagują i sprawdzają politykę. KIOKU, platforma szkoleniowa: AI, która składa moduły szkoleniowe i wybiera ćwiczenia najbardziej potrzebne zespołowi.',
  'cybersecurity products': 'produkty z dziedziny cyberbezpieczeństwa',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Agenty pytają, piszą, redagują i sprawdzają, a każdą zmianę zatwierdza człowiek. Funkcje KIOKU zostały włączone do produktu.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Oprogramowanie lotu trzeba przetestować, zanim poleci, ale nikt nie może wystrzelić rakiety przy każdym teście.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Pracowałem nad Freyją, symulatorem typu hardware-in-the-loop: prawdziwa elektronika współpracuje w czasie rzeczywistym z symulowanymi częściami rakiety. Pracowałem też nad testami i walidacją systemu.',
  'Real time': 'Czas rzeczywisty',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'Zespół może testować i walidować swoje wbudowane oprogramowanie lotu na ziemi.',
  'India’s defence research organisation': 'Indyjska organizacja badań obronnych',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Radar z szykiem fazowanym steruje wiązką za pomocą setek małych anten. Co się dzieje, gdy część z nich zawiedzie?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Zamodelowałem w MATLAB-ie szyk 8 × 60 z interfejsem aktualizowanym na żywo i przeanalizowałem, jak słabnie radar.',
  'antennas in the model': 'anten w modelu',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Narzędzie, które od razu pokazuje skutki, oraz analiza pomagająca zaprojektować radar odporny na usterki.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Lekarze badają jądra komórkowe w tkance, aby ocenić guz. Który model najlepiej je obrysowuje?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Porównałem U-Net z YOLOv8 na 37 preparatach tkankowych z siedmiu narządów. Za pomocą Grad-CAM i SHAP pokazałem lekarzom, na co patrzą modele.',
  'recall: how much of the nuclei U-Net found': 'recall: odsetek jąder znalezionych przez U-Net',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net rysował czystsze obrysy, z recall 0,82 i IoU 0,63 (jak dobrze pokrywają się obrysy). YOLOv8 potrzebował około 24% mniej czasu przy podobnej precyzji.',
  'India’s space agency': 'Indyjska agencja kosmiczna',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Satelity ratownicze odbierają wezwania o pomoc. Gdy te sygnały docierają na Ziemię, są bardzo słabe.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Zoptymalizowałem w Ansys HFSS symulowany szyk antenowy 16 × 16 i sterowałem jego wiązką dwiema metodami: MVDR i LCMV.',
  'antennas in the simulation': 'anten w symulacji',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Sygnał, który wyraźniej wyróżnia się z szumu: w symulacji o ponad 20% lepiej.',
  'Which TV adverts move people, and how much?': 'Które reklamy telewizyjne poruszają ludzi i jak bardzo?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Zbudowałem w Pythonie potok, który czyści dane z ankiet i analizuje sentyment odpowiedzi dotyczących ponad 200 reklam.',
  'survey answers': 'odpowiedzi z ankiet',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Jak mocno, według badanych, poruszyła ich każda reklama, na ponad dziesięciu skalach perswazji.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Obrazki pokazują, czego dotyczyła każda praca. Nie są to dane ani wyniki z tych prac.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Sześć problemów i to, co zbudowałem, aby je rozwiązać. Wybierz jeden i wypróbuj.',
  'The problem': 'Problem',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Odpowiedź jest w bazie danych, ale wydobyć ją potrafią tylko osoby znające SQL.',
  'What I built': 'Co zbudowałem',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Pytasz zwykłym angielskim. System pisze SQL dla bazy bankowej z milionem wierszy, sprawdza go i pokazuje Ci.',
  'The result': 'Rezultat',
  '56 of 65': '56 z 65',
  'test questions right. Simple rules got 24.': 'pytań testowych z poprawną odpowiedzią. Proste reguły: 24.',
  'Pick a question and watch the answer being built.': 'Wybierz pytanie i zobacz, jak powstaje odpowiedź.',
  'A script crashes, and somebody has to stop and find out why.':
    'Skrypt się wysypuje i ktoś musi przerwać pracę, żeby znaleźć przyczynę.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Agenta, który czyta błąd, pamięta każdą poprawkę, która zadziałała, a gdy trzeba, pisze nową.',
  '0 LLM calls': '0 wywołań LLM',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'przy błędzie, który już wcześniej naprawił. LLM to duży model językowy. Pokazane na jednym przykładowym skrypcie, a nic się nie zmienia bez Twojej zgody.',
  'Watch it find the bug, then press Approve fix.': 'Zobacz, jak znajduje błąd, a potem naciśnij „Zatwierdź”.',
  'This dance classifier had mostly learned the tempo': 'Ten klasyfikator tańców nauczył się głównie tempa',
  'KTH group project': 'Projekt grupowy na KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Model rozpoznaje tańce towarzyskie na podstawie dźwięku. Czy zna taniec, czy tylko tempo?',
  'What we built': 'Co zbudowaliśmy',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Test, który odtwarza tę samą muzykę trochę szybciej lub wolniej, bez zmiany wysokości dźwięku.',
  '82% to 18%': 'z 82% do 18%',
  'is how far the score falls when the music plays 10% faster.': 'tak spada wynik, gdy muzyka gra o 10% szybciej.',
  'Drag the tempo and watch the red number.': 'Przesuń suwak tempa i obserwuj czerwoną liczbę.',
  'Car paths that stay on the road': 'Trasy aut, które trzymają się drogi',
  'A model that guesses where cars go next often drives them off the road.':
    'Model, który przewiduje, dokąd pojadą samochody, często wyprowadza je poza drogę.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Model generatywny, którym w trakcie przewidywania sterują proste ograniczenia: gdzie jest droga i co potrafi samochód.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'tras mieści się w ograniczeniach drogi, prędkości i przyspieszenia. Bez nich było to 72%.',
  'Switch the rules on and watch the red paths disappear.': 'Włącz reguły i zobacz, jak znikają czerwone trasy.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'Badanie TK ma setki przekrojów i łatwo przeoczyć mały guz.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Program na komputer, który zaznacza guz na przekroju i podaje przybliżony rozmiar.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'wynik detekcji na przekrojach testowych. Część pacjentów ze zbioru testowego może być też w danych treningowych. Z projektu powstał mój artykuł jako pierwszego autora na IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Zbudowany na 6789 opisanych przekrojach. Rozmiar jest przybliżony i nie jest pomiarem medycznym.',
  'Where would you look for the tumour? Click on the scan.': 'Gdzie Twoim zdaniem jest guz? Kliknij na obrazie.',
  'You first, then the model.': 'Najpierw Ty, potem model.',
  Type: 'Typ',
  'How sure it is': 'Pewność modelu',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Prawdziwe obrazy z publicznego zbioru, z odpowiedziami wersji hybrydowej. Część z nich model mógł widzieć podczas treningu. To nie jest narzędzie medyczne.',
  'Team project at VIT': 'Projekt zespołowy na VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Gdy ktoś ulegnie wypadkowi, będąc sam w niebezpiecznym miejscu, pomoc może nadejść za późno.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Czujnik ubieralny, który przesyła odczyty gazu, położenia i tętna, oraz projekt urządzenia, które wykrywa upadek i reaguje.',
  '1 patent filed': '1 zgłoszenie patentowe',
  'and one design patent registered, with teams at VIT.':
    'i jeden zarejestrowany wzór przemysłowy, w zespołach na VIT.',
  'Switch between the two devices.': 'Przełączaj między dwoma urządzeniami.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Prosty rysunek pomysłu. Więcej o obu urządzeniach jest w sekcji Badania.',
  'Next project:': 'Następny projekt:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Wybierz umiejętność i zobacz, gdzie jej użyłem. Każdy mały znacznik to jedno miejsce.',
  'Human approval': 'Zgoda człowieka',
  'Vector search': 'Wyszukiwanie wektorowe',
  Evaluation: 'Ewaluacja',
  'State-space models': 'Modele przestrzeni stanów',
  Diffusion: 'Modele dyfuzyjne',
  Transformers: 'Transformery',
  'Embedded systems': 'Systemy wbudowane',
  'Signal processing': 'Przetwarzanie sygnałów',
  'Used here': 'Użyte tutaj',
  English: 'Angielski',
  Native: 'Ojczysty',
  Swedish: 'Szwedzki',
  'Beginner, learning now': 'Początkujący, wciąż się uczę',
  citations: 'cytowań',
  'Co-author': 'Współautor',
  'First author': 'Pierwszy autor',
  'Design patent registered': 'Zarejestrowany wzór przemysłowy',
  'Fall protection device': 'Urządzenie chroniące przed upadkiem',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Skrzynka pod każdym balkonem. Kamera wykrywa spadającą osobę, a skrzynka niżej wystrzeliwuje mocną siatkę. Pracowałem nad modelem, który widzi upadek.',
  'Design number': 'Numer wzoru',
  Registered: 'Zarejestrowano',
  '28 October 2024': '28 października 2024',
  Office: 'Urząd',
  'The Patent Office, India': 'Urząd Patentowy Indii',
  'See the certificate': 'Zobacz świadectwo',
  'Patent filed': 'Zgłoszenie patentowe',
  'Safety helmet and wearable': 'Kask ochronny z czujnikiem ubieralnym',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Mierzy gaz, położenie i tętno w niebezpiecznych miejscach pracy i przesyła odczyty przez radio dalekiego zasięgu.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Szukasz kogoś od uczenia maszynowego lub systemów agentowych na 2027 rok? Napisz do mnie.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Uczenie maszynowe, systemy agentowe, badania stosowane: opisz mi stanowisko. Zwykle odpisuję w ciągu jednego dnia.',
  'The model reads the scan.': 'Model analizuje obraz.',
  'The model marks another area.': 'Model zaznacza inny obszar.',
  Adenocarcinoma: 'Gruczolakorak',
  'Small cell carcinoma': 'Rak drobnokomórkowy',
  'Large cell carcinoma': 'Rak wielkokomórkowy',
  'Squamous cell carcinoma': 'Rak płaskonabłonkowy',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Tak, bardzo proszę! Harshit szuka pracy na pełny etat od lata 2027 roku, w uczeniu maszynowym lub systemach agentowych. Tutaj możesz do niego napisać.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit szuka pracy na pełny etat od lata 2027 roku, w uczeniu maszynowym lub systemach agentowych, w Sztokholmie lub gdziekolwiek w Europie.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit jest stażystą naukowym w Karolinska Institutet w Sztokholmie. Do grudnia 2026 roku był też inżynierem AI na część etatu w Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit kończy studia magisterskie w czerwcu 2027 roku. Od czerwca 2026 roku jest stażystą naukowym w Karolinska, od lipca do grudnia 2026 roku był inżynierem AI na część etatu, a wcześniej odbył trzy krótkie staże.',
  'What kind of job is he looking for?': 'Jakiej pracy szuka?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'W Massive Dynamic Sweden Harshit z małym zespołem zbudował AI do dwóch prawdziwych produktów z dziedziny cyberbezpieczeństwa. Zapytaj go, jak daleko zaszedł każdy z nich.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate wykrywa guzy płuc na obrazach TK. Kliknij tam, gdzie Twoim zdaniem jest guz, a potem zobacz, co zaznaczy model.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'To jego stanowiska i staże. Zielone światło oznacza, że nadal tam pracuje, a czerwone, że praca się zakończyła.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Każda linia prowadzi od umiejętności do miejsca, w którym Harshit jej użył. Wybierz jedną i zobacz.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Urządzenie chroniące przed upadkiem to wzór przemysłowy zarejestrowany w Urzędzie Patentowym Indii. Kamery wykrywają spadającą osobę i wystrzeliwana jest siatka. Harshit pracował nad modelem, który widzi upadek.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit zarejestrował jeden wzór przemysłowy i zgłosił jeden patent. Urządzenie chroniące przed upadkiem to wzór przemysłowy zarejestrowany w Urzędzie Patentowym Indii. Kamery wykrywają spadającą osobę i wystrzeliwana jest siatka. Harshit pracował nad modelem, który widzi upadek.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Przy budowie agentów Harshit używa LangGraph, tool calling, RAG z wyszukiwaniem hybrydowym, text-to-SQL, guardrails i ewaluacji.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'W uczeniu maszynowym Harshit używa PyTorch, flow matching, modeli przestrzeni stanów, modeli dyfuzyjnych, transformerów, widzenia komputerowego, Grad-CAM i SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Do zadań inżynierskich Harshit używa takich narzędzi jak Python, SQL, FastAPI, PostgreSQL, Docker, MLflow i MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit trenuje modele, buduje agenty i mierzy, gdzie się mylą.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit kończy studia magisterskie z uczenia maszynowego na KTH w Sztokholmie. W Karolinska Institutet trenuje modele generatywne, które naśladują drobne ruchy naszych oczu, bo prawdziwych nagrań jest mało.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'W 2026 roku Harshit budował też w Massive Dynamic Sweden agenty AI, które piszą i sprawdzają polityki bezpieczeństwa, a każdą zmianę zatwierdza człowiek. W jego własnych projektach agent naprawia kod, a inny system odpowiada na pytania na podstawie bazy danych z milionem wierszy.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Wcześniej Harshit zajmował się obrazowaniem nowotworów w Tata Memorial Hospital oraz antenami i radarami w indyjskich agencjach badawczych zajmujących się kosmosem i obronnością. Pracował tam z preparatami tkankowymi i symulacjami anten.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit ma 16 artykułów i rozdziałów w książkach, a w ośmiu z nich jest pierwszym autorem. Cytowano je 190 razy.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit zajmował siedem stanowisk w badaniach, przemyśle i studenckim zespole rakietowym, w Szwecji i Indiach.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Kask ochronny z czujnikiem ubieralnym jest objęty zgłoszeniem patentowym. Mierzy gaz, położenie i tętno w niebezpiecznych miejscach pracy i przesyła odczyty przez radio dalekiego zasięgu.',
  '43,808.94': '43 808,94',
  'You and the model agree.': 'Ty i model jesteście zgodni.',
  'The model marks this area.': 'Model zaznacza ten obszar.',
  Gas: 'Gaz',
  Location: 'Położenie',
  Pulse: 'Tętno',
  'The camera on the 4th floor sees somebody fall.': 'Kamera na piętrze 4 widzi, że ktoś spada.',
  'A signal runs down to the 2nd floor.': 'Sygnał biegnie w dół na piętro 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Tam skrzynka wysuwa dwa teleskopowe drążki i rozkłada siatkę.',
  'The net catches the person.': 'Siatka łapie człowieka.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Odpowiadają na pytania na podstawie Twoich danych, przygotowują dokumenty i naprawiają kod. Nic się nie zmienia, dopóki człowiek tego nie zatwierdzi.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Jego agenty odpowiadają na pytania na podstawie danych, przygotowują dokumenty i naprawiają kod. Nic się nie zmienia, dopóki człowiek tego nie zatwierdzi.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'To widok z kamery w skrzynce. Model sprawdza każdy obraz, ignoruje ptaka, znajduje człowieka i stwierdza, że to upadek. Wtedy rozkłada się siatka. Harshit pracował nad tym modelem.',
  'What the camera sees': 'Co widzi kamera',
  'Look at the whole picture once': 'Spójrz raz na cały obraz',
  'Find the person, ignore the bird': 'Znajdź człowieka, zignoruj ptaka',
  'It is a fall: open the net': 'To upadek: rozłóż siatkę',
  'A simulation. The design uses a YOLO model.': 'To symulacja. Projekt wykorzystuje model YOLO.',
  'Finding this weak spot was the goal.': 'Celem było właśnie znalezienie tego słabego punktu.',
  '5,000+': '5 000+',
  0.82: '0,82',
  '99.9%': '99,9%',
  Citations: 'Cytowania',
  'Papers and chapters': 'Artykuły i rozdziały',
  'h-index': 'Indeks h',
  'i10-index': 'Indeks i10',
  'Every dot is one citation: another paper that refers to my work.':
    'Każda kropka to jedno cytowanie: inny artykuł, który odwołuje się do mojej pracy.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Każde koło to artykuł albo rozdział książki. Im większe, tym częściej cytowane.',
  'I am the first author of these eight.': 'Jestem pierwszym autorem tych ośmiu.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Sześć artykułów ma co najmniej po sześć cytowań. To daje indeks h równy 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Pięć artykułów ma co najmniej po dziesięć cytowań. To daje indeks i10 równy 5.',
  'By topic': 'Według tematu',
  'By year': 'Według roku',
  'Medical imaging': 'Obrazowanie medyczne',
  'Internet of Things': 'Internet rzeczy',
  'Materials and electronics': 'Materiały i elektronika',
  'Book chapter': 'Rozdział książki',
  Preprint: 'Preprint',
  'Show all 17': 'Pokaż wszystkie 17',
  'Show fewer': 'Pokaż mniej',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Każda kropka to jedno cytowanie. Indeks h Harshita wynosi 6: sześć artykułów ma co najmniej po sześć cytowań. Jego indeks i10 wynosi 5.',
  'Done. The page speaks your language now.': 'Gotowe. Strona mówi teraz w Twoim języku.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit studiuje na KTH od sierpnia 2025 roku. Wcześniej, w latach 2021–2025, studiował na VIT w Indiach.',
};

export const drawnWords = {
  question: 'Pytania',
  plan: 'Plan',
  search: 'Szukanie',
  code: 'Kod',
  data: 'Dane',
  model: 'Model',
  check: 'Weryfikacja',
  answer: 'Odpowiedzi',
  board: 'Wynik symulowany',
  retry: 'Druga próba',
};

export const phrases = {
  show: ['zabierz mnie do', 'przejdź do', 'pokaż mi', 'idź do', 'otwórz', 'pokaż'],
  stop: ['stop', 'zatrzymaj', 'przestań'],
};
