// Latvian. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Valoda',
  'Hire me': 'Sazināties',
  About: 'Par mani',
  Projects: 'Projekti',
  Agents: 'Aģenti',
  Experience: 'Pieredze',
  Education: 'Izglītība',
  Skills: 'Prasmes',
  Research: 'Pētījumi',
  'I build AI agents, then try to break them.': 'Veidoju MI aģentus un tad mēģinu tos salauzt.',
  'Looking for a full-time role': 'Meklēju pilna laika darbu',
  'from summer 2027, anywhere in Europe': 'no 2027. gada vasaras jebkur Eiropā',
  'Machine learning engineer': 'Mašīnmācīšanās inženieris',
  'AI engineer': 'MI inženieris',
  'LLM agents and evaluation': 'LLM aģenti un novērtēšana',
  'Generative models': 'Ģeneratīvie modeļi',
  'Computer vision': 'Datorredze',
  'Download CV': 'Lejupielādēt CV',
  'About me': 'Par mani',
  'Looking for': 'Meklēju',
  Studying: 'Studijas',
  Now: 'Šobrīd',
  Contact: 'Kontakti',
  'Write to me': 'Rakstiet man',
  or: 'vai',
  'Repairs code': 'Labo kodu',
  'English to SQL': 'No angļu uz SQL',
  'Car paths': 'Auto ceļi',
  'Guesses car routes': 'Prognozē braukšanu',
  'Dance or tempo': 'Deja vai temps',
  'Tests a music model': 'Pārbauda mūzikas modeli',
  'Finds tumours': 'Atrod audzējus',
  'Safety devices': 'Drošības ierīces',
  'Gas and falls': 'Gāze un kritieni',
  'PatchPilot repairs crashing Python code': 'PatchPilot salabo Python kodu, kas avarē',
  'LLM calls': 'LLM izsaukumi',
  'fixes remembered': 'atcerēti labojumi',
  'How it works': 'Kā tas darbojas',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'LangGraph stāvokļu mašīna, kas apstājas pirms katras izmaiņas. Katram traceback tiek izveidota iegultne, ko meklē pgvector. Ja līdzība pārsniedz 0,90, izmanto saglabāto labojumu un LLM netiek izsaukts. Citādi Gemini uzraksta ielāpu, skriptu palaiž vēlreiz, un labojumu saglabā, kad sākotnējā kļūda ir novērsta. MLflow reģistrē katru uzvedni, tokenu skaitu un soļa ilgumu.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Tam vēl nav ne smilškastes, ne laika ierobežojuma, tāpēc dodiet tam tikai kodu, kuram uzticaties. „Salabots” nozīmē, ka pirmā kļūda ir novērsta, nevis ka visi testi ir izieti. Šī demonstrācija seko repozitorija parauga skriptam, kurā tīši ieliktas divas kļūdas.',
  'See PatchPilot on GitHub': 'Skatīt PatchPilot vietnē GitHub',
  Run: 'Palaist',
  Think: 'Domāt',
  'Ask you': 'Jautāt',
  Fix: 'Labot',
  'The script crashed': 'Skripts avarēja',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank atbild uz jautājumiem ar SQL, ko varat pārbaudīt',
  'What is the average account balance?': 'Kāds ir vidējais konta atlikums?',
  'How many loans defaulted?': 'Cik aizdevumu netika atmaksāti?',
  'How many gold cards were issued in 1996?': 'Cik zelta karšu izsniedza 1996. gadā?',
  'Delete all the loans (DELETE FROM loan)': 'Dzēst visus aizdevumus (DELETE FROM loan)',
  Find: 'Atrast',
  Write: 'Rakstīt',
  Check: 'Pārbaudīt',
  '76 loans': '76 aizdevumi',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 beidzās neatmaksāts, un 45 vēl turpinās, bet ir parādā. Katrai atbildei ir pievienots vaicājums, lai to varētu pārbaudīt ikviens.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Viens punkts apzīmē vienu rindu, un tas, kuri punkti iedegas, ir izdomāts. Pirmās trīs atbildes ir saglabātas no versijas, kas balstīta uz noteikumiem. Pēdējā parāda, kā pārbaudītājs noraida DELETE. Šeit nedarbojas neviens MI modelis.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 un iegultņu meklēšana kopā izvēlas pareizās tabulas. Tālāk redzamajā testā iegultņu vietā izmantota vienkāršāka teksta salīdzināšana. Modelis raksta SQL, balstoties uz pieciem atlasītiem piemēriem. Parsētājs to pārvērš sintakses kokā un pieprasa tieši vienu SELECT, atļauto sarakstu un rindu skaita limitu. Neizdevies vaicājums tiek nosūtīts atpakaļ ar precīzu kļūdas ziņojumu, un to var labot ne vairāk kā divas reizes.',
  'See the code and test questions': 'Skatīt kodu un testa jautājumus',
  'No rules': 'Bez noteikumiem',
  'With rules': 'Ar noteikumiem',
  'How we tested it': 'Kā to testējām',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Izmantojām ar dronu filmētus ierakstus no viena krustojuma Vācijas pilsētā Aachen, kas ņemti no inD datu kopas (Bock et al., 2020). Mērījām, vai ceļš ir iespējams, nevis cik tuvu tas ir īstajam. Salīdzinājām trīs veidus, kā pievienot noteikumus. Tas, kurš vislabāk darbojās ar vienkāršu testa formu, padarīja prognozēto braukšanu piecas reizes raustītāku, tātad ar vienkāršo testu nepietika. Noteikumiem ir arī sava cena: ceļi ir par aptuveni 11 % mazāk dažādi, ar mazāk pagriezieniem.',
  'See our KTH group study': 'Skatīt mūsu KTH grupas pētījumu',
  of: 'no',
  'guesses stay on this road.': 'prognozēm paliek uz šī ceļa.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Baltās paliek uz ceļa, sarkanās to pamet, dzeltenā rāda, kur auto brauc. Šis ir zīmējums ar izdomātu satiksmi, nevis modelis vai tā dati.',
  'The method: random dots become a shape': 'Metode: nejauši punkti kļūst par formu',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'To sauc par flow matching. Katrs punkts sākas nejaušā vietā, un neironu tīkls tam pa mazam solītim norāda, kurp virzīties. Auto gadījumā rezultāts ir ceļš. Šeit tas ir gredzens — vienkāršā forma, ko testējām vispirms.',
  'Random noise': 'Nejaušs troksnis',
  'Neural network': 'Neironu tīkls',
  'New data': 'Jauni dati',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 fragmenti, 30 tembra un 20 ritma pazīmes, gadījuma mežs un SVM, ligzdota piecu daļu šķērsvalidācija. Parādītie rezultāti ir gadījuma meža macro-F1. Kontrolei fragmentus izstiepām un pēc tam atkal saspiedām atpakaļ. Tas maksā tikai aptuveni 11 punktus, tātad kritumu galvenokārt rada temps, nevis apstrāde.',
  'Read the study on GitHub': 'Lasīt pētījumu vietnē GitHub',
  'Rhythm model': 'Ritma modelis',
  'Timbre model': 'Tembra modelis',
  'Tempo alone': 'Tikai temps',
  'Tempo change': 'Tempa maiņa',
  'Original tempo': 'Sākotnējais temps',
  'Pure guessing would score 12.5%.': 'Tīra minēšana dotu 12,5 %.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Dejotāji seko jūsu tempam. Dzeltenās gaismas saglabā sākotnējo ritmu.',
  'LungMate finds lung tumours in CT scans': 'LungMate atrod plaušu audzējus DT attēlos',
  'on test slices': 'testa šķēlumos',
  'on validation slices': 'validācijas šķēlumos',
  'See LungMate on GitHub': 'Skatīt LungMate vietnē GitHub',
  'Two safety devices for dangerous work': 'Divas drošības ierīces bīstamiem darbiem',
  'Safety wearable': 'Valkājama ierīce',
  'Fall protection': 'Aizsardzība kritienā',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Tā no bīstamām vietām pa tālas darbības radiosakariem pārraida gāzu līmeni, atrašanās vietu un pulsu. Iesniegts patenta pieteikums.',
  'See the fall detector design': 'Skatīt kritiena detektora dizainu',
  'Inside an agent': 'Aģenta iekšienē',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Kā jautājums kļūst par atbildi un kā es pārbaudu, vai atbildes ir pareizas. Izslēdziet kādu daļu un vērojiet rezultātu.',
  'This is a simulation, not a measured result.': 'Šī ir simulācija, nevis izmērīts rezultāts.',
  Clear: 'Notīrīt',
  'Who are you?': 'Kas jūs esat?',
  'AI engineer, part-time': 'MI inženieris, nepilna laika',
  'Two safety devices': 'Divas drošības ierīces',
  '2021 to 2025': '2021.–2025. gads',
  'Machine learning in Sweden, electronics in India.': 'Mašīnmācīšanās Zviedrijā, elektronika Indijā.',
  'M.Sc. Machine Learning': 'M.Sc. mašīnmācīšanās',
  'KTH Royal Institute of Technology, Stockholm': 'KTH Karaliskais tehnoloģiju institūts, Stokholma',
  'B.Tech. Electronics and Communication': 'B.Tech. elektronikā un sakaros',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), Indija',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Signālu apstrāde, iegultās sistēmas un antenas. Organizēju pasākumus IEEE studentu nodaļai.',
  'International Student Ambassador': 'Starptautisko studentu vēstnieks',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Palīdzu topošajiem ārvalstu studentiem iepazīt KTH mašīnmācīšanās programmu.',
  'Read my KTH profile': 'Lasīt manu KTH profilu',
  'Agents and LLMs': 'Aģenti un LLM',
  'Machine learning': 'Mašīnmācīšanās',
  Engineering: 'Inženierija',
  Languages: 'Valodas',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 raksti un grāmatu nodaļas, astoņos esmu pirmais autors. Citēti 190 reizes.',
  'Raman Award, twice': 'Raman Award, divreiz',
  'For research and innovation at VIT': 'Par pētniecību un inovāciju universitātē VIT',
  'Full list on Google Scholar': 'Pilns saraksts vietnē Google Scholar',
  'Your name': 'Jūsu vārds',
  'Your email': 'Jūsu e-pasts',
  Message: 'Ziņa',
  'Send message': 'Nosūtīt ziņu',
  'Czech koruna, averaged over 4,500 accounts.': 'Čehijas kronas, vidēji 4500 kontos.',
  '5 cards': '5 kartes',
  'It works out which columns hold “gold” and “1996”.': 'Tas noskaidro, kurās kolonnās ir „gold” un „1996”.',
  Blocked: 'Bloķēts',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Atļauti tikai SELECT vaicājumi. Šis datubāzi tā arī nesasniedza.',
  '10% slower': '10 % lēnāk',
  '5% slower': '5 % lēnāk',
  '2% slower': '2 % lēnāk',
  '2% faster': '2 % ātrāk',
  '5% faster': '5 % ātrāk',
  '10% faster': '10 % ātrāk',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Tā ir izstrādāta, lai konstatētu kritienu no augstuma un pati iedarbinātu aizsardzību. Reģistrēts dizainparaugs.',
  'Personal project': 'Personīgs projekts',
  'Research intern': 'Pētniecības praktikants',
  'Jun 2026 to now': '2026. gada jūnijs – šobrīd',
  'Simulation engineer in a student rocket team': 'Simulāciju inženieris studentu raķešu komandā',
  'Sep 2025 to Jun 2026': '2025. gada septembris – 2026. gada jūnijs',
  'First-author paper': 'Pirmā autora publikācija',
  'Summer intern': 'Vasaras praktikants',
  'Jun to Jul 2024': '2024. gada jūnijs – jūlijs',
  'Nov to Dec 2023': '2023. gada novembris – decembris',
  'Sep to Oct 2023': '2023. gada septembris – oktobris',
  'Research assistant': 'Pētnieka asistents',
  'Mar to Jun 2023': '2023. gada marts – jūnijs',
  India: 'Indija',
  Approve: 'Atļaut',
  Block: 'Bloķēt',
  'It has never seen this crash': 'Šāda kļūme vēl nav redzēta',
  'Paused. May it fix this?': 'Pauze. Vai drīkst to labot?',
  'Approve fix': 'Atļaut',
  Reject: 'Noraidīt',
  Fixing: 'Labo',
  'First bug fixed, second one found': 'Pirmā kļūda novērsta, atrasta otra',
  'Another new crash': 'Vēl viena jauna kļūme',
  'The script runs, and both fixes are saved': 'Skripts darbojas, un abi labojumi ir saglabāti',
  'Break it again': 'Salauzt vēlreiz',
  'It remembers this one': 'Šī kļūme ir atmiņā',
  'It remembers this one too': 'Arī šī ir atmiņā',
  'Fixed again, with no new LLM calls': 'Atkal salabots, bez jauniem LLM izsaukumiem',
  'You said no, so it stops': 'Jūs atteicāt, tāpēc darbs apturēts',
  Sending: 'Sūta',
  'Thank you, your message is on its way.': 'Paldies, jūsu ziņa ir ceļā.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Ziņu neizdevās nosūtīt. Lūdzu, rakstiet man LinkedIn.',
  Tools: 'Rīki',
  Checker: 'Pārbaudītājs',
  'Second try': 'Otrs mēģinājums',
  'Several parts are off. Watch the errors grow.': 'Vairākas daļas ir izslēgtas. Vērojiet, kā pieaug kļūdas.',
  'No tools: the agent answers without looking anything up.': 'Bez rīkiem: aģents atbild, neko nepārbaudot avotos.',
  'No checker: wrong answers go straight through.': 'Bez pārbaudītāja: nepareizas atbildes iziet cauri.',
  'No second try: a caught mistake still goes out.': 'Bez otra mēģinājuma: arī pamanīta kļūda nonāk atbildē.',
  'Everything is on, so most answers are right.': 'Viss ir ieslēgts, tāpēc lielākā daļa atbilžu ir pareizas.',
  'So far in this demo': 'Līdz šim šajā demonstrācijā',
  'A scripted replay, not a live AI model.': 'Iepriekš sagatavots atkārtojums, nevis īsts MI modelis.',
  'This installs a missing part. Nothing changes until you approve.':
    'Tas instalē trūkstošo pakotni. Nekas nemainās, kamēr neapstiprināt.',
  'That call does not exist. Nothing changes until you approve.':
    'Tāda izsaukuma nav. Nekas nemainās, kamēr neapstiprināt.',
  'How often is it right?': 'Cik bieži atbilde ir pareiza?',
  'AI model (Claude Sonnet 5.6)': 'MI modelis (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Vienkārši noteikumi, bez MI',
  '56 of 65, 86%': '56 no 65, 86 %',
  '24 of 65, 37%': '24 no 65, 37 %',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Viena svītra ir viens testa jautājums. Ar MI modeli sistēma arī noraidīja visus 5 jautājumus, uz kuriem dati nesniedz atbildi. Tas ir viens izmēģinājums, 2026. gada 24. decembrī, tāpēc patiesais rezultāts, visticamāk, ir no 76 % līdz 93 %. Šajā testā pārbaudītājam nevajadzēja bloķēt nevienu vaicājumu.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Testā īstie rezultāti tiek salīdzināti ar gaidītajiem. MI modelis darbojās kā aģents šajā plūsmā tieša API izsaukuma vietā un nevarēja redzēt piemērus, kas pārāk līdzīgi testa jautājumam. Vairumā kļūdaino gadījumu fakti bija pareizi, bet citā formā, piemēram, ar lieku kolonnu. Noklusējuma modelis Gemini nav novērtēts.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Rezultāts ir mAP@0.5, standarta mērs detektoriem, ko sasniedz parasts YOLOv11s modelis. Testa šķēlumi aptver trīs no četriem vēža veidiem un var ietvert pacientus no apmācības datiem. Publikācijā aprakstītā hibrīdā arhitektūra, vēlāk uzbūvēta no jauna, sasniedz mazāk: 75 % validācijas šķēlumos. Tie aptver divus no četriem vēža veidiem.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Šis ir Harshit. Viņš studē universitātē KTH un veic pētījumus universitātē Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot salabo Python kodu, kas avarē, bet pirms jebkādām izmaiņām pajautā cilvēkam.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Uzdodiet jautājumu angliski, un Ask the Bank to pārvērtīs datubāzes vaicājumā, ko varat pārbaudīt.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Šis modelis prognozē, kurp auto brauks tālāk. Ieslēdziet noteikumus, un prognozes paliks uz ceļa.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Šķita, ka šis modelis pazīst dejas. Patiesībā tas bija iemācījies galvenokārt to, cik ātra ir mūzika.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Divas ierīces bīstamiem darbiem: viena pārraida gāzes, atrašanās vietas un pulsa rādījumus, otra konstatē kritienu.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Lūk, kas notiek aģenta iekšienē. Izslēdziet kādu daļu un vērojiet, kā rezultāts krītas.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Jautājumu sadala soļos. Rīki sagādā faktus, modelis uzraksta atbildi, un pārbaudītājs sliktas atbildes nosūta atpakaļ otram mēģinājumam.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit studē mašīnmācīšanos universitātē KTH līdz 2027. gada jūnijam. Pirms tam viņš studēja elektroniku Indijā.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit ir publicējis 16 rakstus un grāmatu nodaļas, un astoņos no tiem viņš ir pirmais autors.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Divi piemēri: LungMate par plaušu vēzi un pētījums par kvazikristāliem žurnālā Optical Materials. Pilns saraksts ir vietnē Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Rakstiet viņam šeit. Harshit parasti atbild dienas laikā.',
  'Dark mode it is.': 'Ieslēdzu tumšo režīmu.',
  'Light mode it is.': 'Ieslēdzu gaišo režīmu.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Pārbaudītājs tagad ir izslēgts. Nepareizas atbildes tiek cauri, tāpēc vērojiet rezultātu.',
  'The checker is on again.': 'Pārbaudītājs atkal ir ieslēgts.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Rīki tagad ir izslēgti. Modelim nākas minēt, tāpēc vērojiet rezultātu.',
  'The tools are on again.': 'Rīki atkal ir ieslēgti.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Es tam atņēmu rīkus. Tagad modelim nākas minēt, tāpēc vērojiet rezultātu.',
  'The music is 10% faster now. Look at the red line.':
    'Mūzika tagad ir par 10 % ātrāka. Skatieties uz sarkano līniju.',
  'The music is 10% slower now. Look at the red line.':
    'Mūzika tagad ir par 10 % lēnāka. Skatieties uz sarkano līniju.',
  'With the rules, the guesses stay on the road.': 'Ar noteikumiem prognozes paliek uz ceļa.',
  'Without rules, some guesses leave the road.': 'Bez noteikumiem dažas prognozes noiet no ceļa.',
  'Approved. Now it repairs the script.': 'Apstiprināts. Tagad programma labo skriptu.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Programma vēl neko nejautā. Uzgaidiet dažas sekundes un tad pasakiet man vēlreiz.',
  'Here is the CV.': 'Lūk, CV.',
  'Here is LinkedIn.': 'Lūk, LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Lūk, GitHub ar projektu kodu.',
  'Here is Google Scholar, with all his papers.': 'Lūk, Google Scholar ar visām publikācijām.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Vērojiet: sistēma uzraksta vaicājumu, un pārbaudītājs to izlasa. Izpildīts tiek tikai drošs vaicājums.',
  'I could not find that on this page. You can ask Harshit here.':
    'Šajā lapā to neatradu. Jautājumu varat uzdot šeit, un Harshit atbildēs.',
  'Want to know more?': 'Vai vēlaties uzzināt vairāk?',
  'Stop the tour': 'Beigt ekskursiju',
  'Show me around': 'Sākt ekskursiju',
  'Show me LungMate': 'Parādīt LungMate',
  'Turn the checker off': 'Izslēgt pārbaudītāju',
  'Make the music faster': 'Paātrināt mūziku',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Es pārmeklēju šo lapu un spiežu tās pogas. Šeit nedarbojas neviens MI modelis, un manu balsi rada dators.',
  'Ask, or say where to go': 'Jautājiet vai sauciet vietu',
  Go: 'Aiziet',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Es esmu Harshit asistents, bultiņa šajā lapā. Es jūsu vietā to pārmeklēju un spiežu pogas. Manī nedarbojas neviens MI modelis.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar ir MI inženieris un mašīnmācīšanās maģistrants universitātē KTH Stokholmā. Viņš veido MI aģentus un pārbauda, kur tie kļūdās.',
  'That is a question for Harshit himself. You can write to him here.':
    'Uz šo jautājumu vislabāk atbildēs pats Harshit. Šeit varat viņam uzrakstīt.',
  'You can write to Harshit here. He usually replies within a day.':
    'Šeit varat viņam uzrakstīt. Harshit parasti atbild dienas laikā.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit dzīvo Stokholmā un ir gatavs pārcelties jebkur Eiropā.',
  'That is not on this page. You can ask Harshit himself.':
    'Tā šajā lapā nav. Vislabāk pajautājiet viņam pašam — Harshit jums atbildēs.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Viņš veido aģentus, kas pirms rīkošanās pajautā, un pārbauda, kur modeļi kļūdās. Vairuma viņa projektu kods ir publisks, tāpēc varat pārliecināties.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Sāciet ar Ask the Bank. Tam ir īsts tests: pareizi atbildēti 56 no 65 jautājumiem, bet ar vienkāršiem noteikumiem — 24.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit plāno absolvēt universitāti KTH 2027. gada jūnijā. Paralēli studijām viņš veic pētījumus universitātē Karolinska Institutet.',
  'You are welcome!': 'Lūdzu!',
  'Hello! Ask me about Harshit, or tell me where to go.':
    'Sveiki! Te var uzzināt visu par to, ko dara Harshit. Jautājiet man vai pasakiet, kurp doties.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Sveiki! Es esmu Harshit asistents. Jautājiet man par viņu vai pasakiet, kurp doties.',
  "Harshit's assistant": 'Harshit asistents',
  'LLM evaluation studies': 'LLM novērtēšanas pētījumi',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Apmaksāts dalībnieks Google DeepMind un Andon Labs pētījumos',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Komanda izmantoja ar dronu filmētus ierakstus no viena krustojuma Vācijas pilsētā Aachen. Tika mērīts, vai ceļš ir iespējams, nevis cik tuvu tas ir īstajam.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'To sauc par flow matching. Katrs punkts sākas nejaušā vietā, un neironu tīkls tam pa mazam solītim norāda, kurp virzīties. Auto gadījumā rezultāts ir ceļš.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Viņi izmantoja 698 fragmentus un ligzdotu šķērsvalidāciju. Kontrolei fragmentus izstiepa un pēc tam atkal saspieda atpakaļ. Tas maksā tikai aptuveni 11 punktus, tātad kritumu galvenokārt rada temps.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Šeit redzams, kā jautājums kļūst par atbildi un kā Harshit pārbauda, vai atbildes ir pareizas. Izslēdziet kādu daļu un vērojiet rezultātu.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit ir divreiz saņēmis Raman Award balvu par pētniecību un inovāciju universitātē VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Kopā ar VIT komandām Harshit iesniedza vienu patenta pieteikumu un reģistrēja vienu dizainparaugu, abus drošības ierīcēm.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit kā apmaksāts dalībnieks ir piedalījies Google DeepMind un Andon Labs pētījumos par LLM novērtēšanu.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Harshit dzimtajā līmenī runā angļu un hindi valodā. Zviedru valodu viņš prot iesācēja līmenī un turpina mācīties.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit studē mašīnmācīšanos KTH Karaliskajā tehnoloģiju institūtā Stokholmā. Viņš plāno to absolvēt 2027. gada jūnijā.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit studēja elektroniku un sakarus universitātē Vellore Institute of Technology Indijā no 2021. līdz 2025. gadam. Viņš arī organizēja pasākumus IEEE studentu nodaļai.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit ir starptautisko studentu vēstnieks. Viņš palīdz topošajiem ārvalstu studentiem iepazīt KTH mašīnmācīšanās programmu.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Galvenokārt Python un SQL. Šie ir rīki, ar kuriem strādā Harshit.',
  'Ask me': 'Jautāt man',
  'Skip to the content': 'Pāriet uz saturu',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Šajā lapā nav e-pasta adreses, taču veidlapa nonāk tieši pie viņa. Harshit parasti atbild dienas laikā.',
  Working: 'Strādā',
  Listening: 'Klausās',
  'Explain this part': 'Izskaidrot šo daļu',
  Searching: 'Meklē',
  Reading: 'Lasa',
  Writing: 'Raksta',
  'best of': 'labākais no',
  passages: 'fragmentiem',
  'Jul to Dec 2026': '2026. g. jūl.–dec.',
  'Harshit builds AI agents, then tries to break them.': 'Harshit veido MI aģentus un tad mēģina tos salauzt.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'PatchPilot demonstrācija šajā lapā ir iepriekš sagatavots atkārtojums, nevis īsts MI modelis.',
  Speaking: 'Runā',
  'Dark mode': 'Tumšais režīms',
  'Light mode': 'Gaišais režīms',
  'Who is Harshit?': 'Kas ir Harshit?',
  'Why should we hire him?': 'Kāpēc mums viņu pieņemt darbā?',
  'Can I hire him?': 'Vai varu viņu pieņemt darbā?',
  'When can he start?': 'Kad viņš var sākt?',
  'Does he need a visa?': 'Vai viņam vajag vīzu?',
  'How can I contact him?': 'Kā ar viņu sazināties?',
  'Where does he work?': 'Kur viņš strādā?',
  'How much experience does he have?': 'Cik liela ir viņa pieredze?',
  'Which programming languages does he use?': 'Kādas programmēšanas valodas viņš lieto?',
  'Where did he study?': 'Kur viņš studēja?',
  'Where does he live?': 'Kur viņš dzīvo?',
  'Which languages does he speak?': 'Kādās valodās viņš runā?',
  'What is his best project?': 'Kāds ir viņa labākais projekts?',
  'When does he graduate?': 'Kad viņš absolvēs?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Studēju mašīnmācīšanos maģistrantūrā universitātē KTH Stokholmā un esmu pētniecības praktikants universitātē Karolinska Institutet. Strādāju nepilnu laiku par MI inženieri uzņēmumā Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'mašīnmācīšanās vai aģentu sistēmu jomā no 2027. gada vasaras jebkur Eiropā',
  'I train models, build agents, and measure where they go wrong.':
    'Es apmācu modeļus, veidoju aģentus un mēru, kur tie kļūdās.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Pabeidzu maģistrantūru mašīnmācīšanās programmā universitātē KTH Stokholmā. Universitātē Karolinska Institutet apmācu ģeneratīvus modeļus, kas atdarina sīkās mūsu acu kustības, jo īstu ierakstu ir maz.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    '2026. gadā uzņēmumā Massive Dynamic Sweden veidoju arī MI aģentus, kas sagatavo un pārskata drošības politikas, un katru izmaiņu apstiprina cilvēks. Manos personīgajos projektos viens aģents labo kodu, bet cita sistēma atbild uz jautājumiem no datubāzes ar miljonu rindu.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Pirms tam strādāju ar vēža attēldiagnostikas analīzi slimnīcā Tata Memorial Hospital, kā arī ar antenām un radariem Indijas kosmosa un aizsardzības pētniecības iestādēs. Tur strādāju ar audu preparātiem un antenu simulācijām.',
  'Looking for a full-time role from summer 2027': 'Meklēju pilna laika darbu no 2027. gada vasaras',
  'Agentic systems engineer': 'Aģentu sistēmu inženieris',
  'Applied scientist': 'Lietišķais pētnieks',
  'In Stockholm or anywhere in Europe.': 'Stokholmā vai jebkur Eiropā.',
  Publications: 'Publikācijas',
  '190 citations, first author on eight': '190 citējumu, astoņās pirmais autors',
  Inventions: 'Izgudrojumi',
  '1 design patent registered, 1 patent filed': '1 reģistrēts dizainparaugs, 1 patenta pieteikums',
  Roles: 'Amati',
  'Research, industry and a rocket team, in Sweden and India':
    'Pētniecība, industrija un raķešu komanda Zviedrijā un Indijā',
  'Studying now': 'Pašreizējās studijas',
  'Aug 2025': '2025. g. aug.',
  done: 'paveikts',
  'Jun 2027': '2027. g. jūn.',
  Completed: 'Pabeigts',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. elektronika un sakaru inženierija',
  'Active now': 'Šobrīd aktīvs',
  'What it was about, how I did it, and what came out. Newest first.':
    'Par ko bija darbs, kā to paveicu un kas no tā iznāca. Jaunākie vispirms.',
  'Next: your team?': 'Tālāk: jūsu komanda?',
  'Full-time from summer 2027.': 'Pilna slodze no 2027. gada vasaras.',
  'Working there now': 'Pašreizējais darbs',
  Stockholm: 'Stokholma',
  What: 'Par ko',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Mūsu acis sīki kustas pat tad, kad skatāmies uz vienu punktu. Labu ierakstu ir maz, tāpēc modeļu apmācībai trūkst datu.',
  How: 'Kā',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'PyTorch vidē apmācu stāvokļu telpas modeli ar flow matching, izmantojot īstus acu izsekošanas ierakstus. Salīdzināju to ar divu citu veidu ģeneratīvajiem modeļiem: difūzijas un GAN.',
  Outcome: 'Rezultāts',
  'In progress': 'Notiek',
  'The work is still in progress, so there are no results to show yet.':
    'Darbs vēl turpinās, tāpēc rezultātu, ko parādīt, vēl nav.',
  'What it was about, and how': 'Par ko bija darbs un kā',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Drošības politikas tika veidotas ar rokām, soli pa solim. Kopā ar nelielu komandu izveidoju MI diviem kiberdrošības produktiem: O-⁠LISTIC un KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: Python aģenti ar LangGraph, kas uzdod jautājumus, tad sagatavo, rediģē un pārskata politiku. Apmācību platforma KIOKU: MI, kas saliek mācību moduļus un izvēlas vingrinājumus, kuri komandai vajadzīgi visvairāk.',
  'cybersecurity products': 'kiberdrošības produkti',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Aģenti jautā, sagatavo, rediģē un pārskata, un katru izmaiņu apstiprina cilvēks. KIOKU funkcijas tika iekļautas produktā.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Lidojuma programmatūra jāpārbauda, pirms tā lido, bet neviens nevar palaist raķeti katram testam.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Strādāju pie Freyja, hardware-in-the-loop simulatora: īsta elektronika reāllaikā darbojas ar simulētām raķetes daļām. Strādāju arī pie testiem un sistēmas validācijas.',
  'Real time': 'Reāllaiks',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'Komanda var testēt un validēt savu iegulto lidojuma programmatūru uz zemes.',
  'India’s defence research organisation': 'Indijas aizsardzības pētniecības organizācija',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Fāzētā režģa radars vada savu staru ar simtiem mazu antenu. Kas notiek, ja dažas no tām sabojājas?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'MATLAB vidē modelēju 8 × 60 režģi ar saskarni, kas atjaunojas reāllaikā, un analizēju, kā radars kļūst vājāks.',
  'antennas in the model': 'antenas modelī',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Rīks, kas uzreiz parāda ietekmi, un analīze, kas palīdz projektēt pret bojājumiem noturīgu radaru.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Ārsti pēta šūnu kodolus audos, lai novērtētu audzēju. Kurš modelis tos iezīmē vislabāk?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Salīdzināju U-Net un YOLOv8 ar 37 audu preparātiem no septiņiem orgāniem. Ar Grad-CAM un SHAP parādīju ārstiem, uz ko modeļi skatās.',
  'recall: how much of the nuclei U-Net found': 'pārklājums (recall): U-Net atrasto kodolu daļa',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net zīmēja tīrākas kontūras: pārklājums 0,82 un IoU 0,63 (cik labi kontūras pārklājas). YOLOv8 vajadzēja aptuveni par 24 % mazāk laika ar līdzīgu precizitāti.',
  'India’s space agency': 'Indijas kosmosa aģentūra',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Glābšanas pavadoņi uztver briesmu signālus. Sasniedzot zemi, to signāli ir ļoti vāji.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Ansys HFSS vidē optimizēju simulētu 16 × 16 antenu režģi un vadīju tā staru ar divām metodēm, MVDR un LCMV.',
  'antennas in the simulation': 'antenas simulācijā',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Signāls skaidrāk izceļas no trokšņa: simulācijā vairāk nekā par 20 % labāk.',
  'Which TV adverts move people, and how much?': 'Kuras TV reklāmas aizkustina cilvēkus, un cik stipri?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Python vidē izveidoju konveijeru, kas attīra aptaujas datus un veic sentimenta analīzi atbildēm par vairāk nekā 200 reklāmām.',
  'survey answers': 'aptaujas atbildes',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Cik stipri, pēc cilvēku teiktā, katra reklāma viņus aizkustināja, vairāk nekā desmit pārliecināšanas skalās.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Attēli parāda, par ko bija katrs darbs. Tie nav šo darbu dati vai rezultāti.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Sešas problēmas un tas, ko izveidoju, lai tās atrisinātu. Izvēlieties vienu un izmēģiniet.',
  'The problem': 'Problēma',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Atbilde ir datubāzē, bet to iegūt var tikai tie, kas prot SQL.',
  'What I built': 'Ko izveidoju',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Jūs jautājat vienkāršā angļu valodā. Sistēma uzraksta SQL vaicājumu bankas datubāzei ar miljonu rindu, pārbauda to un parāda jums.',
  'The result': 'Rezultāts',
  '56 of 65': '56 no 65',
  'test questions right. Simple rules got 24.': 'testa jautājumiem atbildēts pareizi. Vienkārši noteikumi ieguva 24.',
  'Pick a question and watch the answer being built.': 'Izvēlieties jautājumu un skatieties, kā top atbilde.',
  'A script crashes, and somebody has to stop and find out why.':
    'Skripts avarē, un kādam jāapstājas un jānoskaidro, kāpēc.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Aģentu, kas izlasa kļūdu, atceras katru labojumu, kas nostrādāja, un vajadzības gadījumā uzraksta jaunu.',
  '0 LLM calls': '0 LLM izsaukumu',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'kļūdai, ko tas jau ir labojis. LLM nozīmē lielo valodas modeli. Parādīts ar vienu parauga skriptu, un nekas nemainās, kamēr neapstiprināt.',
  'Watch it find the bug, then press Approve fix.': 'Skatieties, kā tas atrod kļūdu, un tad nospiediet “Atļaut”.',
  'This dance classifier had mostly learned the tempo': 'Šis deju klasifikators galvenokārt bija iemācījies tempu',
  'KTH group project': 'KTH grupas projekts',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Modelis pēc skaņas atpazīst sporta dejas. Vai tas pazīst deju vai tikai ātrumu?',
  'What we built': 'Ko izveidojām',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Tests, kas to pašu mūziku atskaņo nedaudz ātrāk vai lēnāk, nemainot toņa augstumu.',
  '82% to 18%': 'no 82 % līdz 18 %',
  'is how far the score falls when the music plays 10% faster.':
    '– tik ļoti krītas rezultāts, kad mūzika skan par 10 % ātrāk.',
  'Drag the tempo and watch the red number.': 'Pavelciet tempa slīdni un vērojiet sarkano skaitli.',
  'Car paths that stay on the road': 'Auto trajektorijas, kas paliek uz ceļa',
  'A model that guesses where cars go next often drives them off the road.':
    'Modelis, kas prognozē, kurp automašīnas brauks tālāk, bieži noved tās no ceļa.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Ģeneratīvu modeli, ko prognozēšanas laikā vada vienkārši ierobežojumi: kur ir ceļš un ko spēj automašīna.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'trajektoriju ievēro ceļa, ātruma un paātrinājuma robežas. Bez šiem ierobežojumiem bija 72 %.',
  'Switch the rules on and watch the red paths disappear.':
    'Ieslēdziet noteikumus un skatieties, kā pazūd sarkanās trajektorijas.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'DT izmeklējumā ir simtiem šķēlumu, un mazu audzēju ir viegli nepamanīt.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Datora rīks, kas iezīmē audzēju šķēlumā un aptuveni nosaka izmēru.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'noteikšanas rezultāts testa šķēlumos. Daži testa pacienti var būt arī apmācības datos. No projekta tapa mans pirmā autora raksts IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Veidots, izmantojot 6789 anotētus šķēlumus. Izmērs ir aptuvens, tas nav medicīnisks mērījums.',
  'Where would you look for the tumour? Click on the scan.': 'Kur jūs meklētu audzēju? Noklikšķiniet uz attēla.',
  'You first, then the model.': 'Vispirms jūs, tad modelis.',
  Type: 'Veids',
  'How sure it is': 'Cik pārliecināts ir modelis',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Īsti izmeklējumu attēli no publiskas kolekcijas ar hibrīdās versijas atbildēm. Dažus tā, iespējams, redzēja apmācībā. Tas nav medicīnisks rīks.',
  'Team project at VIT': 'VIT komandas projekts',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Ja kāds savainojas, būdams viens bīstamā objektā, palīdzība var nākt par vēlu.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Valkājama ierīce, kas sūta gāzes, atrašanās vietas un pulsa rādījumus, un dizains ierīcei, kas pamana kritienu un reaģē.',
  '1 patent filed': '1 patenta pieteikums',
  'and one design patent registered, with teams at VIT.': 'un viens reģistrēts dizainparaugs, kopā ar VIT komandām.',
  'Switch between the two devices.': 'Pārslēdzieties starp abām ierīcēm.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Vienkāršs idejas zīmējums. Vairāk par abām ierīcēm ir sadaļā “Pētījumi”.',
  'Next project:': 'Nākamais projekts:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Izvēlieties prasmi un apskatiet, kur to izmantoju. Katra mazā atzīme ir viena vieta.',
  'Tool calling': 'Rīku izsaukšana',
  'Human approval': 'Cilvēka apstiprinājums',
  'Vector search': 'Vektoru meklēšana',
  Guardrails: 'Aizsargmehānismi',
  Evaluation: 'Novērtēšana',
  'State-space models': 'Stāvokļu telpas modeļi',
  Diffusion: 'Difūzija',
  Transformers: 'Transformeri',
  'Embedded systems': 'Iegultās sistēmas',
  'Signal processing': 'Signālu apstrāde',
  'Used here': 'Izmantots šeit',
  English: 'Angļu',
  Native: 'Dzimtā',
  Swedish: 'Zviedru',
  'Beginner, learning now': 'Iesācējs, mācos',
  citations: 'citējumi',
  'Co-author': 'Līdzautors',
  'First author': 'Pirmais autors',
  'Design patent registered': 'Reģistrēts dizainparaugs',
  'Fall protection device': 'Kritiena aizsardzības ierīce',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Kaste zem katra balkona. Kamera pamana krītošu cilvēku, un zemāk esoša kaste izšauj stipru tīklu. Es strādāju pie modeļa, kas ierauga kritienu.',
  'Design number': 'Dizainparauga numurs',
  Registered: 'Reģistrēts',
  '28 October 2024': '2024. gada 28. oktobris',
  Office: 'Iestāde',
  'The Patent Office, India': 'Indijas Patentu valde',
  'See the certificate': 'Skatīt apliecību',
  'Patent filed': 'Patenta pieteikums',
  'Safety helmet and wearable': 'Aizsargķivere un valkājama ierīce',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Bīstamās darba vietās mēra gāzi, atrašanās vietu un pulsu un sūta rādījumus pa liela attāluma radiosakariem.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Vai 2027. gadā meklējat speciālistu mašīnmācīšanās vai aģentu sistēmu jomā? Rakstiet man.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Mašīnmācīšanās, aģentu sistēmas, lietišķā pētniecība: pastāstiet par amatu. Parasti atbildu dienas laikā.',
  'The model reads the scan.': 'Modelis lasa attēlu.',
  'The model marks another area.': 'Modelis iezīmē citu apgabalu.',
  Adenocarcinoma: 'Adenokarcinoma',
  'Small cell carcinoma': 'Sīkšūnu karcinoma',
  'Large cell carcinoma': 'Lielšūnu karcinoma',
  'Squamous cell carcinoma': 'Plakanšūnu karcinoma',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Jā, labprāt! Harshit meklē pilna laika darbu mašīnmācīšanās vai aģentu sistēmu jomā no 2027. gada vasaras. Uzrakstīt viņam varat šeit.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit meklē pilna laika darbu mašīnmācīšanās vai aģentu sistēmu jomā no 2027. gada vasaras Stokholmā vai jebkur citur Eiropā.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit ir pētniecības praktikants universitātē Karolinska Institutet Stokholmā. Līdz 2026. gada decembrim viņš bija arī nepilna laika MI inženieris uzņēmumā Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit pabeidz maģistrantūru 2027. gada jūnijā. Kopš 2026. gada jūnija viņš ir pētniecības praktikants universitātē Karolinska, no 2026. gada jūlija līdz decembrim bija nepilna laika MI inženieris, un pirms tam viņam bija trīs īsas prakses.',
  'What kind of job is he looking for?': 'Kādu darbu viņš meklē?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'Uzņēmumā Massive Dynamic Sweden Harshit ar nelielu komandu izveidoja MI diviem īstiem kiberdrošības produktiem. Pajautājiet viņam, cik tālu katrs no tiem nonāca.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate atrod plaušu audzējus DT attēlos. Noklikšķiniet, kur jūs skatītos, un tad apskatiet, ko iezīmē modelis.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Šie ir viņa darbi un prakses. Zaļa gaisma nozīmē, ka viņš tur vēl strādā, sarkana – ka darbs ir pabeigts.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Katra līnija ved no prasmes uz vietu, kur Harshit to izmantoja. Izvēlieties vienu un apskatiet.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Kritiena aizsardzības ierīce ir Indijas Patentu valdē reģistrēts dizainparaugs. Kameras pamana krītošu cilvēku, un tiek izšauts tīkls. Harshit strādāja pie modeļa, kas ierauga kritienu.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit ir reģistrējis vienu dizainparaugu un iesniedzis vienu patenta pieteikumu. Kritiena aizsardzības ierīce ir Indijas Patentu valdē reģistrēts dizainparaugs. Kameras pamana krītošu cilvēku, un tiek izšauts tīkls. Harshit strādāja pie modeļa, kas ierauga kritienu.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Aģentiem Harshit izmanto LangGraph, rīku izsaukšanu, RAG ar hibrīdo meklēšanu, text-to-SQL, aizsargmehānismus un novērtēšanu.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Mašīnmācīšanā Harshit izmanto PyTorch, flow matching, stāvokļu telpas modeļus, difūziju, transformerus, datorredzi, Grad-CAM un SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Inženierijā Harshit izmanto Python, SQL, FastAPI, PostgreSQL, Docker, MLflow un MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit apmāca modeļus, veido aģentus un mēra, kur tie kļūdās.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit pabeidz maģistrantūru mašīnmācīšanās programmā universitātē KTH Stokholmā. Universitātē Karolinska Institutet viņš apmāca ģeneratīvus modeļus, kas atdarina sīkās mūsu acu kustības, jo īstu ierakstu ir maz.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    '2026. gadā uzņēmumā Massive Dynamic Sweden Harshit veidoja arī MI aģentus, kas sagatavo un pārskata drošības politikas, un katru izmaiņu apstiprina cilvēks. Viņa personīgajos projektos viens aģents labo kodu, bet cita sistēma atbild uz jautājumiem no datubāzes ar miljonu rindu.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Pirms tam Harshit strādāja ar vēža attēldiagnostikas analīzi slimnīcā Tata Memorial Hospital, kā arī ar antenām un radariem Indijas kosmosa un aizsardzības pētniecības iestādēs. Tur viņš strādāja ar audu preparātiem un antenu simulācijām.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit ir 16 raksti un grāmatu nodaļas, astoņos viņš ir pirmais autors. Tie citēti 190 reizes.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit ir bijuši septiņi amati pētniecībā, industrijā un studentu raķešu komandā, Zviedrijā un Indijā.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Aizsargķiverei un valkājamai ierīcei ir iesniegts patenta pieteikums. Ierīce bīstamās darba vietās mēra gāzi, atrašanās vietu un pulsu un sūta rādījumus pa liela attāluma radiosakariem.',
  '43,808.94': '43 808,94',
  'You and the model agree.': 'Jūs un modelis esat vienisprātis.',
  'The model marks this area.': 'Modelis iezīmē šo apgabalu.',
  Gas: 'Gāze',
  Location: 'Vieta',
  Pulse: 'Pulss',
  'The camera on the 4th floor sees somebody fall.': '4. stāva kamera redz, ka kāds krīt.',
  'A signal runs down to the 2nd floor.': 'Signāls aizskrien lejup uz 2. stāvu.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Tur kaste izbīda divus teleskopiskus stieņus un atver tīklu.',
  'The net catches the person.': 'Tīkls noķer cilvēku.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Tie atbild uz jautājumiem par jūsu datiem, sagatavo dokumentus un labo kodu. Nekas netiek mainīts, kamēr to neapstiprina cilvēks.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Viņa aģenti atbild uz jautājumiem par datiem, sagatavo dokumentus un labo kodu. Nekas netiek mainīts, kamēr to neapstiprina cilvēks.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Lūk, ko redz kamera kastē. Modelis aplūko katru attēlu, neņem vērā putnu, atrod cilvēku un secina, ka tas ir kritiens. Tad atveras tīkls. Harshit strādāja pie šī modeļa.',
  'What the camera sees': 'Ko redz kamera',
  'Look at the whole picture once': 'Vienreiz aplūkot visu attēlu',
  'Find the person, ignore the bird': 'Atrast cilvēku, neņemt vērā putnu',
  'It is a fall: open the net': 'Tas ir kritiens: atvērt tīklu',
  'A simulation. The design uses a YOLO model.': 'Šī ir simulācija. Projektā izmantots YOLO modelis.',
  'Finding this weak spot was the goal.': 'Mērķis bija atrast tieši šo vājo vietu.',
  '5,000+': '5 000+',
  0.82: '0,82',
  '99.9%': '99,9%',
  Citations: 'Citējumi',
  'Papers and chapters': 'Raksti un nodaļas',
  'h-index': 'h indekss',
  'i10-index': 'i10 indekss',
  'Every dot is one citation: another paper that refers to my work.':
    'Katrs punkts ir viens citējums: cits raksts, kurā ir atsauce uz manu darbu.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Katrs aplis ir raksts vai grāmatas nodaļa. Jo tas lielāks, jo biežāk citēts.',
  'I am the first author of these eight.': 'Šajos astoņos esmu pirmais autors.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Sešiem rakstiem ir vismaz seši citējumi katram. Tas dod h indeksu 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Pieciem rakstiem ir vismaz desmit citējumi katram. Tas dod i10 indeksu 5.',
  'By topic': 'Pēc tēmas',
  'By year': 'Pēc gada',
  'Medical imaging': 'Medicīniskā attēldiagnostika',
  'Internet of Things': 'Lietu internets',
  'Materials and electronics': 'Materiāli un elektronika',
  'Book chapter': 'Grāmatas nodaļa',
  Preprint: 'Preprints',
  'Show all 17': 'Rādīt visus 17',
  'Show fewer': 'Rādīt mazāk',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Katrs punkts ir viens citējums. Harshit h indekss ir 6: sešiem rakstiem ir vismaz seši citējumi katram. Viņa i10 indekss ir 5.',
  'Done. The page speaks your language now.': 'Gatavs. Lapa tagad runā jūsu valodā.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit studē KTH kopš 2025. gada augusta. Pirms tam viņš no 2021. līdz 2025. gadam studēja VIT Indijā.',
};

export const drawnWords = {
  question: 'Jautājumi',
  plan: 'Plāns',
  search: 'Meklēšana',
  code: 'Kods',
  data: 'Dati',
  model: 'Modelis',
  check: 'Pārbaude',
  answer: 'Atbildes',
  board: 'Simulēts rezultāts',
  retry: 'Vēlreiz',
};

export const phrases = {
  show: ['aizved mani uz', 'parādiet', 'atveriet', 'parādīt', 'parādi', 'kur ir', 'atver', 'ej uz'],
  stop: ['stop', 'beidz', 'pietiek'],
};
