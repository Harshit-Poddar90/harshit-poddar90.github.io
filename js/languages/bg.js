// Bulgarian. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Език',
  'Hire me': 'Контакт',
  About: 'За мен',
  Projects: 'Проекти',
  Agents: 'Агенти',
  Experience: 'Опит',
  Education: 'Образование',
  Skills: 'Умения',
  Research: 'Изследвания',
  'I build AI agents, then try to break them.': 'Създавам AI агенти, а после се опитвам да ги счупя.',
  'Looking for a full-time role': 'Търся работа на пълен работен ден',
  'from summer 2027, anywhere in Europe': 'от лятото на 2027 г., навсякъде в Европа',
  'Machine learning engineer': 'ML инженер',
  'AI engineer': 'AI инженер',
  'LLM agents and evaluation': 'LLM агенти и оценяване',
  'Generative models': 'Генеративни модели',
  'Computer vision': 'Компютърно зрение',
  'Download CV': 'CV (на английски)',
  'About me': 'За мен',
  'Looking for': 'Търся',
  Studying: 'Следване',
  Now: 'В момента',
  Contact: 'Контакт',
  'Write to me': 'Пишете ми',
  or: 'или',
  'Repairs code': 'Поправя код',
  'English to SQL': 'От английски към SQL',
  'Car paths': 'Траектории',
  'Guesses car routes': 'Предвижда пътя',
  'Dance or tempo': 'Танц или темпо',
  'Tests a music model': 'Тества музикален модел',
  'Finds tumours': 'Открива тумори',
  'Safety devices': 'Защитни устройства',
  'Gas and falls': 'Газ и падания',
  'PatchPilot repairs crashing Python code': 'PatchPilot поправя Python код, който се срива',
  'LLM calls': 'извиквания на LLM',
  'fixes remembered': 'запомнени решения',
  'How it works': 'Как работи',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'Машина на състоянията в LangGraph, която спира преди всяка промяна. Всеки traceback се превръща във вектор и се търси в pgvector. При сходство над 0,90 запазеното решение се използва отново, без извикване на LLM. В противен случай Gemini пише пач, скриптът се изпълнява отново и решението се запазва, щом първоначалната грешка изчезне. MLflow записва всеки промпт, броя токени и времето за всяка стъпка.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Още няма sandbox и ограничение по време, затова му давайте само код, на който имате доверие. „Поправено“ означава, че първата грешка е изчезнала, а не че всички тестове минават. Тази демонстрация следва примерния скрипт в хранилището, в който нарочно са заложени два бъга.',
  'See PatchPilot on GitHub': 'Вижте PatchPilot в GitHub',
  Run: 'Пуск',
  Think: 'Мислене',
  'Ask you': 'Пита Ви',
  Fix: 'Поправка',
  'The script crashed': 'Скриптът се срина',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank отговаря на въпроси със SQL, който можете да проверите',
  'What is the average account balance?': 'Какъв е средният баланс по сметка?',
  'How many loans defaulted?': 'Колко кредита са в просрочие?',
  'How many gold cards were issued in 1996?': 'Колко златни карти са издадени през 1996 г.?',
  'Delete all the loans (DELETE FROM loan)': 'Изтрий всички кредити (DELETE FROM loan)',
  Find: 'Търсене',
  Write: 'Писане',
  Check: 'Проверка',
  '76 loans': '76 кредита',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 са приключили неизплатени, а 45 още текат, но с просрочие. Всеки отговор идва със заявката, така че всеки може да я провери.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Една точка е един ред, а кои точки светват е измислено. Първите три отговора са запазени от версията, базирана на правила. Последният показва как проверката отхвърля DELETE. Тук не работи AI модел на живо.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 и търсене с ембединги заедно избират правилните таблици. Тестът по-долу използва по-просто сравнение на текст вместо ембединги. Моделът пише SQL по пет извлечени примера. Парсер го превръща в синтактично дърво и налага точно един SELECT, списък с разрешени таблици и ограничение на броя редове. Неуспешна заявка се връща с точната си грешка за най-много две поправки.',
  'See the code and test questions': 'Вижте кода и тестовите въпроси',
  'No rules': 'Без правила',
  'With rules': 'С правила',
  'How we tested it': 'Как го тествахме',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Използвахме записи от дрон на едно кръстовище в Аахен, Германия, от набора данни inD (Bock et al., 2020). Измервахме дали една траектория е възможна, а не колко е близо до истинската. Сравнихме три начина за добавяне на правилата. Този, който се справи най-добре върху проста тестова фигура, направи предвиденото шофиране пет пъти по-насечено, така че простият тест не беше достатъчен. Правилата имат и цена: траекториите са с около 11% по-малко разнообразни и с по-малко завои.',
  'See our KTH group study': 'Вижте нашето групово проучване в KTH',
  of: 'от',
  'guesses stay on this road.': 'прогнози остават на този път.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Белите траектории остават на пътя, червените го напускат, а жълтата показва накъде отива колата. Това е рисунка с измислен трафик, а не моделът или неговите данни.',
  'The method: random dots become a shape': 'Методът: случайни точки се превръщат във фигура',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Нарича се flow matching. Всяка точка тръгва от случайно място и невронна мрежа ѝ казва накъде да се движи, малко по малко. При колите резултатът е траектория. Тук е пръстен, простата фигура, която тествахме първо.',
  'Random noise': 'Случаен шум',
  'Neural network': 'Невронна мрежа',
  'New data': 'Нови данни',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 откъса, 30 характеристики за тембъра и 20 за ритъма, random forest и SVM, вложена петкратна кръстосана валидация. Показаните резултати са macro-F1 за random forest. За контрола разтегнахме откъси и после ги върнахме обратно. Това струва само около 11 точки, така че по-голямата част от срива идва от темпото, а не от обработката.',
  'Read the study on GitHub': 'Прочетете проучването в GitHub',
  'Rhythm model': 'Ритмичен модел',
  'Timbre model': 'Тембров модел',
  'Tempo alone': 'Само темпо',
  'Tempo change': 'Промяна на темпото',
  'Original tempo': 'Оригинално темпо',
  'Pure guessing would score 12.5%.': 'Чистото налучкване би дало 12,5%.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Танцьорите следват Вашето темпо. Жълтите светлини пазят оригиналния ритъм.',
  'LungMate finds lung tumours in CT scans': 'LungMate открива тумори в белите дробове на КТ',
  'on test slices': 'върху тестови срезове',
  'on validation slices': 'върху валидационни срезове',
  'See LungMate on GitHub': 'Вижте LungMate в GitHub',
  'Two safety devices for dangerous work': 'Две защитни устройства за опасна работа',
  'Safety wearable': 'Носим сензор',
  'Fall protection': 'Защита при падане',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Предава нива на газ, местоположение и пулс от опасни обекти по радиовръзка с голям обхват. Подадена заявка за патент.',
  'See the fall detector design': 'Вижте дизайна на детектора за падане',
  'Inside an agent': 'Вътре в един агент',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Как един въпрос става отговор и как проверявам дали отговорите са верни. Изключете някоя част и следете резултата.',
  'This is a simulation, not a measured result.': 'Това е симулация, а не измерен резултат.',
  Clear: 'Изчистване',
  'Who are you?': 'Кой сте Вие?',
  'AI engineer, part-time': 'AI инженер, непълно време',
  'Two safety devices': 'Две защитни устройства',
  '2021 to 2025': '2021 – 2025 г.',
  'Machine learning in Sweden, electronics in India.': 'Машинно обучение в Швеция, електроника в Индия.',
  'M.Sc. Machine Learning': 'M.Sc. по машинно обучение',
  'KTH Royal Institute of Technology, Stockholm': 'KTH Royal Institute of Technology, Стокхолм',
  'B.Tech. Electronics and Communication': 'B.Tech. по електроника и комуникации',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), Индия',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Обработка на сигнали, вградени системи и антени. Организирах събития за студентския клон на IEEE.',
  'International Student Ambassador': 'Международен студентски посланик',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Помагам на бъдещи чуждестранни студенти да опознаят програмата по машинно обучение на KTH.',
  'Read my KTH profile': 'Вижте моя профил в KTH',
  'Agents and LLMs': 'Агенти и LLM',
  'Machine learning': 'Машинно обучение',
  Engineering: 'Инженерство',
  Languages: 'Езици',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 статии и глави от книги, първи автор на осем. Цитирани 190 пъти.',
  'Raman Award, twice': 'Награда Raman Award, два пъти',
  'For research and innovation at VIT': 'За научна дейност и иновации във VIT',
  'Full list on Google Scholar': 'Пълен списък в Google Scholar',
  'Your name': 'Вашето име',
  'Your email': 'Вашият имейл',
  Message: 'Съобщение',
  'Send message': 'Изпращане',
  'Czech koruna, averaged over 4,500 accounts.': 'Чешки крони, средно за 4500 сметки.',
  '5 cards': '5 карти',
  'It works out which columns hold “gold” and “1996”.': 'Открива кои колони съдържат „gold“ и „1996“.',
  Blocked: 'Блокирана',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Разрешени са само SELECT заявки. Тази изобщо не стигна до базата данни.',
  '10% slower': '10% по-бавно',
  '5% slower': '5% по-бавно',
  '2% slower': '2% по-бавно',
  '2% faster': '2% по-бързо',
  '5% faster': '5% по-бързо',
  '10% faster': '10% по-бързо',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Замислено е да разпознава падане от височина и само да задейства защитата. Регистриран дизайн.',
  'Personal project': 'Личен проект',
  'Research intern': 'Стажант-изследовател',
  'Jun 2026 to now': 'От юни 2026 г. досега',
  'Simulation engineer in a student rocket team': 'Инженер по симулации в студентски ракетен отбор',
  'Sep 2025 to Jun 2026': 'От септември 2025 г. до юни 2026 г.',
  'First-author paper': 'Статия като първи автор',
  'Summer intern': 'Летен стажант',
  'Jun to Jul 2024': 'Юни – юли 2024 г.',
  'Nov to Dec 2023': 'Ноември – декември 2023 г.',
  'Sep to Oct 2023': 'Септември – октомври 2023 г.',
  'Research assistant': 'Асистент-изследовател',
  'Mar to Jun 2023': 'Март – юни 2023 г.',
  India: 'Индия',
  Approve: 'Одобрете',
  Block: 'Блокирайте',
  'It has never seen this crash': 'Тази грешка му е непозната',
  'Paused. May it fix this?': 'На пауза. Може ли да поправи това?',
  'Approve fix': 'Одобрете',
  Reject: 'Отхвърлете',
  Fixing: 'Поправя се',
  'First bug fixed, second one found': 'Първият бъг е поправен, открит е втори',
  'Another new crash': 'Още един нов срив',
  'The script runs, and both fixes are saved': 'Скриптът работи и двете поправки са запазени',
  'Break it again': 'Счупете го пак',
  'It remembers this one': 'Тази я помни',
  'It remembers this one too': 'И тази я помни',
  'Fixed again, with no new LLM calls': 'Отново поправено, без нови извиквания на LLM',
  'You said no, so it stops': 'Отказахте, затова спира',
  Sending: 'Изпраща се',
  'Thank you, your message is on its way.': 'Благодаря, съобщението Ви пътува.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Изпращането не успя. Моля, пишете ми в LinkedIn.',
  Tools: 'Инструменти',
  Checker: 'Проверка',
  'Second try': 'Втори опит',
  'Several parts are off. Watch the errors grow.': 'Няколко части са изключени. Вижте как грешките растат.',
  'No tools: the agent answers without looking anything up.': 'Без инструменти: агентът отговаря, без да търси нищо.',
  'No checker: wrong answers go straight through.': 'Без проверка: грешните отговори минават направо.',
  'No second try: a caught mistake still goes out.': 'Без втори опит: и хванатата грешка излиза навън.',
  'Everything is on, so most answers are right.': 'Всичко е включено, затова повечето отговори са верни.',
  'So far in this demo': 'Досега в тази демонстрация',
  'A scripted replay, not a live AI model.': 'Предварително записан сценарий, а не AI модел на живо.',
  'This installs a missing part. Nothing changes until you approve.':
    'Това инсталира липсващ пакет. Нищо не се променя, докато не одобрите.',
  'That call does not exist. Nothing changes until you approve.':
    'Такова извикване не съществува. Нищо не се променя, докато не одобрите.',
  'How often is it right?': 'Колко често отговаря вярно?',
  'AI model (Claude Sonnet 5.6)': 'AI модел (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Прости правила, без AI',
  '56 of 65, 86%': '56 от 65, 86%',
  '24 of 65, 37%': '24 от 65, 37%',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Една чертичка е един тестов въпрос. С AI модела системата отказа да отговори и на всичките 5 въпроса, за които в данните няма отговор. Това е едно изпълнение, от 24 декември 2026 г., така че истинският резултат вероятно е между 76% и 93%. В този тест не се наложи проверката да блокира заявка.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Тестът сравнява реалните резултати с очакваните. AI моделът работи като агент в тази система вместо директно извикване на API и не виждаше примери, твърде близки до тестов въпрос. Повечето пропуски съдържаха верните факти в друга форма, например с допълнителна колона. Моделът по подразбиране, Gemini, не е оценен.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Резултатът е mAP@0.5, стандартна мярка за детектори, на обикновен модел YOLOv11s. Тестовите срезове обхващат три от четирите вида рак и може да включват пациенти от данните за обучение. Хибридният дизайн от статията, изграден отново по-късно, се справя по-слабо: 75% върху валидационни срезове. Те обхващат два от четирите вида рак.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Това е Harshit. Той учи в KTH и прави изследвания в Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot поправя Python код, който се срива, но пита човек, преди да промени нещо.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Задайте въпрос на английски и Ask the Bank ще го превърне в заявка към база данни, която можете да проверите.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Този модел предвижда накъде ще тръгне една кола. Включете правилата и прогнозите остават на пътя.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Изглеждаше, че този модел познава танците. Всъщност беше научил главно колко бърза е музиката.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Две устройства за опасна работа: едното изпраща данни за газ, местоположение и пулс, а другото разпознава падане.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Ето какво се случва вътре в един агент. Изключете някоя част и вижте как резултатът пада.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Въпросът се разделя на стъпки. Инструментите събират фактите, моделът пише отговора, а проверката връща лошите отговори за втори опит.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit учи машинно обучение в KTH до юни 2027 г. Преди това е учил електроника в Индия.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit има 16 статии и глави от книги и е първи автор на осем.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Два примера: LungMate, за рак на белия дроб, и изследване на квазикристали в Optical Materials. Пълният списък е в Google Scholar.',
  'Write to Harshit here. He usually replies within a day.': 'Пишете на Harshit тук. Обикновено отговаря до един ден.',
  'Dark mode it is.': 'Ето тъмния режим.',
  'Light mode it is.': 'Ето светлия режим.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Проверката вече е изключена. Грешните отговори минават, така че следете резултата.',
  'The checker is on again.': 'Проверката отново е включена.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Инструментите вече са изключени. Моделът трябва да гадае, така че следете резултата.',
  'The tools are on again.': 'Инструментите отново са включени.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Взех му инструментите. Сега моделът трябва да гадае, така че следете резултата.',
  'The music is 10% faster now. Look at the red line.': 'Музиката вече е с 10% по-бърза. Вижте червената линия.',
  'The music is 10% slower now. Look at the red line.': 'Музиката вече е с 10% по-бавна. Вижте червената линия.',
  'With the rules, the guesses stay on the road.': 'С правилата прогнозите остават на пътя.',
  'Without rules, some guesses leave the road.': 'Без правила някои прогнози напускат пътя.',
  'Approved. Now it repairs the script.': 'Одобрено. Сега поправя скрипта.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Още не пита. Изчакайте няколко секунди и ми кажете пак.',
  'Here is the CV.': 'Ето CV-то.',
  'Here is LinkedIn.': 'Ето LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Ето GitHub с кода на проектите.',
  'Here is Google Scholar, with all his papers.': 'Ето Google Scholar с всички статии.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Вижте: пише заявката и проверката я прочита. Изпълнява се само безопасна заявка.',
  'I could not find that on this page. You can ask Harshit here.':
    'Не намерих това на тази страница. Можете да попитате Harshit тук.',
  'Want to know more?': 'Искате ли да научите повече?',
  'Stop the tour': 'Спри обиколката',
  'Show me around': 'Разведи ме',
  'Show me LungMate': 'Покажи LungMate',
  'Turn the checker off': 'Изключи проверката',
  'Make the music faster': 'Ускори музиката',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Претърсвам тази страница и натискам бутоните ѝ. Тук не работи AI модел, а гласът ми е компютърен.',
  'Ask, or say where to go': 'Питайте или кажете накъде',
  Go: 'Напред',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Аз съм асистентът на Harshit, стрелката на тази страница. Претърсвам я и натискам бутоните вместо Вас. В мен не работи AI модел.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar е AI инженер и магистрант по машинно обучение в KTH в Стокхолм. Той създава AI агенти и тества къде се провалят.',
  'That is a question for Harshit himself. You can write to him here.':
    'Това е въпрос за самия Harshit. Можете да му пишете тук.',
  'You can write to Harshit here. He usually replies within a day.':
    'Можете да пишете на Harshit тук. Обикновено отговаря до един ден.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit живее в Стокхолм и е готов да се премести навсякъде в Европа.',
  'That is not on this page. You can ask Harshit himself.':
    'Това го няма на тази страница. Можете да попитате самия Harshit.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Той създава агенти, които питат, преди да действат, и тества къде моделите се провалят. Кодът на повечето му проекти е публичен, така че можете да проверите.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Започнете с Ask the Bank. Зад него стои истински тест: 56 от 65 верни отговора срещу 24 с прости правила.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit очаква да завърши KTH през юни 2027 г. Успоредно със следването прави изследвания в Karolinska Institutet.',
  'You are welcome!': 'Няма защо!',
  'Hello! Ask me about Harshit, or tell me where to go.':
    'Здравейте! Попитайте ме за Harshit или ми кажете накъде да отида.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Здравейте! Аз съм асистентът на Harshit. Попитайте ме за него или ми кажете накъде да отида.',
  "Harshit's assistant": 'Асистентът на Harshit',
  'LLM evaluation studies': 'Проучвания за оценяване на LLM',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Участвах като платен участник, за Google DeepMind и Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Екипът използва записи от дрон на едно кръстовище в Аахен, Германия. Измерваха дали една траектория е възможна, а не колко е близо до истинската.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Нарича се flow matching. Всяка точка тръгва от случайно място и невронна мрежа ѝ казва накъде да се движи, малко по малко. При колите резултатът е траектория.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Те използваха 698 откъса и вложена кръстосана валидация. За контрола разтегнаха откъси и после ги върнаха обратно. Това струва само около 11 точки, така че по-голямата част от срива идва от темпото.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Тук виждате как един въпрос става отговор и как Harshit проверява дали отговорите са верни. Изключете някоя част и следете резултата.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit е печелил два пъти наградата Raman Award за научна дейност и иновации във VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'С екипи във VIT Harshit е подал една заявка за патент и е регистрирал един дизайн, и двете за защитни устройства.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit е участвал като платен участник в проучвания за оценяване на LLM за Google DeepMind и Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Майчините езици на Harshit са английски и хинди. Шведският му е на начално ниво и той продължава да го учи.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit учи машинно обучение в KTH Royal Institute of Technology в Стокхолм. Очаква да се дипломира през юни 2027 г.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit е учил електроника и комуникации във Vellore Institute of Technology в Индия от 2021 до 2025 г. Организирал е и събития за студентския клон на IEEE.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit е международен студентски посланик. Помага на бъдещи чуждестранни студенти да опознаят програмата по машинно обучение на KTH.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Главно Python и SQL. Това са инструментите, с които Harshit работи.',
  'Ask me': 'Питайте ме',
  'Skip to the content': 'Към съдържанието',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'На тази страница няма имейл адрес, но формулярът стига направо до Harshit. Обикновено отговаря до един ден.',
  Working: 'Работи',
  Listening: 'Слуша',
  'Explain this part': 'Обясни тази част',
  Searching: 'Търси',
  Reading: 'Чете',
  Writing: 'Пише',
  'best of': 'най-добър от',
  passages: 'пасажа',
  'Jul to Dec 2026': 'Юли – дек. 2026 г.',
  'Harshit builds AI agents, then tries to break them.': 'Harshit създава AI агенти, а после се опитва да ги счупи.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'Демонстрацията на PatchPilot на тази страница е предварително записан сценарий, а не AI модел на живо.',
  Speaking: 'Говори',
  'Dark mode': 'Тъмен режим',
  'Light mode': 'Светъл режим',
  'Who is Harshit?': 'Кой е Harshit?',
  'Why should we hire him?': 'Защо да го наемем?',
  'Can I hire him?': 'Мога ли да го наема?',
  'When can he start?': 'Кога може да започне?',
  'Does he need a visa?': 'Трябва ли му виза?',
  'How can I contact him?': 'Как да се свържа с него?',
  'Where does he work?': 'Къде работи?',
  'How much experience does he have?': 'Колко опит има?',
  'Which programming languages does he use?': 'Какви езици за програмиране ползва?',
  'Where did he study?': 'Къде е учил?',
  'Where does he live?': 'Къде живее?',
  'Which languages does he speak?': 'Какви езици говори?',
  'What is his best project?': 'Кой е най-добрият му проект?',
  'When does he graduate?': 'Кога се дипломира?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Магистрант по машинно обучение в KTH в Стокхолм и стажант-изследовател в Karolinska Institutet. Работил съм като AI инженер на непълно работно време в Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'в областта на машинното обучение или агентните системи, от лятото на 2027 г., навсякъде в Европа',
  'I train models, build agents, and measure where they go wrong.':
    'Обучавам модели, създавам агенти и измервам къде грешат.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Завършвам магистратурата си по машинно обучение в KTH в Стокхолм. В Karolinska Institutet обучавам генеративни модели, които имитират мъничките движения на очите ни, защото истинските записи са рядкост.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'През 2026 г. създавах и AI агенти в Massive Dynamic Sweden, които изготвят и преглеждат политики за сигурност, а всяка промяна се одобрява от човек. В моите проекти един агент поправя код, а друга система отговаря на въпроси от база данни с милион реда.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Преди това работих по образна диагностика на ракови заболявания в Tata Memorial Hospital, както и по антени и радари в индийските агенции за космически и отбранителни изследвания. Там работих с тъканни препарати и симулации на антени.',
  'Looking for a full-time role from summer 2027': 'Търся работа на пълен работен ден от лятото на 2027 г.',
  'Agentic systems engineer': 'Инженер по агентни системи',
  'In Stockholm or anywhere in Europe.': 'В Стокхолм или навсякъде в Европа.',
  Publications: 'Публикации',
  '190 citations, first author on eight': '190 цитирания, първи автор на осем',
  Inventions: 'Изобретения',
  '1 design patent registered, 1 patent filed': '1 регистриран дизайн, 1 заявка за патент',
  Roles: 'Позиции',
  'Research, industry and a rocket team, in Sweden and India':
    'Изследвания, индустрия и ракетен отбор, в Швеция и Индия',
  'Studying now': 'Следване в момента',
  'Aug 2025': 'авг. 2025 г.',
  done: 'завършени',
  'Jun 2027': 'юни 2027 г.',
  Completed: 'Завършено',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. по електроника и комуникационна техника',
  'Active now': 'Активен в момента',
  'What it was about, how I did it, and what came out. Newest first.':
    'За какво беше, как го направих и какво се получи. Най-новите са първи.',
  'Next: your team?': 'Следва: Вашият екип?',
  'Full-time from summer 2027.': 'На пълен работен ден от лятото на 2027 г.',
  'Working there now': 'Работя там в момента',
  Stockholm: 'Стокхолм',
  What: 'Какво',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Очите ни правят мънички движения дори когато гледаме в една точка. Добрите записи са рядкост, затова данните не достигат за обучение на модели.',
  How: 'Как',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Обучавам модел в пространството на състоянията с flow matching в PyTorch върху реални записи от проследяване на погледа. Сравних го с два други вида генеративни модели: дифузионен и GAN.',
  Outcome: 'Резултат',
  'In progress': 'В процес',
  'The work is still in progress, so there are no results to show yet.':
    'Работата все още е в процес, затова още няма резултати за показване.',
  'What it was about, and how': 'За какво беше и как',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Политиките за сигурност се изготвяха на ръка, стъпка по стъпка. С малък екип създадох AI за два продукта за киберсигурност: O-⁠LISTIC и KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: Python агенти с LangGraph, които задават въпроси, а после изготвят, редактират и преглеждат политика. KIOKU, платформа за обучение: AI, който сглобява учебни модули и избира упражненията, от които един екип има най-голяма нужда.',
  'cybersecurity products': 'продукта за киберсигурност',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Агентите задават въпроси, изготвят, редактират и преглеждат, а всяка промяна се одобрява от човек. Функциите на KIOKU бяха внедрени в продукта.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Полетният софтуер трябва да се тества, преди да полети, но никой не може да изстрелва ракета за всеки тест.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Работих по Freyja, hardware-in-the-loop симулатор: истинска електроника работи срещу симулирани части на ракета в реално време. Работих също по тестовете и валидирането на системата.',
  'Real time': 'В реално време',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'Екипът може да тества и валидира вградения си полетен софтуер на земята.',
  'India’s defence research organisation': 'Индийската организация за отбранителни изследвания',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Радарът с фазирана антенна решетка насочва лъча си със стотици малки антени. Какво става, когато някои от тях откажат?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Моделирах решетка 8 × 60 в MATLAB с интерфейс, който се обновява на живо, и анализирах как отслабва радарът.',
  'antennas in the model': 'антени в модела',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Инструмент, който показва ефекта веднага, и анализ, който помага да се проектира радар, устойчив на откази.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Лекарите изучават клетъчните ядра в тъканта, за да преценят тумора. Кой модел ги очертава най-добре?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Сравних U-Net с YOLOv8 върху 37 тъканни препарата от седем органа. Използвах Grad-CAM и SHAP, за да покажа на лекарите в какво се вглеждат моделите.',
  'recall: how much of the nuclei U-Net found': 'recall: делът на ядрата, открити от U-Net',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net очерта по-чисти контури, с recall 0,82 и IoU 0,63 (доколко контурите се припокриват). YOLOv8 се нуждаеше от около 24% по-малко време при сходна прецизност.',
  'India’s space agency': 'Космическата агенция на Индия',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Спасителните спътници улавят сигнали за бедствие. Когато достигнат до земята, тези сигнали са много слаби.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Оптимизирах симулирана антенна решетка 16 × 16 в Ansys HFSS и насочвах лъча ѝ по два метода, MVDR и LCMV.',
  'antennas in the simulation': 'антени в симулацията',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Сигнал, който се откроява по-ясно на фона на шума: с над 20% по-добре в симулацията.',
  'Which TV adverts move people, and how much?': 'Кои телевизионни реклами вълнуват хората и колко силно?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Създадох pipeline на Python, който почиства данни от анкети и прави анализ на нагласите в отговорите за над 200 реклами.',
  'survey answers': 'отговора от анкети',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Колко силно хората са посочили, че ги е развълнувала всяка реклама, по повече от десет скали за убеждаване.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Картинките показват за какво беше всяка позиция. Те не са данни или резултати от тези позиции.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Шест проблема и какво създадох, за да ги реша. Изберете един и го изпробвайте.',
  'The problem': 'Проблемът',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Отговорът е в базата данни, но само хора, които знаят SQL, могат да го извлекат.',
  'What I built': 'Какво създадох',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Питате на обикновен английски. Системата пише SQL за банкова база данни с милион реда, проверява заявката и Ви я показва.',
  'The result': 'Резултатът',
  '56 of 65': '56 от 65',
  'test questions right. Simple rules got 24.': 'верни отговора на тестови въпроси. Простите правила постигнаха 24.',
  'Pick a question and watch the answer being built.': 'Изберете въпрос и гледайте как се изгражда отговорът.',
  'A script crashes, and somebody has to stop and find out why.':
    'Един скрипт се срива и някой трябва да спре работа и да разбере защо.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Агент, който прочита грешката, помни всяко проработило решение и пише ново, когато се наложи.',
  '0 LLM calls': '0 извиквания на LLM',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'за бъг, който вече е поправял. LLM означава голям езиков модел. Показано е върху един примерен скрипт и нищо не се променя без Вашето одобрение.',
  'Watch it find the bug, then press Approve fix.': 'Вижте как открива бъга, после натиснете „Одобрете“.',
  'This dance classifier had mostly learned the tempo': 'Този класификатор на танци беше научил основно темпото',
  'KTH group project': 'Групов проект в KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Модел разпознава спортни танци по звука. Познава ли танца, или само скоростта?',
  'What we built': 'Какво създадохме',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Тест, който пуска същата музика малко по-бързо или по-бавно, със същата височина на тона.',
  '82% to 18%': 'От 82% на 18%',
  'is how far the score falls when the music plays 10% faster.':
    'пада резултатът, когато музиката свири с 10% по-бързо.',
  'Drag the tempo and watch the red number.': 'Плъзнете темпото и следете червеното число.',
  'Car paths that stay on the road': 'Траектории на коли, които остават на пътя',
  'A model that guesses where cars go next often drives them off the road.':
    'Модел, който предвижда накъде ще тръгнат колите, често ги извежда извън пътя.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Генеративен модел, направляван от прости ограничения, докато предвижда: къде е пътят и какво може да направи една кола.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'от траекториите спазват ограниченията за пътя, скоростта и ускорението. Без тях бяха 72%.',
  'Switch the rules on and watch the red paths disappear.':
    'Включете правилата и вижте как червените траектории изчезват.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'Едно КТ изследване има стотици срезове и малък тумор лесно може да бъде пропуснат.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Настолен инструмент, който маркира тумора в срез и дава приблизителен размер.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'резултат при откриване върху тестови срезове. Някои тестови пациенти може да присъстват и в данните за обучение. Проектът се превърна в моята статия като първи автор на IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Изграден върху 6789 анотирани среза. Размерът е приблизителен, а не медицинско измерване.',
  'Where would you look for the tumour? Click on the scan.': 'Къде бихте търсили тумора? Щракнете върху изследването.',
  'You first, then the model.': 'Първо Вие, после моделът.',
  Type: 'Вид',
  'How sure it is': 'Колко е сигурен',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Истински изследвания от публична колекция, с отговорите на хибридната версия. Възможно е моделът да е виждал някои от тях при обучението. Това не е медицински инструмент.',
  'Team project at VIT': 'Екипен проект във VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Когато някой пострада, докато е сам на опасен обект, помощта може да дойде твърде късно.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Носимо устройство, което изпраща данни за газ, местоположение и пулс, и проект на устройство, което засича падане и реагира.',
  '1 patent filed': '1 заявка за патент',
  'and one design patent registered, with teams at VIT.': 'и един регистриран дизайн, с екипи във VIT.',
  'Switch between the two devices.': 'Превключете между двете устройства.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Проста рисунка на идеята. Повече за двете устройства има в раздел „Изследвания“.',
  'Next project:': 'Следващ проект:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Изберете умение, за да видите къде съм го използвал. Всеки малък знак е едно място.',
  'Human approval': 'Одобрение от човек',
  'Vector search': 'Векторно търсене',
  Evaluation: 'Оценяване',
  'State-space models': 'Модели в пространството на състоянията',
  Diffusion: 'Дифузия',
  Transformers: 'Трансформъри',
  'Embedded systems': 'Вградени системи',
  'Signal processing': 'Обработка на сигнали',
  'Used here': 'Използвано тук',
  English: 'Английски',
  Native: 'Майчин',
  Hindi: 'Хинди',
  Swedish: 'Шведски',
  'Beginner, learning now': 'Начинаещ, уча го сега',
  citations: 'цитирания',
  'Co-author': 'Съавтор',
  'First author': 'Първи автор',
  'Design patent registered': 'Регистриран дизайн',
  'Fall protection device': 'Устройство за защита при падане',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Кутия под всеки балкон. Камера забелязва падащ човек, а кутия по-надолу изстрелва здрава мрежа. Работих по модела, който вижда падането.',
  'Design number': 'Номер на дизайна',
  Registered: 'Регистриран',
  '28 October 2024': '28 октомври 2024 г.',
  Office: 'Ведомство',
  'The Patent Office, India': 'Патентното ведомство на Индия',
  'See the certificate': 'Вижте сертификата',
  'Patent filed': 'Заявен патент',
  'Safety helmet and wearable': 'Защитна каска и носимо устройство',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Измерва газове, местоположение и пулс на опасни работни места и изпраща данните по радиовръзка с голям обхват.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Търсите хора за машинно обучение или агентни системи през 2027 г.? Пишете ми.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Машинно обучение, агентни системи, приложни изследвания: разкажете ми за позицията. Обикновено отговарям до един ден.',
  'The model reads the scan.': 'Моделът разчита изследването.',
  'The model marks another area.': 'Моделът маркира друга област.',
  Adenocarcinoma: 'Аденокарцином',
  'Small cell carcinoma': 'Дребноклетъчен карцином',
  'Large cell carcinoma': 'Едроклетъчен карцином',
  'Squamous cell carcinoma': 'Плоскоклетъчен карцином',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Да, разбира се! Harshit търси работа на пълен работен ден в областта на машинното обучение или агентните системи от лятото на 2027 г. Можете да му пишете тук.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit търси работа на пълен работен ден в областта на машинното обучение или агентните системи от лятото на 2027 г., в Стокхолм или навсякъде в Европа.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit е стажант-изследовател в Karolinska Institutet в Стокхолм. До декември 2026 г. беше и AI инженер на непълно работно време в Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit завършва магистратурата си през юни 2027 г. Стажант-изследовател е в Karolinska от юни 2026 г., беше AI инженер на непълно работно време от юли до декември 2026 г., а преди това имаше три кратки стажа.',
  'What kind of job is he looking for?': 'Каква работа търси?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'В Massive Dynamic Sweden Harshit и малък екип създадоха AI за два истински продукта за киберсигурност. Попитайте го докъде е стигнал всеки от тях.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate открива тумори в белите дробове на КТ изследвания. Щракнете там, където бихте погледнали, после вижте какво маркира моделът.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Това са неговите работни позиции и стажове. Зелената светлина означава, че все още работи там, а червената – че позицията е приключила.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Всяка линия води от умение до мястото, където Harshit го е използвал. Изберете едно и вижте.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Устройството за защита при падане е дизайн, регистриран в Патентното ведомство на Индия. Камерите забелязват падащ човек и се изстрелва мрежа. Harshit работи по модела, който вижда падането.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit е регистрирал един дизайн и е подал заявка за един патент. Устройството за защита при падане е дизайн, регистриран в Патентното ведомство на Индия. Камерите забелязват падащ човек и се изстрелва мрежа. Harshit работи по модела, който вижда падането.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'За агенти Harshit използва LangGraph, tool calling, RAG с хибридно търсене, text-to-SQL, guardrails и оценяване.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'За машинно обучение Harshit използва PyTorch, flow matching, модели в пространството на състоянията, дифузия, трансформъри, компютърно зрение, Grad-CAM и SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'За софтуерна разработка Harshit използва Python, SQL, FastAPI, PostgreSQL, Docker, MLflow и MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit обучава модели, създава агенти и измерва къде грешат.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit завършва магистратурата си по машинно обучение в KTH в Стокхолм. В Karolinska Institutet обучава генеративни модели, които имитират мъничките движения на очите ни, защото истинските записи са рядкост.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'През 2026 г. Harshit създаваше и AI агенти в Massive Dynamic Sweden, които изготвят и преглеждат политики за сигурност, а всяка промяна се одобрява от човек. В неговите проекти един агент поправя код, а друга система отговаря на въпроси от база данни с милион реда.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Преди това Harshit работи по образна диагностика на ракови заболявания в Tata Memorial Hospital, както и по антени и радари в индийските агенции за космически и отбранителни изследвания. Там работи с тъканни препарати и симулации на антени.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit има 16 статии и глави от книги и е първи автор на осем. Те са цитирани 190 пъти.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit е заемал седем позиции в изследванията, индустрията и студентски ракетен отбор, в Швеция и Индия.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'За защитната каска с носимото устройство е подадена заявка за патент. То измерва газове, местоположение и пулс на опасни работни места и изпраща данните по радиовръзка с голям обхват.',
  '43,808.94': '43 808,94',
  'You and the model agree.': 'Вие и моделът сте на едно мнение.',
  'The model marks this area.': 'Моделът маркира тази област.',
  Gas: 'Газ',
  Location: 'Местоположение',
  Pulse: 'Пулс',
  'The camera on the 4th floor sees somebody fall.': 'Камерата на етаж 4 вижда, че някой пада.',
  'A signal runs down to the 2nd floor.': 'Сигналът стига до етаж 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Там кутията изважда два телескопични пръта и отваря мрежа.',
  'The net catches the person.': 'Мрежата улавя човека.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Те отговарят на въпроси въз основа на Вашите данни, изготвят документи и поправят код. Нищо не се променя, докато човек не одобри.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Неговите агенти отговарят на въпроси въз основа на данни, изготвят документи и поправят код. Нищо не се променя, докато човек не одобри.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Ето какво вижда камерата в кутията. Моделът преглежда всеки кадър, не обръща внимание на птицата, открива човека и преценява, че това е падане. Тогава мрежата се отваря. Harshit работи по този модел.',
  'What the camera sees': 'Какво вижда камерата',
  'Look at the whole picture once': 'Погледни веднъж целия кадър',
  'Find the person, ignore the bird': 'Намери човека, пренебрегни птицата',
  'It is a fall: open the net': 'Това е падане: отвори мрежата',
  'A simulation. The design uses a YOLO model.': 'Това е симулация. По проекта устройството използва YOLO модел.',
  'Finding this weak spot was the goal.': 'Целта беше да открием точно това слабо място.',
  '5,000+': '5 000+',
  0.82: '0,82',
  '99.9%': '99,9%',
  Citations: 'Цитирания',
  'Papers and chapters': 'Статии и глави',
  'h-index': 'h-индекс',
  'i10-index': 'i10-индекс',
  'Every dot is one citation: another paper that refers to my work.':
    'Всяка точка е едно цитиране: друга статия, която се позовава на моята работа.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Всеки кръг е статия или глава от книга. Колкото е по-голям, толкова повече е цитирана.',
  'I am the first author of these eight.': 'Първи автор съм на тези осем.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Шест статии имат поне по шест цитирания. Това прави h-индекс 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Пет статии имат поне по десет цитирания. Това прави i10-индекс 5.',
  'By topic': 'По тема',
  'By year': 'По година',
  'Medical imaging': 'Медицински изображения',
  'Internet of Things': 'Интернет на нещата',
  'Materials and electronics': 'Материали и електроника',
  'Book chapter': 'Глава от книга',
  Preprint: 'Препринт',
  'Show all 17': 'Покажи всичките 17',
  'Show fewer': 'Покажи по-малко',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Всяка точка е едно цитиране. h-индексът на Harshit е 6: шест статии имат поне по шест цитирания. Неговият i10-индекс е 5.',
  'Done. The page speaks your language now.': 'Готово. Страницата вече говори Вашия език.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit учи в KTH от август 2025 г. Преди това е учил във VIT в Индия, от 2021 до 2025 г.',
};

export const drawnWords = {
  question: 'Въпроси',
  plan: 'План',
  search: 'Търсене',
  code: 'Код',
  data: 'Данни',
  model: 'Модел',
  check: 'Проверка',
  answer: 'Отговори',
  board: 'Симулиран резултат',
  retry: 'Нов опит',
};

export const phrases = {
  show: ['заведи ме до', 'покажи ми', 'отиди на', 'отиди до', 'покажи', 'отвори', 'къде е'],
  stop: ['спри', 'стоп', 'прекрати'],
};
