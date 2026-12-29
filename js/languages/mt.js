// Maltese. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Lingwa',
  'Hire me': 'Impjegani',
  About: 'Dwari',
  Projects: 'Proġetti',
  Agents: 'Aġenti',
  Experience: 'Esperjenza',
  Education: 'Edukazzjoni',
  Skills: 'Ħiliet',
  Research: 'Riċerka',
  'I build AI agents, then try to break them.': 'Nibni aġenti tal-IA, u mbagħad nipprova nkissirhom.',
  'Looking for a full-time role': 'Qed infittex impjieg full-time',
  'from summer 2027, anywhere in Europe': 'mis-sajf tal-2027, kullimkien fl-Ewropa',
  'Machine learning engineer': 'Inġinier tat-tagħlim awtomatiku',
  'AI engineer': 'Inġinier tal-IA',
  'LLM agents and evaluation': 'Aġenti LLM u evalwazzjoni',
  'Generative models': 'Mudelli ġenerattivi',
  'Computer vision': 'Viżjoni tal-kompjuter',
  'Download CV': 'Niżżel is-CV',
  'About me': 'Dwari',
  'Looking for': 'Qed infittex',
  Studying: 'Studji',
  Now: 'Bħalissa',
  Contact: 'Kuntatt',
  'Write to me': 'Iktibli',
  or: 'jew',
  'Repairs code': 'Isewwi l-kodiċi',
  'English to SQL': 'Mill-Ingliż għall-SQL',
  'Car paths': 'Rotot tal-karozzi',
  'Guesses car routes': 'Ibassar is-sewqan',
  'Dance or tempo': 'Żfin jew tempo',
  'Tests a music model': 'Jittestja mudell tal-mużika',
  'Finds tumours': 'Isib it-tumuri',
  'Safety devices': 'Apparati ta’ sikurezza',
  'Gas and falls': 'Gass u waqgħat',
  'PatchPilot repairs crashing Python code': 'PatchPilot isewwi kodiċi Python li jikkraxxja',
  'LLM calls': 'sejħiet LLM',
  'fixes remembered': 'soluzzjonijiet fil-memorja',
  'How it works': 'Kif jaħdem',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'State machine f’LangGraph li tieqaf qabel kull bidla. Kull traceback jinbidel f’vettur u jitfittex f’pgvector. Meta x-xebh ikun ’il fuq minn 0.90, terġa’ tintuża s-soluzzjoni maħżuna u ma ssir l-ebda sejħa LLM. Inkella, Gemini jikteb patch, l-iskript jerġa’ jitħaddem, u s-soluzzjoni tinħażen ladarba l-iżball oriġinali jkun sparixxa. MLflow jirreġistra kull prompt, l-għadd ta’ tokens u l-ħin ta’ kull pass.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Għad m’għandux sandbox jew limitu ta’ ħin, għalhekk agħtih biss kodiċi li tafda. “Imsewwi” tfisser li l-ewwel żball sparixxa, mhux li kull test jgħaddi. Din id-demo ssegwi l-iskript ta’ eżempju fir-repożitorju. F’dak l-iskript iddaħħlu żewġ żbalji apposta.',
  'See PatchPilot on GitHub': 'Ara PatchPilot fuq GitHub',
  Run: 'Ħaddem',
  Think: 'Aħseb',
  'Ask you': 'Staqsi',
  Fix: 'Sewwi',
  'The script crashed': 'L-iskript ikkraxxja',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank iwieġeb il-mistoqsijiet b’SQL li tista’ tivverifika',
  'What is the average account balance?': 'X’inhu l-bilanċ medju tal-kontijiet?',
  'How many loans defaulted?': 'Kemm-il self ma tħallasx?',
  'How many gold cards were issued in 1996?': 'Kemm inħarġu karti tad-deheb fl-1996?',
  'Delete all the loans (DELETE FROM loan)': 'Ħassar is-self kollu (DELETE FROM loan)',
  Find: 'Sib',
  Write: 'Ikteb',
  Check: 'Ivverifika',
  '76 loans': '76 self',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 minnhom intemmu mingħajr ma tħallsu, u 45 għadhom għaddejjin iżda bid-dejn. Kull risposta tiġi bil-query tagħha, biex kulħadd ikun jista’ jivverifikaha.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Kull tikka hija ringiela waħda, iżda l-għażla tat-tikek li jixegħlu hija vvintata. L-ewwel tliet risposti nħażnu minn qabel, mill-verżjoni bbażata fuq ir-regoli. L-aħħar waħda turi lill-verifikatur jirrifjuta DELETE. Hawn ma jaħdem l-ebda mudell tal-IA fil-ħin reali.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 u t-tfittxija bil-vetturi flimkien jagħżlu t-tabelli t-tajba. It-test hawn taħt uża tqabbil aktar sempliċi tal-kliem minflok il-vetturi. Il-mudell jikteb l-SQL fuq il-bażi ta’ ħames eżempji li jinstabu għalih. Parser ibiddlu f’siġra tas-sintassi u jimponi SELECT waħda, lista ta’ dak li hu permess u limitu ta’ ringieli. Query li tfalli terġa’ tintbagħat bl-iżball eżatt tagħha, għal mhux aktar minn żewġ tiswijiet.',
  'See the code and test questions': 'Ara l-kodiċi u l-mistoqsijiet tat-test',
  'No rules': 'Mingħajr regoli',
  'With rules': 'Bir-regoli',
  'How we tested it': 'Kif ittestjajnieh',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Użajna filmati minn drone ta’ salib it-toroq wieħed f’Aachen, il-Ġermanja, mid-dataset inD (Bock et al., 2020). Kejjilna jekk rotta hijiex possibbli, mhux kemm hi qrib ta’ dik vera. Qabbilna tliet modi kif inżidu r-regoli. Dak li ħadem l-aħjar fuq forma sempliċi ta’ prova żied l-iskossi fis-sewqan imbassar b’ħames darbiet, għalhekk it-test sempliċi ma kienx biżżejjed. Ir-regoli għandhom ukoll prezz: ir-rotot ivarjaw madwar 11% inqas, b’inqas dawriet.',
  'See our KTH group study': 'Ara l-istudju tal-grupp tagħna fil-KTH',
  of: 'minn',
  'guesses stay on this road.': 'rotta mbassra jibqgħu f’din it-triq.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'L-abjad jibqa’ fit-triq, l-aħmar joħroġ minnha, u l-isfar juri fejn tmur il-karozza. Din hija tpinġija bi traffiku vvintat, mhux il-mudell jew id-data tiegħu.',
  'The method: random dots become a shape': 'Il-metodu: tikek bl-addoċċ isiru forma',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Jismu flow matching. Kull tikka tibda f’post bl-addoċċ, u netwerk newrali jgħidilha lejn fejn timxi, ftit ftit. Għall-karozzi, ir-riżultat huwa rotta. Hawn huwa ċirku, il-forma sempliċi li ttestjajna l-ewwel.',
  'Random noise': 'Storbju bl-addoċċ',
  'Neural network': 'Netwerk newrali',
  'New data': 'Data ġdida',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 klipp, 30 karatteristika tat-timbru u 20 karatteristika tar-ritmu, random forest u SVM, cross-validation nested b’ħames partijiet. Il-punteġġi murija huma l-macro-F1 tar-random forest. Bħala kontroll, meddejna l-klipps u mbagħad erġajna ġibniehom kif kienu. Dan inaqqas biss madwar 11-il punt, għalhekk il-biċċa l-kbira tal-waqgħa ġejja mit-tempo, mhux mill-ipproċessar.',
  'Read the study on GitHub': 'Aqra l-istudju fuq GitHub',
  'Rhythm model': 'Mudell tar-ritmu',
  'Timbre model': 'Mudell tat-timbru',
  'Tempo alone': 'It-tempo biss',
  'Tempo change': 'Bidla fit-tempo',
  'Original tempo': 'Tempo oriġinali',
  'Pure guessing would score 12.5%.': 'Taħmin bl-addoċċ kien iġib 12.5%.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Iż-żeffiena jimxu mat-tempo tiegħek. Id-dwal sofor iżommu t-taħbita oriġinali.',
  'LungMate finds lung tumours in CT scans': 'LungMate isib tumuri tal-pulmun fis-CT scans',
  'on test slices': 'sezzjonijiet tat-test',
  'on validation slices': 'sezzjonijiet ta’ validazzjoni',
  'See LungMate on GitHub': 'Ara LungMate fuq GitHub',
  'Two safety devices for dangerous work': 'Żewġ apparati ta’ sikurezza għal xogħol perikoluż',
  'Safety wearable': 'Apparat li jintlibes',
  'Fall protection': 'Protezzjoni mill-waqgħat',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Jibgħat il-livelli tal-gass, il-post u l-polz minn siti perikolużi b’radju b’medda twila. Applikazzjoni għal privattiva ppreżentata.',
  'See the fall detector design': 'Ara d-disinn tad-ditekter tal-waqgħat',
  'Inside an agent': 'Ġewwa aġent',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Kif mistoqsija waħda ssir risposta, u kif nivverifika li r-risposti huma korretti. Itfi parti waħda u ara x’jiġri mill-punteġġ.',
  'This is a simulation, not a measured result.': 'Din hija simulazzjoni, mhux riżultat imkejjel.',
  Clear: 'Naddaf',
  'Who are you?': 'Min int?',
  'AI engineer, part-time': 'Inġinier tal-IA, part-time',
  'Two safety devices': 'Żewġ apparati ta’ sikurezza',
  '2021 to 2025': '2021 sal-2025',
  'Machine learning in Sweden, electronics in India.': 'Tagħlim awtomatiku fl-Iżvezja, elettronika fl-Indja.',
  'M.Sc. Machine Learning': 'M.Sc. fit-Tagħlim Awtomatiku',
  'KTH Royal Institute of Technology, Stockholm': 'KTH Royal Institute of Technology, Stokkolma',
  'B.Tech. Electronics and Communication': 'B.Tech. fl-Elettronika u l-Komunikazzjoni',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), l-Indja',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Ipproċessar tas-sinjali, sistemi inkorporati u antenni. Organizzajt avvenimenti għall-grupp tal-istudenti tal-IEEE.',
  'International Student Ambassador': 'Ambaxxatur tal-Istudenti Internazzjonali',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Ngħin lill-istudenti internazzjonali futuri jsiru jafu l-programm tat-Tagħlim Awtomatiku tal-KTH.',
  'Read my KTH profile': 'Aqra l-profil tiegħi tal-KTH',
  'Agents and LLMs': 'Aġenti u LLMs',
  'Machine learning': 'Tagħlim awtomatiku',
  Engineering: 'Inġinerija',
  Languages: 'Lingwi',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16-il pubblikazzjoni, bejn artikli u kapitli ta’ kotba. Jien l-ewwel awtur ta’ tmienja minnhom. Iċċitati 190 darba.',
  'Raman Award, twice': 'Raman Award, darbtejn',
  'For research and innovation at VIT': 'Għar-riċerka u l-innovazzjoni fil-VIT',
  'Full list on Google Scholar': 'Il-lista sħiħa fuq Google Scholar',
  'Your name': 'Ismek',
  'Your email': 'L-email tiegħek',
  Message: 'Messaġġ',
  'Send message': 'Ibgħat il-messaġġ',
  'Czech koruna, averaged over 4,500 accounts.': 'Koruna Ċeka, medja fuq 4,500 kont.',
  '5 cards': '5 karti',
  'It works out which columns hold “gold” and “1996”.': 'Isib liema kolonni fihom “gold” u “1996”.',
  Blocked: 'Imblukkata',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Huma permessi biss queries SELECT. Din qatt ma waslet sal-bażi tad-data.',
  '10% slower': '10% aktar bil-mod',
  '5% slower': '5% aktar bil-mod',
  '2% slower': '2% aktar bil-mod',
  '2% faster': '2% aktar malajr',
  '5% faster': '5% aktar malajr',
  '10% faster': '10% aktar malajr',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Huwa maħsub biex jinduna b’waqgħa mill-għoli u jattiva l-protezzjoni waħdu. Disinn irreġistrat.',
  'Personal project': 'Proġett personali',
  'Research intern': 'Intern fir-riċerka',
  'Jun 2026 to now': 'Ġunju 2026 sal-lum',
  'Simulation engineer in a student rocket team': 'Inġinier tas-simulazzjoni f’tim tar-rokits tal-istudenti',
  'Sep 2025 to Jun 2026': 'Settembru 2025 sa Ġunju 2026',
  'First-author paper': 'Artiklu bħala l-ewwel awtur',
  'Summer intern': 'Intern tas-sajf',
  'Jun to Jul 2024': 'Ġunju sa Lulju 2024',
  'Nov to Dec 2023': 'Novembru sa Diċembru 2023',
  'Sep to Oct 2023': 'Settembru sa Ottubru 2023',
  'Research assistant': 'Assistent tar-riċerka',
  'Mar to Jun 2023': 'Marzu sa Ġunju 2023',
  India: 'L-Indja',
  Approve: 'Approva',
  Block: 'Imblokka',
  'It has never seen this crash': 'Għadu qatt ma ra dan l-iżball',
  'Paused. May it fix this?': 'Waqaf. Jista’ jsewwi dan?',
  'Approve fix': 'Approva',
  Reject: 'Irrifjuta',
  Fixing: 'Qed isewwi',
  'First bug fixed, second one found': 'L-ewwel żball issewwa, u nstab it-tieni wieħed',
  'Another new crash': 'Żball ġdid ieħor',
  'The script runs, and both fixes are saved': 'L-iskript jaħdem, u ż-żewġ soluzzjonijiet inħażnu',
  'Break it again': 'Erġa’ kissru',
  'It remembers this one': 'Dan jiftakru',
  'It remembers this one too': 'Anke dan jiftakru',
  'Fixed again, with no new LLM calls': 'Reġa’ ssewwa, mingħajr sejħiet LLM ġodda',
  'You said no, so it stops': 'Għidt le, għalhekk jieqaf',
  Sending: 'Qed jintbagħat',
  'Thank you, your message is on its way.': 'Grazzi, il-messaġġ tiegħek jinsab fi triqtu.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Dan ma rnexxiex. Jekk jogħġbok, iktibli fuq LinkedIn minflok.',
  Tools: 'Għodod',
  Checker: 'Verifikatur',
  'Second try': 'It-tieni tentattiv',
  'Several parts are off. Watch the errors grow.': 'Diversi partijiet huma mitfija. Ara l-iżbalji jiżdiedu.',
  'No tools: the agent answers without looking anything up.':
    'Mingħajr għodod: l-aġent iwieġeb mingħajr ma jfittex xejn.',
  'No checker: wrong answers go straight through.': 'Mingħajr verifikatur: ir-risposti ħżiena jgħaddu dritt.',
  'No second try: a caught mistake still goes out.': 'Mingħajr it-tieni tentattiv: żball li nqabad xorta joħroġ.',
  'Everything is on, so most answers are right.':
    'Kollox huwa mixgħul, għalhekk il-biċċa l-kbira tar-risposti huma korretti.',
  'So far in this demo': 'S’issa f’din id-demo',
  'A scripted replay, not a live AI model.': 'Sekwenza mħejjija minn qabel, mhux mudell tal-IA fil-ħin reali.',
  'This installs a missing part. Nothing changes until you approve.':
    'Dan jinstalla parti nieqsa. Xejn ma jinbidel sakemm tapprova.',
  'That call does not exist. Nothing changes until you approve.':
    'Din is-sejħa ma teżistix. Xejn ma jinbidel sakemm tapprova.',
  'How often is it right?': 'Kemm-il darba jkun korrett?',
  'AI model (Claude Sonnet 5.6)': 'Mudell tal-IA (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Regoli sempliċi, bla IA',
  '56 of 65, 86%': '56 minn 65, 86%',
  '24 of 65, 37%': '24 minn 65, 37%',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Kull linja turi mistoqsija waħda tat-test. Bil-mudell tal-IA, irrifjuta wkoll il-5 mistoqsijiet kollha li d-data ma tistax twieġeb. Din hija prova waħda, mill-24 ta’ Diċembru 2026, għalhekk il-punteġġ veru x’aktarx ikun bejn 76% u 93%. F’dan it-test, il-verifikatur ma kellux għalfejn jimblokka l-ebda query.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'It-test iqabbel ir-riżultati veri ma’ dawk mistennija. Il-mudell tal-IA ħadem bħala aġent ġewwa din il-pipeline, minflok sejħa diretta lill-API, u ma setax jara eżempji li kienu qrib wisq ta’ mistoqsija tat-test. Fil-biċċa l-kbira tal-iżbalji, il-fatti kienu tajbin iżda f’forma oħra, pereżempju b’kolonna żejda. Il-mudell predefinit, Gemini, ma ngħatax punteġġ.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Il-punteġġ huwa mAP@0.5, kejl standard għad-ditekters, minn mudell sempliċi YOLOv11s. Is-sezzjonijiet tat-test ikopru tlieta mill-erba’ tipi ta’ kanċer u jistgħu jinkludu pazjenti mid-data tat-taħriġ. Id-disinn ibridu tal-artiklu, li reġa’ nbena aktar tard, iġib inqas: 75% fuq is-sezzjonijiet ta’ validazzjoni. Ikopru tnejn mill-erba’ tipi ta’ kanċer.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Dan hu Harshit. Jistudja fil-KTH u jagħmel riċerka fil-Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot isewwi kodiċi Python li jikkraxxja, iżda jistaqsi lil persuna qabel ma jibdel xi ħaġa.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Staqsi mistoqsija bl-Ingliż, u Ask the Bank ibiddilha f’query għall-bażi tad-data li tista’ tivverifika.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Dan il-mudell ibassar fejn se tmur karozza wara. Ixgħel ir-regoli, u r-rotot imbassra jibqgħu fit-triq.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Dan il-mudell deher li jaf iż-żfin tiegħu. Fil-fatt, kien tgħallem l-aktar kemm kienet mgħaġġla l-mużika.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Żewġ apparati għal xogħol perikoluż: wieħed jibgħat il-qari tal-gass, tal-post u tal-polz, u l-ieħor jinduna b’waqgħa.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Dan hu li jiġri ġewwa aġent. Itfi parti waħda u ara l-punteġġ jinżel.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Mistoqsija tinqasam f’passi. L-għodod iġibu l-fatti, mudell jikteb ir-risposta, u verifikatur jibgħat lura r-risposti ħżiena għat-tieni tentattiv.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit qed jistudja t-tagħlim awtomatiku fil-KTH sa Ġunju 2027. Qabel dan, studja l-elettronika fl-Indja.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit għandu 16-il pubblikazzjoni, bejn artikli u kapitli ta’ kotba, u huwa l-ewwel awtur ta’ tmienja minnhom.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Żewġ eżempji: LungMate, dwar il-kanċer tal-pulmun, u studju dwar il-kważikristalli f’Optical Materials. Il-lista sħiħa tinsab fuq Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Ikteb lil Harshit hawn. Is-soltu jwieġeb fi żmien ġurnata.',
  'Dark mode it is.': 'Il-modalità skura nxtegħlet.',
  'Light mode it is.': 'Il-modalità ċara nxtegħlet.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Il-verifikatur issa huwa mitfi. Ir-risposti ħżiena jgħaddu, għalhekk ara x’jiġri mill-punteġġ.',
  'The checker is on again.': 'Il-verifikatur reġa’ nxtegħel.',
  'The tools are off now. The model has to guess, so watch the score.':
    'L-għodod issa huma mitfija. Il-mudell irid jobsor, għalhekk ara x’jiġri mill-punteġġ.',
  'The tools are on again.': 'L-għodod reġgħu nxtegħlu.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Neħħejtlu l-għodod. Issa l-mudell irid jobsor, għalhekk ara x’jiġri mill-punteġġ.',
  'The music is 10% faster now. Look at the red line.':
    'Il-mużika issa hija 10% aktar mgħaġġla. Ħares lejn il-linja l-ħamra.',
  'The music is 10% slower now. Look at the red line.':
    'Il-mużika issa hija 10% aktar bil-mod. Ħares lejn il-linja l-ħamra.',
  'With the rules, the guesses stay on the road.': 'Bir-regoli, ir-rotot imbassra jibqgħu fit-triq.',
  'Without rules, some guesses leave the road.': 'Mingħajr regoli, xi rotot imbassra joħorġu mit-triq.',
  'Approved. Now it repairs the script.': 'Approvat. Issa jsewwi l-iskript.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Għadu mhux qed jistaqsi. Stenna ftit sekondi, imbagħad erġa’ għidli.',
  'Here is the CV.': 'Hawn hu s-CV.',
  'Here is LinkedIn.': 'Hawn hu LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Hawn hu GitHub, bil-kodiċi tal-proġetti.',
  'Here is Google Scholar, with all his papers.': 'Hawn hu Google Scholar, bl-artikli kollha.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Ara: huwa jikteb il-query u verifikatur jaqraha. Titħaddem biss query sikura.',
  'I could not find that on this page. You can ask Harshit here.':
    'Dan ma stajtx insibu f’din il-paġna. Tista’ tistaqsi lil Harshit hawn.',
  'Want to know more?': 'Tixtieq tkun taf aktar?',
  'Stop the tour': 'Waqqaf id-dawra',
  'Show me around': 'Ħudni dawra',
  'Show me LungMate': 'Urini LungMate',
  'Turn the checker off': 'Itfi l-verifikatur',
  'Make the music faster': 'Għaġġel il-mużika',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Infittex f’din il-paġna u nagħfas il-buttuni tagħha. Hawn ma jaħdem l-ebda mudell tal-IA, u leħni huwa magħmul minn kompjuter.',
  'Ask, or say where to go': 'Staqsi, jew għid fejn trid tmur',
  Go: 'Mur',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Jien l-assistent ta’ Harshit, il-vleġġa f’din il-paġna. Infittex fiha u nagħfas il-buttuni tagħha għalik. Fija ma jaħdem l-ebda mudell tal-IA.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar huwa inġinier tal-IA u student tal-Master fit-tagħlim awtomatiku fil-KTH fi Stokkolma. Jibni aġenti tal-IA u jittestja fejn ifallu.',
  'That is a question for Harshit himself. You can write to him here.':
    'Dik hija mistoqsija għal Harshit innifsu. Tista’ tiktiblu hawn.',
  'You can write to Harshit here. He usually replies within a day.':
    'Tista’ tikteb lil Harshit hawn. Is-soltu jwieġeb fi żmien ġurnata.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit joqgħod fi Stokkolma, u huwa lest li jmur joqgħod kullimkien fl-Ewropa.',
  'That is not on this page. You can ask Harshit himself.':
    'Dan ma jinsabx f’din il-paġna. Tista’ tistaqsi lil Harshit innifsu.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Jibni aġenti li jistaqsu qabel ma jaġixxu, u jittestja fejn ifallu l-mudelli. Il-kodiċi tal-biċċa l-kbira tal-proġetti tiegħu huwa pubbliku, għalhekk tista’ tivverifikah.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Ibda b’Ask the Bank. Warajh hemm test veru: wieġeb tajjeb 56 minn 65 mistoqsija, kontra 24 b’regoli sempliċi.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit mistenni jiggradwa mill-KTH f’Ġunju 2027. Flimkien mal-istudji tiegħu, jagħmel riċerka fil-Karolinska Institutet.',
  'You are welcome!': 'M’hemmx imniex!',
  'Hello! Ask me about Harshit, or tell me where to go.': 'Merħba! Staqsini dwar Harshit, jew għidli fejn trid tmur.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Merħba! Jien l-assistent ta’ Harshit. Staqsini dwaru, jew għidli fejn trid tmur.',
  "Harshit's assistant": 'L-assistent ta’ Harshit',
  'LLM evaluation studies': 'Studji ta’ evalwazzjoni tal-LLMs',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Parteċipant imħallas, għal Google DeepMind u Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'It-tim uża filmati minn drone ta’ salib it-toroq wieħed f’Aachen, il-Ġermanja. Kejlu jekk rotta hijiex possibbli, mhux kemm hi qrib ta’ dik vera.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Jismu flow matching. Kull tikka tibda f’post bl-addoċċ, u netwerk newrali jgħidilha lejn fejn timxi, ftit ftit. Għall-karozzi, ir-riżultat huwa rotta.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Użaw 698 klipp u cross-validation nested. Bħala kontroll, meddew il-klipps u mbagħad reġgħu ġabuhom kif kienu. Dan inaqqas biss madwar 11-il punt, għalhekk il-biċċa l-kbira tal-waqgħa ġejja mit-tempo.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Hawn tara kif mistoqsija waħda ssir risposta, u kif Harshit jivverifika li r-risposti huma korretti. Itfi parti waħda u ara x’jiġri mill-punteġġ.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit rebaħ ir-Raman Award darbtejn, għar-riċerka u l-innovazzjoni fil-VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Ma’ timijiet fil-VIT, Harshit ippreżenta applikazzjoni waħda għal privattiva u rreġistra disinn wieħed, it-tnejn għal apparati ta’ sikurezza.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit ħa sehem fi studji ta’ evalwazzjoni tal-mudelli lingwistiċi kbar bħala parteċipant imħallas, għal Google DeepMind u Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Il-lingwi materni ta’ Harshit huma l-Ingliż u l-Ħindi. L-Iżvediż tiegħu huwa f’livell ta’ prinċipjant, u għadu qed jitgħallem.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit qed jistudja t-tagħlim awtomatiku fil-KTH Royal Institute of Technology fi Stokkolma. Mistenni jiggradwa f’Ġunju 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit studja l-elettronika u l-komunikazzjoni fil-Vellore Institute of Technology fl-Indja, mill-2021 sal-2025. Organizza wkoll avvenimenti għall-grupp tal-istudenti tal-IEEE.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit huwa Ambaxxatur tal-Istudenti Internazzjonali. Jgħin lill-istudenti internazzjonali futuri jsiru jafu l-programm tat-Tagħlim Awtomatiku tal-KTH.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'L-aktar Python u SQL. Dawn huma l-għodod li jaħdem bihom Harshit.',
  'Ask me': 'Staqsini',
  'Skip to the content': 'Aqbeż għall-kontenut',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'F’din il-paġna m’hemmx indirizz tal-email, iżda l-formola tmur direttament għand Harshit. Is-soltu jwieġeb fi żmien ġurnata.',
  Working: 'Qed jaħdem',
  Listening: 'Qed jisma’',
  'Explain this part': 'Spjega din il-parti',
  Searching: 'Qed ifittex',
  Reading: 'Qed jaqra',
  Writing: 'Qed jikteb',
  'best of': 'l-aħjar minn',
  passages: 'passaġġ',
  'Jul to Dec 2026': 'Lulju sa Diċembru 2026',
  'Harshit builds AI agents, then tries to break them.': 'Harshit jibni aġenti tal-IA, u mbagħad jipprova jkissirhom.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'Id-demo ta’ PatchPilot f’din il-paġna hija sekwenza mħejjija minn qabel, mhux mudell tal-IA fil-ħin reali.',
  Speaking: 'Qed jitkellem',
  'Dark mode': 'Modalità skura',
  'Light mode': 'Modalità ċara',
  'Who is Harshit?': 'Min hu Harshit?',
  'Why should we hire him?': 'Għaliex għandna nimpjegawh?',
  'Can I hire him?': 'Nista’ nimpjegah?',
  'When can he start?': 'Meta jista’ jibda?',
  'Does he need a visa?': 'Għandu bżonn viża?',
  'How can I contact him?': 'Kif nista’ nikkuntattjah?',
  'Where does he work?': 'Fejn jaħdem?',
  'How much experience does he have?': 'Kemm għandu esperjenza?',
  'Which programming languages does he use?': 'Liema lingwi tal-ipprogrammar juża?',
  'Where did he study?': 'Fejn studja?',
  'Where does he live?': 'Fejn joqgħod?',
  'Which languages does he speak?': 'Liema lingwi jitkellem?',
  'What is his best project?': 'X’inhu l-aħjar proġett tiegħu?',
  'When does he graduate?': 'Meta jiggradwa?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Student tal-Master fit-tagħlim awtomatiku fil-KTH fi Stokkolma, u intern fir-riċerka fil-Karolinska Institutet. Ħdimt part-time bħala inġinier tal-IA ma’ Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'fit-tagħlim awtomatiku jew fis-sistemi aġentiċi, mis-sajf tal-2027, kullimkien fl-Ewropa',
  'I train models, build agents, and measure where they go wrong.':
    'Inħarreġ mudelli, nibni aġenti, u nkejjel fejn jiżbaljaw.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Qed intemm il-Master fit-tagħlim awtomatiku fil-KTH fi Stokkolma. Fil-Karolinska Institutet inħarreġ mudelli ġenerattivi li jimitaw il-movimenti ċkejknin li jagħmlu għajnejna, għax ir-reġistrazzjonijiet veri huma rari.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Fl-2026 bnejt ukoll aġenti tal-IA ma’ Massive Dynamic Sweden li jabbozzaw u jirrevedu politiki tas-sigurtà, u kull bidla tiġi approvata minn persuna. Fil-proġetti tiegħi stess, aġent isewwi l-kodiċi, u sistema oħra twieġeb mistoqsijiet minn bażi tad-data b’miljun ringiela.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Qabel dan ħdimt fuq l-immaġini tal-kanċer fit-Tata Memorial Hospital, u fuq antenni u radar fl-aġenziji tal-Indja għar-riċerka spazjali u tad-difiża. Hemmhekk ħdimt bi slajds tat-tessut u simulazzjonijiet ta’ antenni.',
  'Looking for a full-time role from summer 2027': 'Qed infittex impjieg full-time mis-sajf tal-2027',
  'Agentic systems engineer': 'Inġinier tas-sistemi aġentiċi',
  'Applied scientist': 'Xjenzat applikat',
  'In Stockholm or anywhere in Europe.': 'Fi Stokkolma jew kullimkien fl-Ewropa.',
  Publications: 'Pubblikazzjonijiet',
  '190 citations, first author on eight': '190 ċitazzjoni, l-ewwel awtur fi tmienja',
  Inventions: 'Invenzjonijiet',
  '1 design patent registered, 1 patent filed': '1 disinn irreġistrat, applikazzjoni 1 għal privattiva',
  Roles: 'Irwoli',
  'Research, industry and a rocket team, in Sweden and India':
    'Riċerka, industrija u tim tar-rokits, fl-Iżvezja u fl-Indja',
  'Studying now': 'Studji kurrenti',
  'Aug 2025': 'Aww 2025',
  done: 'lest',
  'Jun 2027': 'Ġun 2027',
  Completed: 'Komplut',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. fl-Inġinerija Elettronika u tal-Komunikazzjoni',
  'Active now': 'Attiv bħalissa',
  'What it was about, how I did it, and what came out. Newest first.':
    'Dwar xiex kien, kif għamiltu, u x’ħareġ minnu. L-aktar riċenti l-ewwel.',
  'Next: your team?': 'Li jmiss: it-tim tiegħek?',
  'Full-time from summer 2027.': 'Full-time mis-sajf tal-2027.',
  'Working there now': 'Naħdem hemm bħalissa',
  Stockholm: 'Stokkolma',
  What: 'X’kien',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Għajnejna jagħmlu movimenti ċkejknin anke meta nħarsu lejn punt wieħed. Ir-reġistrazzjonijiet tajbin huma rari, għalhekk hemm ftit wisq data biex jitħarrġu l-mudelli.',
  How: 'Kif',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Qed inħarreġ mudell state-space bi flow matching f’PyTorch, fuq reġistrazzjonijiet reali tal-moviment tal-għajnejn. Qabbiltu ma’ żewġ tipi oħra ta’ mudelli ġenerattivi: diffusion u GAN.',
  Outcome: 'Riżultat',
  'In progress': 'Għaddej',
  'The work is still in progress, so there are no results to show yet.':
    'Ix-xogħol għadu għaddej, għalhekk għad m’hemmx riżultati x’nuru.',
  'What it was about, and how': 'Dwar xiex kien, u kif',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Il-politiki tas-sigurtà kienu jsiru bl-idejn, pass pass. Ma’ tim żgħir, bnejt l-IA għal żewġ prodotti taċ-ċibersigurtà: O-⁠LISTIC u KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: aġenti Python b’LangGraph li jagħmlu mistoqsijiet, imbagħad jabbozzaw, jeditjaw u jirrevedu politika. KIOKU, pjattaforma ta’ taħriġ: IA li tarma moduli ta’ taħriġ u tagħżel l-eżerċizzji li tim ikollu l-aktar bżonn.',
  'cybersecurity products': 'prodotti taċ-ċibersigurtà',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'L-aġenti jistaqsu, jabbozzaw, jeditjaw u jirrevedu, u kull bidla tiġi approvata minn persuna. Il-funzjonijiet ta’ KIOKU ġew integrati fil-prodott.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Is-software tat-titjir irid jiġi ttestjat qabel ma jtir, iżda ħadd ma jista’ jniedi rokit għal kull test.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Ħdimt fuq Freyja, simulatur hardware-in-the-loop: elettronika vera taħdem ma’ partijiet simulati tar-rokit, fil-ħin reali. Ħdimt ukoll fuq it-testijiet u l-validazzjoni tas-sistema.',
  'Real time': 'Ħin reali',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'It-tim jista’ jittestja u jivvalida s-software inkorporat tat-titjir tiegħu fuq l-art.',
  'India’s defence research organisation': 'L-organizzazzjoni tal-Indja għar-riċerka fid-difiża',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Radar phased-array imexxi r-raġġ tiegħu b’mijiet ta’ antenni żgħar. X’jiġri meta xi wħud minnhom ifallu?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Immudellajt array ta’ 8 × 60 f’MATLAB b’interfaċċa li taġġorna fil-ħin reali, u analizzajt kif jiddgħajjef ir-radar.',
  'antennas in the model': 'antenni fil-mudell',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Għodda li turi l-effett minnufih, u analiżi li tgħin fid-disinn ta’ radar li jittollera l-ħsarat.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'It-tobba jistudjaw in-nuklei taċ-ċelloli fit-tessut biex jiġġudikaw tumur. Liema mudell jimmarkalhom il-kontorn l-aħjar?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Qabbilt U-Net ma’ YOLOv8 fuq 37 slajd tat-tessut minn seba’ organi. Użajt Grad-CAM u SHAP biex nuri lit-tobba x’qed iħarsu lejh il-mudelli.',
  'recall: how much of the nuclei U-Net found': 'recall: is-sehem tan-nuklei li sab U-Net',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net għamel kontorni aktar nodfa, b’recall ta’ 0.82 u IoU ta’ 0.63 (kemm il-kontorni jaqblu fuq xulxin). YOLOv8 kellu bżonn madwar 24% inqas ħin bi preċiżjoni simili.',
  'India’s space agency': 'L-aġenzija spazjali tal-Indja',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Is-satelliti tas-salvataġġ jirċievu sejħiet ta’ għajnuna. Is-sinjali tagħhom ikunu dgħajfin ħafna meta jaslu fl-art.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Ottimizzajt array simulat ta’ antenni, 16 × 16, f’Ansys HFSS, u mexxejt ir-raġġ tiegħu b’żewġ metodi, MVDR u LCMV.',
  'antennas in the simulation': 'antenni fis-simulazzjoni',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Sinjal li jispikka b’mod aktar ċar mill-istorbju: aktar minn 20% aħjar fis-simulazzjoni.',
  'Which TV adverts move people, and how much?': 'Liema reklami tat-TV jolqtu lin-nies, u kemm?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Bnejt pipeline f’Python li tnaddaf id-data tal-istħarriġ u tagħmel analiżi tas-sentiment fuq it-tweġibiet għal aktar minn 200 reklam.',
  'survey answers': 'risposta fi stħarriġ',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Kemm in-nies qalu li laqathom kull reklam, fuq aktar minn għaxar skali ta’ persważjoni.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'L-istampi juru dwar xiex kien kull impjieg. Mhumiex data jew riżultati minn dawk l-impjiegi.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Sitt problemi, u x’bnejt biex insolvihom. Agħżel waħda u ppruvaha.',
  'The problem': 'Il-problema',
  'The answer is in the database, but only people who know SQL can get it out.':
    'It-tweġiba qiegħda fil-bażi tad-data, iżda biss min jaf l-SQL jista’ joħroġha.',
  'What I built': 'X’bnejt',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Int tistaqsi bl-Ingliż sempliċi. Hu jikteb l-SQL għal bażi tad-data ta’ bank b’miljun ringiela, jivverifikah, u jurihulek.',
  'The result': 'Ir-riżultat',
  '56 of 65': '56 minn 65',
  'test questions right. Simple rules got 24.': 'mistoqsija tat-test imwieġba tajjeb. Regoli sempliċi ġabu 24.',
  'Pick a question and watch the answer being built.': 'Agħżel mistoqsija u ara t-tweġiba tinbena.',
  'A script crashes, and somebody has to stop and find out why.':
    'Skript jikkraxxja, u xi ħadd ikollu jieqaf biex isib għaliex.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Aġent li jaqra l-iżball, jiftakar kull soluzzjoni li ħadmet, u jikteb waħda ġdida meta jkun hemm bżonn.',
  '0 LLM calls': '0 sejħiet LLM',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'għal bug li diġà sewwa qabel. LLM tfisser mudell lingwistiku kbir. Intwera fuq skript ta’ eżempju wieħed, u xejn ma jinbidel sakemm ma tapprovahx.',
  'Watch it find the bug, then press Approve fix.': 'Arah isib il-bug, imbagħad agħfas “Approva”.',
  'This dance classifier had mostly learned the tempo': 'Dan il-klassifikatur taż-żfin kien tgħallem l-aktar it-tempo',
  'KTH group project': 'Proġett ta’ grupp fil-KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Mudell jagħraf iż-żfin tas-sala mill-awdjo. Jaf iż-żifna, jew il-veloċità biss?',
  'What we built': 'X’bnejna',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Test li jdoqq l-istess mużika ftit aktar mgħaġġla jew aktar bil-mod, fl-istess ton.',
  '82% to 18%': 'Minn 82% għal 18%',
  'is how far the score falls when the music plays 10% faster.':
    'jinżel il-punteġġ meta l-mużika tindaqq 10% aktar mgħaġġla.',
  'Drag the tempo and watch the red number.': 'Iġbed it-tempo u ara n-numru l-aħmar.',
  'Car paths that stay on the road': 'Rotot tal-karozzi li jibqgħu fit-triq',
  'A model that guesses where cars go next often drives them off the road.':
    'Mudell li jbassar fejn se jmorru l-karozzi spiss joħroġhom mit-triq.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Mudell ġenerattiv li jiġi ggwidat minn limiti sempliċi waqt li qed ibassar: fejn hi t-triq, u x’tista’ tagħmel karozza.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'tar-rotot jirrispettaw il-limiti tat-triq, tal-veloċità u tal-aċċellerazzjoni. Mingħajrhom kienu 72%.',
  'Switch the rules on and watch the red paths disappear.': 'Ixgħel ir-regoli u ara r-rotot ħomor jisparixxu.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'CT scan ikollu mijiet ta’ sezzjonijiet, u tumur żgħir faċli jaħrablek.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Għodda desktop li timmarka t-tumur f’sezzjoni u tagħti daqs approssimattiv.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'punteġġ ta’ skoperta fuq sezzjonijiet tat-test. Xi pazjenti tat-test jistgħu jkunu wkoll fid-data tat-taħriġ. Il-proġett sar l-artiklu tiegħi bħala l-ewwel awtur f’IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Mibni fuq 6,789 sezzjoni annotata. Id-daqs huwa approssimattiv, mhux kejl mediku.',
  'Where would you look for the tumour? Click on the scan.': 'Fejn kont tfittex it-tumur? Ikklikkja fuq l-iscan.',
  'You first, then the model.': 'L-ewwel int, imbagħad il-mudell.',
  Type: 'Tip',
  'How sure it is': 'Kemm hu żgur',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Scans veri minn kollezzjoni pubblika, bit-tweġibiet tal-verżjoni ibrida. Jista’ jkun li l-mudell ra xi wħud minnhom waqt it-taħriġ. Mhijiex għodda medika.',
  'Team project at VIT': 'Proġett ta’ tim fil-VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Meta xi ħadd iweġġa’ waħdu f’sit perikoluż, l-għajnuna tista’ tasal tard wisq.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Apparat li jintlibes u jibgħat il-qari tal-gass, tal-post u tal-polz, u d-disinn ta’ apparat li jinduna b’waqgħa u jirreaġixxi.',
  '1 patent filed': 'Applikazzjoni 1 għal privattiva',
  'and one design patent registered, with teams at VIT.': 'u disinn irreġistrat wieħed, ma’ timijiet fil-VIT.',
  'Switch between the two devices.': 'Aqleb bejn iż-żewġ apparati.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Tpinġija sempliċi tal-idea. Hemm aktar dwar iż-żewġ apparati taħt Riċerka.',
  'Next project:': 'Il-proġett li jmiss:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Agħżel ħila biex tara fejn użajtha. Kull marka żgħira hija post wieħed.',
  'Human approval': 'Approvazzjoni umana',
  'Vector search': 'Tfittxija bil-vetturi',
  Evaluation: 'Evalwazzjoni',
  'State-space models': 'Mudelli state-space',
  'Embedded systems': 'Sistemi inkorporati',
  'Signal processing': 'Ipproċessar tas-sinjali',
  'Used here': 'Użata hawn',
  English: 'Ingliż',
  Native: 'Materna',
  Hindi: 'Ħindi',
  Swedish: 'Żvediż',
  'Beginner, learning now': 'Prinċipjant, qed nitgħallem',
  citations: 'ċitazzjoni',
  'Co-author': 'Koawtur',
  'First author': 'L-ewwel awtur',
  'Design patent registered': 'Disinn irreġistrat',
  'Fall protection device': 'Apparat ta’ protezzjoni mill-waqgħat',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Kaxxa taħt kull gallarija. Kamera tinduna b’persuna li qed taqa’, u kaxxa iktar ’l isfel tispara xibka b’saħħitha. Ħdimt fuq il-mudell li jara l-waqgħa.',
  'Design number': 'Numru tad-disinn',
  Registered: 'Irreġistrat',
  '28 October 2024': '28 ta’ Ottubru 2024',
  Office: 'Uffiċċju',
  'The Patent Office, India': 'L-Uffiċċju tal-Privattivi, l-Indja',
  'See the certificate': 'Ara ċ-ċertifikat',
  'Patent filed': 'Privattiva applikata',
  'Safety helmet and wearable': 'Elmu tas-sikurezza u apparat li jintlibes',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Ikejjel il-gass, il-post u l-polz f’postijiet tax-xogħol perikolużi, u jibgħat il-qari b’radju b’medda twila.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Qed timpjega għat-tagħlim awtomatiku jew sistemi aġentiċi fl-2027? Iktibli.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Tagħlim awtomatiku, sistemi aġentiċi, riċerka applikata: għidli dwar l-irwol. Is-soltu nwieġeb fi żmien ġurnata.',
  'The model reads the scan.': 'Il-mudell qed jaqra l-iscan.',
  'The model marks another area.': 'Il-mudell jimmarka żona oħra.',
  Adenocarcinoma: 'Adenokarċinoma',
  'Small cell carcinoma': 'Karċinoma taċ-ċelluli ż-żgħar',
  'Large cell carcinoma': 'Karċinoma taċ-ċelluli l-kbar',
  'Squamous cell carcinoma': 'Karċinoma taċ-ċelluli skwamużi',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Iva, żgur! Harshit qed ifittex impjieg full-time fit-tagħlim awtomatiku jew fis-sistemi aġentiċi mis-sajf tal-2027. Tista’ tiktiblu hawn.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit qed ifittex impjieg full-time fit-tagħlim awtomatiku jew fis-sistemi aġentiċi mis-sajf tal-2027, fi Stokkolma jew xi mkien ieħor fl-Ewropa.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit huwa intern fir-riċerka fil-Karolinska Institutet fi Stokkolma. Sa Diċembru 2026 kien ukoll inġinier tal-IA part-time ma’ Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit itemm il-Master tiegħu f’Ġunju 2027. Ilu intern fir-riċerka fil-Karolinska minn Ġunju 2026, kien inġinier tal-IA part-time minn Lulju sa Diċembru 2026, u qabel dan għamel tliet internships qosra.',
  'What kind of job is he looking for?': 'X’tip ta’ xogħol qed ifittex?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'Ma’ Massive Dynamic Sweden, Harshit u tim żgħir bnew l-IA għal żewġ prodotti veri taċ-ċibersigurtà. Staqsih kemm wasal ’il quddiem kull wieħed minnhom.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate isib tumuri tal-pulmun fis-CT scans. Ikklikkja fejn kont tħares, imbagħad ara x’jimmarka l-mudell.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Dawn huma l-impjiegi u l-internships tiegħu. Dawl aħdar ifisser li għadu jaħdem hemm, u wieħed aħmar ifisser li ntemm.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Kull linja tmur minn ħila sal-post fejn użaha Harshit. Agħżel waħda u ara.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'L-apparat ta’ protezzjoni mill-waqgħat huwa disinn irreġistrat mal-Uffiċċju tal-Privattivi tal-Indja. Il-kameras jindunaw b’persuna li qed taqa’, u tiġi sparata xibka. Harshit ħadem fuq il-mudell li jara l-waqgħa.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit irreġistra disinn wieħed u applika għal privattiva waħda. L-apparat ta’ protezzjoni mill-waqgħat huwa disinn irreġistrat mal-Uffiċċju tal-Privattivi tal-Indja. Il-kameras jindunaw b’persuna li qed taqa’, u tiġi sparata xibka. Harshit ħadem fuq il-mudell li jara l-waqgħa.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Għall-aġenti, Harshit juża LangGraph, tool calling, RAG bi tfittxija ibrida, text-to-SQL, guardrails u evalwazzjoni.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Għat-tagħlim awtomatiku, Harshit juża PyTorch, flow matching, mudelli state-space, diffusion, transformers, viżjoni tal-kompjuter, Grad-CAM u SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Għall-inġinerija tas-software, Harshit juża Python, SQL, FastAPI, PostgreSQL, Docker, MLflow u MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit iħarreġ mudelli, jibni aġenti, u jkejjel fejn jiżbaljaw.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit qed itemm il-Master tiegħu fit-tagħlim awtomatiku fil-KTH fi Stokkolma. Fil-Karolinska Institutet iħarreġ mudelli ġenerattivi li jimitaw il-movimenti ċkejknin li jagħmlu għajnejna, għax ir-reġistrazzjonijiet veri huma rari.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Fl-2026 Harshit bena wkoll aġenti tal-IA ma’ Massive Dynamic Sweden li jabbozzaw u jirrevedu politiki tas-sigurtà, u kull bidla tiġi approvata minn persuna. Fil-proġetti tiegħu stess, aġent isewwi l-kodiċi, u sistema oħra twieġeb mistoqsijiet minn bażi tad-data b’miljun ringiela.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Qabel dan, Harshit ħadem fuq l-immaġini tal-kanċer fit-Tata Memorial Hospital, u fuq antenni u radar fl-aġenziji tal-Indja għar-riċerka spazjali u tad-difiża. Hemmhekk ħadem bi slajds tat-tessut u simulazzjonijiet ta’ antenni.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit għandu 16-il pubblikazzjoni, bejn artikli u kapitli ta’ kotba, u huwa l-ewwel awtur ta’ tmienja minnhom. Ġew iċċitati 190 darba.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit kellu seba’ rwoli fir-riċerka, fl-industrija u f’tim tar-rokits tal-istudenti, fl-Iżvezja u fl-Indja.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Għall-elmu tas-sikurezza u l-apparat li jintlibes ġiet ippreżentata applikazzjoni għal privattiva. Ikejjel il-gass, il-post u l-polz f’postijiet tax-xogħol perikolużi, u jibgħat il-qari b’radju b’medda twila.',
  'You and the model agree.': 'Int u l-mudell taqblu.',
  'The model marks this area.': 'Il-mudell jimmarka din iż-żona.',
  Gas: 'Gass',
  Location: 'Post',
  Pulse: 'Puls',
  'The camera on the 4th floor sees somebody fall.': 'Il-kamera fuq sular 4 tara lil xi ħadd jaqa’.',
  'A signal runs down to the 2nd floor.': 'Sinjal jinżel sa sular 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Hemm il-kaxxa toħroġ żewġ arbli teleskopiċi u tiftaħ xibka.',
  'The net catches the person.': 'Ix-xibka taqbad lill-persuna.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Iwieġbu mistoqsijiet mid-data tiegħek, jabbozzaw dokumenti u jsewwu l-kodiċi. Xejn ma jinbidel qabel ma persuna tapprovah.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'L-aġenti tiegħu jwieġbu mistoqsijiet mid-data, jabbozzaw dokumenti u jsewwu l-kodiċi. Xejn ma jinbidel qabel ma persuna tapprovah.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Dan hu dak li tara l-kamera fil-kaxxa. Il-mudell iħares lejn kull stampa, jinjora l-għasfur, isib lill-persuna u jiddeċiedi li hija waqgħa. Imbagħad tinfetaħ ix-xibka. Harshit ħadem fuq dan il-mudell.',
  'What the camera sees': 'X’tara l-kamera',
  'Look at the whole picture once': 'Ħares lejn l-istampa kollha darba',
  'Find the person, ignore the bird': 'Sib lill-persuna, injora l-għasfur',
  'It is a fall: open the net': 'Hija waqgħa: iftaħ ix-xibka',
  'A simulation. The design uses a YOLO model.': 'Din hija simulazzjoni. Id-disinn juża mudell YOLO.',
  'Finding this weak spot was the goal.': 'L-għan kien proprju li nsibu dan il-punt dgħajjef.',
  Citations: 'Ċitazzjonijiet',
  'Papers and chapters': 'Artikli u kapitoli',
  'h-index': 'Indiċi h',
  'i10-index': 'Indiċi i10',
  'Every dot is one citation: another paper that refers to my work.':
    'Kull tikka hija ċitazzjoni waħda: artiklu ieħor li jirreferi għax-xogħol tiegħi.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Kull ċirku huwa artiklu jew kapitlu ta’ ktieb. Iktar ma jkun kbir, iktar ikun iċċitat.',
  'I am the first author of these eight.': 'Jien l-ewwel awtur ta’ dawn it-tmienja.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Sitt artikli għandhom mill-inqas sitt ċitazzjonijiet kull wieħed. Dan jagħti indiċi h ta’ 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Ħames artikli għandhom mill-inqas għaxar ċitazzjonijiet kull wieħed. Dan jagħti indiċi i10 ta’ 5.',
  'By topic': 'Skont it-tema',
  'By year': 'Skont is-sena',
  'Medical imaging': 'Immaġni medika',
  'Internet of Things': 'Internet tal-Oġġetti',
  'Materials and electronics': 'Materjali u elettronika',
  'Book chapter': 'Kapitlu ta’ ktieb',
  Preprint: 'Preprint',
  'Show all 17': 'Uri s-17 kollha',
  'Show fewer': 'Uri inqas',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Kull tikka hija ċitazzjoni waħda. L-indiċi h ta’ Harshit huwa 6: sitt artikli għandhom mill-inqas sitt ċitazzjonijiet kull wieħed. L-indiċi i10 tiegħu huwa 5.',
  'Done. The page speaks your language now.': 'Lest. Il-paġna issa titkellem bil-lingwa tiegħek.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit ilu jistudja fil-KTH minn Awwissu 2025. Qabel dan, studja fil-VIT fl-Indja, mill-2021 sal-2025.',
};

export const drawnWords = {
  question: 'Mistoqsijiet',
  plan: 'Pjan',
  search: 'Tfittxija',
  code: 'Kodiċi',
  data: 'Data',
  model: 'Mudell',
  check: 'Verifika',
  answer: 'Risposti',
  board: 'Riżultat simulat',
  retry: 'Erġa’ pprova',
};

export const phrases = {
  show: ['ħudni għand', 'mur għal', 'urini', 'ħudni', 'iftaħ', 'mur', 'ara'],
  stop: ['ieqaf', 'waqqaf', 'stop'],
};
