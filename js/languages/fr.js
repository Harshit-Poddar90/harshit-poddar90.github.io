// French. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Langue',
  'Hire me': 'Me recruter',
  About: 'À propos',
  Projects: 'Projets',
  Experience: 'Expérience',
  Education: 'Formation',
  Skills: 'Compétences',
  Research: 'Recherche',
  'I build AI agents, then try to break them.': 'Je développe des agents IA, puis j’essaie de les mettre en échec.',
  'Looking for a full-time role': 'Je cherche un poste à temps plein',
  'from summer 2027, anywhere in Europe': 'à partir de l’été 2027, partout en Europe',
  'Machine learning engineer': 'Ingénieur machine learning',
  'AI engineer': 'Ingénieur IA',
  'LLM agents and evaluation': 'Agents LLM et évaluation',
  'Generative models': 'Modèles génératifs',
  'Computer vision': 'Vision par ordinateur',
  'Download CV': 'CV (en anglais)',
  'About me': 'À propos de moi',
  'Looking for': 'Je recherche',
  Studying: 'Études',
  Now: 'Actuellement',
  'Write to me': 'Écrivez-moi',
  or: 'ou',
  'Repairs code': 'Répare du code',
  'English to SQL': 'De l’anglais au SQL',
  'Car paths': 'Trajectoires',
  'Guesses car routes': 'Prédit la conduite',
  'Dance or tempo': 'Danse ou tempo',
  'Tests a music model': 'Teste un modèle musical',
  'Finds tumours': 'Détecte les tumeurs',
  'Safety devices': 'Sécurité',
  'Gas and falls': 'Gaz et chutes',
  'PatchPilot repairs crashing Python code': 'PatchPilot répare du code Python qui plante',
  'LLM calls': 'appels au LLM',
  'fixes remembered': 'corrections mémorisées',
  'How it works': 'Comment ça marche',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'Une machine à états LangGraph qui s’arrête avant chaque modification. Chaque traceback est converti en embedding et recherché dans pgvector. Au-delà d’une similarité de 0,90, la correction enregistrée est réutilisée, sans aucun appel au LLM. Sinon, Gemini écrit un patch, le script est relancé, et la correction est enregistrée une fois l’erreur d’origine disparue. MLflow consigne chaque prompt, le nombre de tokens et la durée de chaque étape.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Il n’a pas encore de bac à sable ni de limite de temps : ne lui confiez que du code de confiance. « Corrigé » signifie que la première erreur a disparu, pas que tous les tests passent. Cette démo suit le script d’exemple du dépôt, dans lequel deux bugs ont été introduits.',
  'See PatchPilot on GitHub': 'Voir PatchPilot sur GitHub',
  Run: 'Exécuter',
  Think: 'Réfléchir',
  'Ask you': 'Demander',
  Fix: 'Corriger',
  'The script crashed': 'Le script a planté',
  'Ask the Bank answers questions with SQL you can check': 'Ask the Bank répond aux questions avec du SQL vérifiable',
  'What is the average account balance?': 'Quel est le solde moyen des comptes ?',
  'How many loans defaulted?': 'Combien de prêts sont en défaut ?',
  'How many gold cards were issued in 1996?': 'Combien de cartes gold ont été émises en 1996 ?',
  'Delete all the loans (DELETE FROM loan)': 'Supprimer tous les prêts (DELETE FROM loan)',
  Find: 'Chercher',
  Write: 'Écrire',
  Check: 'Vérifier',
  '76 loans': '76 prêts',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 se sont terminés sans être remboursés et 45 sont encore en cours, avec des impayés. La requête accompagne chaque réponse, pour que chacun puisse la vérifier.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Un point représente une ligne, et le choix des points allumés est fictif. Les trois premières réponses sont des réponses enregistrées de la version à base de règles. La dernière montre le vérificateur refusant un DELETE. Aucun modèle d’IA ne tourne ici en direct.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'BM25 et la recherche par embeddings choisissent ensemble les bonnes tables. Le test ci-dessous utilisait une comparaison de texte plus simple à la place des embeddings. Le modèle écrit le SQL à partir de cinq exemples retrouvés. Un parseur le transforme en arbre syntaxique et impose un seul SELECT, une liste de tables autorisées et un nombre maximal de lignes. Une requête en échec est renvoyée avec son message d’erreur exact, pour deux corrections au maximum.',
  'See the code and test questions': 'Voir le code et les questions de test',
  'No rules': 'Sans règles',
  'With rules': 'Avec règles',
  'How we tested it': 'Notre méthode de test',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Nous avons utilisé des images prises par drone d’un carrefour à Aix-la-Chapelle (Aachen), en Allemagne, issues du jeu de données inD (Bock et al., 2020). Nous avons mesuré si une trajectoire est possible, pas si elle est proche de la trajectoire réelle. Nous avons comparé trois façons d’ajouter les règles. Celle qui marchait le mieux sur une forme de test simple rendait la conduite prédite cinq fois plus saccadée : ce test simple ne suffisait donc pas. Les règles ont aussi un coût : les trajectoires varient environ 11 % de moins et comportent moins de virages.',
  'See our KTH group study': 'Voir notre étude de groupe à KTH',
  of: 'sur',
  'guesses stay on this road.': 'prédictions restent sur cette route.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Le blanc reste sur la route, le rouge en sort, le jaune indique le trajet réel de la voiture. Ce dessin montre un trafic inventé, pas le modèle ni ses données.',
  'The method: random dots become a shape': 'La méthode : des points aléatoires deviennent une forme',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Elle s’appelle le flow matching. Chaque point part d’un endroit aléatoire, et un réseau de neurones lui indique dans quelle direction avancer, petit à petit. Pour les voitures, le résultat est une trajectoire. Ici, c’est un anneau, la forme simple que nous avons testée en premier.',
  'Random noise': 'Bruit aléatoire',
  'Neural network': 'Réseau de neurones',
  'New data': 'Nouvelles données',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 extraits, 30 descripteurs de timbre et 20 de rythme, une forêt aléatoire et un SVM, validation croisée imbriquée à cinq plis. Les scores affichés sont les macro-F1 de la forêt aléatoire. Comme contrôle, nous avons étiré des extraits, puis nous les avons ramenés à leur durée d’origine. Cela ne coûte qu’environ 11 points : l’essentiel de la chute vient donc du tempo, pas du traitement.',
  'Read the study on GitHub': 'Lire l’étude sur GitHub',
  'Rhythm model': 'Modèle rythmique',
  'Timbre model': 'Modèle de timbre',
  'Tempo alone': 'Tempo seul',
  'Tempo change': 'Changer le tempo',
  'Original tempo': 'Tempo d’origine',
  'Pure guessing would score 12.5%.': 'Le pur hasard donnerait 12,5 %.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Les danseurs suivent votre tempo. Les lumières jaunes gardent le rythme d’origine.',
  'LungMate finds lung tumours in CT scans': 'LungMate détecte les tumeurs du poumon au scanner',
  'on test slices': 'sur les coupes de test',
  'on validation slices': 'sur les coupes de validation',
  'See LungMate on GitHub': 'Voir LungMate sur GitHub',
  'Two safety devices for dangerous work': 'Deux dispositifs de sécurité pour les travaux dangereux',
  'Safety wearable': 'Capteur portable',
  'Fall protection': 'Antichute',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Il transmet par radio longue portée les niveaux de gaz, la position et le pouls depuis des sites dangereux. Brevet déposé.',
  'See the fall detector design': 'Voir le dessin du détecteur de chute',
  'Inside an agent': 'Au cœur d’un agent',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Comment une question devient une réponse, et comment je vérifie que les réponses sont justes. Désactivez un élément et observez le score.',
  'This is a simulation, not a measured result.': 'Ceci est une simulation, pas un résultat mesuré.',
  Clear: 'Effacer',
  'Who are you?': 'Qui êtes-vous ?',
  'AI engineer, part-time': 'Ingénieur IA, temps partiel',
  'Two safety devices': 'Deux dispositifs de sécurité',
  '2021 to 2025': '2021 à 2025',
  'Machine learning in Sweden, electronics in India.': 'Le machine learning en Suède, l’électronique en Inde.',
  'B.Tech. Electronics and Communication': 'B.Tech. en électronique et communication',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), Inde',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Traitement du signal, systèmes embarqués et antennes. Organisation d’événements pour la branche étudiante IEEE.',
  "I help future international students get to know KTH's Machine Learning programme.":
    'J’aide les futurs étudiants internationaux à découvrir le programme de machine learning de KTH.',
  'Read my KTH profile': 'Lire mon profil KTH',
  'Agents and LLMs': 'Agents et LLM',
  Engineering: 'Ingénierie',
  Languages: 'Langues',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 articles et chapitres de livre, dont huit en premier auteur. Cités 190 fois.',
  'Raman Award, twice': 'Raman Award, deux fois',
  'For research and innovation at VIT': 'Pour la recherche et l’innovation à VIT',
  'Full list on Google Scholar': 'Liste complète sur Google Scholar',
  'Your name': 'Votre nom',
  'Your email': 'Votre e-mail',
  'Send message': 'Envoyer le message',
  'Czech koruna, averaged over 4,500 accounts.': 'Couronnes tchèques, en moyenne sur 4 500 comptes.',
  '5 cards': '5 cartes',
  'It works out which columns hold “gold” and “1996”.':
    'Il détermine quelles colonnes contiennent « gold » et « 1996 ».',
  Blocked: 'Bloqué',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Seules les requêtes SELECT sont autorisées. Celle-ci n’a jamais atteint la base de données.',
  '10% slower': '10 % plus lent',
  '5% slower': '5 % plus lent',
  '2% slower': '2 % plus lent',
  '2% faster': '2 % plus rapide',
  '5% faster': '5 % plus rapide',
  '10% faster': '10 % plus rapide',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Il est conçu pour détecter une chute de hauteur et déclencher seul la protection. Dessin ou modèle enregistré.',
  'Personal project': 'Projet personnel',
  'Research intern': 'Stagiaire de recherche',
  'Jun 2026 to now': 'Depuis juin 2026',
  'Simulation engineer in a student rocket team': 'Ingénieur simulation dans une équipe étudiante de fusées',
  'Sep 2025 to Jun 2026': 'Septembre 2025 à juin 2026',
  'First-author paper': 'Article en premier auteur',
  'Summer intern': 'Stage d’été',
  'Jun to Jul 2024': 'Juin à juillet 2024',
  'Nov to Dec 2023': 'Novembre à décembre 2023',
  'Sep to Oct 2023': 'Septembre à octobre 2023',
  'Research assistant': 'Assistant de recherche',
  'Mar to Jun 2023': 'Mars à juin 2023',
  India: 'Inde',
  Approve: 'Autoriser',
  Block: 'Bloquer',
  'It has never seen this crash': 'Cette erreur est nouvelle pour lui',
  'Paused. May it fix this?': 'En pause. Peut-il corriger ?',
  'Approve fix': 'Autoriser',
  Reject: 'Refuser',
  Fixing: 'Correction en cours',
  'First bug fixed, second one found': 'Premier bug corrigé, un deuxième trouvé',
  'Another new crash': 'Encore une nouvelle erreur',
  'The script runs, and both fixes are saved': 'Le script fonctionne et les deux corrections sont enregistrées',
  'Break it again': 'Recasser le script',
  'It remembers this one': 'Il se souvient de celle-ci',
  'It remembers this one too': 'Il se souvient aussi de celle-ci',
  'Fixed again, with no new LLM calls': 'Corrigé à nouveau, sans nouvel appel au LLM',
  'You said no, so it stops': 'Vous avez refusé, il s’arrête donc',
  Sending: 'Envoi',
  'Thank you, your message is on its way.': 'Merci, votre message est parti.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'L’envoi a échoué. Écrivez-moi plutôt sur LinkedIn.',
  Tools: 'Outils',
  Checker: 'Vérificateur',
  'Second try': 'Deuxième essai',
  'Several parts are off. Watch the errors grow.': 'Plusieurs éléments sont désactivés. Les erreurs se multiplient.',
  'No tools: the agent answers without looking anything up.': 'Sans outils : l’agent répond sans rien consulter.',
  'No checker: wrong answers go straight through.': 'Sans vérificateur : les mauvaises réponses passent directement.',
  'No second try: a caught mistake still goes out.': 'Sans deuxième essai : une erreur détectée sort quand même.',
  'Everything is on, so most answers are right.': 'Tout est activé, la plupart des réponses sont donc justes.',
  'So far in this demo': 'Jusqu’ici dans cette démo',
  'A scripted replay, not a live AI model.': 'Un déroulé préenregistré, pas un modèle d’IA en direct.',
  'This installs a missing part. Nothing changes until you approve.':
    'Cela installe un composant manquant. Rien ne change sans votre accord.',
  'That call does not exist. Nothing changes until you approve.':
    'Cet appel n’existe pas. Rien ne change sans votre accord.',
  'How often is it right?': 'A-t-il souvent raison ?',
  'AI model (Claude Sonnet 5.6)': 'Modèle d’IA (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Règles simples, sans IA',
  '56 of 65, 86%': '56 sur 65, 86 %',
  '24 of 65, 37%': '24 sur 65, 37 %',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Un trait représente une question de test. Avec le modèle d’IA, il a aussi refusé les 5 questions auxquelles les données ne permettent pas de répondre. Il s’agit d’une seule exécution, du 24 décembre 2026 : le vrai score se situe donc probablement entre 76 % et 93 %. Lors de ce test, le vérificateur n’a eu à bloquer aucune requête.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Le test compare les résultats réels aux résultats attendus. Le modèle d’IA fonctionnait comme un agent au sein de ce pipeline, à la place d’un appel direct à une API, et ne voyait pas les exemples trop proches d’une question de test. La plupart des échecs contenaient les bonnes informations sous une autre forme, par exemple avec une colonne en plus. Le modèle par défaut, Gemini, n’a pas été évalué.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Le score est le mAP@0.5, une mesure standard pour les détecteurs, obtenu avec un modèle YOLOv11s simple. Les coupes de test couvrent trois des quatre types de cancer et peuvent inclure des patients présents dans les données d’entraînement. L’architecture hybride de l’article, reconstruite plus tard, obtient moins : 75 % sur les coupes de validation. Elles couvrent deux des quatre types de cancer.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Voici Harshit. Il étudie à KTH et fait de la recherche au Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'PatchPilot répare du code Python qui plante, mais il demande l’accord d’une personne avant de modifier quoi que ce soit.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Posez une question en anglais, et Ask the Bank la transforme en une requête de base de données que vous pouvez vérifier.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Ce modèle prédit où une voiture va ensuite. Activez les règles, et les prédictions restent sur la route.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Ce modèle semblait connaître ses danses. En réalité, il avait surtout appris la vitesse de la musique.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Deux appareils pour les travaux dangereux : l’un envoie les mesures de gaz, de position et de pouls, l’autre détecte une chute.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Voici ce qui se passe à l’intérieur d’un agent. Désactivez un élément et regardez le score baisser.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Une question est découpée en étapes. Des outils vont chercher les informations, un modèle écrit la réponse, et un vérificateur renvoie les mauvaises réponses pour un deuxième essai.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Harshit étudie le machine learning à KTH jusqu’en juin 2027. Auparavant, il a étudié l’électronique en Inde.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Harshit a 16 articles et chapitres de livre, dont huit en premier auteur.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Deux exemples : LungMate, sur le cancer du poumon, et une étude des quasi-cristaux dans Optical Materials. La liste complète est sur Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Écrivez à Harshit ici. Il répond en général en moins d’une journée.',
  'Dark mode it is.': 'Voilà le mode sombre.',
  'Light mode it is.': 'Voilà le mode clair.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'Le vérificateur est désactivé. Les mauvaises réponses passent, surveillez le score.',
  'The checker is on again.': 'Le vérificateur est réactivé.',
  'The tools are off now. The model has to guess, so watch the score.':
    'Les outils sont désactivés. Le modèle doit deviner, surveillez le score.',
  'The tools are on again.': 'Les outils sont réactivés.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Je lui ai retiré ses outils. Le modèle doit maintenant deviner, surveillez le score.',
  'The music is 10% faster now. Look at the red line.':
    'La musique est maintenant 10 % plus rapide. Regardez la ligne rouge.',
  'The music is 10% slower now. Look at the red line.':
    'La musique est maintenant 10 % plus lente. Regardez la ligne rouge.',
  'With the rules, the guesses stay on the road.': 'Avec les règles, les prédictions restent sur la route.',
  'Without rules, some guesses leave the road.': 'Sans règles, certaines prédictions sortent de la route.',
  'Approved. Now it repairs the script.': 'Autorisé. Il répare maintenant le script.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Il ne demande encore rien. Laissez-lui quelques secondes, puis redites-le-moi.',
  'Here is the CV.': 'Voici le CV.',
  'Here is LinkedIn.': 'Voici LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Voici GitHub, avec le code des projets.',
  'Here is Google Scholar, with all his papers.': 'Voici Google Scholar, avec tous les articles.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Regardez : il écrit la requête et un vérificateur la lit. Seule une requête sûre est exécutée.',
  'I could not find that on this page. You can ask Harshit here.':
    'Je n’ai pas trouvé cela sur cette page. Vous pouvez poser la question à Harshit ici.',
  'Want to know more?': 'Vous voulez en savoir plus ?',
  'Stop the tour': 'Arrêter la visite',
  'Show me around': 'Faites-moi visiter',
  'Show me LungMate': 'Montrer LungMate',
  'Turn the checker off': 'Couper le vérificateur',
  'Make the music faster': 'Accélérer la musique',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Je cherche dans cette page et j’appuie sur ses boutons. Aucun modèle d’IA ne tourne ici, et ma voix est générée par ordinateur.',
  'Ask, or say where to go': 'Question ou destination',
  Go: 'OK',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Je suis l’assistant de Harshit, la flèche sur cette page. Je la parcours et j’appuie sur ses boutons pour vous. Aucun modèle d’IA ne tourne en moi.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Harshit Poddar est ingénieur IA et étudiant en master de machine learning à KTH, à Stockholm. Il développe des agents IA et teste leurs limites.',
  'That is a question for Harshit himself. You can write to him here.':
    'C’est une question pour Harshit lui-même. Vous pouvez lui écrire ici.',
  'You can write to Harshit here. He usually replies within a day.':
    'Vous pouvez écrire à Harshit ici. Il répond en général en moins d’une journée.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Harshit vit à Stockholm et il est prêt à déménager partout en Europe.',
  'That is not on this page. You can ask Harshit himself.':
    'Cela ne figure pas sur cette page. Vous pouvez poser la question à Harshit lui-même.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Il développe des agents qui demandent avant d’agir, et il teste les limites des modèles. Le code de la plupart de ses projets est public, vous pouvez donc vérifier.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Commencez par Ask the Bank. Il s’appuie sur un vrai test : 56 questions réussies sur 65, contre 24 avec des règles simples.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Harshit devrait obtenir son diplôme de KTH en juin 2027. En parallèle de ses études, il fait de la recherche au Karolinska Institutet.',
  'You are welcome!': 'Je vous en prie !',
  'Hello! Ask me about Harshit, or tell me where to go.':
    'Bonjour ! Posez-moi une question sur Harshit, ou dites-moi où aller.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Bonjour ! Je suis l’assistant de Harshit. Posez-moi une question sur lui, ou dites-moi où aller.',
  "Harshit's assistant": 'Assistant de Harshit',
  'LLM evaluation studies': 'Études d’évaluation de LLM',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Participation rémunérée, pour Google DeepMind et Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'L’équipe a utilisé des images prises par drone d’un carrefour à Aix-la-Chapelle (Aachen), en Allemagne. Elle a mesuré si une trajectoire est possible, pas si elle est proche de la trajectoire réelle.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Cela s’appelle le flow matching. Chaque point part d’un endroit aléatoire, et un réseau de neurones lui indique dans quelle direction avancer, petit à petit. Pour les voitures, le résultat est une trajectoire.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Ils ont utilisé 698 extraits et une validation croisée imbriquée. Comme contrôle, ils ont étiré des extraits, puis les ont ramenés à leur durée d’origine. Cela ne coûte qu’environ 11 points : l’essentiel de la chute vient donc du tempo.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Vous voyez ici comment une question devient une réponse, et comment Harshit vérifie que les réponses sont justes. Désactivez un élément et observez le score.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Harshit a remporté deux fois le Raman Award, pour la recherche et l’innovation à VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Avec des équipes à VIT, Harshit a déposé un brevet et fait enregistrer un dessin ou modèle, tous deux pour des dispositifs de sécurité.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Harshit a pris part à des études d’évaluation de LLM en tant que participant rémunéré, pour Google DeepMind et Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Les langues maternelles de Harshit sont l’anglais et le hindi. Il a un niveau débutant en suédois et continue à l’apprendre.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Harshit étudie le machine learning au KTH Royal Institute of Technology, à Stockholm. Il devrait obtenir son diplôme en juin 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Harshit a étudié l’électronique et la communication au Vellore Institute of Technology, en Inde, de 2021 à 2025. Il a aussi organisé des événements pour la branche étudiante IEEE.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Harshit est International Student Ambassador. Il aide les futurs étudiants internationaux à découvrir le programme de machine learning de KTH.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Surtout Python et SQL. Voici les outils avec lesquels Harshit travaille.',
  'Ask me': 'Demander',
  'Skip to the content': 'Aller au contenu',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Cette page n’affiche pas d’adresse e-mail, mais le formulaire arrive directement chez Harshit. Il répond en général en moins d’une journée.',
  Working: 'Travaille',
  Listening: 'Écoute',
  'Explain this part': 'Expliquer cette partie',
  Searching: 'Cherche',
  Reading: 'Lit',
  Writing: 'Écrit',
  'best of': 'meilleur parmi',
  'Jul to Dec 2026': 'Juil. à déc. 2026',
  'Harshit builds AI agents, then tries to break them.':
    'Harshit développe des agents IA, puis essaie de les mettre en échec.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'La démo PatchPilot de cette page est un déroulé préenregistré, pas un modèle d’IA en direct.',
  Speaking: 'Parle',
  'Dark mode': 'Mode sombre',
  'Light mode': 'Mode clair',
  'Who is Harshit?': 'Qui est Harshit ?',
  'Why should we hire him?': 'Pourquoi le recruter ?',
  'Can I hire him?': 'Puis-je le recruter ?',
  'When can he start?': 'Quand peut-il commencer ?',
  'Does he need a visa?': 'A-t-il besoin d’un visa ?',
  'How can I contact him?': 'Comment le contacter ?',
  'Where does he work?': 'Où travaille-t-il ?',
  'How much experience does he have?': 'Combien d’expérience a-t-il ?',
  'Which programming languages does he use?': 'Quels langages de programmation utilise-t-il ?',
  'Where did he study?': 'Où a-t-il étudié ?',
  'Where does he live?': 'Où habite-t-il ?',
  'Which languages does he speak?': 'Quelles langues parle-t-il ?',
  'What is his best project?': 'Quel est son meilleur projet ?',
  'When does he graduate?': 'Quand sera-t-il diplômé ?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Étudiant en master de machine learning à KTH, à Stockholm, et stagiaire de recherche au Karolinska Institutet. J’ai travaillé à temps partiel comme ingénieur IA chez Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'en machine learning ou en systèmes agentiques, à partir de l’été 2027, partout en Europe',
  'I train models, build agents, and measure where they go wrong.':
    'J’entraîne des modèles, je développe des agents et je mesure là où ils se trompent.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Je termine mon master de machine learning à KTH, à Stockholm. Au Karolinska Institutet, j’entraîne des modèles génératifs qui imitent les minuscules mouvements de nos yeux, car les enregistrements réels sont rares.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'En 2026, j’ai aussi développé chez Massive Dynamic Sweden des agents IA qui rédigent et relisent des politiques de sécurité, et une personne approuve chaque modification. Dans mes projets personnels, un agent répare du code, et un autre système répond à des questions à partir d’une base de données d’un million de lignes.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Auparavant, j’ai travaillé sur l’imagerie du cancer au Tata Memorial Hospital, puis sur les antennes et le radar dans les agences de recherche spatiale et de défense indiennes. J’y ai travaillé avec des lames histologiques et des simulations d’antennes.',
  'Looking for a full-time role from summer 2027': 'Je cherche un poste à temps plein dès l’été 2027',
  'Agentic systems engineer': 'Ingénieur systèmes agentiques',
  'In Stockholm or anywhere in Europe.': 'À Stockholm ou partout en Europe.',
  '190 citations, first author on eight': '190 citations, premier auteur de huit',
  Inventions: 'Inventions',
  '1 design patent registered, 1 patent filed': '1 dessin ou modèle enregistré, 1 brevet déposé',
  Roles: 'Postes',
  'Research, industry and a rocket team, in Sweden and India':
    'Recherche, industrie et équipe de fusées, en Suède et en Inde',
  'Studying now': 'Études en cours',
  'Aug 2025': 'Août 2025',
  done: 'accompli',
  'Jun 2027': 'Juin 2027',
  Completed: 'Terminé',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. en ingénierie électronique et communication',
  'Active now': 'En cours',
  'What it was about, how I did it, and what came out. Newest first.':
    'Le sujet, ma méthode et le résultat. Du plus récent au plus ancien.',
  'Next: your team?': 'Ensuite : votre équipe ?',
  'Full-time from summer 2027.': 'Temps plein dès l’été 2027.',
  'Working there now': 'En poste actuellement',
  What: 'Sujet',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Nos yeux font de minuscules mouvements, même quand nous fixons un point. Les bons enregistrements sont rares : il y a donc trop peu de données pour entraîner des modèles.',
  How: 'Méthode',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Entraînement d’un modèle à espace d’états avec le flow matching dans PyTorch, sur de vrais enregistrements d’oculométrie. Comparaison avec deux autres types de modèles génératifs : diffusion et GAN.',
  Outcome: 'Résultat',
  'In progress': 'En cours',
  'The work is still in progress, so there are no results to show yet.':
    'Le travail est toujours en cours, il n’y a donc pas encore de résultats à montrer.',
  'What it was about, and how': 'Le sujet et la méthode',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Les politiques de sécurité étaient rédigées à la main, étape par étape. Avec une petite équipe, développement de l’IA de deux produits de cybersécurité : O-⁠LISTIC et KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC : des agents Python avec LangGraph qui posent des questions, puis rédigent, modifient et relisent une politique. KIOKU, une plateforme de formation : une IA qui assemble des modules de formation et choisit les exercices dont une équipe a le plus besoin.',
  'cybersecurity products': 'produits de cybersécurité',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Les agents questionnent, rédigent, modifient et relisent, et une personne approuve chaque modification. Les fonctionnalités de KIOKU ont été intégrées au produit.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Un logiciel de vol doit être testé avant de voler, mais on ne peut pas lancer une fusée à chaque test.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Travail sur Freyja, un simulateur « hardware-in-the-loop » : une électronique réelle fonctionne face à des éléments de fusée simulés, en temps réel. Travail aussi sur les tests et la validation du système.',
  'Real time': 'Temps réel',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'L’équipe peut tester et valider au sol son logiciel de vol embarqué.',
  'India’s defence research organisation': 'Organisme indien de recherche pour la défense',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Un radar à réseau phasé oriente son faisceau avec des centaines de petites antennes. Que se passe-t-il quand certaines tombent en panne ?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Modélisation d’un réseau 8 × 60 dans MATLAB avec une interface mise à jour en direct, et analyse de la perte de performance du radar.',
  'antennas in the model': 'antennes dans le modèle',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Un outil qui montre immédiatement l’effet, et une analyse qui aide à concevoir un radar tolérant aux pannes.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Les médecins étudient les noyaux des cellules dans les tissus pour évaluer une tumeur. Quel modèle les délimite le mieux ?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Comparaison de U-Net et YOLOv8 sur 37 lames histologiques de sept organes. Utilisation de Grad-CAM et SHAP pour montrer aux cliniciens ce que les modèles regardent.',
  'recall: how much of the nuclei U-Net found': 'rappel : la part des noyaux trouvés par U-Net',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'U-Net a tracé les contours les plus nets, avec un rappel de 0,82 et un IoU de 0,63 (le degré de recouvrement des contours). YOLOv8 demandait environ 24 % de temps en moins, pour une précision similaire.',
  'India’s space agency': 'Agence spatiale indienne',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Les satellites de secours captent des appels de détresse. Leurs signaux sont très faibles quand ils arrivent au sol.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Optimisation d’un réseau d’antennes simulé de 16 × 16 dans Ansys HFSS, et orientation de son faisceau avec deux méthodes, MVDR et LCMV.',
  'antennas in the simulation': 'antennes dans la simulation',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Un signal qui ressort mieux du bruit : plus de 20 % de mieux dans la simulation.',
  'Which TV adverts move people, and how much?': 'Quelles publicités télévisées touchent les gens, et à quel point ?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Développement d’un pipeline Python qui nettoie des données d’enquête et analyse les sentiments dans les réponses portant sur plus de 200 publicités.',
  'survey answers': 'réponses à des enquêtes',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'À quel point les gens disaient que chaque publicité les avait touchés, sur plus de dix échelles de persuasion.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Les images montrent le sujet de chaque poste. Ce ne sont ni des données ni des résultats issus de ces postes.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Six problèmes, et ce que j’ai construit pour les résoudre. Choisissez-en un et essayez.',
  'The problem': 'Le problème',
  'The answer is in the database, but only people who know SQL can get it out.':
    'La réponse est dans la base de données, mais seules les personnes qui connaissent SQL peuvent l’en tirer.',
  'What I built': 'Ma réalisation',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Vous posez la question en anglais courant. Il écrit le SQL pour une base de données bancaire d’un million de lignes, le vérifie et vous le montre.',
  'The result': 'Le résultat',
  '56 of 65': '56 sur 65',
  'test questions right. Simple rules got 24.': 'questions de test réussies. Des règles simples en ont réussi 24.',
  'Pick a question and watch the answer being built.': 'Choisissez une question et regardez la réponse se construire.',
  'A script crashes, and somebody has to stop and find out why.':
    'Un script plante, et quelqu’un doit s’interrompre pour comprendre pourquoi.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Un agent qui lit l’erreur, se souvient de chaque correction qui a marché et en écrit une nouvelle quand il le faut.',
  '0 LLM calls': '0 appel au LLM',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'pour un bug qu’il a déjà corrigé. LLM signifie « grand modèle de langage ». Démontré sur un script d’exemple, et rien ne change sans votre accord.',
  'Watch it find the bug, then press Approve fix.': 'Regardez-le trouver le bug, puis appuyez sur « Autoriser ».',
  'This dance classifier had mostly learned the tempo': 'Ce classificateur de danses avait surtout appris le tempo',
  'KTH group project': 'Projet de groupe à KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Un modèle reconnaît des danses de salon à partir du son. Connaît-il la danse, ou seulement la vitesse ?',
  'What we built': 'Notre réalisation',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Un test qui joue la même musique un peu plus vite ou plus lentement, à la même hauteur.',
  '82% to 18%': 'De 82 % à 18 %',
  'is how far the score falls when the music plays 10% faster.':
    'c’est la chute du score quand la musique est jouée 10 % plus vite.',
  'Drag the tempo and watch the red number.': 'Changez le tempo et observez le chiffre rouge.',
  'Car paths that stay on the road': 'Des trajectoires de voitures qui restent sur la route',
  'A model that guesses where cars go next often drives them off the road.':
    'Un modèle qui prédit où vont les voitures les fait souvent sortir de la route.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Un modèle génératif guidé, pendant qu’il prédit, par des limites simples : où est la route, et ce qu’une voiture peut faire.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'des trajectoires respectent les limites de route, de vitesse et d’accélération. Sans ces limites, c’était 72 %.',
  'Switch the rules on and watch the red paths disappear.':
    'Activez les règles et regardez les trajectoires rouges disparaître.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'Un scanner compte des centaines de coupes, et une petite tumeur passe facilement inaperçue.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Un outil de bureau qui repère la tumeur sur une coupe et donne une taille approximative.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'score de détection sur les coupes de test. Certains patients du test figurent peut-être aussi dans les données d’entraînement. Le projet est devenu mon article en premier auteur à IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Développé à partir de 6 789 coupes annotées. La taille est approximative, ce n’est pas une mesure médicale.',
  'Where would you look for the tumour? Click on the scan.':
    'Où chercheriez-vous la tumeur ? Cliquez sur l’image du scanner.',
  'You first, then the model.': 'D’abord vous, puis le modèle.',
  'How sure it is': 'Degré de certitude',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'De vraies images de scanner issues d’une collection publique, avec les réponses de la version hybride. Elle en a peut-être vu certaines à l’entraînement. Ce n’est pas un outil médical.',
  'Team project at VIT': 'Projet en équipe à VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Quand une personne seule se blesse sur un site dangereux, les secours peuvent arriver trop tard.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Un capteur portable qui envoie les mesures de gaz, de position et de pouls, et la conception d’un appareil qui détecte une chute et réagit.',
  '1 patent filed': '1 brevet déposé',
  'and one design patent registered, with teams at VIT.': 'et un dessin ou modèle enregistré, avec des équipes à VIT.',
  'Switch between the two devices.': 'Passez d’un appareil à l’autre.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Un simple dessin du principe. Pour en savoir plus sur les deux appareils, voyez la section Recherche.',
  'Next project:': 'Projet suivant :',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Choisissez une compétence pour voir où je l’ai utilisée. Chaque petite marque représente un endroit.',
  'Human approval': 'Validation humaine',
  'Vector search': 'Recherche vectorielle',
  Guardrails: 'Garde-fous',
  Evaluation: 'Évaluation',
  'State-space models': 'Modèles à espace d’états',
  'Embedded systems': 'Systèmes embarqués',
  'Signal processing': 'Traitement du signal',
  'Used here': 'Utilisé ici',
  English: 'Anglais',
  Native: 'Natif',
  Swedish: 'Suédois',
  'Beginner, learning now': 'Débutant, en apprentissage',
  'Co-author': 'Coauteur',
  'First author': 'Premier auteur',
  'Design patent registered': 'Dessin ou modèle enregistré',
  'Fall protection device': 'Dispositif antichute',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Un boîtier sous chaque balcon. Une caméra repère une personne qui tombe, et un boîtier plus bas projette un filet solide. J’ai travaillé sur le modèle qui voit la chute.',
  'Design number': 'Numéro du dessin ou modèle',
  Registered: 'Enregistré le',
  '28 October 2024': '28 octobre 2024',
  'The Patent Office, India': 'Office des brevets, Inde',
  'See the certificate': 'Voir le certificat',
  'Patent filed': 'Brevet déposé',
  'Safety helmet and wearable': 'Casque de sécurité et capteur portable',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Mesure le gaz, la position et le pouls sur des lieux de travail dangereux, et envoie les mesures par radio longue portée.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Vous recrutez en machine learning ou en systèmes agentiques en 2027 ? Écrivez-moi.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Machine learning, systèmes agentiques, recherche appliquée : parlez-moi du poste. Je réponds en général en moins d’une journée.',
  'The model reads the scan.': 'Le modèle lit le scanner.',
  'The model marks another area.': 'Le modèle marque une autre zone.',
  Adenocarcinoma: 'Adénocarcinome',
  'Small cell carcinoma': 'Carcinome à petites cellules',
  'Large cell carcinoma': 'Carcinome à grandes cellules',
  'Squamous cell carcinoma': 'Carcinome épidermoïde',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Oui, avec plaisir ! Harshit cherche un poste à temps plein en machine learning ou en systèmes agentiques à partir de l’été 2027. Vous pouvez lui écrire ici.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Harshit cherche un poste à temps plein en machine learning ou en systèmes agentiques à partir de l’été 2027, à Stockholm ou ailleurs en Europe.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Harshit est stagiaire de recherche au Karolinska Institutet, à Stockholm. Jusqu’en décembre 2026, il était aussi ingénieur IA à temps partiel chez Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Harshit termine son master en juin 2027. Il est stagiaire de recherche au Karolinska depuis juin 2026, a été ingénieur IA à temps partiel de juillet à décembre 2026, et avait auparavant fait trois courts stages.',
  'What kind of job is he looking for?': 'Quel type de poste cherche-t-il ?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'Chez Massive Dynamic Sweden, Harshit et une petite équipe ont développé l’IA de deux vrais produits de cybersécurité. Demandez-lui jusqu’où chacun est allé.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'LungMate détecte les tumeurs du poumon au scanner. Cliquez là où vous chercheriez, puis voyez ce que le modèle marque.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Voici ses emplois et ses stages. Un voyant vert signifie qu’il y travaille encore, un voyant rouge que c’est terminé.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Chaque ligne va d’une compétence à l’endroit où Harshit l’a utilisée. Choisissez-en une et voyez.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Le dispositif antichute est un dessin ou modèle enregistré auprès de l’office des brevets indien. Des caméras repèrent une personne qui tombe, et un filet jaillit. Harshit a travaillé sur le modèle qui voit la chute.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit a enregistré un dessin ou modèle et déposé un brevet. Le dispositif antichute est un dessin ou modèle enregistré auprès de l’office des brevets indien. Des caméras repèrent une personne qui tombe, et un filet jaillit. Harshit a travaillé sur le modèle qui voit la chute.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Pour les agents, Harshit utilise LangGraph, le tool calling, le RAG avec recherche hybride, le text-to-SQL, des garde-fous et l’évaluation.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Pour le machine learning, Harshit utilise PyTorch, le flow matching, les modèles à espace d’états, la diffusion, les transformers, la vision par ordinateur, Grad-CAM et SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Pour l’ingénierie, Harshit utilise Python, SQL, FastAPI, PostgreSQL, Docker, MLflow et MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Harshit entraîne des modèles, développe des agents et mesure là où ils se trompent.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Harshit termine son master de machine learning à KTH, à Stockholm. Au Karolinska Institutet, il entraîne des modèles génératifs qui imitent les minuscules mouvements de nos yeux, car les enregistrements réels sont rares.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'En 2026, Harshit a aussi développé chez Massive Dynamic Sweden des agents IA qui rédigent et relisent des politiques de sécurité, et une personne approuve chaque modification. Dans ses projets personnels, un agent répare du code, et un autre système répond à des questions à partir d’une base de données d’un million de lignes.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Auparavant, Harshit a travaillé sur l’imagerie du cancer au Tata Memorial Hospital, puis sur les antennes et le radar dans les agences de recherche spatiale et de défense indiennes. Il y a travaillé avec des lames histologiques et des simulations d’antennes.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Harshit a 16 articles et chapitres de livre, dont huit en premier auteur. Ils ont été cités 190 fois.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Harshit a occupé sept postes dans la recherche, l’industrie et une équipe étudiante de fusées, en Suède et en Inde.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Le casque de sécurité avec capteur portable fait l’objet d’un brevet déposé. Il mesure le gaz, la position et le pouls sur des lieux de travail dangereux, et envoie les mesures par radio longue portée.',
  '43,808.94': '43 808,94',
  'You and the model agree.': 'Vous et le modèle êtes d’accord.',
  'The model marks this area.': 'Le modèle marque cette zone.',
  Gas: 'Gaz',
  Location: 'Position',
  Pulse: 'Pouls',
  'The camera on the 4th floor sees somebody fall.': 'La caméra de l’étage 4 voit quelqu’un tomber.',
  'A signal runs down to the 2nd floor.': 'Un signal descend jusqu’à l’étage 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Là, le boîtier sort deux barres télescopiques et ouvre un filet.',
  'The net catches the person.': 'Le filet rattrape la personne.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Ils répondent à des questions à partir de vos données, rédigent des documents et réparent du code. Rien ne change sans l’accord d’une personne.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Ses agents répondent à des questions à partir de données, rédigent des documents et réparent du code. Rien ne change sans l’accord d’une personne.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Voici ce que voit la caméra du boîtier. Le modèle regarde chaque image, ignore l’oiseau, repère la personne et conclut à une chute. Le filet s’ouvre alors. Harshit a travaillé sur ce modèle.',
  'What the camera sees': 'Ce que voit la caméra',
  'Look at the whole picture once': 'Regarder l’image entière une seule fois',
  'Find the person, ignore the bird': 'Repérer la personne, ignorer l’oiseau',
  'It is a fall: open the net': 'C’est une chute : ouvrir le filet',
  'A simulation. The design uses a YOLO model.': 'Une simulation. La conception utilise un modèle YOLO.',
  'Finding this weak spot was the goal.': 'Le but était justement de trouver ce point faible.',
  '5,000+': '5 000+',
  0.82: '0,82',
  '99.9%': '99,9 %',
  Citations: 'Citations',
  'Papers and chapters': 'Articles et chapitres',
  'h-index': 'Indice h',
  'i10-index': 'Indice i10',
  'Every dot is one citation: another paper that refers to my work.':
    'Chaque point est une citation : un autre article qui renvoie à mon travail.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Chaque cercle est un article ou un chapitre de livre. Plus il est grand, plus il est cité.',
  'I am the first author of these eight.': 'Je suis le premier auteur de ces huit.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Six articles ont chacun au moins six citations. Cela donne un indice h de 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Cinq articles ont chacun au moins dix citations. Cela donne un indice i10 de 5.',
  'By topic': 'Par thème',
  'By year': 'Par année',
  'Medical imaging': 'Imagerie médicale',
  'Internet of Things': 'Internet des objets',
  'Materials and electronics': 'Matériaux et électronique',
  'Book chapter': 'Chapitre de livre',
  Preprint: 'Prépublication',
  'Show all 17': 'Afficher les 17',
  'Show fewer': 'Afficher moins',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Chaque point est une citation. L’indice h de Harshit est de 6 : six articles ont chacun au moins six citations. Son indice i10 est de 5.',
  'Done. The page speaks your language now.': 'C’est fait. La page parle maintenant votre langue.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit étudie à KTH depuis août 2025. Avant cela, il a étudié au VIT, en Inde, de 2021 à 2025.',
};

export const drawnWords = {
  question: 'Questions',
  plan: 'Plan',
  search: 'Recherche',
  code: 'Code',
  data: 'Données',
  model: 'Modèle',
  check: 'Vérifier',
  answer: 'Réponses',
  board: 'Résultat simulé',
  retry: 'Réessayer',
};

export const phrases = {
  show: ['montrez-moi', 'montre-moi', 'emmène-moi', 'aller à', 'va aux', 'ouvre', 'va à', 'voir'],
  stop: ['stop', 'arrête', 'arrêtez'],
};
