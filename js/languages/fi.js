// Finnish. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Kieli',
  'Hire me': 'Palkkaa minut',
  About: 'Minusta',
  Projects: 'Projektit',
  Agents: 'Agentit',
  Experience: 'Kokemus',
  Education: 'Koulutus',
  Skills: 'Taidot',
  Research: 'Tutkimus',
  'I build AI agents, then try to break them.': 'Rakennan tekoälyagentteja ja yritän sitten rikkoa ne.',
  'Looking for a full-time role': 'Etsin kokoaikaista työtä',
  'from summer 2027, anywhere in Europe': 'kesästä 2027 alkaen, missä tahansa Euroopassa',
  'Machine learning engineer': 'Koneoppimisinsinööri',
  'AI engineer': 'Tekoälyinsinööri',
  'LLM agents and evaluation': 'LLM-agentit ja evaluointi',
  'Generative models': 'Generatiiviset mallit',
  'Computer vision': 'Konenäkö',
  'Download CV': 'Lataa CV',
  'About me': 'Tietoa minusta',
  'Looking for': 'Haussa',
  Studying: 'Opinnot',
  Now: 'Nyt',
  Contact: 'Yhteystiedot',
  'Write to me': 'Kirjoita minulle',
  or: 'tai',
  'Repairs code': 'Korjaa koodia',
  'English to SQL': 'Englannista SQL:ksi',
  'Car paths': 'Autojen reitit',
  'Guesses car routes': 'Ennustaa ajoa',
  'Dance or tempo': 'Tanssi vai tempo',
  'Tests a music model': 'Testaa musiikkimallia',
  'Finds tumours': 'Löytää kasvaimet',
  'Safety devices': 'Turvalaitteet',
  'Gas and falls': 'Kaasu ja putoaminen',
  'PatchPilot repairs crashing Python code': 'PatchPilot korjaa kaatuvaa Python-koodia',
  'LLM calls': 'LLM-kutsua',
  'fixes remembered': 'muistettua korjausta',
  'How it works': 'Näin se toimii',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'LangGraph-tilakone, joka pysähtyy ennen jokaista muutosta. Jokainen traceback muunnetaan vektoriksi ja sitä haetaan pgvectorista. Jos samankaltaisuus on yli 0,90, tallennettu korjaus otetaan uudelleen käyttöön ilman LLM-kutsua. Muuten Gemini kirjoittaa paikkauksen, skripti ajetaan uudelleen ja korjaus tallennetaan, kun alkuperäinen virhe on poissa. MLflow kirjaa jokaisen kehotteen, tokenien määrän ja kunkin vaiheen keston.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Siinä ei ole vielä hiekkalaatikkoa eikä aikarajaa, joten anna sille vain koodia, johon luotat. ”Korjattu” tarkoittaa, että ensimmäinen virhe on poissa, ei sitä, että kaikki testit menevät läpi. Tämä demo seuraa repositorion esimerkkiskriptiä, johon on istutettu kaksi virhettä.',
  'See PatchPilot on GitHub': 'Katso PatchPilot GitHubissa',
  Run: 'Aja',
  Think: 'Pohdi',
  'Ask you': 'Kysy',
  Fix: 'Korjaa',
  'The script crashed': 'Skripti kaatui',
  'Ask the Bank answers questions with SQL you can check':
    'Ask the Bank vastaa kysymyksiin SQL:llä, jonka voit tarkistaa',
  'What is the average account balance?': 'Mikä on tilien keskisaldo?',
  'How many loans defaulted?': 'Montako lainaa jäi maksamatta?',
  'How many gold cards were issued in 1996?': 'Montako kultakorttia myönnettiin vuonna 1996?',
  'Delete all the loans (DELETE FROM loan)': 'Poista kaikki lainat (DELETE FROM loan)',
  Find: 'Etsi',
  Write: 'Kirjoita',
  Check: 'Tarkista',
  '76 loans': '76 lainaa',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 päättyi maksamattomina, ja 45 on yhä voimassa, mutta niiden maksut ovat rästissä. Jokaisen vastauksen mukana tulee kysely, joten kuka tahansa voi tarkistaa sen.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Yksi piste vastaa yhtä riviä, ja se, mitkä pisteet syttyvät, on keksitty. Kolme ensimmäistä vastausta on tallennettu sääntöpohjaisesta versiosta. Viimeinen näyttää, kuinka tarkistaja hylkää DELETE-komennon. Tässä ei pyöri reaaliajassa mitään tekoälymallia.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 ja upotushaku valitsevat yhdessä oikeat taulut. Alla olevassa testissä upotusten tilalla käytettiin yksinkertaisempaa tekstivertailua. Malli kirjoittaa SQL:ää viiden haetun esimerkin pohjalta. Jäsennin muuttaa kyselyn syntaksipuuksi ja varmistaa, että siinä on täsmälleen yksi SELECT-lause, että se käyttää vain sallittuja tauluja ja että rivimäärä pysyy ylärajan alla. Epäonnistunut kysely palautetaan tarkan virheilmoituksen kanssa korjattavaksi enintään kaksi kertaa.',
  'See the code and test questions': 'Katso koodi ja testikysymykset',
  'No rules': 'Ilman sääntöjä',
  'With rules': 'Säännöillä',
  'How we tested it': 'Näin testasimme',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Käytimme inD-aineiston (Bock ym., 2020) droonitallenteita yhdestä risteyksestä Aachenissa Saksassa. Mittasimme, onko reitti mahdollinen, emme sitä, kuinka lähellä todellista reittiä se on. Vertasimme kolmea tapaa lisätä säännöt. Yksinkertaisella testimuodolla parhaiten toiminut tapa teki ennustetusta ajosta viisi kertaa nykivämpää, joten yksinkertainen testi ei riittänyt. Säännöillä on myös hintansa: reitit vaihtelevat noin 11 % vähemmän ja kääntyvät harvemmin.',
  'See our KTH group study': 'Katso KTH:n ryhmätyömme',
  of: '/',
  'guesses stay on this road.': 'ennustetta pysyy tällä tiellä.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Valkoinen pysyy tiellä, punainen ajautuu ulos, keltainen on auton todellinen reitti. Tämä on piirros keksitystä liikenteestä, ei malli eikä sen data.',
  'The method: random dots become a shape': 'Menetelmä: satunnaisista pisteistä tulee muoto',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Sen nimi on flow matching. Jokainen piste aloittaa satunnaisesta kohdasta, ja neuroverkko kertoo sille vähän kerrallaan, mihin suuntaan liikkua. Autoilla tuloksena on reitti. Tässä se on rengas, yksinkertainen muoto, jota testasimme ensin.',
  'Random noise': 'Satunnaiskohina',
  'Neural network': 'Neuroverkko',
  'New data': 'Uusi data',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 klippiä, 30 sointiväripiirrettä ja 20 rytmipiirrettä, satunnaismetsä ja SVM, sisäkkäinen viisinkertainen ristiinvalidointi. Luvut ovat satunnaismetsän makro-F1-tuloksia. Kontrollina venytimme klippejä ja palautimme ne sitten ennalleen. Tämä heikentää tulosta vain noin 11 pistettä, joten suurin osa romahduksesta johtuu temposta eikä käsittelystä.',
  'Read the study on GitHub': 'Lue tutkimus GitHubissa',
  'Rhythm model': 'Rytmimalli',
  'Timbre model': 'Sointivärimalli',
  'Tempo alone': 'Pelkkä tempo',
  'Tempo change': 'Tempon muutos',
  'Original tempo': 'Alkuperäinen tempo',
  'Pure guessing would score 12.5%.': 'Pelkkä arvaaminen antaisi 12,5 %.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Tanssijat seuraavat valitsemaasi tempoa. Keltaiset valot pitävät alkuperäisen tahdin.',
  'LungMate finds lung tumours in CT scans': 'LungMate löytää keuhkokasvaimet TT-kuvista',
  'on test slices': 'testileikkeillä',
  'on validation slices': 'validointileikkeillä',
  'See LungMate on GitHub': 'Katso LungMate GitHubissa',
  'Two safety devices for dangerous work': 'Kaksi turvalaitetta vaaralliseen työhön',
  'Safety wearable': 'Puettava turvalaite',
  'Fall protection': 'Putoamissuoja',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Se lähettää vaarallisista kohteista kaasupitoisuudet, sijainnin ja sykkeen pitkän kantaman radiolla. Patenttihakemus jätetty.',
  'See the fall detector design': 'Katso putoamisilmaisimen suunnitelma',
  'Inside an agent': 'Agentin sisällä',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Miten kysymyksestä tulee vastaus ja miten tarkistan, että vastaukset ovat oikein. Kytke jokin osa pois ja seuraa tulosta.',
  'This is a simulation, not a measured result.': 'Tämä on simulaatio, ei mitattu tulos.',
  Clear: 'Tyhjennä',
  'Who are you?': 'Kuka olet?',
  'AI engineer, part-time': 'Tekoälyinsinööri, osa-aikainen',
  'Two safety devices': 'Kaksi turvalaitetta',
  '2021 to 2025': '2021–2025',
  'Machine learning in Sweden, electronics in India.': 'Koneoppimista Ruotsissa, elektroniikkaa Intiassa.',
  'KTH Royal Institute of Technology, Stockholm': 'KTH Royal Institute of Technology, Tukholma',
  'B.Tech. Electronics and Communication': 'B.Tech. elektroniikka ja tietoliikenne',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), Intia',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Signaalinkäsittely, sulautetut järjestelmät ja antennit. Järjestin tapahtumia IEEE:n opiskelijajaostolle.',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Autan tulevia kansainvälisiä opiskelijoita tutustumaan KTH:n koneoppimisen ohjelmaan.',
  'Read my KTH profile': 'Lue KTH-profiilini',
  'Agents and LLMs': 'Agentit ja LLM:t',
  'Machine learning': 'Koneoppiminen',
  Engineering: 'Tekniikka',
  Languages: 'Kielet',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 artikkelia ja kirjan lukua, kahdeksassa ensimmäinen kirjoittaja. Viitattu 190 kertaa.',
  'Raman Award, twice': 'Raman Award, kahdesti',
  'For research and innovation at VIT': 'Tutkimuksesta ja innovoinnista VIT:ssä',
  'Full list on Google Scholar': 'Koko luettelo Google Scholarissa',
  'Your name': 'Nimesi',
  'Your email': 'Sähköpostiosoitteesi',
  Message: 'Viesti',
  'Send message': 'Lähetä viesti',
  'Czech koruna, averaged over 4,500 accounts.': 'Tšekin korunaa, keskiarvo 4 500 tililtä.',
  '5 cards': '5 korttia',
  'It works out which columns hold “gold” and “1996”.': 'Se selvittää, missä sarakkeissa ”gold” ja ”1996” ovat.',
  Blocked: 'Estetty',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Vain SELECT-kyselyt ovat sallittuja. Tämä ei koskaan päässyt tietokantaan.',
  '10% slower': '10 % hitaampi',
  '5% slower': '5 % hitaampi',
  '2% slower': '2 % hitaampi',
  '2% faster': '2 % nopeampi',
  '5% faster': '5 % nopeampi',
  '10% faster': '10 % nopeampi',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Se on suunniteltu havaitsemaan putoaminen korkealta ja laukaisemaan suojan itse. Rekisteröity malli.',
  'Personal project': 'Oma projekti',
  'Research intern': 'Tutkimusharjoittelija',
  'Jun 2026 to now': 'Kesäkuu 2026 – nyt',
  'Simulation engineer in a student rocket team': 'Simulointi-insinööri opiskelijoiden rakettitiimissä',
  'Sep 2025 to Jun 2026': 'Syyskuu 2025 – kesäkuu 2026',
  'First-author paper': 'Ensikirjoittajan artikkeli',
  'Summer intern': 'Kesäharjoittelija',
  'Jun to Jul 2024': 'Kesä–heinäkuu 2024',
  'Nov to Dec 2023': 'Marras–joulukuu 2023',
  'Sep to Oct 2023': 'Syys–lokakuu 2023',
  'Research assistant': 'Tutkimusavustaja',
  'Mar to Jun 2023': 'Maalis–kesäkuu 2023',
  India: 'Intia',
  Approve: 'Salli',
  Block: 'Estä',
  'It has never seen this crash': 'Tätä virhettä se ei ole nähnyt ennen',
  'Paused. May it fix this?': 'Tauolla. Saako se korjata tämän?',
  'Approve fix': 'Hyväksy korjaus',
  Reject: 'Hylkää',
  Fixing: 'Korjataan',
  'First bug fixed, second one found': 'Ensimmäinen virhe korjattu, toinen löytyi',
  'Another new crash': 'Taas uusi virhe',
  'The script runs, and both fixes are saved': 'Skripti toimii, ja molemmat korjaukset on tallennettu',
  'Break it again': 'Riko se uudelleen',
  'It remembers this one': 'Tämän se muistaa',
  'It remembers this one too': 'Tämänkin se muistaa',
  'Fixed again, with no new LLM calls': 'Korjattu taas ilman uusia LLM-kutsuja',
  'You said no, so it stops': 'Vastasit ei, joten se pysähtyy',
  Sending: 'Lähetetään',
  'Thank you, your message is on its way.': 'Kiitos, viestisi on matkalla.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'Lähetys ei onnistunut. Kirjoita minulle sen sijaan LinkedInissä.',
  Tools: 'Työkalut',
  Checker: 'Tarkistaja',
  'Second try': 'Toinen yritys',
  'Several parts are off. Watch the errors grow.': 'Useita osia on pois päältä. Katso, kuinka virheet lisääntyvät.',
  'No tools: the agent answers without looking anything up.': 'Ei työkaluja: agentti vastaa etsimättä tietoa mistään.',
  'No checker: wrong answers go straight through.': 'Ei tarkistajaa: väärät vastaukset menevät suoraan läpi.',
  'No second try: a caught mistake still goes out.': 'Ei toista yritystä: huomattu virhe lähtee silti eteenpäin.',
  'Everything is on, so most answers are right.': 'Kaikki on päällä, joten useimmat vastaukset ovat oikein.',
  'So far in this demo': 'Tässä demossa tähän mennessä',
  'A scripted replay, not a live AI model.': 'Käsikirjoitettu toisinto, ei toimiva tekoälymalli.',
  'This installs a missing part. Nothing changes until you approve.':
    'Tämä asentaa puuttuvan osan. Mikään ei muutu ennen kuin hyväksyt.',
  'That call does not exist. Nothing changes until you approve.':
    'Tuollaista kutsua ei ole. Mikään ei muutu ennen kuin hyväksyt.',
  'How often is it right?': 'Kuinka usein se on oikeassa?',
  'AI model (Claude Sonnet 5.6)': 'Tekoälymalli (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Yksinkertaiset säännöt, ei tekoälyä',
  '56 of 65, 86%': '56/65, 86 %',
  '24 of 65, 37%': '24/65, 37 %',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Yksi viiva on yksi testikysymys. Tekoälymallin kanssa se myös kieltäytyi vastaamasta kaikkiin 5 kysymykseen, joihin data ei anna vastausta. Tämä on yksi ainoa ajo, 24. joulukuuta 2026, joten todellinen tulos on luultavasti 76 ja 93 prosentin välillä. Tässä testissä tarkistajan ei tarvinnut estää yhtään kyselyä.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Testi vertaa todellisia tuloksia odotettuihin. Tekoälymalli toimi agenttina tässä käsittelyketjussa suoran API-kutsun sijaan, eikä se nähnyt esimerkkejä, jotka olivat liian lähellä testikysymystä. Useimmissa virheissä tiedot olivat oikein mutta eri muodossa, esimerkiksi mukana oli ylimääräinen sarake. Oletusmallia, Geminiä, ei ole pisteytetty.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Tulos on mAP@0.5, ilmaisimien vakiomittari, ja se on saatu tavallisella YOLOv11s-mallilla. Testileikkeet kattavat kolme neljästä syöpätyypistä, ja niissä voi olla potilaita, jotka olivat mukana koulutusdatassa. Artikkelin hybridimalli, joka rakennettiin myöhemmin uudelleen, jää alemmas: 75 % validointileikkeillä. Ne kattavat kaksi neljästä syöpätyypistä.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Tässä on Harshit. Hän opiskelee KTH:ssa ja tekee tutkimusta Karolinska Institutetissa.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot korjaa kaatuvaa Python-koodia, mutta kysyy ihmiseltä ennen kuin muuttaa mitään.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Esitä kysymys englanniksi, niin Ask the Bank muuttaa sen tietokantakyselyksi, jonka voit tarkistaa.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Tämä malli ennustaa, minne auto menee seuraavaksi. Kytke säännöt päälle, niin ennusteet pysyvät tiellä.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Tämä malli näytti tuntevan tanssit. Todellisuudessa se oli oppinut lähinnä sen, kuinka nopeaa musiikki oli.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Kaksi laitetta vaaralliseen työhön: toinen lähettää tiedot kaasusta, sijainnista ja sykkeestä, toinen havaitsee putoamisen.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Näin agentin sisällä tapahtuu. Kytke jokin osa pois ja katso, kuinka tulos laskee.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Kysymys jaetaan vaiheisiin. Työkalut hakevat faktat, malli kirjoittaa vastauksen, ja tarkistaja palauttaa huonot vastaukset toista yritystä varten.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit opiskelee koneoppimista KTH:ssa kesäkuuhun 2027 asti. Sitä ennen hän opiskeli elektroniikkaa Intiassa.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshitilla on 16 artikkelia ja kirjan lukua, ja kahdeksassa hän on ensimmäinen kirjoittaja.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Kaksi esimerkkiä: LungMate, aiheena keuhkosyöpä, ja kvasikiteitä käsittelevä tutkimus Optical Materials -lehdessä. Koko luettelo on Google Scholarissa.',
  'Write to Harshit here. He usually replies within a day.':
    'Kirjoita Harshitille tässä. Hän vastaa yleensä päivän sisällä.',
  'Dark mode it is.': 'Tumma tila on nyt päällä.',
  'Light mode it is.': 'Vaalea tila on nyt päällä.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Tarkistaja on nyt pois päältä. Väärät vastaukset pääsevät läpi, joten seuraa tulosta.',
  'The checker is on again.': 'Tarkistaja on taas päällä.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Työkalut ovat nyt pois päältä. Mallin täytyy arvata, joten seuraa tulosta.',
  'The tools are on again.': 'Työkalut ovat taas päällä.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Otin siltä työkalut pois. Nyt mallin täytyy arvata, joten seuraa tulosta.',
  'The music is 10% faster now. Look at the red line.': 'Musiikki on nyt 10 % nopeampaa. Katso punaista viivaa.',
  'The music is 10% slower now. Look at the red line.': 'Musiikki on nyt 10 % hitaampaa. Katso punaista viivaa.',
  'With the rules, the guesses stay on the road.': 'Sääntöjen kanssa ennusteet pysyvät tiellä.',
  'Without rules, some guesses leave the road.': 'Ilman sääntöjä osa ennusteista ajautuu pois tieltä.',
  'Approved. Now it repairs the script.': 'Hyväksytty. Nyt se korjaa skriptin.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Se ei vielä kysy mitään. Odota muutama sekunti ja sano sitten uudelleen.',
  'Here is the CV.': 'Tässä on CV.',
  'Here is LinkedIn.': 'Tässä on LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Tässä on GitHub ja projektien koodi.',
  'Here is Google Scholar, with all his papers.': 'Tässä on Google Scholar ja kaikki artikkelit.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Katso: se kirjoittaa kyselyn, ja tarkistaja lukee sen. Vain turvallinen kysely ajetaan.',
  'I could not find that on this page. You can ask Harshit here.':
    'En löytänyt sitä tältä sivulta. Voit kysyä Harshitilta tässä.',
  'Want to know more?': 'Haluatko tietää lisää?',
  'Stop the tour': 'Lopeta kierros',
  'Show me around': 'Esittele sivu',
  'Show me LungMate': 'Näytä LungMate',
  'Turn the checker off': 'Kytke tarkistaja pois',
  'Make the music faster': 'Nopeuta musiikkia',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Teen hakuja tältä sivulta ja painan sen painikkeita. Tässä ei pyöri mitään tekoälymallia, ja ääneni on tietokoneen tuottama.',
  'Ask, or say where to go': 'Kysy tai kerro, minne',
  Go: 'Siirry',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Olen Harshitin avustaja, tämän sivun nuoli. Teen puolestasi hakuja sivulta ja painan sen painikkeita. Minussa ei pyöri mitään tekoälymallia.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar on tekoälyinsinööri ja koneoppimisen maisteriopiskelija KTH:ssa Tukholmassa. Hän rakentaa tekoälyagentteja ja testaa, missä ne pettävät.',
  'That is a question for Harshit himself. You can write to him here.':
    'Se on kysymys Harshitille itselleen. Voit kirjoittaa hänelle tässä.',
  'You can write to Harshit here. He usually replies within a day.':
    'Voit kirjoittaa Harshitille tässä. Hän vastaa yleensä päivän sisällä.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit asuu Tukholmassa ja on valmis muuttamaan minne tahansa Eurooppaan.',
  'That is not on this page. You can ask Harshit himself.':
    'Sitä ei ole tällä sivulla. Voit kysyä Harshitilta itseltään.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Hän rakentaa agentteja, jotka kysyvät ennen kuin toimivat, ja testaa, missä mallit pettävät. Useimpien hänen projektiensa koodi on julkista, joten voit tarkistaa itse.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Aloita projektista Ask the Bank. Sen takana on oikea testi: 56 kysymystä 65:stä oikein, kun yksinkertaisilla säännöillä tulos oli 24.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit valmistuu KTH:sta arviolta kesäkuussa 2027. Opintojen ohella hän tekee tutkimusta Karolinska Institutetissa.',
  'You are welcome!': 'Ole hyvä!',
  'Hello! Ask me about Harshit, or tell me where to go.': 'Hei! Kysy minulta Harshitista tai kerro, minne mennään.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Hei! Olen Harshitin avustaja. Kysy minulta hänestä tai kerro, minne mennään.',
  "Harshit's assistant": 'Harshitin avustaja',
  'LLM evaluation studies': 'LLM-evaluointitutkimukset',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Osallistuin palkkiota vastaan Google DeepMindin ja Andon Labsin tutkimuksiin',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Tiimi käytti droonitallenteita yhdestä risteyksestä Aachenissa Saksassa. He mittasivat, onko reitti mahdollinen, eivät sitä, kuinka lähellä todellista reittiä se on.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Sen nimi on flow matching. Jokainen piste aloittaa satunnaisesta kohdasta, ja neuroverkko kertoo sille vähän kerrallaan, mihin suuntaan liikkua. Autoilla tuloksena on reitti.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'He käyttivät 698 klippiä ja sisäkkäistä ristiinvalidointia. Kontrollina he venyttivät klippejä ja palauttivat ne sitten ennalleen. Tämä heikentää tulosta vain noin 11 pistettä, joten suurin osa romahduksesta johtuu temposta.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Tässä näet, miten kysymyksestä tulee vastaus ja miten Harshit tarkistaa, että vastaukset ovat oikein. Kytke jokin osa pois ja seuraa tulosta.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit on voittanut Raman Award -palkinnon kahdesti tutkimuksesta ja innovoinnista VIT:ssä.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'VIT:ssä Harshit on tiimien kanssa jättänyt yhden patenttihakemuksen ja rekisteröinyt yhden mallin. Molemmat liittyvät turvalaitteisiin.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit on osallistunut palkkiota vastaan Google DeepMindin ja Andon Labsin LLM-evaluointitutkimuksiin.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Harshitin äidinkielet ovat englanti ja hindi. Ruotsia hän osaa alkeistasolla ja opiskelee sitä lisää.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit opiskelee koneoppimista KTH Royal Institute of Technology -yliopistossa Tukholmassa. Hän valmistuu arviolta kesäkuussa 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit opiskeli elektroniikkaa ja tietoliikennettä Vellore Institute of Technology -yliopistossa Intiassa vuosina 2021–2025. Hän myös järjesti tapahtumia IEEE:n opiskelijajaostolle.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit on International Student Ambassador. Hän auttaa tulevia kansainvälisiä opiskelijoita tutustumaan KTH:n koneoppimisen ohjelmaan.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Enimmäkseen Pythonia ja SQL:ää. Näitä työkaluja Harshit käyttää.',
  'Ask me': 'Kysy',
  'Skip to the content': 'Siirry sisältöön',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Tällä sivulla ei ole sähköpostiosoitetta, mutta lomake menee suoraan Harshitille. Hän vastaa yleensä päivän sisällä.',
  Working: 'Työskentelee',
  Listening: 'Kuuntelee',
  'Explain this part': 'Selitä tämä osa',
  Searching: 'Etsii',
  Reading: 'Lukee',
  Writing: 'Kirjoittaa',
  'best of': 'paras kaikista',
  passages: 'tekstikohdasta',
  'Jul to Dec 2026': 'Heinä–joulukuu 2026',
  'Harshit builds AI agents, then tries to break them.':
    'Harshit rakentaa tekoälyagentteja ja yrittää sitten rikkoa ne.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'Tämän sivun PatchPilot-demo on käsikirjoitettu toisinto, ei toimiva tekoälymalli.',
  Speaking: 'Puhuu',
  'Dark mode': 'Tumma tila',
  'Light mode': 'Vaalea tila',
  'Who is Harshit?': 'Kuka Harshit on?',
  'Why should we hire him?': 'Miksi meidän pitäisi palkata hänet?',
  'Can I hire him?': 'Voinko palkata hänet?',
  'When can he start?': 'Milloin hän voi aloittaa?',
  'Does he need a visa?': 'Tarvitseeko hän viisumin?',
  'How can I contact him?': 'Miten saan häneen yhteyden?',
  'Where does he work?': 'Missä hän on töissä?',
  'How much experience does he have?': 'Paljonko kokemusta hänellä on?',
  'Which programming languages does he use?': 'Mitä ohjelmointikieliä hän käyttää?',
  'Where did he study?': 'Missä hän opiskeli?',
  'Where does he live?': 'Missä hän asuu?',
  'Which languages does he speak?': 'Mitä kieliä hän puhuu?',
  'What is his best project?': 'Mikä on hänen paras projektinsa?',
  'When does he graduate?': 'Milloin hän valmistuu?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Opiskelen koneoppimisen maisteriohjelmassa KTH:ssa Tukholmassa ja olen tutkimusharjoittelija Karolinska Institutetissa. Työskentelin osa-aikaisena tekoälyinsinöörinä Massive Dynamic Sweden -yrityksessä.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'koneoppimisen tai agenttijärjestelmien parissa kesästä 2027 alkaen, missä tahansa Euroopassa',
  'I train models, build agents, and measure where they go wrong.':
    'Koulutan malleja, rakennan agentteja ja mittaan, missä ne menevät vikaan.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Viimeistelen koneoppimisen maisteriopintojani KTH:ssa Tukholmassa. Karolinska Institutetissa koulutan generatiivisia malleja, jotka jäljittelevät silmiemme tekemiä pikkuruisia liikkeitä, koska oikeita tallenteita on vähän.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Vuonna 2026 rakensin myös Massive Dynamic Sweden -yrityksessä tekoälyagentteja, jotka luonnostelevat ja tarkastavat tietoturvakäytäntöjä, ja ihminen hyväksyy jokaisen muutoksen. Omissa projekteissani yksi agentti korjaa koodia ja toinen järjestelmä vastaa kysymyksiin miljoonan rivin tietokannasta.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Sitä ennen työskentelin syövän kuvantamisen parissa Tata Memorial Hospitalissa sekä antennien ja tutkan parissa Intian avaruus- ja puolustusalan tutkimuslaitoksissa. Niissä työskentelin kudosleikelasien ja antennisimulaatioiden kanssa.',
  'Looking for a full-time role from summer 2027': 'Etsin kokoaikaista työtä kesästä 2027 alkaen',
  'Agentic systems engineer': 'Agenttijärjestelmien insinööri',
  'Applied scientist': 'Applied Scientist',
  'In Stockholm or anywhere in Europe.': 'Tukholmassa tai missä tahansa Euroopassa.',
  Publications: 'Julkaisua',
  '190 citations, first author on eight': '190 viittausta, kahdeksassa ensimmäinen kirjoittaja',
  Inventions: 'Keksinnöt',
  '1 design patent registered, 1 patent filed': '1 rekisteröity malli, 1 patenttihakemus',
  Roles: 'Tehtävää',
  'Research, industry and a rocket team, in Sweden and India':
    'Tutkimusta, teollisuutta ja rakettitiimi, Ruotsissa ja Intiassa',
  'Studying now': 'Opinnot nyt',
  'Aug 2025': 'Elo 2025',
  done: 'suoritettu',
  'Jun 2027': 'Kesä 2027',
  Completed: 'Päättynyt',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. elektroniikka ja tietoliikennetekniikka',
  'Active now': 'Mukana nyt',
  'What it was about, how I did it, and what came out. Newest first.':
    'Mistä oli kyse, miten tein sen ja mitä siitä syntyi. Uusimmat ensin.',
  'Next: your team?': 'Seuraavaksi: teidän tiiminne?',
  'Full-time from summer 2027.': 'Kokoaikatyöhön kesästä 2027 alkaen.',
  'Working there now': 'Työskentelen siellä nyt',
  Stockholm: 'Tukholma',
  What: 'Mitä',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Silmämme tekevät pikkuruisia liikkeitä, vaikka katsomme yhtä pistettä. Hyviä tallenteita on vähän, joten mallien kouluttamiseen ei ole tarpeeksi dataa.',
  How: 'Miten',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Koulutan tila-avaruusmallia flow matching -menetelmällä PyTorchissa oikeilla katseenseurantatallenteilla. Vertasin sitä kahteen muuhun generatiivisen mallin tyyppiin: diffuusioon ja GANiin.',
  Outcome: 'Tulos',
  'In progress': 'Käynnissä',
  'The work is still in progress, so there are no results to show yet.':
    'Työ on vielä kesken, joten näytettäviä tuloksia ei vielä ole.',
  'What it was about, and how': 'Mistä oli kyse ja miten',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Tietoturvakäytännöt tehtiin käsin, vaihe vaiheelta. Rakensin pienessä tiimissä tekoälyn kahteen kyberturvallisuustuotteeseen: O-⁠LISTIC ja KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: LangGraphilla tehdyt Python-agentit, jotka esittävät kysymyksiä ja sitten luonnostelevat, muokkaavat ja tarkastavat tietoturvakäytännön. KIOKU, koulutusalusta: tekoäly, joka kokoaa koulutusmoduuleja ja valitsee harjoitukset, joita tiimi eniten tarvitsee.',
  'cybersecurity products': 'kyberturvallisuustuotetta',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Agentit kysyvät, luonnostelevat, muokkaavat ja tarkastavat, ja ihminen hyväksyy jokaisen muutoksen. KIOKUn ominaisuudet liitettiin osaksi tuotetta.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Lento-ohjelmisto pitää testata ennen lentoa, mutta rakettia ei voi laukaista jokaista testiä varten.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Työskentelin Freyja-nimisen hardware-in-the-loop-simulaattorin parissa: oikea elektroniikka toimii simuloituja raketin osia vastaan reaaliajassa. Työskentelin myös testien ja järjestelmän validoinnin parissa.',
  'Real time': 'Reaaliaika',
  'hardware in the loop': 'laitteisto mukana silmukassa',
  'The team can test and validate its embedded flight software on the ground.':
    'Tiimi voi testata ja validoida sulautetun lento-ohjelmistonsa maassa.',
  'India’s defence research organisation': 'Intian puolustustutkimusorganisaatio',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Vaiheistettu antenniryhmätutka ohjaa keilaansa sadoilla pienillä antenneilla. Mitä tapahtuu, kun osa niistä vikaantuu?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Mallinsin 8 × 60 -antenniryhmän MATLABissa, tein sille reaaliaikaisesti päivittyvän käyttöliittymän ja analysoin, miten tutka heikkenee.',
  'antennas in the model': 'antennia mallissa',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Työkalu, joka näyttää vaikutuksen heti, ja analyysi, joka auttaa suunnittelemaan vikoja sietävän tutkan.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Lääkärit tutkivat kudoksen solujen tumia arvioidakseen kasvainta. Mikä malli rajaa ne parhaiten?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Vertasin U-Netiä ja YOLOv8:aa 37 kudosleikelasilla seitsemästä elimestä. Näytin Grad-CAMin ja SHAPin avulla lääkäreille, mitä mallit katsovat.',
  'recall: how much of the nuclei U-Net found': 'saanti: kuinka suuren osan tumista U-Net löysi',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net piirsi siistimmät ääriviivat: saanti 0,82 ja IoU 0,63 (kuinka hyvin ääriviivat menevät päällekkäin). YOLOv8 tarvitsi noin 24 % vähemmän aikaa samankaltaisella tarkkuudella.',
  'India’s space agency': 'Intian avaruustutkimusjärjestö',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Pelastussatelliitit vastaanottavat hätäkutsuja. Niiden signaalit ovat maahan saapuessaan hyvin heikkoja.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Optimoin simuloidun 16 × 16 -antenniryhmän Ansys HFSS -ohjelmassa ja ohjasin sen keilaa kahdella menetelmällä, MVDR ja LCMV.',
  'antennas in the simulation': 'antennia simulaatiossa',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Signaali, joka erottuu kohinasta selvemmin: simulaatiossa yli 20 % parempi.',
  'Which TV adverts move people, and how much?': 'Mitkä TV-mainokset koskettavat ihmisiä, ja kuinka paljon?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Rakensin Python-käsittelyketjun, joka siivoaa kyselydatan ja tekee sentimenttianalyysin vastauksille, jotka koskevat yli 200 mainosta.',
  'survey answers': 'kyselyvastausta',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Kuinka voimakkaasti ihmiset kertoivat kunkin mainoksen koskettaneen heitä, yli kymmenellä vakuuttavuuden asteikolla.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Kuvat havainnollistavat, mistä kussakin työssä oli kyse. Ne eivät ole töiden dataa tai tuloksia.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Kuusi ongelmaa ja se, mitä rakensin niiden ratkaisemiseksi. Valitse yksi ja kokeile.',
  'The problem': 'Ongelma',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Vastaus on tietokannassa, mutta vain SQL:ää osaavat saavat sen sieltä ulos.',
  'What I built': 'Mitä rakensin',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Kysyt tavallisella englannilla. Se kirjoittaa SQL-kyselyn miljoonan rivin pankkitietokantaan, tarkistaa sen ja näyttää sen sinulle.',
  'The result': 'Lopputulos',
  '56 of 65': '56/65',
  'test questions right. Simple rules got 24.': 'testikysymystä oikein. Yksinkertaiset säännöt saivat 24 oikein.',
  'Pick a question and watch the answer being built.': 'Valitse kysymys ja katso, kuinka vastaus rakentuu.',
  'A script crashes, and somebody has to stop and find out why.':
    'Skripti kaatuu, ja jonkun täytyy pysähtyä selvittämään, miksi.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Agentti, joka lukee virheilmoituksen, muistaa jokaisen toimineen korjauksen ja kirjoittaa tarvittaessa uuden.',
  '0 LLM calls': '0 LLM-kutsua',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'virheelle, jonka se on jo aiemmin korjannut. LLM tarkoittaa suurta kielimallia. Näytetty yhdellä esimerkkiskriptillä, eikä mikään muutu ennen kuin hyväksyt.',
  'Watch it find the bug, then press Approve fix.': 'Katso, kuinka se löytää virheen, ja paina sitten Hyväksy korjaus.',
  'This dance classifier had mostly learned the tempo': 'Tämä tanssiluokittelija oli oppinut lähinnä tempon',
  'KTH group project': 'KTH:n ryhmäprojekti',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Malli tunnistaa kilpatanssit äänestä. Tunteeko se tanssin vai pelkän tempon?',
  'What we built': 'Mitä rakensimme',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Testi, jossa sama musiikki soitetaan hieman nopeammin tai hitaammin, sävelkorkeus ennallaan.',
  '82% to 18%': '82 %:sta 18 %:iin',
  'is how far the score falls when the music plays 10% faster.': 'putoaa tulos, kun musiikki soi 10 % nopeammin.',
  'Drag the tempo and watch the red number.': 'Säädä tempoa ja seuraa punaista lukua.',
  'Car paths that stay on the road': 'Autojen reitit, jotka pysyvät tiellä',
  'A model that guesses where cars go next often drives them off the road.':
    'Autojen reittejä ennustava malli ohjaa ne usein ulos tieltä.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Generatiivinen malli, jota ohjataan ennustamisen aikana yksinkertaisilla rajoilla: missä tie on ja mihin auto pystyy.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'reiteistä pysyy tien, nopeuden ja kiihtyvyyden rajoissa. Ilman niitä osuus oli 72 %.',
  'Switch the rules on and watch the red paths disappear.':
    'Kytke säännöt päälle ja katso, kuinka punaiset reitit katoavat.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'TT-kuvauksessa on satoja leikkeitä, ja pieni kasvain jää helposti huomaamatta.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Työpöytäsovellus, joka merkitsee kasvaimen leikekuvaan ja antaa karkean koon.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'tunnistustulos testileikkeillä. Joitakin testipotilaita voi olla myös koulutusdatassa. Projektista tuli ensikirjoittajan artikkelini, IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Pohjana on 6 789 annotoitua leikettä. Koko on karkea arvio, ei lääketieteellinen mittaus.',
  'Where would you look for the tumour? Click on the scan.': 'Mistä etsisit kasvainta? Napsauta kuvaa.',
  'You first, then the model.': 'Ensin sinä, sitten malli.',
  Type: 'Tyyppi',
  'How sure it is': 'Mallin varmuus',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Oikeita kuvia julkisesta kokoelmasta ja hybridiversion vastaukset. Se on voinut nähdä osan niistä koulutuksessa. Ei lääketieteellinen työkalu.',
  'Team project at VIT': 'Tiimiprojekti VIT:ssä',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Kun joku loukkaantuu yksin vaarallisella työmaalla, apu voi tulla liian myöhään.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Puettava laite, joka lähettää tiedot kaasusta, sijainnista ja sykkeestä, sekä suunnitelma laitteesta, joka havaitsee putoamisen ja reagoi siihen.',
  '1 patent filed': '1 patenttihakemus',
  'and one design patent registered, with teams at VIT.': 'ja yksi rekisteröity malli, tiimeissä VIT:ssä.',
  'Switch between the two devices.': 'Vaihda laitteiden välillä.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Yksinkertainen piirros ideasta. Lisää molemmista laitteista on Tutkimus-osiossa.',
  'Next project:': 'Seuraava projekti:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Valitse taito, niin näet, missä olen käyttänyt sitä. Jokainen pieni merkki on yksi paikka.',
  'Tool calling': 'Työkalukutsut',
  'Human approval': 'Ihmisen hyväksyntä',
  'Vector search': 'Vektorihaku',
  Guardrails: 'Suojakaiteet',
  Evaluation: 'Evaluointi',
  'State-space models': 'Tila-avaruusmallit',
  Diffusion: 'Diffuusio',
  Transformers: 'Transformerit',
  'Embedded systems': 'Sulautetut järjestelmät',
  'Signal processing': 'Signaalinkäsittely',
  'Used here': 'Käytetty näissä',
  English: 'Englanti',
  Native: 'Äidinkieli',
  Swedish: 'Ruotsi',
  'Beginner, learning now': 'Alkeet, opiskelen nyt',
  citations: 'viittausta',
  'Co-author': 'Kanssakirjoittaja',
  'First author': 'Ensimmäinen kirjoittaja',
  'Design patent registered': 'Rekisteröity malli',
  'Fall protection device': 'Putoamissuojalaite',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Laatikko jokaisen parvekkeen alla. Kamera havaitsee putoavan ihmisen, ja alempana oleva laatikko laukaisee vahvan verkon. Työskentelin putoamisen havaitsevan mallin parissa.',
  'Design number': 'Mallin numero',
  Registered: 'Rekisteröity',
  '28 October 2024': '28. lokakuuta 2024',
  Office: 'Virasto',
  'The Patent Office, India': 'Patenttivirasto, Intia',
  'See the certificate': 'Katso todistus',
  'Patent filed': 'Patenttihakemus jätetty',
  'Safety helmet and wearable': 'Turvakypärä ja puettava laite',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Mittaa kaasua, sijaintia ja sykettä vaarallisilla työpaikoilla ja lähettää lukemat pitkän kantaman radiolla.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Palkkaatteko koneoppimisen tai agenttijärjestelmien osaajaa vuonna 2027? Kirjoita minulle.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Koneoppiminen, agenttijärjestelmät, soveltava tutkimus: kerro tehtävästä. Vastaan yleensä päivän sisällä.',
  'The model reads the scan.': 'Malli lukee kuvaa.',
  'The model marks another area.': 'Malli merkitsee toisen alueen.',
  Adenocarcinoma: 'Adenokarsinooma',
  'Small cell carcinoma': 'Pienisoluinen karsinooma',
  'Large cell carcinoma': 'Suurisoluinen karsinooma',
  'Squamous cell carcinoma': 'Levyepiteelikarsinooma',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Kyllä, ilman muuta! Harshit etsii kokoaikaista työtä koneoppimisen tai agenttijärjestelmien parissa kesästä 2027 alkaen. Voit kirjoittaa hänelle tässä.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit etsii kokoaikaista työtä koneoppimisen tai agenttijärjestelmien parissa kesästä 2027 alkaen, Tukholmasta tai muualta Euroopasta.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit on tutkimusharjoittelija Karolinska Institutetissa Tukholmassa. Joulukuuhun 2026 asti hän oli myös osa-aikainen tekoälyinsinööri Massive Dynamic Sweden -yrityksessä.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit suorittaa maisterin tutkintonsa loppuun kesäkuussa 2027. Hän on ollut tutkimusharjoittelijana Karolinska Institutetissa kesäkuusta 2026, oli osa-aikaisena tekoälyinsinöörinä heinäkuusta joulukuuhun 2026 ja teki sitä ennen kolme lyhyttä harjoittelua.',
  'What kind of job is he looking for?': 'Millaista työtä hän etsii?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'Massive Dynamic Sweden -yrityksessä Harshit rakensi pienen tiimin kanssa tekoälyn kahteen oikeaan kyberturvallisuustuotteeseen. Kysy häneltä, kuinka pitkälle kumpikin eteni.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate löytää keuhkokasvaimet TT-kuvista. Napsauta kohtaa, josta etsisit, ja katso sitten, mitä malli merkitsee.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Nämä ovat hänen työnsä ja harjoittelunsa. Vihreä valo tarkoittaa, että hän työskentelee siellä yhä, punainen, että jakso on päättynyt.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Jokainen viiva kulkee taidosta paikkaan, jossa Harshit on käyttänyt sitä. Valitse yksi ja katso.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Putoamissuojalaite on Intian patenttiviraston rekisteröimä malli. Kamerat havaitsevat putoavan ihmisen, ja verkko laukeaa ulos. Harshit työskenteli putoamisen havaitsevan mallin parissa.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit on rekisteröinyt yhden mallin ja hakenut yhtä patenttia. Putoamissuojalaite on Intian patenttiviraston rekisteröimä malli. Kamerat havaitsevat putoavan ihmisen, ja verkko laukeaa ulos. Harshit työskenteli putoamisen havaitsevan mallin parissa.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Agentteihin Harshit käyttää näitä: LangGraph, työkalukutsut, RAG ja hybridihaku, text-to-SQL, suojakaiteet ja evaluointi.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Koneoppimiseen Harshit käyttää näitä: PyTorch, flow matching, tila-avaruusmallit, diffuusio, transformerit, konenäkö, Grad-CAM ja SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Teknisessä työssä Harshit käyttää näitä: Python, SQL, FastAPI, PostgreSQL, Docker, MLflow ja MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit kouluttaa malleja, rakentaa agentteja ja mittaa, missä ne menevät vikaan.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit viimeistelee koneoppimisen maisteriopintojaan KTH:ssa Tukholmassa. Karolinska Institutetissa hän kouluttaa generatiivisia malleja, jotka jäljittelevät silmiemme tekemiä pikkuruisia liikkeitä, koska oikeita tallenteita on vähän.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Vuonna 2026 Harshit rakensi myös Massive Dynamic Sweden -yrityksessä tekoälyagentteja, jotka luonnostelevat ja tarkastavat tietoturvakäytäntöjä, ja ihminen hyväksyy jokaisen muutoksen. Hänen omissa projekteissaan yksi agentti korjaa koodia ja toinen järjestelmä vastaa kysymyksiin miljoonan rivin tietokannasta.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Sitä ennen Harshit työskenteli syövän kuvantamisen parissa Tata Memorial Hospitalissa sekä antennien ja tutkan parissa Intian avaruus- ja puolustusalan tutkimuslaitoksissa. Niissä hän työskenteli kudosleikelasien ja antennisimulaatioiden kanssa.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshitilla on 16 artikkelia ja kirjan lukua, ja kahdeksassa hän on ensimmäinen kirjoittaja. Niihin on viitattu 190 kertaa.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshitilla on ollut seitsemän tehtävää tutkimuksessa, teollisuudessa ja opiskelijoiden rakettitiimissä, Ruotsissa ja Intiassa.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Turvakypärästä ja puettavasta laitteesta on jätetty patenttihakemus. Se mittaa kaasua, sijaintia ja sykettä vaarallisilla työpaikoilla ja lähettää lukemat pitkän kantaman radiolla.',
  '43,808.94': '43 808,94',
  'You and the model agree.': 'Sinä ja malli olette samaa mieltä.',
  'The model marks this area.': 'Malli merkitsee tämän alueen.',
  Gas: 'Kaasu',
  Location: 'Sijainti',
  Pulse: 'Syke',
  'The camera on the 4th floor sees somebody fall.': 'Kerroksen 4 kamera näkee, että joku putoaa.',
  'A signal runs down to the 2nd floor.': 'Signaali kulkee alas kerrokseen 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Siellä laatikko työntää ulos kaksi teleskooppitankoa ja avaa verkon.',
  'The net catches the person.': 'Verkko ottaa ihmisen kiinni.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Ne vastaavat kysymyksiin datasi pohjalta, luonnostelevat asiakirjoja ja korjaavat koodia. Mikään ei muutu, ennen kuin ihminen hyväksyy sen.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Hänen agenttinsa vastaavat kysymyksiin datan pohjalta, luonnostelevat asiakirjoja ja korjaavat koodia. Mikään ei muutu, ennen kuin ihminen hyväksyy sen.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Tässä on laatikon kameran näkymä. Malli katsoo jokaisen kuvan, jättää linnun huomiotta, löytää ihmisen ja päättelee, että tämä putoaa. Sitten verkko avautuu. Harshit työskenteli tämän mallin parissa.',
  'What the camera sees': 'Mitä kamera näkee',
  'Look at the whole picture once': 'Katso koko kuva kerran',
  'Find the person, ignore the bird': 'Etsi ihminen, ohita lintu',
  'It is a fall: open the net': 'Ihminen putoaa: avaa verkko',
  'A simulation. The design uses a YOLO model.': 'Tämä on simulaatio. Suunnitelma käyttää YOLO-mallia.',
  'Finding this weak spot was the goal.': 'Tavoitteena oli löytää juuri tämä heikko kohta.',
  '5,000+': '5 000+',
  0.82: '0,82',
  '99.9%': '99,9 %',
  Citations: 'Viittaukset',
  'Papers and chapters': 'Artikkelit ja luvut',
  'h-index': 'h-indeksi',
  'i10-index': 'i10-indeksi',
  'Every dot is one citation: another paper that refers to my work.':
    'Jokainen piste on yksi viittaus: toinen artikkeli, joka viittaa työhöni.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Jokainen ympyrä on artikkeli tai kirjan luku. Mitä suurempi se on, sitä enemmän siihen viitataan.',
  'I am the first author of these eight.': 'Olen näiden kahdeksan ensimmäinen kirjoittaja.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Kuudella artikkelilla on vähintään kuusi viittausta kullakin. Siitä tulee h-indeksi 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Viidellä artikkelilla on vähintään kymmenen viittausta kullakin. Siitä tulee i10-indeksi 5.',
  'By topic': 'Aiheen mukaan',
  'By year': 'Vuoden mukaan',
  'Medical imaging': 'Lääketieteellinen kuvantaminen',
  'Internet of Things': 'Esineiden internet',
  'Materials and electronics': 'Materiaalit ja elektroniikka',
  'Book chapter': 'Kirjan luku',
  Preprint: 'Ennakkojulkaisu',
  'Show all 17': 'Näytä kaikki 17',
  'Show fewer': 'Näytä vähemmän',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Jokainen piste on yksi viittaus. Harshitin h-indeksi on 6: kuudella artikkelilla on vähintään kuusi viittausta kullakin. Hänen i10-indeksinsä on 5.',
  'Done. The page speaks your language now.': 'Valmis. Sivu puhuu nyt kieltäsi.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit on opiskellut KTH:ssa elokuusta 2025. Sitä ennen hän opiskeli VIT:ssä Intiassa vuosina 2021–2025.',
};

export const drawnWords = {
  question: 'Kysymykset',
  plan: 'Suunnitelma',
  search: 'Haku',
  code: 'Koodi',
  data: 'Data',
  model: 'Malli',
  check: 'Tarkistus',
  answer: 'Vastaukset',
  board: 'Simuloitu tulos',
  retry: 'Uusi yritys',
};

export const phrases = {
  show: ['vie minut kohtaan', 'siirry kohtaan', 'näytä minulle', 'mene kohtaan', 'näytä', 'avaa'],
  stop: ['lopeta', 'seis', 'pysäytä'],
};
