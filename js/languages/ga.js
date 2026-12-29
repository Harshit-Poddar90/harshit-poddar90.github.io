// Irish. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Teanga',
  'Hire me': 'Fostaigh mé',
  About: 'Fúm',
  Projects: 'Tionscadail',
  Agents: 'Gníomhairí',
  Experience: 'Taithí',
  Education: 'Oideachas',
  Skills: 'Scileanna',
  Research: 'Taighde',
  'I build AI agents, then try to break them.':
    'Tógaim gníomhairí intleachta saorga, ansin déanaim iarracht iad a bhriseadh.',
  'Looking for a full-time role': 'Ag lorg poist lánaimseartha',
  'from summer 2027, anywhere in Europe': 'ó shamhradh 2027, áit ar bith san Eoraip',
  'Machine learning engineer': 'Innealtóir meaisínfhoghlama',
  'AI engineer': 'Innealtóir IS',
  'LLM agents and evaluation': 'Gníomhairí LLM agus measúnú',
  'Generative models': 'Samhlacha giniúnacha',
  'Computer vision': 'Amharc ríomhaire',
  'Download CV': 'Íoslódáil an CV',
  'About me': 'Fúm',
  'Looking for': 'Ag lorg',
  Studying: 'Ag staidéar',
  Now: 'Anois',
  Contact: 'Teagmháil',
  'Write to me': 'Scríobh chugam',
  or: 'nó',
  'Repairs code': 'Deisíonn cód',
  'English to SQL': 'Béarla go SQL',
  'Car paths': 'Conairí cairr',
  'Guesses car routes': 'Tuarann tiomáint',
  'Dance or tempo': 'Damhsa nó luas',
  'Tests a music model': 'Tástálann samhail cheoil',
  'Finds tumours': 'Aimsíonn siadaí',
  'Safety devices': 'Gléasanna cosanta',
  'Gas and falls': 'Gás agus titim',
  'PatchPilot repairs crashing Python code': 'Deisíonn PatchPilot cód Python a chliseann',
  'LLM calls': 'glaonna LLM',
  'fixes remembered': 'réitigh i gcuimhne',
  'How it works': 'Conas a oibríonn sé',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'Meaisín staide in LangGraph a stopann roimh gach athrú. Déantar veicteoir de gach traceback agus cuardaítear in pgvector é. Má tá an chosúlacht os cionn 0.90, úsáidtear an réiteach atá stóráilte arís agus ní dhéantar aon ghlao LLM. Mura bhfuil, scríobhann Gemini paiste, ritear an script arís, agus sábháiltear an réiteach nuair atá an earráid bhunaidh imithe. Taifeadann MLflow gach prompt, líon na tokens agus an t-am a thóg gach céim.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Níl bosca gainimh ná teorainn ama aige go fóill, mar sin ná tabhair dó ach cód a bhfuil muinín agat as. Ciallaíonn “deisithe” go bhfuil an chéad earráid imithe, ní go n-éiríonn le gach tástáil. Leanann an taispeántas seo an script shamplach sa stór cóid. Cuireadh dhá fhabht sa script sin d’aon ghnó.',
  'See PatchPilot on GitHub': 'PatchPilot ar GitHub',
  Run: 'Rith',
  Think: 'Smaoinigh',
  'Ask you': 'Iarr cead',
  Fix: 'Deisigh',
  'The script crashed': 'Chlis an script',
  'Ask the Bank answers questions with SQL you can check':
    'Freagraíonn Ask the Bank ceisteanna le SQL is féidir leat a sheiceáil',
  'What is the average account balance?': 'Cad é meániarmhéid na gcuntas?',
  'How many loans defaulted?': 'Cé mhéad iasacht a chuaigh i mainneachtain?',
  'How many gold cards were issued in 1996?': 'Cé mhéad cárta óir a eisíodh in 1996?',
  'Delete all the loans (DELETE FROM loan)': 'Scrios na hiasachtaí go léir (DELETE FROM loan)',
  Find: 'Aimsigh',
  Write: 'Scríobh',
  Check: 'Seiceáil',
  '76 loans': '76 iasacht',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    'Tháinig deireadh le 31 acu gan iad a bheith íoctha, agus tá 45 fós ar siúl ach i bhfiacha. Tagann an t-iarratas le gach freagra, ionas gur féidir le duine ar bith é a sheiceáil.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Seasann gach ponc do ró amháin, ach is rogha chumtha iad na poncanna a lasann. Sábháladh na chéad trí fhreagra ón leagan atá bunaithe ar rialacha. Taispeánann an ceann deireanach an seiceálaí ag diúltú do DELETE. Níl aon samhail bheo intleachta saorga ag rith anseo.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'Roghnaíonn BM25 agus cuardach veicteoirí le chéile na táblaí cearta. Sa tástáil thíos, úsáideadh meaitseáil téacs níos simplí in áit veicteoirí. Scríobhann an tsamhail SQL bunaithe ar chúig shampla aisghafa. Déanann parsálaí crann comhréire de, agus cuireann sé trí riail i bhfeidhm: SELECT amháin, liosta ceadaithe agus teorainn ar líon na rónna. Má theipeann ar iarratas, téann sé ar ais leis an teachtaireacht earráide bheacht, agus ceadaítear dhá dheisiúchán ar a mhéad.',
  'See the code and test questions': 'Féach ar an gcód agus ar na ceisteanna tástála',
  'No rules': 'Gan rialacha',
  'With rules': 'Le rialacha',
  'How we tested it': 'Conas a thástálamar é',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'D’úsáideamar taifeadtaí dróin d’acomhal amháin in Aachen na Gearmáine, as an tacar sonraí inD (Bock et al., 2020). Thomhaiseamar an raibh conair indéanta, ní cé chomh gar is a bhí sí don cheann fíor. Rinneamar comparáid idir trí bhealach leis na rialacha a chur isteach. An bealach ab fhearr ar chruth simplí tástála, d’fhág sé an tiomáint thuartha cúig huaire níos preabaí, mar sin níor leor an tástáil shimplí. Tá praghas ar na rialacha freisin: tá thart ar 11% níos lú éagsúlachta sna conairí, agus is lú a chasann siad.',
  'See our KTH group study': 'Féach ar ár staidéar grúpa ag KTH',
  of: 'as',
  'guesses stay on this road.': 'conair thuartha a fhanann ar an mbóthar seo.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Fanann na cinn bhána, fágann na cinn dhearga an bóthar, agus taispeánann an dath buí cá dtéann an carr. Is líníocht í seo le trácht cumtha, agus ní hí an tsamhail féin ná a cuid sonraí í.',
  'The method: random dots become a shape': 'An modh: déantar cruth de phoncanna randamacha',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Tugtar flow matching air. Tosaíonn gach ponc in áit randamach, agus deir líonra néarach leis cén treo ar cheart dó bogadh, beagán ar bheagán. I gcás carranna, is conair an toradh. Anseo, is fáinne é, an cruth simplí a thástálamar ar dtús.',
  'Random noise': 'Torann randamach',
  'Neural network': 'Líonra néarach',
  'New data': 'Sonraí nua',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 gearrthóg, 30 gné thondatha agus 20 gné rithime, random forest agus SVM, trasbhailíochtú neadaithe i gcúig chuid. Is iad scóir macro-F1 an random forest atá ar taispeáint. Mar thástáil rialaithe, shíneamar gearrthóga agus ansin thugamar ar ais iad go dtí a luas bunaidh. Ní chailltear ach thart ar 11 phointe leis sin, agus dá bhrí sin is ón luas a thagann an chuid is mó den titim, ní ón bpróiseáil.',
  'Read the study on GitHub': 'Léigh an staidéar ar GitHub',
  'Rhythm model': 'Samhail rithime',
  'Timbre model': 'Samhail tondatha',
  'Tempo alone': 'Gan ach luas',
  'Tempo change': 'Athrú luais',
  'Original tempo': 'Luas bunaidh',
  'Pure guessing would score 12.5%.': 'Gheofaí 12.5% trí bhuillí faoi thuairim a thabhairt.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Leanann na damhsóirí do luas. Coinníonn na soilse buí an buille bunaidh.',
  'LungMate finds lung tumours in CT scans': 'Aimsíonn LungMate siadaí scamhóige in íomhánna CT',
  'on test slices': 'ar shlisní tástála',
  'on validation slices': 'ar shlisní bailíochtaithe',
  'See LungMate on GitHub': 'LungMate ar GitHub',
  'Two safety devices for dangerous work': 'Dhá ghléas sábháilteachta d’obair chontúirteach',
  'Safety wearable': 'Gléas inchaite',
  'Fall protection': 'Cosaint ar thitim',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Seolann sé leibhéil gháis, suíomh agus cuisle ó láithreacha contúirteacha trí raidió fadraoin. Tá iarratas ar phaitinn comhdaithe.',
  'See the fall detector design': 'Féach ar dhearadh an bhrathadóra titime',
  'Inside an agent': 'Taobh istigh de ghníomhaire',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Conas a dhéantar freagra as ceist amháin, agus conas a sheiceálaim go bhfuil na freagraí ceart. Múch cuid amháin agus féach ar an scór.',
  'This is a simulation, not a measured result.': 'Is ionsamhlúchán é seo, ní toradh tomhaiste.',
  Clear: 'Glan',
  'Who are you?': 'Cé thú féin?',
  'AI engineer, part-time': 'Innealtóir IS, páirtaimseartha',
  'Two safety devices': 'Dhá ghléas sábháilteachta',
  '2021 to 2025': '2021 go 2025',
  'Machine learning in Sweden, electronics in India.': 'Meaisínfhoghlaim sa tSualainn, leictreonaic san India.',
  'M.Sc. Machine Learning': 'M.Sc. sa mheaisínfhoghlaim',
  'KTH Royal Institute of Technology, Stockholm': 'KTH Royal Institute of Technology, Stócólm',
  'B.Tech. Electronics and Communication': 'B.Tech. sa leictreonaic agus sa chumarsáid',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), an India',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Próiseáil comharthaí, córais leabaithe agus aeróga. Reáchtáil mé imeachtaí do chraobh mac léinn an IEEE.',
  'International Student Ambassador': 'Ambasadóir do mhic léinn idirnáisiúnta',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Cabhraím le mic léinn idirnáisiúnta na todhchaí aithne a chur ar chlár meaisínfhoghlama KTH.',
  'Read my KTH profile': 'Léigh mo phróifíl KTH',
  'Agents and LLMs': 'Gníomhairí agus LLManna',
  'Machine learning': 'Meaisínfhoghlaim',
  Engineering: 'Innealtóireacht',
  Languages: 'Teangacha',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 shaothar, idir pháipéir agus chaibidlí leabhar. Is príomhúdar mé ar ocht gcinn acu. Luadh 190 uair iad.',
  'Raman Award, twice': 'Raman Award, faoi dhó',
  'For research and innovation at VIT': 'As taighde agus nuálaíocht ag VIT',
  'Full list on Google Scholar': 'Liosta iomlán ar Google Scholar',
  'Your name': 'D’ainm',
  'Your email': 'Do ríomhphost',
  Message: 'Teachtaireacht',
  'Send message': 'Seol an teachtaireacht',
  'Czech koruna, averaged over 4,500 accounts.': 'Koruna na Seice, meán thar 4,500 cuntas.',
  '5 cards': '5 chárta',
  'It works out which columns hold “gold” and “1996”.': 'Oibríonn sé amach cé na colúin ina bhfuil “gold” agus “1996”.',
  Blocked: 'Blocáilte',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Ní cheadaítear ach iarratais SELECT. Níor shroich an ceann seo an bunachar sonraí riamh.',
  '10% slower': '10% níos moille',
  '5% slower': '5% níos moille',
  '2% slower': '2% níos moille',
  '2% faster': '2% níos tapúla',
  '5% faster': '5% níos tapúla',
  '10% faster': '10% níos tapúla',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Tá sé deartha chun titim ó airde a bhrath agus an chosaint a chur i bhfeidhm uaidh féin. Dearadh cláraithe.',
  'Personal project': 'Tionscadal pearsanta',
  'Research intern': 'Intéirneach taighde',
  'Jun 2026 to now': 'Meitheamh 2026 go dtí anois',
  'Simulation engineer in a student rocket team': 'Innealtóir ionsamhlúcháin i bhfoireann roicéad mac léinn',
  'Sep 2025 to Jun 2026': 'Meán Fómhair 2025 go Meitheamh 2026',
  'First-author paper': 'Páipéar mar phríomhúdar',
  'Summer intern': 'Intéirneach samhraidh',
  'Jun to Jul 2024': 'Meitheamh go hIúil 2024',
  'Nov to Dec 2023': 'Samhain go Nollaig 2023',
  'Sep to Oct 2023': 'Meán Fómhair go Deireadh Fómhair 2023',
  'Research assistant': 'Cúntóir taighde',
  'Mar to Jun 2023': 'Márta go Meitheamh 2023',
  India: 'An India',
  Approve: 'Ceadaigh',
  Block: 'Blocáil',
  'It has never seen this crash': 'Ní fhaca sé an cliseadh seo riamh',
  'Paused. May it fix this?': 'Ar sos. An bhfuil cead aige é seo a dheisiú?',
  'Approve fix': 'Ceadaigh é',
  Reject: 'Diúltaigh',
  Fixing: 'Á dheisiú',
  'First bug fixed, second one found': 'An chéad fhabht deisithe, an dara ceann aimsithe',
  'Another new crash': 'Cliseadh nua eile',
  'The script runs, and both fixes are saved': 'Ritheann an script, agus tá an dá réiteach sábháilte',
  'Break it again': 'Bris arís é',
  'It remembers this one': 'Is cuimhin leis an ceann seo',
  'It remembers this one too': 'Is cuimhin leis an ceann seo freisin',
  'Fixed again, with no new LLM calls': 'Deisithe arís, gan aon ghlao LLM nua',
  'You said no, so it stops': 'Dhiúltaigh tú, mar sin stopann sé',
  Sending: 'Á seoladh',
  'Thank you, your message is on its way.': 'Go raibh maith agat, tá do theachtaireacht ar an mbealach.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Níor éirigh leis sin. Scríobh chugam ar LinkedIn ina áit sin, le do thoil.',
  Tools: 'Uirlisí',
  Checker: 'Seiceálaí',
  'Second try': 'Dara hiarracht',
  'Several parts are off. Watch the errors grow.': 'Tá roinnt codanna múchta. Féach ar na hearráidí ag dul i méid.',
  'No tools: the agent answers without looking anything up.':
    'Gan uirlisí: freagraíonn an gníomhaire gan rud ar bith a chuardach.',
  'No checker: wrong answers go straight through.': 'Gan seiceálaí: téann freagraí míchearta díreach tríd.',
  'No second try: a caught mistake still goes out.': 'Gan dara hiarracht: fiú má aimsítear botún, seoltar amach é.',
  'Everything is on, so most answers are right.': 'Tá gach rud ar siúl, mar sin tá formhór na bhfreagraí ceart.',
  'So far in this demo': 'Go dtí seo sa taispeántas seo',
  'A scripted replay, not a live AI model.': 'Seicheamh réamhscríofa, ní samhail bheo intleachta saorga.',
  'This installs a missing part. Nothing changes until you approve.':
    'Suiteálann sé seo cuid atá ar iarraidh. Ní athróidh rud ar bith go dtí go gceadóidh tú é.',
  'That call does not exist. Nothing changes until you approve.':
    'Níl an glao sin ann. Ní athróidh rud ar bith go dtí go gceadóidh tú é.',
  'How often is it right?': 'Cé mhéad atá ceart?',
  'AI model (Claude Sonnet 5.6)': 'Samhail IS (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Rialacha simplí, gan IS',
  '56 of 65, 86%': '56 as 65, 86%',
  '24 of 65, 37%': '24 as 65, 37%',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Seasann gach líne do cheist tástála amháin. Leis an tsamhail intleachta saorga, dhiúltaigh sé freisin do na 5 cheist go léir nach bhfuil freagra orthu sna sonraí. Is rith amháin é seo, ón 24 Nollaig 2026, mar sin is dócha go bhfuil an fíorscór idir 76% agus 93%. Sa tástáil seo, níor ghá don seiceálaí aon iarratas a bhlocáil.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Cuireann an tástáil fíorthorthaí i gcomparáid leis na torthaí a rabhthas ag súil leo. Rith an tsamhail intleachta saorga mar ghníomhaire laistigh den phíblíne seo, in áit glao bheo API, agus níorbh fhéidir léi samplaí a bhí róchosúil le ceist tástála a fheiceáil. I bhformhór na gcásanna a chuaigh amú, bhí na fíricí cearta ann i gcruth eile, mar shampla le colún breise. Níor tugadh scór don tsamhail réamhshocraithe, Gemini.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Is é an scór ná mAP@0.5, tomhas caighdeánach do bhrathadóirí, ó shamhail shimplí YOLOv11s. Clúdaíonn na slisní tástála trí cinn de na ceithre chineál ailse, agus d’fhéadfadh othair ó na sonraí traenála a bheith iontu. Tá scór níos ísle ag dearadh hibrideach an pháipéir, a tógadh arís níos déanaí: 75% ar shlisní bailíochtaithe. Clúdaíonn siad dhá cheann de na ceithre chineál ailse.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Seo é Harshit. Tá sé ag staidéar ag KTH agus déanann sé taighde ag Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'Deisíonn PatchPilot cód Python a chliseann, ach iarrann sé cead ar dhuine sula n-athraíonn sé rud ar bith.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Cuir ceist i mBéarla, agus déanfaidh Ask the Bank iarratas ar bhunachar sonraí di, ceann is féidir leat a sheiceáil.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Tuarann an tsamhail seo cá rachaidh carr ina dhiaidh sin. Cuir na rialacha i bhfeidhm, agus fanfaidh na conairí tuartha ar an mbóthar.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Bhí an chuma ar an tsamhail seo go raibh eolas aici ar na damhsaí. I ndáiríre, luas an cheoil a bhí foghlamtha aici den chuid is mó.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Dhá ghléas d’obair chontúirteach: seolann ceann amháin léamha gáis, suímh agus cuisle, agus braitheann an ceann eile titim.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Seo an rud a tharlaíonn taobh istigh de ghníomhaire. Múch cuid amháin agus féach ar an scór ag titim.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Roinntear ceist ina céimeanna. Faigheann uirlisí na fíricí, scríobhann samhail an freagra, agus cuireann seiceálaí drochfhreagraí ar ais don dara hiarracht.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Tá Harshit ag déanamh staidéir ar mheaisínfhoghlaim ag KTH go dtí Meitheamh 2027. Roimhe sin, rinne sé staidéar ar leictreonaic san India.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Tá 16 shaothar foilsithe ag Harshit, idir pháipéir agus chaibidlí leabhar, agus is príomhúdar é ar ocht gcinn acu.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Dhá shampla: LungMate, faoi ailse scamhóige, agus staidéar ar chuasachriostail in Optical Materials. Tá an liosta iomlán ar Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Scríobh chuig Harshit anseo. Is gnách leis freagra a thabhairt laistigh de lá.',
  'Dark mode it is.': 'Tá an mód dorcha ar siúl anois.',
  'Light mode it is.': 'Tá an mód geal ar siúl anois.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Tá an seiceálaí múchta anois. Téann freagraí míchearta tríd, mar sin féach ar an scór.',
  'The checker is on again.': 'Tá an seiceálaí ar siúl arís.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Tá na huirlisí múchta anois. Caithfidh an tsamhail buille faoi thuairim a thabhairt, mar sin féach ar an scór.',
  'The tools are on again.': 'Tá na huirlisí ar siúl arís.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Bhain mé a chuid uirlisí den ghníomhaire. Caithfidh an tsamhail buille faoi thuairim a thabhairt anois, mar sin féach ar an scór.',
  'The music is 10% faster now. Look at the red line.': 'Tá an ceol 10% níos tapúla anois. Féach ar an líne dhearg.',
  'The music is 10% slower now. Look at the red line.': 'Tá an ceol 10% níos moille anois. Féach ar an líne dhearg.',
  'With the rules, the guesses stay on the road.': 'Leis na rialacha, fanann na conairí tuartha ar an mbóthar.',
  'Without rules, some guesses leave the road.': 'Gan rialacha, fágann roinnt conairí tuartha an bóthar.',
  'Approved. Now it repairs the script.': 'Ceadaithe. Deiseoidh sé an script anois.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Níor iarr sé cead fós. Fan cúpla soicind, agus ansin abair liom arís é.',
  'Here is the CV.': 'Seo é an CV.',
  'Here is LinkedIn.': 'Seo é LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Seo é GitHub, le cód na dtionscadal.',
  'Here is Google Scholar, with all his papers.': 'Seo é Google Scholar, leis na páipéir go léir.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Féach: scríobhann sé an t-iarratas agus léann seiceálaí é. Ní ritear ach iarratas sábháilte.',
  'I could not find that on this page. You can ask Harshit here.':
    'Níor aimsigh mé é sin ar an leathanach seo. Is féidir leat ceist a chur ar Harshit anseo.',
  'Want to know more?': 'Ar mhaith leat tuilleadh eolais?',
  'Stop the tour': 'Stop an turas',
  'Show me around': 'Tabhair turas dom',
  'Show me LungMate': 'Taispeáin LungMate dom',
  'Turn the checker off': 'Múch an seiceálaí',
  'Make the music faster': 'Déan an ceol níos tapúla',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Cuardaím an leathanach seo agus brúim a chuid cnaipí. Níl aon samhail intleachta saorga ag rith anseo, agus is ríomhaire a dhéanann mo ghuth.',
  'Ask, or say where to go': 'Cuir ceist, nó abair cá rachaimid',
  Go: 'Téigh',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Is mise cúntóir Harshit, an tsaighead ar an leathanach seo. Cuardaím an leathanach agus brúim a chuid cnaipí duit. Níl aon samhail intleachta saorga ag rith ionam.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Is innealtóir intleachta saorga é Harshit Poddar, agus mac léinn máistreachta sa mheaisínfhoghlaim ag KTH i Stócólm. Tógann sé gníomhairí intleachta saorga agus tástálann sé cá mbriseann siad.',
  'That is a question for Harshit himself. You can write to him here.':
    'Is ceist í sin do Harshit féin. Is féidir leat scríobh chuige anseo.',
  'You can write to Harshit here. He usually replies within a day.':
    'Is féidir leat scríobh chuig Harshit anseo. Is gnách leis freagra a thabhairt laistigh de lá.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Tá Harshit ina chónaí i Stócólm, agus tá sé sásta bogadh áit ar bith san Eoraip.',
  'That is not on this page. You can ask Harshit himself.':
    'Níl sé sin ar an leathanach seo. Is féidir leat ceist a chur ar Harshit féin.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Tógann sé gníomhairí a iarrann cead sula ngníomhaíonn siad, agus tástálann sé cá mbriseann samhlacha. Tá an cód don chuid is mó dá thionscadail poiblí, mar sin is féidir leat é a sheiceáil.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Tosaigh le Ask the Bank. Tá fíorthástáil taobh thiar de: 56 as 65 ceist ceart, i gcomparáid le 24 le rialacha simplí.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Tá Harshit ag súil le céim a bhaint amach ag KTH i mí an Mheithimh 2027. In éineacht lena chuid staidéir, déanann sé taighde ag Karolinska Institutet.',
  'You are welcome!': 'Tá fáilte romhat!',
  'Hello! Ask me about Harshit, or tell me where to go.':
    'Dia duit! Cuir ceist orm faoi Harshit, nó abair liom cá rachaimid.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Dia duit! Is mise cúntóir Harshit. Cuir ceist orm faoi, nó abair liom cá rachaimid.',
  "Harshit's assistant": 'Cúntóir Harshit',
  'LLM evaluation studies': 'Staidéir mheasúnaithe ar LLManna',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Rannpháirtí íoctha, do Google DeepMind agus Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'D’úsáid an fhoireann taifeadtaí dróin d’acomhal amháin in Aachen na Gearmáine. Thomhais siad an raibh conair indéanta, ní cé chomh gar is a bhí sí don cheann fíor.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Tugtar flow matching air. Tosaíonn gach ponc in áit randamach, agus deir líonra néarach leis cén treo ar cheart dó bogadh, beagán ar bheagán. I gcás carranna, is conair an toradh.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'D’úsáid siad 698 gearrthóg agus trasbhailíochtú neadaithe. Mar thástáil rialaithe, shín siad gearrthóga agus ansin thug siad ar ais iad go dtí a luas bunaidh. Ní chailltear ach thart ar 11 phointe leis sin, agus dá bhrí sin is ón luas a thagann an chuid is mó den titim.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Feiceann tú anseo conas a dhéantar freagra as ceist amháin, agus conas a sheiceálann Harshit go bhfuil na freagraí ceart. Múch cuid amháin agus féach ar an scór.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Bhuaigh Harshit an Raman Award faoi dhó, as taighde agus nuálaíocht ag VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Le foirne ag VIT, chomhdaigh Harshit iarratas amháin ar phaitinn agus chláraigh sé dearadh amháin, an dá cheann do ghléasanna sábháilteachta.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Ghlac Harshit páirt i staidéir mheasúnaithe ar shamhlacha teanga móra mar rannpháirtí íoctha, do Google DeepMind agus Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Is iad Béarla agus Hiondúis teangacha dúchais Harshit. Tá a chuid Sualainnise ar leibhéal tosaitheora, agus tá sé ag foghlaim.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Tá Harshit ag déanamh staidéir ar mheaisínfhoghlaim ag KTH Royal Institute of Technology i Stócólm. Tá sé ag súil le céim a bhaint amach i mí an Mheithimh 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Rinne Harshit staidéar ar leictreonaic agus ar chumarsáid ag Vellore Institute of Technology san India, ó 2021 go 2025. Reáchtáil sé imeachtaí do chraobh mac léinn an IEEE freisin.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Tá Harshit ina ambasadóir do mhic léinn idirnáisiúnta. Cabhraíonn sé le mic léinn idirnáisiúnta na todhchaí aithne a chur ar chlár meaisínfhoghlama KTH.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Python agus SQL den chuid is mó. Seo iad na huirlisí a úsáideann Harshit.',
  'Ask me': 'Cuir ceist',
  'Skip to the content': 'Léim go dtí an t-ábhar',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Níl aon seoladh ríomhphoist ar an leathanach seo, ach téann an fhoirm díreach chuig Harshit. Is gnách leis freagra a thabhairt laistigh de lá.',
  Working: 'Ag obair',
  Listening: 'Ag éisteacht',
  'Explain this part': 'Mínigh an chuid seo',
  Searching: 'Ag cuardach',
  Reading: 'Ag léamh',
  Writing: 'Ag scríobh',
  'best of': 'is fearr as',
  passages: 'sliocht',
  'Jul to Dec 2026': 'Iúil go Nollaig 2026',
  'Harshit builds AI agents, then tries to break them.':
    'Tógann Harshit gníomhairí intleachta saorga, ansin déanann sé iarracht iad a bhriseadh.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'Is seicheamh réamhscríofa é taispeántas PatchPilot ar an leathanach seo, ní samhail bheo intleachta saorga.',
  Speaking: 'Ag labhairt',
  'Dark mode': 'Mód dorcha',
  'Light mode': 'Mód geal',
  'Who is Harshit?': 'Cé hé Harshit?',
  'Why should we hire him?': 'Cén fáth ar cheart dúinn é a fhostú?',
  'Can I hire him?': 'An féidir liom é a fhostú?',
  'When can he start?': 'Cathain is féidir leis tosú?',
  'Does he need a visa?': 'An dteastaíonn víosa uaidh?',
  'How can I contact him?': 'Conas is féidir liom teagmháil a dhéanamh leis?',
  'Where does he work?': 'Cá n-oibríonn sé?',
  'How much experience does he have?': 'Cé mhéad taithí atá aige?',
  'Which programming languages does he use?': 'Cé na teangacha ríomhchlárúcháin a úsáideann sé?',
  'Where did he study?': 'Cá ndearna sé staidéar?',
  'Where does he live?': 'Cá bhfuil sé ina chónaí?',
  'Which languages does he speak?': 'Cé na teangacha a labhraíonn sé?',
  'What is his best project?': 'Cad é an tionscadal is fearr aige?',
  'When does he graduate?': 'Cathain a bhainfidh sé a chéim amach?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Mac léinn máistreachta sa mheaisínfhoghlaim ag KTH i Stócólm, agus intéirneach taighde ag Karolinska Institutet. D’oibrigh mé go páirtaimseartha mar innealtóir intleachta saorga (IS) ag Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'sa mheaisínfhoghlaim nó i gcórais ghníomhaire, ó shamhradh 2027, áit ar bith san Eoraip',
  'I train models, build agents, and measure where they go wrong.':
    'Traenálaim samhlacha, tógaim gníomhairí, agus tomhaisim cá dtéann siad amú.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Táim ag críochnú mo mháistreachta sa mheaisínfhoghlaim ag KTH i Stócólm. Ag Karolinska Institutet, traenálaim samhlacha giniúnacha a dhéanann aithris ar na gluaiseachtaí bídeacha a dhéanann ár súile, mar is annamh a bhíonn fíorthaifeadtaí ar fáil.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'In 2026, thóg mé gníomhairí intleachta saorga ag Massive Dynamic Sweden freisin, a dhréachtaíonn agus a athbhreithníonn beartais slándála, agus ceadaíonn duine gach athrú. I mo thionscadail féin, deisíonn gníomhaire cód, agus freagraíonn córas eile ceisteanna ó bhunachar sonraí ina bhfuil milliún ró.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Roimhe sin, d’oibrigh mé ar íomháú ailse ag Tata Memorial Hospital, agus ar aeróga agus radar ag gníomhaireachtaí taighde spáis agus cosanta na hIndia. Sna háiteanna sin, d’oibrigh mé le sleamhnáin fíocháin agus le hionsamhlúcháin aeróg.',
  'Looking for a full-time role from summer 2027': 'Ag lorg poist lánaimseartha ó shamhradh 2027',
  'Agentic systems engineer': 'Innealtóir córas gníomhaire',
  'Applied scientist': 'Eolaí feidhmeach',
  'In Stockholm or anywhere in Europe.': 'I Stócólm nó áit ar bith san Eoraip.',
  Publications: 'Foilseacháin',
  '190 citations, first author on eight': 'Luaite 190 uair, príomhúdar ar ocht gcinn',
  Inventions: 'Aireagáin',
  '1 design patent registered, 1 patent filed': '1 dearadh cláraithe, 1 iarratas ar phaitinn',
  Roles: 'Ról',
  'Research, industry and a rocket team, in Sweden and India':
    'Taighde, tionsclaíocht agus foireann roicéad, sa tSualainn agus san India',
  'Studying now': 'Ag staidéar anois',
  'Aug 2025': 'Lún 2025',
  done: 'déanta',
  'Jun 2027': 'Meith 2027',
  Completed: 'Críochnaithe',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. san innealtóireacht leictreonaice agus chumarsáide',
  'Active now': 'Gníomhach anois',
  'What it was about, how I did it, and what came out. Newest first.':
    'Cad faoi a bhí sé, conas a rinne mé é, agus cad a tháinig as. An ceann is nuaí ar dtús.',
  'Next: your team?': 'Ar aghaidh: bhur bhfoireann?',
  'Full-time from summer 2027.': 'Lánaimseartha ó shamhradh 2027.',
  'Working there now': 'Ag obair ann anois',
  Stockholm: 'Stócólm',
  What: 'Cad é',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Déanann ár súile gluaiseachtaí bídeacha fiú agus muid ag féachaint ar phointe amháin. Is annamh a bhíonn taifeadtaí maithe ann, mar sin níl go leor sonraí ann chun samhlacha a thraenáil.',
  How: 'Conas',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Tá mé ag traenáil samhla spáis staide le flow matching in PyTorch, ar fhíorthaifeadtaí de ghluaiseachtaí súl. Chuir mé i gcomparáid í le dhá chineál eile samhla giniúnaí: diffusion agus GAN.',
  Outcome: 'Toradh',
  'In progress': 'Ar siúl',
  'The work is still in progress, so there are no results to show yet.':
    'Tá an obair ar siúl fós, mar sin níl aon torthaí le taispeáint go fóill.',
  'What it was about, and how': 'Cad faoi a bhí sé, agus conas',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Dhéantaí beartais slándála de láimh, céim ar chéim. Le foireann bheag, thóg mé an intleacht shaorga do dhá tháirge cibearshlándála: O-⁠LISTIC agus KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: gníomhairí Python le LangGraph a chuireann ceisteanna, agus a dhréachtaíonn, a chuireann in eagar agus a athbhreithníonn beartas ansin. KIOKU, ardán oiliúna: intleacht shaorga a chuireann modúil oiliúna le chéile agus a roghnaíonn na cleachtaí is mó atá de dhíth ar fhoireann.',
  'cybersecurity products': 'tháirge cibearshlándála',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Cuireann na gníomhairí ceisteanna, dréachtaíonn siad, cuireann siad in eagar agus athbhreithníonn siad, agus ceadaíonn duine gach athrú. Cumascadh gnéithe KIOKU isteach sa táirge.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Ní mór bogearraí eitilte a thástáil sula n-eitlíonn siad, ach ní féidir roicéad a lainseáil le haghaidh gach tástála.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'D’oibrigh mé ar Freyja, ionsamhlóir hardware-in-the-loop: ritheann fíorleictreonaic in aghaidh codanna ionsamhlaithe roicéid, i bhfíor-am. D’oibrigh mé freisin ar na tástálacha agus ar bhailíochtú an chórais.',
  'Real time': 'Fíor-am',
  'hardware in the loop': 'crua-earraí sa lúb',
  'The team can test and validate its embedded flight software on the ground.':
    'Is féidir leis an bhfoireann a cuid bogearraí eitilte leabaithe a thástáil agus a bhailíochtú ar an talamh.',
  'India’s defence research organisation': 'Eagraíocht taighde cosanta na hIndia',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Stiúrann radar eagair chéimnithe a léas leis na céadta aeróg bheag. Cad a tharlaíonn nuair a theipeann ar chuid acu?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Rinne mé samhaltú in MATLAB ar eagar 8 × 60 le comhéadan a nuashonraíonn beo, agus rinne mé anailís ar an gcaoi a lagaíonn an radar.',
  'antennas in the model': 'aeróg sa tsamhail',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Uirlis a thaispeánann an éifeacht láithreach, agus anailís a chabhraíonn le radar a dhearadh a sheasann le lochtanna.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Déanann dochtúirí staidéar ar núicléis na gceall i bhfíochán chun meas a dhéanamh ar shiad. Cén tsamhail is fearr a imlíníonn iad?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Chuir mé U-Net agus YOLOv8 i gcomparáid lena chéile ar 37 sleamhnán fíocháin ó sheacht n-orgán. D’úsáid mé Grad-CAM agus SHAP chun a thaispeáint do chliniceoirí cad air a bhfuil na samhlacha ag féachaint.',
  'recall: how much of the nuclei U-Net found': 'athghairm: an sciar de na núicléis a d’aimsigh U-Net',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'Tharraing U-Net na himlínte ba ghlaine, le hathghairm 0.82 agus IoU 0.63 (cé chomh maith is a luíonn na himlínte ar a chéile). Theastaigh thart ar 24% níos lú ama ó YOLOv8 agus an beachtas mórán mar a chéile.',
  'India’s space agency': 'Gníomhaireacht spáis na hIndia',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Piocann satailítí tarrthála suas glaonna éigeandála. Bíonn a gcuid comharthaí an-lag nuair a shroicheann siad an talamh.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'D’optamaigh mé eagar aeróg ionsamhlaithe 16 × 16 in Ansys HFSS, agus stiúir mé a léas le dhá mhodh, MVDR agus LCMV.',
  'antennas in the simulation': 'aeróg san ionsamhlúchán',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Comhartha a sheasann amach níos soiléire ón torann: breis agus 20% níos fearr san ionsamhlúchán.',
  'Which TV adverts move people, and how much?': 'Cé na fógraí teilifíse a chorraíonn daoine, agus cé mhéad?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Thóg mé píblíne Python a ghlanann sonraí suirbhé agus a dhéanann anailís seintimint ar na freagraí ar bhreis agus 200 fógra.',
  'survey answers': 'freagra ar shuirbhéanna',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Cé chomh láidir is a dúirt daoine gur chorraigh gach fógra iad, ar bhreis agus deich scála áititheachta.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Léiríonn na pictiúir cad faoi a bhí gach post. Ní sonraí ná torthaí ó na poist iad.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Sé fhadhb, agus an rud a thóg mé chun iad a réiteach. Roghnaigh ceann amháin agus bain triail as.',
  'The problem': 'An fhadhb',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Tá an freagra sa bhunachar sonraí, ach ní féidir ach le daoine a bhfuil SQL acu é a fháil amach.',
  'What I built': 'An rud a thóg mé',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Cuireann tú ceist i ngnáth-Bhéarla. Scríobhann sé an SQL do bhunachar sonraí bainc ina bhfuil milliún ró, seiceálann sé é, agus taispeánann sé duit é.',
  'The result': 'An toradh',
  '56 of 65': '56 as 65',
  'test questions right. Simple rules got 24.': 'ceist tástála ceart. Fuair rialacha simplí 24.',
  'Pick a question and watch the answer being built.': 'Roghnaigh ceist agus féach ar an bhfreagra á thógáil.',
  'A script crashes, and somebody has to stop and find out why.':
    'Cliseann script, agus caithfidh duine éigin stopadh agus a fháil amach cén fáth.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Gníomhaire a léann an cliseadh, a chuimhníonn ar gach réiteach a d’oibrigh, agus a scríobhann ceann nua nuair is gá.',
  '0 LLM calls': '0 glao LLM',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'le haghaidh fabht a dheisigh sé cheana. Ciallaíonn LLM samhail mhór teanga. Taispeántar é ar script shamplach amháin, agus ní athraíonn rud ar bith go dtí go gceadaíonn tú é.',
  'Watch it find the bug, then press Approve fix.': 'Féach air ag aimsiú an fhabht, ansin brúigh Ceadaigh é.',
  'This dance classifier had mostly learned the tempo':
    'Luas, den chuid is mó, a d’fhoghlaim an t-aicmitheoir damhsa seo',
  'KTH group project': 'Tionscadal grúpa KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Ainmníonn samhail damhsaí bálseomra ón bhfuaim. An bhfuil an damhsa ar eolas aici, nó an luas amháin?',
  'What we built': 'An rud a thógamar',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Tástáil a sheinneann an ceol céanna beagán níos tapúla nó níos moille, ar an airde chéanna.',
  '82% to 18%': '82% go 18%',
  'is how far the score falls when the music plays 10% faster.':
    'an titim a thagann ar an scór nuair a sheinntear an ceol 10% níos tapúla.',
  'Drag the tempo and watch the red number.': 'Tarraing an sleamhnán luais agus féach ar an uimhir dhearg.',
  'Car paths that stay on the road': 'Conairí cairr a fhanann ar an mbóthar',
  'A model that guesses where cars go next often drives them off the road.':
    'Is minic a chuireann samhail a thuarann cá rachaidh carranna den bhóthar iad.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Samhail ghiniúnach a stiúrtar le teorainneacha simplí agus í ag tuar: cá bhfuil an bóthar, agus cad is féidir le carr a dhéanamh.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'de na conairí, fanann siad laistigh de theorainneacha an bhóthair, an luais agus an luasghéaraithe. Gan iad, ba é 72% an figiúr.',
  'Switch the rules on and watch the red paths disappear.':
    'Cuir na rialacha ar siúl agus féach ar na conairí dearga ag imeacht.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'Tá na céadta slisne i scanadh CT, agus is furasta siad beag a chailleadh.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Uirlis deisce a mharcálann an siad i slisne agus a thugann meastachán garbh ar a mhéid.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'scór braite ar shlisní tástála. D’fhéadfadh cuid de na hothair tástála a bheith sna sonraí traenála freisin. Rinneadh mo pháipéar mar phríomhúdar ag IEEE SENNET 2025 den tionscadal.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Bunaithe ar 6,789 slisne anótáilte. Is meastachán garbh é an méid, ní tomhas míochaine.',
  'Where would you look for the tumour? Click on the scan.': 'Cá lorgófá an siad? Cliceáil ar an scanadh.',
  'You first, then the model.': 'Tusa ar dtús, ansin an tsamhail.',
  Type: 'Cineál',
  'How sure it is': 'Cé chomh cinnte is atá sí',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Fíorscanadh ó bhailiúchán poiblí, le freagraí an leagain hibridigh. Seans go bhfaca sé cuid acu le linn na traenála. Ní uirlis mhíochaine é.',
  'Team project at VIT': 'Tionscadal foirne ag VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Nuair a ghortaítear duine agus é ina aonar ar láithreán contúirteach, is féidir le cabhair teacht rómhall.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Gléas inchaite a sheolann léamha gáis, suímh agus cuisle, agus dearadh gléis a bhraitheann titim agus a fhreagraíonn di.',
  '1 patent filed': '1 iarratas ar phaitinn',
  'and one design patent registered, with teams at VIT.': 'agus dearadh amháin cláraithe, le foirne ag VIT.',
  'Switch between the two devices.': 'Athraigh idir an dá ghléas.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Líníocht shimplí den smaoineamh. Tá tuilleadh eolais faoin dá ghléas faoi Thaighde.',
  'Next project:': 'Ina dhiaidh seo:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Roghnaigh scil chun a fheiceáil cár úsáid mé í. Is áit amháin é gach marc beag.',
  'Tool calling': 'Glaoch uirlisí',
  'Human approval': 'Ceadú ó dhuine',
  'Vector search': 'Cuardach veicteoirí',
  Evaluation: 'Measúnú',
  'State-space models': 'Samhlacha spáis staide',
  'Embedded systems': 'Córais leabaithe',
  'Signal processing': 'Próiseáil comharthaí',
  'Used here': 'Úsáidte anseo',
  English: 'Béarla',
  Native: 'Ó dhúchas',
  Hindi: 'Hiondúis',
  Swedish: 'Sualainnis',
  'Beginner, learning now': 'Tosaitheoir, ag foghlaim anois',
  citations: 'lua',
  'Co-author': 'Comhúdar',
  'First author': 'Príomhúdar',
  'Design patent registered': 'Dearadh cláraithe',
  'Fall protection device': 'Gléas cosanta ar thitim',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Bosca faoi gach balcóin. Braitheann ceamara duine ag titim, agus scaoileann bosca níos faide síos líon láidir amach. D’oibrigh mé ar an tsamhail a fheiceann an titim.',
  'Design number': 'Uimhir an deartha',
  Registered: 'Cláraithe',
  '28 October 2024': '28 Deireadh Fómhair 2024',
  Office: 'Oifig',
  'The Patent Office, India': 'Oifig na bPaitinní, an India',
  'See the certificate': 'Féach ar an teastas',
  'Patent filed': 'Iarratas comhdaithe',
  'Safety helmet and wearable': 'Clogad sábháilteachta agus gléas inchaite',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Tomhaiseann sé gás, suíomh agus cuisle in áiteanna oibre contúirteacha, agus seolann sé na léamha trí raidió fadraoin.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'An bhfuil duine uait don mheaisínfhoghlaim nó do chórais ghníomhaire in 2027? Scríobh chugam.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Meaisínfhoghlaim, córais ghníomhaire, taighde feidhmeach: inis dom faoin bpost. Is gnách liom freagra a thabhairt laistigh de lá.',
  'The model reads the scan.': 'Tá an tsamhail ag léamh an scanta.',
  'The model marks another area.': 'Marcálann an tsamhail limistéar eile.',
  Adenocarcinoma: 'Aideanacarcanóma',
  'Small cell carcinoma': 'Carcanóma cille bige',
  'Large cell carcinoma': 'Carcanóma cille móire',
  'Squamous cell carcinoma': 'Carcanóma squamach cille',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Cinnte! Tá Harshit ag lorg poist lánaimseartha sa mheaisínfhoghlaim nó i gcórais ghníomhaire ó shamhradh 2027. Is féidir leat scríobh chuige anseo.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Tá Harshit ag lorg poist lánaimseartha sa mheaisínfhoghlaim nó i gcórais ghníomhaire ó shamhradh 2027, i Stócólm nó áit ar bith eile san Eoraip.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Is intéirneach taighde é Harshit ag Karolinska Institutet i Stócólm. Go dtí mí na Nollag 2026, bhí sé ina innealtóir intleachta saorga páirtaimseartha ag Massive Dynamic Sweden freisin.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Críochnóidh Harshit a mháistreacht i mí an Mheithimh 2027. Tá sé ina intéirneach taighde ag Karolinska ó mhí an Mheithimh 2026, bhí sé ina innealtóir intleachta saorga páirtaimseartha ó mhí Iúil go mí na Nollag 2026, agus rinne sé trí intéirneacht ghearra roimhe sin.',
  'What kind of job is he looking for?': 'Cén cineál poist atá á lorg aige?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'Ag Massive Dynamic Sweden, thóg Harshit agus foireann bheag an intleacht shaorga do dhá fhíortháirge cibearshlándála. Fiafraigh de cé chomh fada is a chuaigh gach ceann acu.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'Aimsíonn LungMate siadaí scamhóige in íomhánna CT. Cliceáil san áit a lorgófá, agus ansin féach cad a mharcálann an tsamhail.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Seo iad a chuid post agus intéirneachtaí. Ciallaíonn solas glas go bhfuil sé ag obair ann fós, agus ciallaíonn solas dearg go bhfuil sé críochnaithe.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Téann gach líne ó scil go dtí an áit ar úsáid Harshit í. Roghnaigh ceann amháin agus féach.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Is dearadh cláraithe ag Oifig na bPaitinní san India é an gléas cosanta ar thitim. Braitheann ceamaraí duine ag titim, agus scaoiltear líon amach. D’oibrigh Harshit ar an tsamhail a fheiceann an titim.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Chláraigh Harshit dearadh amháin agus chuir sé iarratas ar phaitinn amháin isteach. Is dearadh cláraithe ag Oifig na bPaitinní san India é an gléas cosanta ar thitim. Braitheann ceamaraí duine ag titim, agus scaoiltear líon amach. D’oibrigh Harshit ar an tsamhail a fheiceann an titim.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Le haghaidh gníomhairí, úsáideann Harshit LangGraph, tool calling, RAG le cuardach hibrideach, text-to-SQL, guardrails agus measúnú.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Le haghaidh meaisínfhoghlama, úsáideann Harshit PyTorch, flow matching, samhlacha spáis staide, diffusion, transformers, amharc ríomhaire, Grad-CAM agus SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Le haghaidh innealtóireachta, úsáideann Harshit Python, SQL, FastAPI, PostgreSQL, Docker, MLflow agus MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Traenálann Harshit samhlacha, tógann sé gníomhairí, agus tomhaiseann sé cá dtéann siad amú.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Tá Harshit ag críochnú a mháistreachta sa mheaisínfhoghlaim ag KTH i Stócólm. Ag Karolinska Institutet, traenálann sé samhlacha giniúnacha a dhéanann aithris ar na gluaiseachtaí bídeacha a dhéanann ár súile, mar is annamh a bhíonn fíorthaifeadtaí ar fáil.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'In 2026, thóg Harshit gníomhairí intleachta saorga ag Massive Dynamic Sweden freisin, a dhréachtaíonn agus a athbhreithníonn beartais slándála, agus ceadaíonn duine gach athrú. Ina thionscadail féin, deisíonn gníomhaire cód, agus freagraíonn córas eile ceisteanna ó bhunachar sonraí ina bhfuil milliún ró.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Roimhe sin, d’oibrigh Harshit ar íomháú ailse ag Tata Memorial Hospital, agus ar aeróga agus radar ag gníomhaireachtaí taighde spáis agus cosanta na hIndia. Sna háiteanna sin, d’oibrigh sé le sleamhnáin fíocháin agus le hionsamhlúcháin aeróg.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Tá 16 shaothar foilsithe ag Harshit, idir pháipéir agus chaibidlí leabhar, agus is príomhúdar é ar ocht gcinn acu. Luadh 190 uair iad.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Bhí seacht ról ag Harshit sa taighde, sa tionsclaíocht agus i bhfoireann roicéad mac léinn, sa tSualainn agus san India.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Tá iarratas ar phaitinn comhdaithe don chlogad sábháilteachta agus don ghléas inchaite. Tomhaiseann sé gás, suíomh agus cuisle in áiteanna oibre contúirteacha, agus seolann sé na léamha trí raidió fadraoin.',
  'You and the model agree.': 'Aontaíonn tú féin agus an tsamhail.',
  'The model marks this area.': 'Marcálann an tsamhail an limistéar seo.',
  Gas: 'Gás',
  Location: 'Suíomh',
  Pulse: 'Cuisle',
  'The camera on the 4th floor sees somebody fall.': 'Feiceann an ceamara ar urlár 4 duine ag titim.',
  'A signal runs down to the 2nd floor.': 'Téann comhartha síos go hurlár 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Ansin, brúnn an bosca dhá chuaille theileascópacha amach agus osclaíonn sé líon.',
  'The net catches the person.': 'Beireann an líon ar an duine.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Freagraíonn siad ceisteanna bunaithe ar do chuid sonraí, dréachtaíonn siad doiciméid agus deisíonn siad cód. Ní athraítear aon rud go dtí go gceadaíonn duine é.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Freagraíonn a chuid gníomhairí ceisteanna bunaithe ar shonraí, dréachtaíonn siad doiciméid agus deisíonn siad cód. Ní athraítear aon rud go dtí go gceadaíonn duine é.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Seo an rud a fheiceann an ceamara sa bhosca. Féachann an tsamhail ar gach pictiúr, déanann sí neamhaird den éan, aimsíonn sí an duine agus socraíonn sí gur titim atá ann. Ansin osclaíonn an líon. D’oibrigh Harshit ar an tsamhail seo.',
  'What the camera sees': 'An rud a fheiceann an ceamara',
  'Look at the whole picture once': 'Féach ar an bpictiúr iomlán uair amháin',
  'Find the person, ignore the bird': 'Aimsigh an duine, déan neamhaird den éan',
  'It is a fall: open the net': 'Titim atá ann: oscail an líon',
  'A simulation. The design uses a YOLO model.': 'Is ionsamhlúchán é seo. Úsáideann an dearadh samhail YOLO.',
  'Finding this weak spot was the goal.': 'Ba é an aidhm an laige seo a aimsiú.',
  Citations: 'Lua',
  'Papers and chapters': 'Páipéir agus caibidlí',
  'h-index': 'h-innéacs',
  'i10-index': 'i10-innéacs',
  'Every dot is one citation: another paper that refers to my work.':
    'Is lua amháin gach ponc: páipéar eile a thagraíonn do mo chuid oibre.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Is páipéar nó caibidil leabhair gach ciorcal. Dá mhéad é, is ea is mó a luaitear é.',
  'I am the first author of these eight.': 'Is mise príomhúdar na n-ocht gcinn seo.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Tá sé lua ar a laghad ag gach ceann de shé pháipéar. Is ionann sin agus h-innéacs 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Tá deich lua ar a laghad ag gach ceann de chúig pháipéar. Is ionann sin agus i10-innéacs 5.',
  'By topic': 'De réir topaice',
  'By year': 'De réir bliana',
  'Medical imaging': 'Íomháú leighis',
  'Internet of Things': 'Idirlíon na Rudaí',
  'Materials and electronics': 'Ábhair agus leictreonaic',
  'Book chapter': 'Caibidil leabhair',
  Preprint: 'Réamhchló',
  'Show all 17': 'Taispeáin na 17 go léir',
  'Show fewer': 'Taispeáin níos lú',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Is lua amháin gach ponc. Is é 6 h-innéacs Harshit: tá sé lua ar a laghad ag gach ceann de shé pháipéar. Is é 5 a i10-innéacs.',
  'Done. The page speaks your language now.': 'Déanta. Labhraíonn an leathanach do theanga anois.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Tá Harshit ag staidéar in KTH ó Lúnasa 2025. Roimhe sin, bhí sé ag staidéar in VIT san India, ó 2021 go 2025.',
};

export const drawnWords = {
  question: 'Ceisteanna',
  plan: 'Plean',
  search: 'Cuardach',
  code: 'Cód',
  data: 'Sonraí',
  model: 'Samhail',
  check: 'Seiceáil',
  answer: 'Freagraí',
  board: 'Toradh ionsamhlaithe',
  retry: 'Iarracht eile',
};

export const phrases = {
  show: [
    'tabhair mé go dtí',
    'tabhair chuig mé',
    'taispeáin dom',
    'téigh go dtí',
    'téigh chuig',
    'taispeáin',
    'oscail',
  ],
  stop: ['stop', 'stad'],
};
