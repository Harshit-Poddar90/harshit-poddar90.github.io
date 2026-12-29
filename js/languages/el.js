// Greek. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Γλώσσα',
  'Hire me': 'Επικοινωνία',
  About: 'Προφίλ',
  Projects: 'Έργα',
  Experience: 'Εμπειρία',
  Education: 'Σπουδές',
  Skills: 'Δεξιότητες',
  Research: 'Έρευνα',
  'I build AI agents, then try to break them.': 'Φτιάχνω AI agents και μετά προσπαθώ να τους «σπάσω».',
  'Looking for a full-time role': 'Αναζητώ θέση πλήρους απασχόλησης',
  'from summer 2027, anywhere in Europe': 'από το καλοκαίρι του 2027, οπουδήποτε στην Ευρώπη',
  'Machine learning engineer': 'Machine Learning Engineer',
  'AI engineer': 'AI Engineer',
  'LLM agents and evaluation': 'LLM agents και αξιολόγηση',
  'Generative models': 'Παραγωγικά μοντέλα',
  'Computer vision': 'Υπολογιστική όραση',
  'Download CV': 'Λήψη CV',
  'About me': 'Για μένα',
  'Looking for': 'Αναζητώ',
  Studying: 'Σπουδάζω',
  Now: 'Τώρα',
  Contact: 'Επικοινωνία',
  'Write to me': 'Γράψτε μου',
  or: 'ή',
  'Repairs code': 'Διορθώνει κώδικα',
  'English to SQL': 'Από αγγλικά σε SQL',
  'Car paths': 'Διαδρομές',
  'Guesses car routes': 'Προβλέπει διαδρομές',
  'Dance or tempo': 'Χορός ή τέμπο',
  'Tests a music model': 'Ελέγχει μοντέλο μουσικής',
  'Finds tumours': 'Βρίσκει όγκους',
  'Safety devices': 'Διατάξεις ασφαλείας',
  'Gas and falls': 'Αέρια και πτώσεις',
  'PatchPilot repairs crashing Python code': 'Το PatchPilot διορθώνει κώδικα Python που κρασάρει',
  'LLM calls': 'κλήσεις LLM',
  'fixes remembered': 'αποθηκευμένες λύσεις',
  'How it works': 'Πώς λειτουργεί',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'Μια μηχανή καταστάσεων σε LangGraph που σταματά πριν από κάθε αλλαγή. Κάθε traceback μετατρέπεται σε embedding και αναζητείται στο pgvector. Με ομοιότητα πάνω από 0,90, η αποθηκευμένη λύση ξαναχρησιμοποιείται χωρίς καμία κλήση σε LLM. Αλλιώς το Gemini γράφει ένα patch, το script εκτελείται ξανά και η λύση αποθηκεύεται μόλις εξαφανιστεί το αρχικό σφάλμα. Το MLflow καταγράφει κάθε prompt, τον αριθμό των tokens και τον χρόνο κάθε βήματος.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    "Δεν έχει ακόμη sandbox ούτε χρονικό όριο, γι' αυτό δίνετέ του μόνο κώδικα που εμπιστεύεστε. «Διορθώθηκε» σημαίνει ότι το πρώτο σφάλμα εξαφανίστηκε, όχι ότι περνούν όλα τα tests. Αυτό το demo ακολουθεί το script-παράδειγμα του repository, στο οποίο έχουν μπει σκόπιμα δύο bugs.",
  'See PatchPilot on GitHub': 'Δείτε το PatchPilot στο GitHub',
  Run: 'Εκτέλεση',
  Think: 'Σκέψη',
  'Ask you': 'Ερώτηση',
  Fix: 'Διόρθωση',
  'The script crashed': 'Το script κράσαρε',
  'Ask the Bank answers questions with SQL you can check': 'Το Ask the Bank απαντά με SQL που μπορείτε να ελέγξετε',
  'What is the average account balance?': 'Ποιο είναι το μέσο υπόλοιπο λογαριασμού;',
  'How many loans defaulted?': 'Πόσα δάνεια δεν αποπληρώθηκαν;',
  'How many gold cards were issued in 1996?': 'Πόσες χρυσές κάρτες εκδόθηκαν το 1996;',
  'Delete all the loans (DELETE FROM loan)': 'Διαγραφή όλων των δανείων (DELETE FROM loan)',
  Find: 'Εύρεση',
  Write: 'Σύνταξη',
  Check: 'Έλεγχος',
  '76 loans': '76 δάνεια',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 έληξαν απλήρωτα και 45 τρέχουν ακόμη, αλλά με οφειλές. Κάθε απάντηση συνοδεύεται από το ερώτημα, ώστε να μπορεί ο καθένας να την ελέγξει.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Κάθε κουκκίδα αντιστοιχεί σε μία γραμμή, και το ποιες κουκκίδες ανάβουν είναι επινοημένο. Οι τρεις πρώτες απαντήσεις είναι αποθηκευμένες από την έκδοση που βασίζεται σε κανόνες. Η τελευταία δείχνει τον ελεγκτή να απορρίπτει ένα DELETE. Εδώ δεν τρέχει κανένα μοντέλο AI σε πραγματικό χρόνο.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'Το BM25 και η αναζήτηση με embeddings επιλέγουν μαζί τους σωστούς πίνακες. Η παρακάτω δοκιμή χρησιμοποίησε μια απλούστερη αντιστοίχιση κειμένου αντί για embeddings. Το μοντέλο γράφει SQL με βάση πέντε ανακτημένα παραδείγματα. Ένας parser τη μετατρέπει σε συντακτικό δέντρο και επιβάλλει ένα μόνο SELECT, μια λίστα επιτρεπόμενων στοιχείων και ένα όριο γραμμών. Ένα ερώτημα που αποτυγχάνει επιστρέφεται με το ακριβές μήνυμα σφάλματος, για έως δύο διορθώσεις.',
  'See the code and test questions': 'Δείτε τον κώδικα και τις ερωτήσεις δοκιμής',
  'No rules': 'Χωρίς κανόνες',
  'With rules': 'Με κανόνες',
  'How we tested it': 'Πώς το δοκιμάσαμε',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Χρησιμοποιήσαμε καταγραφές από drone μιας διασταύρωσης στο Aachen της Γερμανίας, από το σύνολο δεδομένων inD (Bock et al., 2020). Μετρήσαμε αν μια διαδρομή είναι εφικτή, όχι πόσο κοντά είναι στην πραγματική. Συγκρίναμε τρεις τρόπους προσθήκης των κανόνων. Αυτός που τα πήγε καλύτερα σε ένα απλό δοκιμαστικό σχήμα έκανε την προβλεπόμενη οδήγηση πέντε φορές πιο απότομη, άρα η απλή δοκιμή δεν αρκούσε. Οι κανόνες έχουν και κόστος: οι διαδρομές ποικίλλουν περίπου 11% λιγότερο, με λιγότερες στροφές.',
  'See our KTH group study': 'Η ομαδική μας μελέτη στο KTH',
  of: 'από',
  'guesses stay on this road.': 'προβλέψεις μένουν σε αυτόν τον δρόμο.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'Το λευκό μένει, το κόκκινο βγαίνει, το κίτρινο είναι η διαδρομή του αυτοκινήτου. Πρόκειται για σχέδιο με επινοημένη κίνηση, όχι για το μοντέλο ή τα δεδομένα του.',
  'The method: random dots become a shape': 'Η μέθοδος: τυχαίες κουκκίδες γίνονται σχήμα',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Λέγεται flow matching. Κάθε κουκκίδα ξεκινά από μια τυχαία θέση και ένα νευρωνικό δίκτυο της λέει προς τα πού να κινηθεί, λίγο λίγο. Για τα αυτοκίνητα, το αποτέλεσμα είναι μια διαδρομή. Εδώ είναι ένας δακτύλιος, το απλό σχήμα που δοκιμάσαμε πρώτα.',
  'Random noise': 'Τυχαίος θόρυβος',
  'Neural network': 'Νευρωνικό δίκτυο',
  'New data': 'Νέα δεδομένα',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 αποσπάσματα, 30 χαρακτηριστικά ηχοχρώματος και 20 ρυθμού, ένα random forest και ένα SVM, ένθετη διασταυρούμενη επικύρωση πέντε τμημάτων. Οι τιμές που εμφανίζονται είναι το macro-F1 του random forest. Ως έλεγχο, επιμηκύναμε τα αποσπάσματα και μετά τα επαναφέραμε. Αυτό κοστίζει μόνο περίπου 11 μονάδες, άρα η κατάρρευση οφείλεται κυρίως στο τέμπο και όχι στην επεξεργασία.',
  'Read the study on GitHub': 'Η μελέτη στο GitHub',
  'Rhythm model': 'Μοντέλο ρυθμού',
  'Timbre model': 'Μοντέλο ηχοχρώματος',
  'Tempo alone': 'Μόνο τέμπο',
  'Tempo change': 'Αλλαγή τέμπο',
  'Original tempo': 'Αρχικό τέμπο',
  'Pure guessing would score 12.5%.': 'Στην τύχη, το σκορ θα ήταν 12,5%.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Οι χορευτές ακολουθούν το τέμπο σας. Τα κίτρινα φώτα κρατούν τον αρχικό ρυθμό.',
  'LungMate finds lung tumours in CT scans': 'Το LungMate βρίσκει όγκους του πνεύμονα σε αξονικές τομογραφίες',
  'on test slices': 'σε τομές δοκιμής',
  'on validation slices': 'σε τομές επικύρωσης',
  'See LungMate on GitHub': 'Δείτε το LungMate στο GitHub',
  'Two safety devices for dangerous work': 'Δύο διατάξεις ασφαλείας για επικίνδυνες εργασίες',
  'Safety wearable': 'Φορητός αισθητήρας',
  'Fall protection': 'Προστασία από πτώση',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Μεταδίδει επίπεδα αερίων, θέση και σφυγμό από επικίνδυνους χώρους με ραδιοσήμα μεγάλης εμβέλειας. Έχει κατατεθεί αίτηση για δίπλωμα ευρεσιτεχνίας.',
  'See the fall detector design': 'Το σχέδιο του ανιχνευτή πτώσης',
  'Inside an agent': 'Μέσα σε έναν agent',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Πώς μια ερώτηση γίνεται απάντηση και πώς ελέγχω ότι οι απαντήσεις είναι σωστές. Απενεργοποιήστε ένα μέρος και παρατηρήστε το σκορ.',
  'This is a simulation, not a measured result.': 'Αυτή είναι προσομοίωση, όχι μετρημένο αποτέλεσμα.',
  Clear: 'Καθαρισμός',
  'Who are you?': 'Ποιος είστε;',
  'AI engineer, part-time': 'AI Engineer, μερική απασχόληση',
  'Two safety devices': 'Δύο διατάξεις ασφαλείας',
  '2021 to 2025': '2021 έως 2025',
  'Machine learning in Sweden, electronics in India.': 'Μηχανική μάθηση στη Σουηδία, ηλεκτρονική στην Ινδία.',
  'KTH Royal Institute of Technology, Stockholm': 'KTH Royal Institute of Technology, Στοκχόλμη',
  'B.Tech. Electronics and Communication': 'B.Tech. Ηλεκτρονική και Επικοινωνίες',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), Ινδία',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Επεξεργασία σήματος, ενσωματωμένα συστήματα και κεραίες. Διοργάνωσα εκδηλώσεις για το IEEE Student Chapter.',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Βοηθώ μελλοντικούς διεθνείς φοιτητές να γνωρίσουν το πρόγραμμα Machine Learning του KTH.',
  'Read my KTH profile': 'Το προφίλ μου στο KTH',
  'Agents and LLMs': 'Agents και LLMs',
  'Machine learning': 'Μηχανική μάθηση',
  Engineering: 'Ανάπτυξη',
  Languages: 'Γλώσσες',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 άρθρα και κεφάλαια βιβλίων, πρώτος συγγραφέας στα οκτώ. 190 αναφορές.',
  'Raman Award, twice': 'Raman Award, δύο φορές',
  'For research and innovation at VIT': 'Για έρευνα και καινοτομία στο VIT',
  'Full list on Google Scholar': 'Όλη η λίστα στο Google Scholar',
  'Your name': 'Το όνομά σας',
  'Your email': 'Το email σας',
  Message: 'Μήνυμα',
  'Send message': 'Αποστολή μηνύματος',
  'Czech koruna, averaged over 4,500 accounts.': 'Τσεχικές κορόνες, μέσος όρος σε 4.500 λογαριασμούς.',
  '5 cards': '5 κάρτες',
  'It works out which columns hold “gold” and “1996”.': 'Εντοπίζει ποιες στήλες περιέχουν το «gold» και το «1996».',
  Blocked: 'Αποκλείστηκε',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Επιτρέπονται μόνο ερωτήματα SELECT. Αυτό δεν έφτασε ποτέ στη βάση δεδομένων.',
  '10% slower': '10% πιο αργά',
  '5% slower': '5% πιο αργά',
  '2% slower': '2% πιο αργά',
  '2% faster': '2% πιο γρήγορα',
  '5% faster': '5% πιο γρήγορα',
  '10% faster': '10% πιο γρήγορα',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Είναι σχεδιασμένη να ανιχνεύει πτώση από ύψος και να ενεργοποιεί μόνη της την προστασία. Κατοχυρωμένο σχέδιο.',
  'Personal project': 'Προσωπικό έργο',
  'Research intern': 'Ερευνητής σε πρακτική',
  'Jun 2026 to now': 'Ιούν. 2026 έως σήμερα',
  'Simulation engineer in a student rocket team': 'Μηχανικός προσομοίωσης σε φοιτητική ομάδα πυραύλων',
  'Sep 2025 to Jun 2026': 'Σεπ. 2025 έως Ιούν. 2026',
  'First-author paper': 'Άρθρο ως πρώτος συγγραφέας',
  'Summer intern': 'Θερινή πρακτική',
  'Jun to Jul 2024': 'Ιούν. έως Ιούλ. 2024',
  'Nov to Dec 2023': 'Νοέ. έως Δεκ. 2023',
  'Sep to Oct 2023': 'Σεπ. έως Οκτ. 2023',
  'Research assistant': 'Βοηθός έρευνας',
  'Mar to Jun 2023': 'Μάρ. έως Ιούν. 2023',
  India: 'Ινδία',
  Approve: 'Έγκριση',
  Block: 'Αποκλεισμός',
  'It has never seen this crash': 'Αυτό το σφάλμα δεν το έχει ξαναδεί',
  'Paused. May it fix this?': 'Σε παύση. Να το διορθώσει;',
  'Approve fix': 'Έγκριση',
  Reject: 'Απόρριψη',
  Fixing: 'Διορθώνεται',
  'First bug fixed, second one found': 'Διορθώθηκε το πρώτο bug, βρέθηκε δεύτερο',
  'Another new crash': 'Άλλο ένα νέο σφάλμα',
  'The script runs, and both fixes are saved': 'Το script τρέχει και οι δύο λύσεις αποθηκεύτηκαν',
  'Break it again': 'Χαλάστε το ξανά',
  'It remembers this one': 'Αυτό το θυμάται',
  'It remembers this one too': 'Και αυτό το θυμάται',
  'Fixed again, with no new LLM calls': 'Διορθώθηκε ξανά, χωρίς νέες κλήσεις LLM',
  'You said no, so it stops': 'Είπατε όχι, οπότε σταματά',
  Sending: 'Αποστέλλεται',
  'Thank you, your message is on its way.': "Σας ευχαριστώ, το μήνυμά σας είναι καθ' οδόν.",
  'That did not go through. Please write to me on LinkedIn instead.':
    'Το μήνυμα δεν στάλθηκε. Γράψτε μου καλύτερα στο LinkedIn.',
  Tools: 'Εργαλεία',
  Checker: 'Ελεγκτής',
  'Second try': 'Δεύτερη προσπάθεια',
  'Several parts are off. Watch the errors grow.': 'Αρκετά μέρη είναι κλειστά. Δείτε τα σφάλματα να αυξάνονται.',
  'No tools: the agent answers without looking anything up.':
    'Χωρίς εργαλεία: ο agent απαντά χωρίς να αναζητήσει τίποτα.',
  'No checker: wrong answers go straight through.': 'Χωρίς ελεγκτή: οι λάθος απαντήσεις περνούν κατευθείαν.',
  'No second try: a caught mistake still goes out.':
    "Χωρίς δεύτερη προσπάθεια: ένα λάθος που εντοπίστηκε βγαίνει παρ' όλα αυτά.",
  'Everything is on, so most answers are right.': 'Όλα είναι ανοιχτά, οπότε οι περισσότερες απαντήσεις είναι σωστές.',
  'So far in this demo': 'Μέχρι τώρα σε αυτό το demo',
  'A scripted replay, not a live AI model.': 'Προκαθορισμένη αναπαραγωγή, όχι ζωντανό μοντέλο AI.',
  'This installs a missing part. Nothing changes until you approve.':
    'Αυτό εγκαθιστά ένα πακέτο που λείπει. Τίποτα δεν αλλάζει χωρίς την έγκρισή σας.',
  'That call does not exist. Nothing changes until you approve.':
    'Αυτή η κλήση δεν υπάρχει. Τίποτα δεν αλλάζει χωρίς την έγκρισή σας.',
  'How often is it right?': 'Πόσο συχνά απαντά σωστά;',
  'AI model (Claude Sonnet 5.6)': 'Μοντέλο AI (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Απλοί κανόνες, χωρίς AI',
  '56 of 65, 86%': '56 από 65, 86%',
  '24 of 65, 37%': '24 από 65, 37%',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Κάθε γραμμή είναι μία ερώτηση δοκιμής. Με το μοντέλο AI, το σύστημα αρνήθηκε επίσης και τις 5 ερωτήσεις που δεν μπορούν να απαντηθούν από τα δεδομένα. Πρόκειται για μία μόνο εκτέλεση, στις 24 Δεκεμβρίου 2026, οπότε το πραγματικό σκορ είναι πιθανότατα μεταξύ 76% και 93%. Σε αυτή τη δοκιμή, ο ελεγκτής δεν χρειάστηκε να αποκλείσει κανένα ερώτημα.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'Η δοκιμή συγκρίνει τα πραγματικά αποτελέσματα με τα αναμενόμενα. Το μοντέλο AI έτρεξε ως agent μέσα σε αυτό το pipeline, στη θέση μιας ζωντανής κλήσης API, και δεν μπορούσε να δει παραδείγματα πολύ κοντινά σε ερώτηση δοκιμής. Οι περισσότερες αστοχίες είχαν τα σωστά στοιχεία σε άλλη μορφή, για παράδειγμα με μια επιπλέον στήλη. Το προεπιλεγμένο μοντέλο, το Gemini, δεν έχει αξιολογηθεί.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'Το σκορ είναι το mAP@0.5, ένα καθιερωμένο μέτρο για μοντέλα ανίχνευσης, από ένα απλό μοντέλο YOLOv11s. Οι τομές δοκιμής καλύπτουν τρεις από τους τέσσερις τύπους καρκίνου και ίσως περιλαμβάνουν ασθενείς από τα δεδομένα εκπαίδευσης. Ο υβριδικός σχεδιασμός του άρθρου, που ξαναφτιάχτηκε αργότερα, έχει χαμηλότερο σκορ: 75% σε τομές επικύρωσης. Καλύπτουν δύο από τους τέσσερις τύπους καρκίνου.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Αυτός είναι ο Harshit. Σπουδάζει στο KTH και κάνει έρευνα στο Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'Το PatchPilot διορθώνει κώδικα Python που κρασάρει, αλλά ρωτά έναν άνθρωπο πριν αλλάξει οτιδήποτε.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Κάντε μια ερώτηση στα αγγλικά και το Ask the Bank τη μετατρέπει σε ερώτημα προς τη βάση δεδομένων, που μπορείτε να ελέγξετε.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Αυτό το μοντέλο προβλέπει πού θα πάει ένα αυτοκίνητο. Ενεργοποιήστε τους κανόνες και οι προβλέψεις μένουν στον δρόμο.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Αυτό το μοντέλο φαινόταν να ξέρει τους χορούς του. Στην πραγματικότητα είχε μάθει κυρίως πόσο γρήγορη ήταν η μουσική.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Δύο συσκευές για επικίνδυνες εργασίες: η μία στέλνει μετρήσεις αερίων, θέσης και σφυγμού, η άλλη ανιχνεύει πτώσεις.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Αυτό συμβαίνει μέσα σε έναν agent. Απενεργοποιήστε ένα μέρος και δείτε το σκορ να πέφτει.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'Μια ερώτηση χωρίζεται σε βήματα. Τα εργαλεία φέρνουν τα στοιχεία, ένα μοντέλο γράφει την απάντηση και ένας ελεγκτής στέλνει πίσω τις κακές απαντήσεις για δεύτερη προσπάθεια.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'Ο Harshit σπουδάζει μηχανική μάθηση στο KTH έως τον Ιούνιο του 2027. Πριν από αυτό, σπούδασε ηλεκτρονική στην Ινδία.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'Ο Harshit έχει 16 άρθρα και κεφάλαια βιβλίων και είναι πρώτος συγγραφέας στα οκτώ.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Δύο παραδείγματα: το LungMate, για τον καρκίνο του πνεύμονα, και μια μελέτη για οιονεί κρυστάλλους στο Optical Materials. Η πλήρης λίστα είναι στο Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Γράψτε στον Harshit εδώ. Συνήθως απαντά μέσα σε μία ημέρα.',
  'Dark mode it is.': 'Έγινε, σκοτεινό θέμα.',
  'Light mode it is.': 'Έγινε, φωτεινό θέμα.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    "Ο ελεγκτής είναι τώρα κλειστός. Οι λάθος απαντήσεις περνούν, γι' αυτό προσέξτε το σκορ.",
  'The checker is on again.': 'Ο ελεγκτής είναι ξανά ανοιχτός.',
  'The tools are off now. The model has to guess, so watch the score.':
    "Τα εργαλεία είναι τώρα κλειστά. Το μοντέλο πρέπει να μαντέψει, γι' αυτό προσέξτε το σκορ.",
  'The tools are on again.': 'Τα εργαλεία είναι ξανά ανοιχτά.',
  'I took its tools away. The model has to guess now, so watch the score.':
    "Του πήρα τα εργαλεία. Τώρα το μοντέλο πρέπει να μαντέψει, γι' αυτό προσέξτε το σκορ.",
  'The music is 10% faster now. Look at the red line.':
    'Η μουσική είναι τώρα 10% πιο γρήγορη. Κοιτάξτε την κόκκινη γραμμή.',
  'The music is 10% slower now. Look at the red line.':
    'Η μουσική είναι τώρα 10% πιο αργή. Κοιτάξτε την κόκκινη γραμμή.',
  'With the rules, the guesses stay on the road.': 'Με τους κανόνες, οι προβλέψεις μένουν στον δρόμο.',
  'Without rules, some guesses leave the road.': 'Χωρίς κανόνες, κάποιες προβλέψεις βγαίνουν από τον δρόμο.',
  'Approved. Now it repairs the script.': 'Εγκρίθηκε. Τώρα διορθώνει το script.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Δεν ζητά ακόμη έγκριση. Περιμένετε λίγα δευτερόλεπτα και πείτε μου ξανά.',
  'Here is the CV.': 'Ορίστε το CV.',
  'Here is LinkedIn.': 'Ορίστε το LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Ορίστε το GitHub, με τον κώδικα των έργων.',
  'Here is Google Scholar, with all his papers.': 'Ορίστε το Google Scholar, με όλα τα άρθρα.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Δείτε: γράφει το ερώτημα και ένας ελεγκτής το διαβάζει. Εκτελείται μόνο ένα ασφαλές ερώτημα.',
  'I could not find that on this page. You can ask Harshit here.':
    'Δεν το βρήκα σε αυτή τη σελίδα. Μπορείτε να ρωτήσετε τον Harshit εδώ.',
  'Want to know more?': 'Θέλετε να μάθετε περισσότερα;',
  'Stop the tour': 'Τέλος ξενάγησης',
  'Show me around': 'Ξεναγήστε με',
  'Show me LungMate': 'Εμφάνιση LungMate',
  'Turn the checker off': 'Κλείσιμο ελεγκτή',
  'Make the music faster': 'Πιο γρήγορη μουσική',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Ψάχνω σε αυτή τη σελίδα και πατάω τα κουμπιά της. Εδώ δεν τρέχει κανένα μοντέλο AI και η φωνή μου παράγεται από υπολογιστή.',
  'Ask, or say where to go': 'Ρωτήστε ή πείτε πού να πάω',
  Go: 'Πάμε',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Είμαι ο βοηθός του Harshit, το βελάκι σε αυτή τη σελίδα. Ψάχνω τη σελίδα και πατάω τα κουμπιά της για εσάς. Μέσα μου δεν τρέχει κανένα μοντέλο AI.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'Ο Harshit Poddar είναι AI Engineer και μεταπτυχιακός φοιτητής μηχανικής μάθησης στο KTH, στη Στοκχόλμη. Φτιάχνει AI agents και ελέγχει πού αποτυγχάνουν.',
  'That is a question for Harshit himself. You can write to him here.':
    'Αυτή είναι ερώτηση για τον ίδιο τον Harshit. Μπορείτε να του γράψετε εδώ.',
  'You can write to Harshit here. He usually replies within a day.':
    'Μπορείτε να γράψετε στον Harshit εδώ. Συνήθως απαντά μέσα σε μία ημέρα.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'Ο Harshit μένει στη Στοκχόλμη και είναι ανοιχτός σε μετεγκατάσταση οπουδήποτε στην Ευρώπη.',
  'That is not on this page. You can ask Harshit himself.':
    'Αυτό δεν υπάρχει σε αυτή τη σελίδα. Μπορείτε να ρωτήσετε τον ίδιο τον Harshit.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Φτιάχνει agents που ρωτούν πριν δράσουν και ελέγχει πού αποτυγχάνουν τα μοντέλα. Ο κώδικας των περισσότερων έργων του είναι δημόσιος, οπότε μπορείτε να τον ελέγξετε.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Ξεκινήστε με το Ask the Bank. Στηρίζεται σε πραγματική δοκιμή: 56 από τις 65 ερωτήσεις σωστές, έναντι 24 με απλούς κανόνες.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'Ο Harshit αναμένεται να αποφοιτήσει από το KTH τον Ιούνιο του 2027. Παράλληλα με τις σπουδές του, κάνει έρευνα στο Karolinska Institutet.',
  'You are welcome!': 'Παρακαλώ!',
  'Hello! Ask me about Harshit, or tell me where to go.':
    'Γεια σας! Ρωτήστε με για τον Harshit ή πείτε μου πού να πάω.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Γεια σας! Είμαι ο βοηθός του Harshit. Ρωτήστε με για εκείνον ή πείτε μου πού να πάω.',
  "Harshit's assistant": 'Βοηθός του Harshit',
  'LLM evaluation studies': 'Μελέτες αξιολόγησης LLM',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Συμμετοχή με αμοιβή, για τις Google DeepMind και Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'Η ομάδα χρησιμοποίησε καταγραφές από drone μιας διασταύρωσης στο Aachen της Γερμανίας. Μέτρησαν αν μια διαδρομή είναι εφικτή, όχι πόσο κοντά είναι στην πραγματική.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Λέγεται flow matching. Κάθε κουκκίδα ξεκινά από μια τυχαία θέση και ένα νευρωνικό δίκτυο της λέει προς τα πού να κινηθεί, λίγο λίγο. Για τα αυτοκίνητα, το αποτέλεσμα είναι μια διαδρομή.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Χρησιμοποίησαν 698 αποσπάσματα και ένθετη διασταυρούμενη επικύρωση. Ως έλεγχο, επιμήκυναν τα αποσπάσματα και μετά τα επανέφεραν. Αυτό κοστίζει μόνο περίπου 11 μονάδες, άρα η κατάρρευση οφείλεται κυρίως στο τέμπο.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Εδώ βλέπετε πώς μια ερώτηση γίνεται απάντηση και πώς ο Harshit ελέγχει ότι οι απαντήσεις είναι σωστές. Απενεργοποιήστε ένα μέρος και παρατηρήστε το σκορ.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'Ο Harshit έχει κερδίσει δύο φορές το Raman Award, για έρευνα και καινοτομία στο VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Με ομάδες στο VIT, ο Harshit κατέθεσε μία αίτηση ευρεσιτεχνίας και κατοχύρωσε ένα σχέδιο, και τα δύο για διατάξεις ασφαλείας.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'Ο Harshit συμμετείχε με αμοιβή σε μελέτες αξιολόγησης LLM, για τις Google DeepMind και Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'Οι μητρικές γλώσσες του Harshit είναι τα αγγλικά και τα χίντι. Τα σουηδικά του είναι σε αρχάριο επίπεδο και συνεχίζει να μαθαίνει.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'Ο Harshit σπουδάζει μηχανική μάθηση στο KTH Royal Institute of Technology, στη Στοκχόλμη. Αναμένεται να αποφοιτήσει τον Ιούνιο του 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'Ο Harshit σπούδασε ηλεκτρονική και επικοινωνίες στο Vellore Institute of Technology στην Ινδία, από το 2021 έως το 2025. Διοργάνωσε επίσης εκδηλώσεις για το IEEE Student Chapter.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'Ο Harshit είναι International Student Ambassador. Βοηθά μελλοντικούς διεθνείς φοιτητές να γνωρίσουν το πρόγραμμα Machine Learning του KTH.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Κυρίως Python και SQL. Αυτά είναι τα εργαλεία με τα οποία δουλεύει ο Harshit.',
  'Ask me': 'Ρωτήστε με',
  'Skip to the content': 'Μετάβαση στο περιεχόμενο',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Σε αυτή τη σελίδα δεν υπάρχει διεύθυνση email, αλλά η φόρμα πηγαίνει κατευθείαν στον Harshit. Συνήθως απαντά μέσα σε μία ημέρα.',
  Working: 'Δουλεύει',
  Listening: 'Ακούει',
  'Explain this part': 'Εξηγήστε αυτό το μέρος',
  Searching: 'Ψάχνει',
  Reading: 'Διαβάζει',
  Writing: 'Γράφει',
  'best of': 'το καλύτερο από',
  passages: 'αποσπάσματα',
  'Jul to Dec 2026': 'Ιούλ. έως Δεκ. 2026',
  'Harshit builds AI agents, then tries to break them.':
    'Ο Harshit φτιάχνει AI agents και μετά προσπαθεί να τους «σπάσει».',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'Το demo του PatchPilot σε αυτή τη σελίδα είναι προκαθορισμένη αναπαραγωγή, όχι ζωντανό μοντέλο AI.',
  Speaking: 'Μιλάει',
  'Dark mode': 'Σκοτεινό θέμα',
  'Light mode': 'Φωτεινό θέμα',
  'Who is Harshit?': 'Ποιος είναι ο Harshit;',
  'Why should we hire him?': 'Γιατί να τον προσλάβουμε;',
  'Can I hire him?': 'Μπορώ να τον προσλάβω;',
  'When can he start?': 'Πότε μπορεί να ξεκινήσει;',
  'Does he need a visa?': 'Χρειάζεται βίζα;',
  'How can I contact him?': 'Πώς μπορώ να επικοινωνήσω μαζί του;',
  'Where does he work?': 'Πού εργάζεται;',
  'How much experience does he have?': 'Πόση εμπειρία έχει;',
  'Which programming languages does he use?': 'Ποιες γλώσσες προγραμματισμού χρησιμοποιεί;',
  'Where did he study?': 'Πού σπούδασε;',
  'Where does he live?': 'Πού μένει;',
  'Which languages does he speak?': 'Ποιες γλώσσες μιλάει;',
  'What is his best project?': 'Ποιο είναι το καλύτερο έργο του;',
  'When does he graduate?': 'Πότε αποφοιτά;',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Μεταπτυχιακός φοιτητής μηχανικής μάθησης (M.Sc.) στο KTH, στη Στοκχόλμη, και ερευνητής σε πρακτική άσκηση στο Karolinska Institutet. Εργάστηκα ως AI Engineer μερικής απασχόλησης στη Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'στη μηχανική μάθηση ή σε agentic συστήματα, από το καλοκαίρι του 2027, οπουδήποτε στην Ευρώπη',
  'I train models, build agents, and measure where they go wrong.':
    'Εκπαιδεύω μοντέλα, φτιάχνω agents και μετρώ πού κάνουν λάθη.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Ολοκληρώνω το μεταπτυχιακό μου στη μηχανική μάθηση στο KTH, στη Στοκχόλμη. Στο Karolinska Institutet εκπαιδεύω παραγωγικά μοντέλα που μιμούνται τις μικροσκοπικές κινήσεις των ματιών μας, επειδή οι πραγματικές καταγραφές είναι σπάνιες.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Το 2026 έφτιαξα επίσης AI agents στη Massive Dynamic Sweden που συντάσσουν και ελέγχουν πολιτικές ασφαλείας, και κάθε αλλαγή την εγκρίνει άνθρωπος. Στα δικά μου έργα, ένας agent διορθώνει κώδικα και ένα άλλο σύστημα απαντά σε ερωτήσεις από μια βάση δεδομένων με ένα εκατομμύριο γραμμές.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Πριν από αυτό δούλεψα στην απεικόνιση του καρκίνου στο Tata Memorial Hospital, και σε κεραίες και ραντάρ στους ερευνητικούς οργανισμούς διαστήματος και άμυνας της Ινδίας. Εκεί δούλεψα με πλακίδια ιστού και προσομοιώσεις κεραιών.',
  'Looking for a full-time role from summer 2027': 'Αναζητώ θέση πλήρους απασχόλησης από το καλοκαίρι του 2027',
  'Agentic systems engineer': 'Agentic Systems Engineer',
  'Applied scientist': 'Applied Scientist',
  'In Stockholm or anywhere in Europe.': 'Στη Στοκχόλμη ή οπουδήποτε στην Ευρώπη.',
  Publications: 'Δημοσιεύσεις',
  '190 citations, first author on eight': '190 αναφορές, πρώτος συγγραφέας στα οκτώ',
  Inventions: 'Εφευρέσεις',
  '1 design patent registered, 1 patent filed': '1 κατοχυρωμένο σχέδιο, 1 αίτηση ευρεσιτεχνίας',
  Roles: 'Θέσεις',
  'Research, industry and a rocket team, in Sweden and India':
    'Έρευνα, βιομηχανία και μια ομάδα πυραύλων, σε Σουηδία και Ινδία',
  'Studying now': 'Σπουδές σε εξέλιξη',
  'Aug 2025': 'Αύγ. 2025',
  done: 'έτοιμο',
  'Jun 2027': 'Ιούν. 2027',
  Completed: 'Ολοκληρώθηκε',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. Ηλεκτρονική και Μηχανική Επικοινωνιών',
  'Active now': 'Ενεργός τώρα',
  'What it was about, how I did it, and what came out. Newest first.':
    'Τι αφορούσε, πώς το έκανα και τι προέκυψε. Τα πιο πρόσφατα πρώτα.',
  'Next: your team?': 'Επόμενο: η ομάδα σας;',
  'Full-time from summer 2027.': 'Πλήρης απασχόληση από το καλοκαίρι του 2027.',
  'Working there now': 'Εργάζομαι εκεί τώρα',
  Stockholm: 'Στοκχόλμη',
  What: 'Τι',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Τα μάτια μας κάνουν μικροσκοπικές κινήσεις ακόμη και όταν κοιτάμε ένα σημείο. Οι καλές καταγραφές είναι σπάνιες, οπότε τα δεδομένα δεν αρκούν για την εκπαίδευση μοντέλων.',
  How: 'Πώς',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Εκπαιδεύω ένα state-space μοντέλο με flow matching σε PyTorch, με πραγματικές καταγραφές παρακολούθησης ματιών. Το σύγκρινα με δύο άλλους τύπους παραγωγικών μοντέλων: diffusion και GAN.',
  Outcome: 'Αποτέλεσμα',
  'In progress': 'Σε εξέλιξη',
  'The work is still in progress, so there are no results to show yet.':
    'Η εργασία είναι ακόμη σε εξέλιξη, γι’ αυτό δεν υπάρχουν ακόμη αποτελέσματα προς παρουσίαση.',
  'What it was about, and how': 'Τι αφορούσε και πώς',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'Οι πολιτικές ασφαλείας φτιάχνονταν με το χέρι, βήμα προς βήμα. Με μια μικρή ομάδα, έφτιαξα τα συστήματα AI για δύο προϊόντα κυβερνοασφάλειας: το O-⁠LISTIC και το KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: agents σε Python με LangGraph που κάνουν ερωτήσεις και μετά συντάσσουν, επεξεργάζονται και ελέγχουν μια πολιτική. KIOKU, μια πλατφόρμα εκπαίδευσης: AI που συνθέτει ενότητες εκπαίδευσης και επιλέγει τις ασκήσεις που χρειάζεται περισσότερο μια ομάδα.',
  'cybersecurity products': 'προϊόντα κυβερνοασφάλειας',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Οι agents ρωτούν, συντάσσουν, επεξεργάζονται και ελέγχουν, και κάθε αλλαγή την εγκρίνει άνθρωπος. Οι λειτουργίες του KIOKU ενσωματώθηκαν στο προϊόν.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'Το λογισμικό πτήσης πρέπει να δοκιμαστεί πριν πετάξει, αλλά κανείς δεν μπορεί να εκτοξεύει πύραυλο για κάθε δοκιμή.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Δούλεψα στον Freyja, έναν προσομοιωτή hardware-in-the-loop: πραγματικά ηλεκτρονικά λειτουργούν απέναντι σε προσομοιωμένα μέρη του πυραύλου, σε πραγματικό χρόνο. Δούλεψα επίσης στις δοκιμές και στην επικύρωση του συστήματος.',
  'Real time': 'Πραγματικός χρόνος',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'Η ομάδα μπορεί να δοκιμάζει και να επικυρώνει στο έδαφος το ενσωματωμένο λογισμικό πτήσης της.',
  'India’s defence research organisation': 'Οργανισμός αμυντικής έρευνας της Ινδίας',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Ένα ραντάρ διάταξης φάσης κατευθύνει τη δέσμη του με εκατοντάδες μικρές κεραίες. Τι συμβαίνει όταν μερικές από αυτές χαλάσουν;',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Μοντελοποίησα μια διάταξη 8 × 60 σε MATLAB, με περιβάλλον που ενημερώνεται ζωντανά, και ανέλυσα πώς εξασθενεί το ραντάρ.',
  'antennas in the model': 'κεραίες στο μοντέλο',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Ένα εργαλείο που δείχνει αμέσως την επίδραση και μια ανάλυση που βοηθά στον σχεδιασμό ραντάρ με ανοχή σε βλάβες.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Οι γιατροί μελετούν τους κυτταρικούς πυρήνες στον ιστό για να αξιολογήσουν έναν όγκο. Ποιο μοντέλο τους περιγράφει καλύτερα;',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Σύγκρινα το U-Net με το YOLOv8 σε 37 πλακίδια ιστού από επτά όργανα. Χρησιμοποίησα Grad-CAM και SHAP για να δείξω στους κλινικούς γιατρούς τι κοιτούν τα μοντέλα.',
  'recall: how much of the nuclei U-Net found': 'recall: το ποσοστό των πυρήνων που βρήκε το U-Net',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'Το U-Net σχεδίασε πιο καθαρά περιγράμματα, με recall 0,82 και IoU 0,63 (πόσο καλά επικαλύπτονται τα περιγράμματα). Το YOLOv8 χρειάστηκε περίπου 24% λιγότερο χρόνο, με παρόμοια ακρίβεια (precision).',
  'India’s space agency': 'Διαστημική υπηρεσία της Ινδίας',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Οι δορυφόροι διάσωσης λαμβάνουν σήματα κινδύνου. Τα σήματα αυτά είναι πολύ αδύναμα όταν φτάνουν στο έδαφος.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Βελτιστοποίησα μια προσομοιωμένη συστοιχία κεραιών 16 × 16 στο Ansys HFSS και κατεύθυνα τη δέσμη της με δύο μεθόδους, MVDR και LCMV.',
  'antennas in the simulation': 'κεραίες στην προσομοίωση',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Ένα σήμα που ξεχωρίζει πιο καθαρά από τον θόρυβο: πάνω από 20% καλύτερα στην προσομοίωση.',
  'Which TV adverts move people, and how much?': 'Ποιες τηλεοπτικές διαφημίσεις συγκινούν τους ανθρώπους, και πόσο;',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Έφτιαξα ένα pipeline σε Python που καθαρίζει δεδομένα ερευνών και κάνει ανάλυση συναισθήματος στις απαντήσεις για πάνω από 200 διαφημίσεις.',
  'survey answers': 'απαντήσεις σε έρευνα',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Πόσο έντονα είπαν οι άνθρωποι ότι τους συγκίνησε κάθε διαφήμιση, σε περισσότερες από δέκα κλίμακες πειθούς.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'Οι εικόνες δείχνουν τι αφορούσε κάθε θέση. Δεν είναι δεδομένα ή αποτελέσματα από αυτές τις θέσεις.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Έξι προβλήματα και τι έφτιαξα για να τα λύσω. Διαλέξτε ένα και δοκιμάστε το.',
  'The problem': 'Το πρόβλημα',
  'The answer is in the database, but only people who know SQL can get it out.':
    'Η απάντηση βρίσκεται στη βάση δεδομένων, αλλά μόνο όσοι ξέρουν SQL μπορούν να τη βγάλουν.',
  'What I built': 'Τι έφτιαξα',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Ρωτάτε σε απλά αγγλικά. Το σύστημα γράφει την SQL για μια τραπεζική βάση με ένα εκατομμύριο γραμμές, την ελέγχει και σας τη δείχνει.',
  'The result': 'Το αποτέλεσμα',
  '56 of 65': '56 από 65',
  'test questions right. Simple rules got 24.': 'ερωτήσεις δοκιμής σωστές. Οι απλοί κανόνες πέτυχαν 24.',
  'Pick a question and watch the answer being built.': 'Διαλέξτε μια ερώτηση και δείτε την απάντηση να χτίζεται.',
  'A script crashes, and somebody has to stop and find out why.':
    'Ένα script κρασάρει και κάποιος πρέπει να σταματήσει και να βρει γιατί.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Έναν agent που διαβάζει το σφάλμα, θυμάται κάθε λύση που δούλεψε και γράφει καινούργια όταν χρειάζεται.',
  '0 LLM calls': '0 κλήσεις LLM',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'για ένα bug που έχει ήδη διορθώσει. LLM σημαίνει μεγάλο γλωσσικό μοντέλο. Έχει παρουσιαστεί σε ένα script-παράδειγμα, και τίποτα δεν αλλάζει χωρίς την έγκρισή σας.',
  'Watch it find the bug, then press Approve fix.': 'Δείτε το να βρίσκει το bug και μετά πατήστε «Έγκριση».',
  'This dance classifier had mostly learned the tempo': 'Αυτός ο ταξινομητής χορών είχε μάθει κυρίως το τέμπο',
  'KTH group project': 'Ομαδική εργασία στο KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Ένα μοντέλο αναγνωρίζει χορούς σαλονιού από τον ήχο. Ξέρει τον χορό ή μόνο την ταχύτητα;',
  'What we built': 'Τι φτιάξαμε',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Μια δοκιμή που παίζει την ίδια μουσική λίγο πιο γρήγορα ή πιο αργά, στον ίδιο τόνο.',
  '82% to 18%': 'Από 82% σε 18%',
  'is how far the score falls when the music plays 10% faster.':
    'πέφτει το σκορ όταν η μουσική παίζει 10% πιο γρήγορα.',
  'Drag the tempo and watch the red number.': 'Σύρετε το τέμπο και παρακολουθήστε τον κόκκινο αριθμό.',
  'Car paths that stay on the road': 'Διαδρομές αυτοκινήτων που μένουν στον δρόμο',
  'A model that guesses where cars go next often drives them off the road.':
    'Ένα μοντέλο που προβλέπει πού θα πάνε τα αυτοκίνητα συχνά τα βγάζει από τον δρόμο.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Ένα παραγωγικό μοντέλο που καθοδηγείται από απλά όρια ενώ κάνει την πρόβλεψη: πού είναι ο δρόμος και τι μπορεί να κάνει ένα αυτοκίνητο.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'των διαδρομών τηρεί τα όρια του δρόμου, της ταχύτητας και της επιτάχυνσης. Χωρίς αυτά τα όρια ήταν 72%.',
  'Switch the rules on and watch the red paths disappear.':
    'Ενεργοποιήστε τους κανόνες και δείτε τις κόκκινες διαδρομές να εξαφανίζονται.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'Μια αξονική τομογραφία έχει εκατοντάδες τομές, και ένας μικρός όγκος εύκολα περνά απαρατήρητος.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Ένα εργαλείο για υπολογιστή που σημειώνει τον όγκο σε μια τομή και δίνει ένα κατά προσέγγιση μέγεθος.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'σκορ ανίχνευσης σε τομές δοκιμής. Ορισμένοι ασθενείς της δοκιμής ίσως υπάρχουν και στα δεδομένα εκπαίδευσης. Το έργο έγινε η δημοσίευσή μου ως πρώτου συγγραφέα στο IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Βασίζεται σε 6.789 επισημειωμένες τομές. Το μέγεθος είναι κατά προσέγγιση, όχι ιατρική μέτρηση.',
  'Where would you look for the tumour? Click on the scan.': 'Πού θα ψάχνατε τον όγκο; Κάντε κλικ στην αξονική.',
  'You first, then the model.': 'Πρώτα εσείς, μετά το μοντέλο.',
  Type: 'Τύπος',
  'How sure it is': 'Πόσο σίγουρο είναι',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'Πραγματικές αξονικές από μια δημόσια συλλογή, με τις απαντήσεις της υβριδικής έκδοσης. Το μοντέλο ίσως έχει δει μερικές από αυτές στην εκπαίδευση. Δεν είναι ιατρικό εργαλείο.',
  'Team project at VIT': 'Ομαδικό έργο στο VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Όταν κάποιος τραυματίζεται μόνος του σε έναν επικίνδυνο χώρο, η βοήθεια μπορεί να έρθει πολύ αργά.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Μια φορετή συσκευή που στέλνει μετρήσεις αερίων, θέσης και σφυγμού, και ο σχεδιασμός μιας συσκευής που αντιλαμβάνεται μια πτώση και αντιδρά.',
  '1 patent filed': '1 αίτηση ευρεσιτεχνίας',
  'and one design patent registered, with teams at VIT.': 'και ένα κατοχυρωμένο σχέδιο, με ομάδες στο VIT.',
  'Switch between the two devices.': 'Εναλλαγή ανάμεσα στις δύο συσκευές.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Ένα απλό σκίτσο της ιδέας. Περισσότερα για τις δύο συσκευές βρίσκονται στην ενότητα Έρευνα.',
  'Next project:': 'Επόμενο έργο:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Διαλέξτε μια δεξιότητα για να δείτε πού τη χρησιμοποίησα. Κάθε μικρό σημάδι είναι ένα μέρος.',
  'Human approval': 'Ανθρώπινη έγκριση',
  'Vector search': 'Διανυσματική αναζήτηση',
  Evaluation: 'Αξιολόγηση',
  'Embedded systems': 'Ενσωματωμένα συστήματα',
  'Signal processing': 'Επεξεργασία σήματος',
  'Used here': 'Χρήση εδώ',
  English: 'Αγγλικά',
  Native: 'Μητρική',
  Hindi: 'Χίντι',
  Swedish: 'Σουηδικά',
  'Beginner, learning now': 'Αρχάριο επίπεδο, μαθαίνω τώρα',
  citations: 'αναφορές',
  'Co-author': 'Συνσυγγραφέας',
  'First author': 'Πρώτος συγγραφέας',
  'Design patent registered': 'Κατοχυρωμένο σχέδιο',
  'Fall protection device': 'Διάταξη προστασίας από πτώση',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Ένα κουτί κάτω από κάθε μπαλκόνι. Μια κάμερα αντιλαμβάνεται έναν άνθρωπο που πέφτει και ένα κουτί πιο κάτω εκτοξεύει ένα γερό δίχτυ. Δούλεψα στο μοντέλο που βλέπει την πτώση.',
  'Design number': 'Αριθμός σχεδίου',
  Registered: 'Κατοχυρώθηκε',
  '28 October 2024': '28 Οκτωβρίου 2024',
  Office: 'Υπηρεσία',
  'The Patent Office, India': 'Γραφείο Διπλωμάτων Ευρεσιτεχνίας της Ινδίας',
  'See the certificate': 'Δείτε το πιστοποιητικό',
  'Patent filed': 'Αίτηση ευρεσιτεχνίας',
  'Safety helmet and wearable': 'Κράνος ασφαλείας και φορετή συσκευή',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Μετρά αέρια, θέση και σφυγμό σε επικίνδυνους χώρους εργασίας και στέλνει τις μετρήσεις με ραδιοσήμα μεγάλης εμβέλειας.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Προσλαμβάνετε για μηχανική μάθηση ή agentic συστήματα το 2027; Γράψτε μου.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Μηχανική μάθηση, agentic συστήματα, εφαρμοσμένη έρευνα: πείτε μου για τη θέση. Συνήθως απαντώ μέσα σε μία ημέρα.',
  'The model reads the scan.': 'Το μοντέλο διαβάζει την αξονική.',
  'The model marks another area.': 'Το μοντέλο σημειώνει άλλη περιοχή.',
  Adenocarcinoma: 'Αδενοκαρκίνωμα',
  'Small cell carcinoma': 'Μικροκυτταρικό καρκίνωμα',
  'Large cell carcinoma': 'Μεγαλοκυτταρικό καρκίνωμα',
  'Squamous cell carcinoma': 'Καρκίνωμα εκ πλακωδών κυττάρων',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Ναι, παρακαλώ! Ο Harshit αναζητά θέση πλήρους απασχόλησης στη μηχανική μάθηση ή σε agentic συστήματα από το καλοκαίρι του 2027. Μπορείτε να του γράψετε εδώ.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'Ο Harshit αναζητά θέση πλήρους απασχόλησης στη μηχανική μάθηση ή σε agentic συστήματα από το καλοκαίρι του 2027, στη Στοκχόλμη ή οπουδήποτε στην Ευρώπη.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'Ο Harshit κάνει την πρακτική του ως ερευνητής στο Karolinska Institutet στη Στοκχόλμη. Έως τον Δεκέμβριο του 2026 ήταν επίσης AI Engineer μερικής απασχόλησης στη Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'Ο Harshit ολοκληρώνει το μεταπτυχιακό του τον Ιούνιο του 2027. Είναι ερευνητής σε πρακτική άσκηση στο Karolinska από τον Ιούνιο του 2026, ήταν AI Engineer μερικής απασχόλησης από τον Ιούλιο έως τον Δεκέμβριο του 2026 και πριν από αυτό έκανε τρεις σύντομες πρακτικές ασκήσεις.',
  'What kind of job is he looking for?': 'Τι είδους θέση αναζητά;',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'Στη Massive Dynamic Sweden, ο Harshit και μια μικρή ομάδα έφτιαξαν τα συστήματα AI για δύο πραγματικά προϊόντα κυβερνοασφάλειας. Ρωτήστε τον πόσο προχώρησε το καθένα.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'Το LungMate βρίσκει όγκους του πνεύμονα σε αξονικές τομογραφίες. Κάντε κλικ εκεί όπου θα κοιτάζατε και μετά δείτε τι σημειώνει το μοντέλο.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Αυτές είναι οι θέσεις εργασίας και οι πρακτικές του. Το πράσινο φως σημαίνει ότι εργάζεται ακόμη εκεί, το κόκκινο ότι η θέση έχει ολοκληρωθεί.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Κάθε γραμμή πηγαίνει από μια δεξιότητα στο μέρος όπου τη χρησιμοποίησε ο Harshit. Διαλέξτε μία και δείτε.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Η διάταξη προστασίας από πτώση είναι κατοχυρωμένο σχέδιο στο Γραφείο Διπλωμάτων Ευρεσιτεχνίας της Ινδίας. Οι κάμερες αντιλαμβάνονται έναν άνθρωπο που πέφτει και εκτοξεύεται ένα δίχτυ. Ο Harshit δούλεψε στο μοντέλο που βλέπει την πτώση.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Ο Harshit κατοχύρωσε ένα σχέδιο και υπέβαλε αίτηση για ένα δίπλωμα ευρεσιτεχνίας. Η διάταξη προστασίας από πτώση είναι κατοχυρωμένο σχέδιο στο Γραφείο Διπλωμάτων Ευρεσιτεχνίας της Ινδίας. Οι κάμερες αντιλαμβάνονται έναν άνθρωπο που πέφτει και εκτοξεύεται ένα δίχτυ. Ο Harshit δούλεψε στο μοντέλο που βλέπει την πτώση.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Για agents, ο Harshit χρησιμοποιεί LangGraph, tool calling, RAG με υβριδική αναζήτηση, text-to-SQL, guardrails και αξιολόγηση.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Για μηχανική μάθηση, ο Harshit χρησιμοποιεί PyTorch, flow matching, state-space models, diffusion, transformers, υπολογιστική όραση, Grad-CAM και SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Για την ανάπτυξη λογισμικού, ο Harshit χρησιμοποιεί Python, SQL, FastAPI, PostgreSQL, Docker, MLflow και MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'Ο Harshit εκπαιδεύει μοντέλα, φτιάχνει agents και μετρά πού κάνουν λάθη.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Ο Harshit ολοκληρώνει το μεταπτυχιακό του στη μηχανική μάθηση στο KTH, στη Στοκχόλμη. Στο Karolinska Institutet εκπαιδεύει παραγωγικά μοντέλα που μιμούνται τις μικροσκοπικές κινήσεις των ματιών μας, επειδή οι πραγματικές καταγραφές είναι σπάνιες.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Το 2026 ο Harshit έφτιαξε επίσης AI agents στη Massive Dynamic Sweden που συντάσσουν και ελέγχουν πολιτικές ασφαλείας, και κάθε αλλαγή την εγκρίνει άνθρωπος. Στα δικά του έργα, ένας agent διορθώνει κώδικα και ένα άλλο σύστημα απαντά σε ερωτήσεις από μια βάση δεδομένων με ένα εκατομμύριο γραμμές.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Πριν από αυτό, ο Harshit δούλεψε στην απεικόνιση του καρκίνου στο Tata Memorial Hospital, και σε κεραίες και ραντάρ στους ερευνητικούς οργανισμούς διαστήματος και άμυνας της Ινδίας. Εκεί δούλεψε με πλακίδια ιστού και προσομοιώσεις κεραιών.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'Ο Harshit έχει 16 άρθρα και κεφάλαια βιβλίων και είναι πρώτος συγγραφέας στα οκτώ. Έχουν λάβει 190 αναφορές.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'Ο Harshit είχε επτά θέσεις στην έρευνα, στη βιομηχανία και σε μια φοιτητική ομάδα πυραύλων, σε Σουηδία και Ινδία.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Για το κράνος ασφαλείας με τη φορετή συσκευή έχει κατατεθεί αίτηση ευρεσιτεχνίας. Μετρά αέρια, θέση και σφυγμό σε επικίνδυνους χώρους εργασίας και στέλνει τις μετρήσεις με ραδιοσήμα μεγάλης εμβέλειας.',
  '43,808.94': '43.808,94',
  'You and the model agree.': 'Εσείς και το μοντέλο συμφωνείτε.',
  'The model marks this area.': 'Το μοντέλο σημειώνει αυτή την περιοχή.',
  Gas: 'Αέριο',
  Location: 'Θέση',
  Pulse: 'Σφυγμός',
  'The camera on the 4th floor sees somebody fall.': 'Η κάμερα στον όροφο 4 βλέπει κάποιον να πέφτει.',
  'A signal runs down to the 2nd floor.': 'Ένα σήμα κατεβαίνει στον όροφο 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Εκεί το κουτί βγάζει δύο τηλεσκοπικές ράβδους και ανοίγει ένα δίχτυ.',
  'The net catches the person.': 'Το δίχτυ πιάνει τον άνθρωπο.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Απαντούν σε ερωτήσεις με βάση τα δεδομένα σας, συντάσσουν έγγραφα και διορθώνουν κώδικα. Τίποτα δεν αλλάζει χωρίς την έγκριση ενός ανθρώπου.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Οι agents του απαντούν σε ερωτήσεις με βάση δεδομένα, συντάσσουν έγγραφα και διορθώνουν κώδικα. Τίποτα δεν αλλάζει χωρίς την έγκριση ενός ανθρώπου.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Αυτό βλέπει η κάμερα στο κουτί. Το μοντέλο κοιτάζει κάθε εικόνα, αγνοεί το πουλί, βρίσκει τον άνθρωπο και κρίνει ότι πρόκειται για πτώση. Τότε ανοίγει το δίχτυ. Ο Harshit δούλεψε σε αυτό το μοντέλο.',
  'What the camera sees': 'Τι βλέπει η κάμερα',
  'Look at the whole picture once': 'Κοιτάζει μία φορά όλη την εικόνα',
  'Find the person, ignore the bird': 'Βρίσκει τον άνθρωπο, αγνοεί το πουλί',
  'It is a fall: open the net': 'Είναι πτώση: ανοίγει το δίχτυ',
  'A simulation. The design uses a YOLO model.': 'Προσομοίωση. Ο σχεδιασμός χρησιμοποιεί μοντέλο YOLO.',
  'Finding this weak spot was the goal.': 'Στόχος ήταν να βρεθεί ακριβώς αυτό το αδύναμο σημείο.',
  '5,000+': '5.000+',
  0.82: '0,82',
  '99.9%': '99,9%',
  Citations: 'Αναφορές',
  'Papers and chapters': 'Άρθρα και κεφάλαια',
  'h-index': 'Δείκτης h',
  'i10-index': 'Δείκτης i10',
  'Every dot is one citation: another paper that refers to my work.':
    'Κάθε κουκκίδα είναι μία αναφορά: ένα άλλο άρθρο που παραπέμπει στη δουλειά μου.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Κάθε κύκλος είναι ένα άρθρο ή ένα κεφάλαιο βιβλίου. Όσο μεγαλύτερος είναι, τόσο περισσότερες αναφορές έχει.',
  'I am the first author of these eight.': 'Είμαι ο πρώτος συγγραφέας σε αυτά τα οκτώ.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Έξι άρθρα έχουν τουλάχιστον έξι αναφορές το καθένα. Αυτό δίνει δείκτη h 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Πέντε άρθρα έχουν τουλάχιστον δέκα αναφορές το καθένα. Αυτό δίνει δείκτη i10 5.',
  'By topic': 'Ανά θέμα',
  'By year': 'Ανά έτος',
  'Medical imaging': 'Ιατρική απεικόνιση',
  'Internet of Things': 'Διαδίκτυο των πραγμάτων',
  'Materials and electronics': 'Υλικά και ηλεκτρονική',
  'Book chapter': 'Κεφάλαιο βιβλίου',
  Preprint: 'Προδημοσίευση',
  'Show all 17': 'Εμφάνιση και των 17',
  'Show fewer': 'Εμφάνιση λιγότερων',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Κάθε κουκκίδα είναι μία αναφορά. Ο δείκτης h του Harshit είναι 6: έξι άρθρα έχουν τουλάχιστον έξι αναφορές το καθένα. Ο δείκτης i10 του είναι 5.',
  'Done. The page speaks your language now.': 'Έτοιμο. Η σελίδα μιλά πλέον τη γλώσσα σας.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Ο Harshit σπουδάζει στο KTH από τον Αύγουστο του 2025. Πριν από αυτό σπούδασε στο VIT στην Ινδία, από το 2021 έως το 2025.',
};

export const drawnWords = {
  question: 'Ερωτήσεις',
  plan: 'Πλάνο',
  search: 'Αναζήτηση',
  code: 'Κώδικας',
  data: 'Δεδομένα',
  model: 'Μοντέλο',
  check: 'Έλεγχος',
  answer: 'Απαντήσεις',
  board: 'Τιμή προσομοίωσης',
  retry: 'Νέα προσπάθεια',
};

export const phrases = {
  show: ['πήγαινε στο', 'δείξτε μου', 'πήγαινέ με', 'δείξε μου', 'ανοίξτε', 'άνοιξε'],
  stop: ['στοπ', 'σταμάτα', 'σταματήστε'],
};
