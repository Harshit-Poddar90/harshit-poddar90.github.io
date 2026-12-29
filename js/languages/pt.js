// Portuguese. Left: the English text exactly as it is on the page. Right: what the visitor sees.
export const words = {
  Language: 'Idioma',
  'Hire me': 'Contrate-me',
  About: 'Sobre mim',
  Projects: 'Projetos',
  Agents: 'Agentes',
  Experience: 'Experiência',
  Education: 'Formação',
  Skills: 'Competências',
  Research: 'Investigação',
  'I build AI agents, then try to break them.': 'Construo agentes de IA e depois tento fazê-los falhar.',
  'Looking for a full-time role': 'Procuro um emprego a tempo inteiro',
  'from summer 2027, anywhere in Europe': 'a partir do verão de 2027, em qualquer lugar da Europa',
  'Machine learning engineer': 'Engenheiro de ML',
  'AI engineer': 'Engenheiro de IA',
  'LLM agents and evaluation': 'Agentes LLM e avaliação',
  'Generative models': 'Modelos generativos',
  'Computer vision': 'Visão por computador',
  'Download CV': 'Descarregar CV',
  'About me': 'Sobre mim',
  'Looking for': 'O que procuro',
  Studying: 'Estudos',
  Now: 'Atualmente',
  Contact: 'Contacto',
  'Write to me': 'Escreva-me',
  or: 'ou',
  'Repairs code': 'Repara código',
  'English to SQL': 'De inglês para SQL',
  'Car paths': 'Trajetórias',
  'Guesses car routes': 'Prevê percursos',
  'Dance or tempo': 'Dança ou andamento?',
  'Tests a music model': 'Testa um modelo de música',
  'Finds tumours': 'Deteta tumores',
  'Safety devices': 'Segurança',
  'Gas and falls': 'Gás e quedas',
  'PatchPilot repairs crashing Python code': 'O PatchPilot repara código Python que falha',
  'LLM calls': 'chamadas ao LLM',
  'fixes remembered': 'soluções guardadas',
  'How it works': 'Como funciona',
  'A LangGraph state machine that pauses before every change. Each traceback is embedded and searched in pgvector. Above 0.90 similarity, the stored fix is reused and no LLM call is made. Otherwise Gemini writes a patch, the script is re-run, and the fix is saved once the original error is gone. MLflow records every prompt, token count and step time.':
    'Uma máquina de estados em LangGraph que faz uma pausa antes de cada alteração. Cada traceback é convertido num embedding e procurado no pgvector. Com uma semelhança acima de 0,90, a solução guardada é reutilizada sem chamar o LLM. Caso contrário, o Gemini escreve um patch, o script volta a ser executado e a solução é guardada quando o erro original desaparece. O MLflow regista cada prompt, o número de tokens e o tempo de cada passo.',
  'It has no sandbox or time limit yet, so only give it code you trust. "Fixed" means the first error is gone, not that every test passes. This demo follows the example script in the repository, which has two bugs planted in it.':
    'Ainda não tem sandbox nem limite de tempo, por isso dê-lhe apenas código em que confie. «Corrigido» significa que o primeiro erro desapareceu, não que todos os testes passam. Esta demonstração segue o script de exemplo do repositório, que tem dois erros introduzidos de propósito.',
  'See PatchPilot on GitHub': 'Ver o PatchPilot no GitHub',
  Run: 'Executar',
  Think: 'Pensar',
  'Ask you': 'Perguntar',
  Fix: 'Corrigir',
  'The script crashed': 'O script falhou',
  'Ask the Bank answers questions with SQL you can check':
    'O Ask the Bank responde a perguntas com SQL que pode verificar',
  'What is the average account balance?': 'Qual é o saldo médio das contas?',
  'How many loans defaulted?': 'Quantos empréstimos entraram em incumprimento?',
  'How many gold cards were issued in 1996?': 'Quantos cartões gold foram emitidos em 1996?',
  'Delete all the loans (DELETE FROM loan)': 'Apagar todos os empréstimos (DELETE FROM loan)',
  Find: 'Procurar',
  Write: 'Escrever',
  Check: 'Verificar',
  '76 loans': '76 empréstimos',
  '31 ended unpaid and 45 are still running, but in debt. The query comes with every answer, so anyone can check it.':
    '31 terminaram sem serem pagos e 45 ainda estão a decorrer, mas com dívidas. Cada resposta inclui a consulta, para que qualquer pessoa a possa verificar.',
  'One dot stands for one row, and which dots light up is made up. The first three answers are saved from the rule-based version. The last one shows the checker refusing a DELETE. No live AI model runs here.':
    'Cada ponto representa uma linha, e a escolha dos pontos que se acendem é inventada. As três primeiras respostas foram guardadas a partir da versão baseada em regras. A última mostra o verificador a recusar um DELETE. Aqui não há nenhum modelo de IA a correr em direto.',
  'BM25 and embedding search together pick the right tables. The test below used a simpler text match in place of embeddings. The model writes SQL from five retrieved examples. A parser turns it into a syntax tree and enforces one SELECT, an allowlist and a row cap. A failed query goes back with its exact error for up to two repairs.':
    'O BM25 e a pesquisa por embeddings escolhem em conjunto as tabelas certas. No teste abaixo, usou-se uma comparação de texto mais simples em vez de embeddings. O modelo escreve SQL com base em cinco exemplos recuperados. Um parser transforma-o numa árvore sintática e impõe um único SELECT, uma lista de tabelas permitidas e um limite de linhas. Uma consulta que falhe é devolvida com o erro exato, para um máximo de duas correções.',
  'See the code and test questions': 'Ver o código e as perguntas',
  'No rules': 'Sem regras',
  'With rules': 'Com regras',
  'How we tested it': 'Como o testámos',
  'We used drone recordings of one junction in Aachen, Germany, from the inD dataset (Bock et al., 2020). We measured whether a path is possible, not how close it is to the real one. We compared three ways to add the rules. The one that worked best on a simple test shape made predicted driving five times jerkier, so the simple test was not enough. The rules have a price too: the paths vary about 11% less, with fewer turns.':
    'Usámos gravações de drone de um cruzamento em Aachen, na Alemanha, do conjunto de dados inD (Bock et al., 2020). Medimos se uma trajetória é possível, não a sua proximidade à trajetória real. Comparámos três formas de acrescentar as regras. A que funcionou melhor numa forma de teste simples tornou a condução prevista cinco vezes mais brusca, por isso o teste simples não bastava. As regras também têm um preço: as trajetórias variam cerca de 11% menos, com menos curvas.',
  'See our KTH group study': 'Ver o nosso estudo no KTH',
  of: 'de',
  'guesses stay on this road.': 'previsões ficam nesta estrada.',
  'White stays, red leaves, yellow is where the car goes. This is a drawing with made-up traffic, not the model or its data.':
    'A branco, as que ficam na estrada; a vermelho, as que saem; a amarelo, por onde vai o carro. Este é um desenho com trânsito inventado, não o modelo nem os seus dados.',
  'The method: random dots become a shape': 'O método: pontos aleatórios tornam-se uma forma',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path. Here it is a ring, the simple shape we tested first.':
    'Chama-se flow matching. Cada ponto começa num local aleatório, e uma rede neuronal indica-lhe para onde se mover, um pouco de cada vez. No caso dos carros, o resultado é uma trajetória. Aqui é um anel, a forma simples que testámos primeiro.',
  'Random noise': 'Ruído aleatório',
  'Neural network': 'Rede neuronal',
  'New data': 'Dados novos',
  '698 clips, 30 timbre and 20 rhythm features, a random forest and an SVM, nested five-fold cross-validation. The scores shown are macro-F1 for the random forest. As a control, we stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from tempo, not from the processing.':
    '698 clips, 30 características de timbre e 20 de ritmo, um random forest e uma SVM, validação cruzada aninhada com cinco partições. Os valores apresentados são o macro-F1 do random forest. Como controlo, esticámos os clips e depois voltámos à duração original. Isso custa apenas cerca de 11 pontos, por isso a maior parte da quebra vem do andamento, não do processamento.',
  'Read the study on GitHub': 'Ler o estudo no GitHub',
  'Rhythm model': 'Modelo de ritmo',
  'Timbre model': 'Modelo de timbre',
  'Tempo alone': 'Só o andamento',
  'Tempo change': 'Alterar o andamento',
  'Original tempo': 'Andamento original',
  'Pure guessing would score 12.5%.': 'Adivinhar ao acaso daria 12,5%.',
  'The dancers follow your tempo. The yellow lights keep the original beat.':
    'Os dançarinos seguem o seu andamento. As luzes amarelas mantêm o compasso original.',
  'LungMate finds lung tumours in CT scans': 'O LungMate deteta tumores do pulmão em TC',
  'on test slices': 'em cortes de teste',
  'on validation slices': 'em cortes de validação',
  'See LungMate on GitHub': 'Ver o LungMate no GitHub',
  'Two safety devices for dangerous work': 'Dois dispositivos de segurança para trabalhos perigosos',
  'Safety wearable': 'Wearable de segurança',
  'Fall protection': 'Antiqueda',
  'It streams gas levels, location and pulse from dangerous sites over long-range radio. Patent filed.':
    'Transmite níveis de gás, localização e pulsação a partir de locais perigosos, por rádio de longo alcance. Patente requerida.',
  'See the fall detector design': 'Ver o design do detetor',
  'Inside an agent': 'Dentro de um agente',
  'How one question becomes an answer, and how I check that the answers are right. Switch a part off and watch the score.':
    'Como uma pergunta se transforma numa resposta e como verifico se as respostas estão certas. Desligue uma parte e observe a pontuação.',
  'This is a simulation, not a measured result.': 'Isto é uma simulação, não um resultado medido.',
  Clear: 'Limpar',
  'Who are you?': 'Apresente-se',
  'AI engineer, part-time': 'Engenheiro de IA, a tempo parcial',
  'Two safety devices': 'Dois sistemas de segurança',
  '2021 to 2025': '2021 – 2025',
  'Machine learning in Sweden, electronics in India.': 'Machine learning na Suécia, eletrónica na Índia.',
  'KTH Royal Institute of Technology, Stockholm': 'KTH Royal Institute of Technology, Estocolmo',
  'B.Tech. Electronics and Communication': 'B.Tech. Eletrónica e Comunicações',
  'Vellore Institute of Technology (VIT), India': 'Vellore Institute of Technology (VIT), Índia',
  'Signal processing, embedded systems and antennas. Ran events for the IEEE Student Chapter.':
    'Processamento de sinal, sistemas embebidos e antenas. Organizei eventos para o IEEE Student Chapter.',
  "I help future international students get to know KTH's Machine Learning programme.":
    'Ajudo futuros estudantes internacionais a conhecer o programa de Machine Learning do KTH.',
  'Read my KTH profile': 'Ver o meu perfil no KTH',
  'Agents and LLMs': 'Agentes e LLM',
  Engineering: 'Engenharia',
  Languages: 'Línguas',
  '16 papers and book chapters, first author on eight. Cited 190 times.':
    '16 artigos e capítulos de livros, primeiro autor em oito. Citados 190 vezes.',
  'Raman Award, twice': 'Raman Award, duas vezes',
  'For research and innovation at VIT': 'Pela investigação e inovação no VIT',
  'Full list on Google Scholar': 'Lista completa no Google Scholar',
  'Your name': 'O seu nome',
  'Your email': 'O seu email',
  Message: 'Mensagem',
  'Send message': 'Enviar mensagem',
  'Czech koruna, averaged over 4,500 accounts.': 'Coroas checas, média de 4500 contas.',
  '5 cards': '5 cartões',
  'It works out which columns hold “gold” and “1996”.': 'Descobre que colunas contêm «gold» e «1996».',
  Blocked: 'Bloqueada',
  'Only SELECT queries are allowed. This one never reached the database.':
    'Só são permitidas consultas SELECT. Esta nunca chegou à base de dados.',
  '10% slower': '10% mais lento',
  '5% slower': '5% mais lento',
  '2% slower': '2% mais lento',
  '2% faster': '2% mais rápido',
  '5% faster': '5% mais rápido',
  '10% faster': '10% mais rápido',
  'It is designed to detect a fall from height and trigger protection on its own. Registered design patent.':
    'Foi concebido para detetar uma queda em altura e ativar a proteção sozinho. Design registado.',
  'Personal project': 'Projeto próprio',
  'Research intern': 'Estagiário de investigação',
  'Jun 2026 to now': 'Desde junho de 2026',
  'Simulation engineer in a student rocket team': 'Engenheiro de simulação numa equipa estudantil de foguetes',
  'Sep 2025 to Jun 2026': 'Setembro 2025 – junho 2026',
  'First-author paper': 'Artigo como primeiro autor',
  'Summer intern': 'Estágio de verão',
  'Jun to Jul 2024': 'Junho – julho 2024',
  'Nov to Dec 2023': 'Novembro – dezembro 2023',
  'Sep to Oct 2023': 'Setembro – outubro 2023',
  'Research assistant': 'Assistente de investigação',
  'Mar to Jun 2023': 'Março – junho 2023',
  India: 'Índia',
  Approve: 'Aprovar',
  Block: 'Bloquear',
  'It has never seen this crash': 'Nunca viu este erro',
  'Paused. May it fix this?': 'Em pausa. Pode corrigir isto?',
  'Approve fix': 'Aprovar',
  Reject: 'Rejeitar',
  Fixing: 'A corrigir',
  'First bug fixed, second one found': 'Primeiro erro corrigido, segundo encontrado',
  'Another new crash': 'Mais um erro novo',
  'The script runs, and both fixes are saved': 'O script funciona e as duas soluções ficam guardadas',
  'Break it again': 'Estragar outra vez',
  'It remembers this one': 'Deste erro já se lembra',
  'It remembers this one too': 'Também se lembra deste',
  'Fixed again, with no new LLM calls': 'Corrigido outra vez, sem novas chamadas ao LLM',
  'You said no, so it stops': 'Recusou, por isso ele para',
  Sending: 'A enviar',
  'Thank you, your message is on its way.': 'Obrigado, a sua mensagem vai a caminho.',
  'That did not go through. Please write to me on LinkedIn instead.':
    'O envio falhou. Escreva-me antes pelo LinkedIn, por favor.',
  Tools: 'Ferramentas',
  Checker: 'Verificador',
  'Second try': 'Segunda tentativa',
  'Several parts are off. Watch the errors grow.': 'Há várias partes desligadas. Veja os erros a aumentar.',
  'No tools: the agent answers without looking anything up.': 'Sem ferramentas: o agente responde sem consultar nada.',
  'No checker: wrong answers go straight through.': 'Sem verificador: as respostas erradas passam diretamente.',
  'No second try: a caught mistake still goes out.': 'Sem segunda tentativa: um erro detetado segue na mesma.',
  'Everything is on, so most answers are right.': 'Está tudo ligado, por isso a maioria das respostas está certa.',
  'So far in this demo': 'Até agora nesta demonstração',
  'A scripted replay, not a live AI model.': 'Uma reprodução preparada, não um modelo de IA em direto.',
  'This installs a missing part. Nothing changes until you approve.':
    'Isto instala um componente em falta. Nada muda até aprovar.',
  'That call does not exist. Nothing changes until you approve.': 'Essa chamada não existe. Nada muda até aprovar.',
  'How often is it right?': 'Quantas vezes acerta?',
  'AI model (Claude Sonnet 5.6)': 'Modelo de IA (Claude Sonnet 5.6)',
  'Simple rules, no AI': 'Regras simples, sem IA',
  '56 of 65, 86%': '56 de 65, 86%',
  '24 of 65, 37%': '24 de 65, 37%',
  'One line is one test question. With the AI model, it also refused all 5 questions that the data cannot answer. This is one run, from 24 December 2026, so the true score is probably between 76% and 93%. In this test, the checker did not need to block any query.':
    'Cada linha é uma pergunta de teste. Com o modelo de IA, também recusou as 5 perguntas a que os dados não permitem responder. Trata-se de uma única execução, de 24 de dezembro de 2026, por isso o valor real estará provavelmente entre 76% e 93%. Neste teste, o verificador não precisou de bloquear nenhuma consulta.',
  'The test compares real results with the expected ones. The AI model ran as an agent inside this pipeline, in place of a live API call, and could not see examples too close to a test question. Most misses had the right facts in another shape, such as an extra column. The default model, Gemini, has not been scored.':
    'O teste compara os resultados reais com os esperados. O modelo de IA funcionou como um agente dentro deste pipeline, em vez de uma chamada direta à API, e não podia ver exemplos demasiado próximos de uma pergunta de teste. A maioria das falhas tinha os factos certos noutro formato, como uma coluna a mais. O modelo predefinido, o Gemini, não foi avaliado.',
  "The score is mAP@0.5, a standard measure for detectors, from a plain YOLOv11s model. The test slices cover three of the four cancer types and may include patients from the training data. The paper's hybrid design, built again later, scores lower: 75% on validation slices. They cover two of the four cancer types.":
    'O valor é o mAP@0.5, uma medida padrão para detetores, de um modelo YOLOv11s simples. Os cortes de teste abrangem três dos quatro tipos de cancro e podem incluir doentes dos dados de treino. O modelo híbrido do artigo, reconstruído mais tarde, obtém um valor inferior: 75% em cortes de validação. Cobrem dois dos quatro tipos de cancro.',
  'This is Harshit. He studies at KTH and does research at Karolinska Institutet.':
    'Este é o Harshit. Estuda no KTH e faz investigação no Karolinska Institutet.',
  'PatchPilot repairs crashing Python code, but it asks a person before it changes anything.':
    'O PatchPilot repara código Python que falha, mas pede autorização a uma pessoa antes de alterar alguma coisa.',
  'Ask a question in English, and Ask the Bank turns it into a database query you can check.':
    'Faça uma pergunta em inglês e o Ask the Bank transforma-a numa consulta à base de dados que pode verificar.',
  'This model guesses where a car goes next. Switch the rules on, and the guesses stay on the road.':
    'Este modelo prevê para onde vai um carro. Ligue as regras e as previsões ficam na estrada.',
  'This model seemed to know its dances. In fact it had mostly learned how fast the music was.':
    'Este modelo parecia conhecer as danças. Na verdade, tinha aprendido sobretudo a velocidade da música.',
  'Two devices for dangerous work: one sends gas, location and pulse readings, the other detects a fall.':
    'Dois dispositivos para trabalhos perigosos: um envia leituras de gás, localização e pulsação, o outro deteta uma queda.',
  'This is what happens inside an agent. Switch a part off and watch the score drop.':
    'Isto é o que acontece dentro de um agente. Desligue uma parte e veja a pontuação descer.',
  'A question is split into steps. Tools fetch the facts, a model writes the answer, and a checker sends bad answers back for a second try.':
    'A pergunta é dividida em passos. As ferramentas vão buscar os factos, um modelo escreve a resposta e um verificador devolve as más respostas para uma segunda tentativa.',
  'Harshit studies machine learning at KTH until June 2027. Before that, he studied electronics in India.':
    'O Harshit estuda Machine Learning no KTH até junho de 2027. Antes disso, estudou eletrónica na Índia.',
  'Harshit has 16 papers and book chapters, and is first author on eight.':
    'O Harshit tem 16 artigos e capítulos de livros, e é o primeiro autor em oito.',
  'Two examples: LungMate, about lung cancer, and a study of quasicrystals in Optical Materials. The full list is on Google Scholar.':
    'Dois exemplos: o LungMate, sobre o cancro do pulmão, e um estudo sobre quasicristais na Optical Materials. A lista completa está no Google Scholar.',
  'Write to Harshit here. He usually replies within a day.':
    'Escreva aqui ao Harshit. Costuma responder no prazo de um dia.',
  'Dark mode it is.': 'Modo escuro ativado.',
  'Light mode it is.': 'Modo claro ativado.',
  'The checker is off now. Wrong answers get through, so watch the score.':
    'O verificador está agora desligado. As respostas erradas passam, por isso esteja atento à pontuação.',
  'The checker is on again.': 'O verificador voltou a estar ligado.',
  'The tools are off now. The model has to guess, so watch the score.':
    'As ferramentas estão agora desligadas. O modelo tem de adivinhar, por isso esteja atento à pontuação.',
  'The tools are on again.': 'As ferramentas voltaram a estar ligadas.',
  'I took its tools away. The model has to guess now, so watch the score.':
    'Tirei-lhe as ferramentas. Agora o modelo tem de adivinhar, por isso esteja atento à pontuação.',
  'The music is 10% faster now. Look at the red line.':
    'A música está agora 10% mais rápida. Repare na linha vermelha.',
  'The music is 10% slower now. Look at the red line.': 'A música está agora 10% mais lenta. Repare na linha vermelha.',
  'With the rules, the guesses stay on the road.': 'Com as regras, as previsões ficam na estrada.',
  'Without rules, some guesses leave the road.': 'Sem regras, algumas previsões saem da estrada.',
  'Approved. Now it repairs the script.': 'Aprovado. Agora ele repara o script.',
  'It is not asking yet. Give it a few seconds, then tell me again.':
    'Ele ainda não está a perguntar. Espere uns segundos e diga-me outra vez.',
  'Here is the CV.': 'Aqui está o CV.',
  'Here is LinkedIn.': 'Aqui está o LinkedIn.',
  'Here is GitHub, with the code of the projects.': 'Aqui está o GitHub, com o código dos projetos.',
  'Here is Google Scholar, with all his papers.': 'Aqui está o Google Scholar, com todos os artigos.',
  'Watch: it writes the query and a checker reads it. Only a safe query runs.':
    'Veja: escreve a consulta e um verificador lê-a. Só uma consulta segura é executada.',
  'I could not find that on this page. You can ask Harshit here.':
    'Não encontrei isso nesta página. Pode perguntar aqui ao Harshit.',
  'Want to know more?': 'Quer saber mais?',
  'Stop the tour': 'Terminar a visita',
  'Show me around': 'Mostre-me a página',
  'Show me LungMate': 'Mostrar o LungMate',
  'Turn the checker off': 'Desligar o verificador',
  'Make the music faster': 'Acelerar a música',
  'I search this page and press its buttons. No AI model runs here, and my voice is made by a computer.':
    'Pesquiso nesta página e carrego nos botões. Aqui não há nenhum modelo de IA a correr, e a minha voz é gerada por computador.',
  'Ask, or say where to go': 'Pergunte ou diga aonde ir',
  Go: 'Ir',
  "I am Harshit's assistant, the arrow on this page. I search it and press its buttons for you. No AI model runs in me.":
    'Sou o assistente do Harshit, a seta nesta página. Pesquiso a página e carrego nos botões por si. Não há nenhum modelo de IA a correr em mim.',
  "Harshit Poddar is an AI engineer and a master's student in machine learning at KTH in Stockholm. He builds AI agents and tests where they break.":
    'O Harshit Poddar é engenheiro de IA e estudante do mestrado em Machine Learning no KTH, em Estocolmo. Constrói agentes de IA e testa onde falham.',
  'That is a question for Harshit himself. You can write to him here.':
    'Essa pergunta é para o próprio Harshit. Pode escrever-lhe aqui.',
  'You can write to Harshit here. He usually replies within a day.':
    'Pode escrever aqui ao Harshit. Costuma responder no prazo de um dia.',
  'Harshit lives in Stockholm and is open to moving anywhere in Europe.':
    'O Harshit vive em Estocolmo e está disponível para se mudar para qualquer lugar da Europa.',
  'That is not on this page. You can ask Harshit himself.':
    'Isso não está nesta página. Pode perguntar ao próprio Harshit.',
  'He builds agents that ask before they change anything, and he tests where models break. The code of most of his projects is public, so you can check.':
    'Constrói agentes que perguntam antes de agir e testa onde os modelos falham. O código da maioria dos seus projetos é público, por isso pode verificar.',
  'Start with Ask the Bank. It has a real test behind it: 56 of 65 questions right, against 24 with simple rules.':
    'Comece pelo Ask the Bank. Tem um teste real a apoiá-lo: 56 de 65 perguntas certas, contra 24 com regras simples.',
  'Harshit expects to graduate from KTH in June 2027. Alongside his studies, he does research at Karolinska Institutet.':
    'O Harshit conta concluir o mestrado no KTH em junho de 2027. Em paralelo com os estudos, faz investigação no Karolinska Institutet.',
  'You are welcome!': 'De nada!',
  'Hello! Ask me about Harshit, or tell me where to go.': 'Olá! Pergunte-me sobre o Harshit ou diga-me aonde ir.',
  "Hi! I am Harshit's assistant. Ask me about him, or tell me where to go.":
    'Olá! Sou o assistente do Harshit. Pergunte-me sobre ele ou diga-me aonde ir.',
  "Harshit's assistant": 'Assistente do Harshit',
  'LLM evaluation studies': 'Estudos de avaliação de LLM',
  'Took part as a paid participant, for Google DeepMind and Andon Labs':
    'Participação remunerada, para a Google DeepMind e a Andon Labs',
  'The team used drone recordings of one junction in Aachen, Germany. They measured whether a path is possible, not how close it is to the real one.':
    'A equipa usou gravações de drone de um cruzamento em Aachen, na Alemanha. Mediram se uma trajetória é possível, não a sua proximidade à trajetória real.',
  'It is called flow matching. Every dot starts in a random place, and a neural network tells it which way to move, a little at a time. For cars, the result is a path.':
    'Chama-se flow matching. Cada ponto começa num local aleatório, e uma rede neuronal indica-lhe para onde se mover, um pouco de cada vez. No caso dos carros, o resultado é uma trajetória.',
  'They used 698 clips and nested cross-validation. As a control, they stretched clips and then stretched them back. That costs only about 11 points, so most of the collapse comes from the tempo.':
    'Usaram 698 clips e validação cruzada aninhada. Como controlo, esticaram os clips e depois voltaram à duração original. Isso custa apenas cerca de 11 pontos, por isso a maior parte da quebra vem do andamento.',
  'Here you see how one question becomes an answer, and how Harshit checks that the answers are right. Switch a part off and watch the score.':
    'Aqui vê como uma pergunta se transforma numa resposta e como o Harshit verifica se as respostas estão certas. Desligue uma parte e observe a pontuação.',
  'Harshit won the Raman Award twice, for research and innovation at VIT.':
    'O Harshit ganhou o Raman Award duas vezes, pela investigação e inovação no VIT.',
  'With teams at VIT, Harshit filed one patent and registered one design, both for safety devices.':
    'Com equipas no VIT, o Harshit requereu uma patente e registou um design, ambos para dispositivos de segurança.',
  'Harshit took part in LLM evaluation studies as a paid participant, for Google DeepMind and Andon Labs.':
    'O Harshit participou, de forma remunerada, em estudos de avaliação de LLM para a Google DeepMind e a Andon Labs.',
  "Harshit's native languages are English and Hindi. His Swedish is at beginner level, and he is learning.":
    'As línguas maternas do Harshit são o inglês e o hindi. O seu sueco é de nível de iniciação, e continua a aprender.',
  'Harshit studies machine learning at KTH Royal Institute of Technology in Stockholm. He expects to graduate in June 2027.':
    'O Harshit estuda Machine Learning no KTH Royal Institute of Technology, em Estocolmo. Conta concluir o curso em junho de 2027.',
  'Harshit studied electronics and communication at Vellore Institute of Technology in India, from 2021 to 2025. He also ran events for the IEEE Student Chapter.':
    'O Harshit estudou Eletrónica e Comunicações no Vellore Institute of Technology, na Índia, de 2021 a 2025. Também organizou eventos para o IEEE Student Chapter.',
  "Harshit is an International Student Ambassador. He helps future international students get to know KTH's Machine Learning programme.":
    'O Harshit é International Student Ambassador. Ajuda futuros estudantes internacionais a conhecer o programa de Machine Learning do KTH.',
  'Mostly Python and SQL. These are the tools Harshit works with.':
    'Sobretudo Python e SQL. Estas são as ferramentas com que o Harshit trabalha.',
  'Ask me': 'Pergunte-me',
  'Skip to the content': 'Saltar para o conteúdo',
  'There is no email address on this page, but the form goes straight to Harshit. He usually replies within a day.':
    'Não há nenhum endereço de email nesta página, mas o formulário vai diretamente para o Harshit. Costuma responder no prazo de um dia.',
  Working: 'A trabalhar',
  Listening: 'A ouvir',
  'Explain this part': 'Explicar esta parte',
  Searching: 'A pesquisar',
  Reading: 'A ler',
  Writing: 'A escrever',
  'best of': 'o melhor de',
  passages: 'excertos',
  'Jul to Dec 2026': 'Jul. – dez. 2026',
  'Harshit builds AI agents, then tries to break them.':
    'O Harshit constrói agentes de IA e depois tenta fazê-los falhar.',
  'The PatchPilot demo on this page is a scripted replay, not a live AI model.':
    'A demonstração do PatchPilot nesta página é uma reprodução preparada, não um modelo de IA em direto.',
  Speaking: 'A falar',
  'Dark mode': 'Modo escuro',
  'Light mode': 'Modo claro',
  'Who is Harshit?': 'Quem é o Harshit?',
  'Why should we hire him?': 'Porque devemos contratá-lo?',
  'Can I hire him?': 'Posso contratá-lo?',
  'When can he start?': 'Quando é que ele pode começar?',
  'Does he need a visa?': 'Ele precisa de visto?',
  'How can I contact him?': 'Como posso contactá-lo?',
  'Where does he work?': 'Onde é que ele trabalha?',
  'How much experience does he have?': 'Quanta experiência é que ele tem?',
  'Which programming languages does he use?': 'Que linguagens de programação é que ele usa?',
  'Where did he study?': 'Onde é que ele estudou?',
  'Where does he live?': 'Onde é que ele vive?',
  'Which languages does he speak?': 'Que línguas é que ele fala?',
  'What is his best project?': 'Qual é o melhor projeto dele?',
  'When does he graduate?': 'Quando é que ele acaba o curso?',
  'M.Sc. Machine Learning student at KTH in Stockholm, and research intern at Karolinska Institutet. Worked as a part-time AI engineer at Massive Dynamic Sweden.':
    'Estudante do mestrado em Machine Learning no KTH, em Estocolmo, e estagiário de investigação no Karolinska Institutet. Trabalhei a tempo parcial como engenheiro de IA na Massive Dynamic Sweden.',
  'in machine learning or agentic systems, from summer 2027, anywhere in Europe':
    'em machine learning ou sistemas agênticos, a partir do verão de 2027, em qualquer lugar da Europa',
  'I train models, build agents, and measure where they go wrong.':
    'Treino modelos, construo agentes e meço onde falham.',
  "I am finishing my master's in machine learning at KTH in Stockholm. At Karolinska Institutet I train generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'Estou a terminar o mestrado em Machine Learning no KTH, em Estocolmo. No Karolinska Institutet, treino modelos generativos que imitam os minúsculos movimentos que os nossos olhos fazem, porque as gravações reais são raras.',
  'In 2026 I also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In my own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Em 2026 também construí na Massive Dynamic Sweden agentes de IA que redigem e reveem políticas de segurança, e uma pessoa aprova cada alteração. Nos meus próprios projetos, um agente repara código e outro sistema responde a perguntas a partir de uma base de dados com um milhão de linhas.',
  "Before that I worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There I worked with tissue slides and antenna simulations.":
    'Antes disso, trabalhei em imagiologia oncológica no Tata Memorial Hospital, e em antenas e radar nas agências de investigação espacial e de defesa da Índia. Aí trabalhei com lâminas de tecido e simulações de antenas.',
  'Looking for a full-time role from summer 2027': 'Procuro um emprego a tempo inteiro a partir do verão de 2027',
  'Agentic systems engineer': 'Engenheiro de sistemas agênticos',
  'Applied scientist': 'Cientista aplicado',
  'In Stockholm or anywhere in Europe.': 'Em Estocolmo ou em qualquer lugar da Europa.',
  Publications: 'Publicações',
  '190 citations, first author on eight': '190 citações, primeiro autor em oito',
  Inventions: 'Invenções',
  '1 design patent registered, 1 patent filed': '1 design registado, 1 patente requerida',
  Roles: 'Funções',
  'Research, industry and a rocket team, in Sweden and India':
    'Investigação, indústria e equipa de foguetes, na Suécia e Índia',
  'Studying now': 'Estudos atuais',
  'Aug 2025': 'Ago. 2025',
  done: 'concluído',
  'Jun 2027': 'Jun. 2027',
  Completed: 'Concluído',
  'B.Tech. Electronics and Communication Engineering': 'B.Tech. em Engenharia Eletrónica e de Comunicações',
  'Active now': 'Em funções',
  'What it was about, how I did it, and what came out. Newest first.':
    'De que se tratava, como o fiz e o que resultou. Do mais recente ao mais antigo.',
  'Next: your team?': 'A seguir: a sua equipa?',
  'Full-time from summer 2027.': 'Tempo inteiro a partir do verão de 2027.',
  'Working there now': 'Trabalho lá atualmente',
  Stockholm: 'Estocolmo',
  What: 'O quê',
  'Our eyes make tiny movements even when we look at one point. Good recordings are rare, so there is too little data to train models.':
    'Os nossos olhos fazem movimentos minúsculos mesmo quando olhamos para um ponto. As boas gravações são raras, por isso há poucos dados para treinar modelos.',
  How: 'Como',
  'Training a state-space model with flow matching in PyTorch, on real eye-tracking recordings. Compared it with two other types of generative model: diffusion and GAN.':
    'Treino um modelo de espaço de estados com flow matching em PyTorch, com gravações reais de rastreamento ocular. Comparei-o com outros dois tipos de modelo generativo: de difusão e GAN.',
  Outcome: 'Resultado',
  'In progress': 'Em curso',
  'The work is still in progress, so there are no results to show yet.':
    'O trabalho ainda está em curso, por isso ainda não há resultados para mostrar.',
  'What it was about, and how': 'De que se tratava, e como',
  'Security policies were made by hand, step by step. With a small team, built the AI for two cybersecurity products: O-⁠LISTIC and KIOKU.':
    'As políticas de segurança eram feitas à mão, passo a passo. Com uma pequena equipa, construí a IA de dois produtos de cibersegurança: O-⁠LISTIC e KIOKU.',
  'O-⁠LISTIC: Python agents with LangGraph that ask questions, then draft, edit and review a policy. KIOKU, a training platform: AI that puts training modules together and picks the exercises a team needs most.':
    'O-⁠LISTIC: agentes em Python com LangGraph que fazem perguntas e depois redigem, editam e reveem uma política. KIOKU, uma plataforma de formação: IA que monta módulos de formação e escolhe os exercícios de que uma equipa mais precisa.',
  'cybersecurity products': 'produtos de cibersegurança',
  'The agents ask, draft, edit and review, and a person approves every change. The KIOKU features were merged into the product.':
    'Os agentes perguntam, redigem, editam e reveem, e uma pessoa aprova cada alteração. As funcionalidades do KIOKU foram integradas no produto.',
  'Flight software has to be tested before it flies, but nobody can launch a rocket for every test.':
    'O software de voo tem de ser testado antes de voar, mas não se pode lançar um foguete para cada teste.',
  'Worked on Freyja, a hardware-in-the-loop simulator: real electronics run against simulated rocket parts, in real time. Also worked on the tests and the system validation.':
    'Trabalhei no Freyja, um simulador hardware-in-the-loop: eletrónica real a funcionar com partes simuladas do foguete, em tempo real. Trabalhei também nos testes e na validação do sistema.',
  'Real time': 'Tempo real',
  'hardware in the loop': 'hardware-in-the-loop',
  'The team can test and validate its embedded flight software on the ground.':
    'A equipa pode testar e validar em terra o seu software de voo embebido.',
  'India’s defence research organisation': 'Organização de investigação de defesa da Índia',
  'A phased-array radar steers its beam with hundreds of small antennas. What happens when some of them fail?':
    'Um radar phased array orienta o feixe com centenas de pequenas antenas. O que acontece quando algumas falham?',
  'Modelled an 8 × 60 array in MATLAB with an interface that updates live, and analysed how the radar gets weaker.':
    'Modelei um agregado de 8 × 60 em MATLAB com uma interface atualizada em tempo real e analisei como o radar perde desempenho.',
  'antennas in the model': 'antenas no modelo',
  'A tool that shows the effect right away, and an analysis that helps to design a radar that tolerates faults.':
    'Uma ferramenta que mostra logo o efeito e uma análise que ajuda a projetar um radar tolerante a falhas.',
  'Doctors study cell nuclei in tissue to judge a tumour. Which model outlines them best?':
    'Os médicos estudam os núcleos das células nos tecidos para avaliar um tumor. Que modelo os delimita melhor?',
  'Compared U-Net with YOLOv8 on 37 tissue slides from seven organs. Used Grad-CAM and SHAP to show clinicians what the models look at.':
    'Comparei o U-Net com o YOLOv8 em 37 lâminas de tecido de sete órgãos. Usei Grad-CAM e SHAP para mostrar aos clínicos para onde olham os modelos.',
  'recall: how much of the nuclei U-Net found': 'recall: a parte dos núcleos que o U-Net encontrou',
  'U-Net drew the cleaner outlines, with 0.82 recall and 0.63 IoU (how well the outlines overlap). YOLOv8 needed about 24% less time at similar precision.':
    'O U-Net desenhou os contornos mais limpos, com 0,82 de recall e 0,63 de IoU (até que ponto os contornos se sobrepõem). O YOLOv8 precisou de cerca de 24% menos tempo, com uma precisão semelhante.',
  'India’s space agency': 'Agência espacial da Índia',
  'Rescue satellites pick up distress calls. Their signals are very weak when they reach the ground.':
    'Os satélites de salvamento captam pedidos de socorro. Os sinais são muito fracos quando chegam ao solo.',
  'Optimised a simulated 16 × 16 antenna array in Ansys HFSS, and steered its beam with two methods, MVDR and LCMV.':
    'Otimizei em Ansys HFSS um agregado de antenas simulado de 16 × 16 e orientei o feixe com dois métodos, MVDR e LCMV.',
  'antennas in the simulation': 'antenas na simulação',
  'A signal that stands out more clearly from the noise: more than 20% better in the simulation.':
    'Um sinal que se destaca mais claramente do ruído: mais de 20% melhor na simulação.',
  'Which TV adverts move people, and how much?': 'Que anúncios de televisão mexem com as pessoas, e quanto?',
  'Built a Python pipeline that cleans survey data and runs sentiment analysis on the answers to more than 200 adverts.':
    'Construí um pipeline em Python que limpa dados de inquéritos e faz análise de sentimento das respostas sobre mais de 200 anúncios.',
  'survey answers': 'respostas a inquéritos',
  'How strongly people said each advert moved them, on more than ten scales of persuasion.':
    'Até que ponto as pessoas disseram que cada anúncio as tocou, em mais de dez escalas de persuasão.',
  'The pictures show what each job was about. They are not data or results from the jobs.':
    'As imagens mostram de que tratava cada trabalho. Não são dados nem resultados desses trabalhos.',
  'Six problems, and what I built to solve them. Pick one and try it.':
    'Seis problemas e o que construí para os resolver. Escolha um e experimente.',
  'The problem': 'O problema',
  'The answer is in the database, but only people who know SQL can get it out.':
    'A resposta está na base de dados, mas só quem sabe SQL a consegue obter.',
  'What I built': 'O que construí',
  'You ask in plain English. It writes the SQL for a bank database with a million rows, checks it, and shows it to you.':
    'Basta perguntar em inglês simples. Ele escreve o SQL para uma base de dados bancária com um milhão de linhas, verifica-o e mostra-o.',
  'The result': 'O resultado',
  '56 of 65': '56 de 65',
  'test questions right. Simple rules got 24.': 'perguntas de teste certas. As regras simples acertaram em 24.',
  'Pick a question and watch the answer being built.': 'Escolha uma pergunta e veja a resposta a ser construída.',
  'A script crashes, and somebody has to stop and find out why.':
    'Um script falha e alguém tem de parar para descobrir porquê.',
  'An agent that reads the crash, remembers every fix that worked, and writes a new one when it has to.':
    'Um agente que lê o erro, lembra-se de cada solução que funcionou e escreve uma nova quando é preciso.',
  '0 LLM calls': '0 chamadas ao LLM',
  'for a bug it has fixed before. LLM means large language model. Shown on one example script, and nothing changes until you approve it.':
    'para um erro que já corrigiu antes. LLM significa large language model, ou seja, grande modelo de linguagem. Demonstrado num script de exemplo, e nada muda até aprovar.',
  'Watch it find the bug, then press Approve fix.': 'Veja-o a encontrar o erro e carregue em «Aprovar».',
  'This dance classifier had mostly learned the tempo':
    'Este classificador de danças tinha aprendido sobretudo o andamento',
  'KTH group project': 'Projeto de grupo no KTH',
  'A model names ballroom dances from audio. Does it know the dance, or only the speed?':
    'Um modelo identifica danças de salão a partir do áudio. Conhece a dança ou só a velocidade?',
  'What we built': 'O que construímos',
  'A test that plays the same music a little faster or slower, at the same pitch.':
    'Um teste que toca a mesma música um pouco mais depressa ou mais devagar, no mesmo tom.',
  '82% to 18%': 'De 82% para 18%',
  'is how far the score falls when the music plays 10% faster.':
    'é a queda da pontuação quando a música toca 10% mais depressa.',
  'Drag the tempo and watch the red number.': 'Arraste o andamento e observe o número vermelho.',
  'Car paths that stay on the road': 'Trajetórias de carros que não saem da estrada',
  'A model that guesses where cars go next often drives them off the road.':
    'Um modelo que prevê para onde vão os carros leva-os muitas vezes para fora da estrada.',
  'A generative model that is steered by simple limits while it is guessing: where the road is, and what a car can do.':
    'Um modelo generativo guiado, enquanto faz a previsão, por limites simples: onde está a estrada e o que um carro consegue fazer.',
  'of the paths respect the limits of road, speed and acceleration. Without them it was 72%.':
    'das trajetórias respeitam os limites de estrada, velocidade e aceleração. Sem eles, eram 72%.',
  'Switch the rules on and watch the red paths disappear.':
    'Ligue as regras e veja as trajetórias vermelhas desaparecer.',
  'A CT scan has hundreds of slices, and a small tumour is easy to miss.':
    'Uma TC tem centenas de cortes, e um tumor pequeno passa facilmente despercebido.',
  'A desktop tool that marks the tumour in a slice and gives a rough size.':
    'Uma ferramenta de secretária que marca o tumor num corte e dá um tamanho aproximado.',
  'detection score on test slices. Some test patients may also be in the training data. The project became my first-author paper at IEEE SENNET 2025.':
    'pontuação de deteção em cortes de teste. Alguns doentes do teste podem também estar nos dados de treino. O projeto deu origem ao meu artigo como primeiro autor na IEEE SENNET 2025.',
  'Built on 6,789 annotated slices. The size is rough, not a medical measurement.':
    'Criado com 6789 cortes anotados. O tamanho é aproximado, não é uma medição médica.',
  'Where would you look for the tumour? Click on the scan.': 'Onde procuraria o tumor? Clique na TC.',
  'You first, then the model.': 'Primeiro é a sua vez, depois a do modelo.',
  Type: 'Tipo',
  'How sure it is': 'Grau de certeza',
  'Real scans from a public collection, with the answers of the hybrid version. It may have seen some of them in training. Not a medical tool.':
    'TC reais de uma coleção pública, com as respostas da versão híbrida. Pode ter visto algumas delas no treino. Não é uma ferramenta médica.',
  'Team project at VIT': 'Projeto em equipa no VIT',
  'When somebody gets hurt alone on a dangerous site, help can come too late.':
    'Quando alguém se magoa sozinho num local perigoso, a ajuda pode chegar tarde demais.',
  'A wearable that sends gas, location and pulse readings, and the design of a device that notices a fall and reacts.':
    'Um wearable que envia leituras de gás, localização e pulsação, e o design de um dispositivo que deteta uma queda e reage.',
  '1 patent filed': '1 patente requerida',
  'and one design patent registered, with teams at VIT.': 'e um design registado, com equipas no VIT.',
  'Switch between the two devices.': 'Alterne entre os dois dispositivos.',
  'A simple drawing of the idea. More about both devices is under Research.':
    'Um desenho simples da ideia. Há mais sobre os dois dispositivos na secção Investigação.',
  'Next project:': 'Próximo projeto:',
  'Pick a skill to see where I used it. Each small mark is one place.':
    'Escolha uma competência para ver onde a usei. Cada pequena marca é um local.',
  'Human approval': 'Aprovação humana',
  'Vector search': 'Pesquisa vetorial',
  Evaluation: 'Avaliação',
  'State-space models': 'Modelos de espaço de estados',
  Diffusion: 'Difusão',
  'Embedded systems': 'Sistemas embebidos',
  'Signal processing': 'Processamento de sinal',
  'Used here': 'Usada aqui',
  English: 'Inglês',
  Native: 'Língua materna',
  Swedish: 'Sueco',
  'Beginner, learning now': 'Iniciação, a aprender',
  citations: 'citações',
  'Co-author': 'Coautor',
  'First author': 'Primeiro autor',
  'Design patent registered': 'Design registado',
  'Fall protection device': 'Dispositivo antiqueda',
  'A box under every balcony. A camera notices a falling person, and a box further down shoots out a strong net. I worked on the model that sees the fall.':
    'Uma caixa por baixo de cada varanda. Uma câmara deteta uma pessoa a cair e uma caixa mais abaixo lança uma rede resistente. Trabalhei no modelo que vê a queda.',
  'Design number': 'Número do design',
  Registered: 'Registado em',
  '28 October 2024': '28 de outubro de 2024',
  Office: 'Entidade',
  'The Patent Office, India': 'Instituto de Patentes, Índia',
  'See the certificate': 'Ver o certificado',
  'Patent filed': 'Patente requerida',
  'Safety helmet and wearable': 'Capacete de segurança e wearable',
  'Measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'Mede gás, localização e pulsação em locais de trabalho perigosos e envia as leituras por rádio de longo alcance.',
  'Hiring for machine learning or agentic systems in 2027? Write to me.':
    'Procura alguém para machine learning ou sistemas agênticos em 2027? Escreva-me.',
  'Machine learning, agentic systems, applied research: tell me about the role. I usually reply within a day.':
    'Machine learning, sistemas agênticos, investigação aplicada: fale-me da função. Costumo responder no prazo de um dia.',
  'The model reads the scan.': 'O modelo lê a TC.',
  'The model marks another area.': 'O modelo marca outra zona.',
  'Small cell carcinoma': 'Carcinoma de pequenas células',
  'Large cell carcinoma': 'Carcinoma de grandes células',
  'Squamous cell carcinoma': 'Carcinoma epidermoide',
  'Yes, please! Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027. You can write to him here.':
    'Sim, por favor! O Harshit procura um emprego a tempo inteiro em machine learning ou sistemas agênticos a partir do verão de 2027. Pode escrever-lhe aqui.',
  'Harshit is looking for a full-time role in machine learning or agentic systems from summer 2027, in Stockholm or anywhere in Europe.':
    'O Harshit procura um emprego a tempo inteiro em machine learning ou sistemas agênticos a partir do verão de 2027, em Estocolmo ou em qualquer lugar da Europa.',
  'Harshit is a research intern at Karolinska Institutet in Stockholm. Until December 2026 he was also a part-time AI engineer at Massive Dynamic Sweden.':
    'O Harshit é estagiário de investigação no Karolinska Institutet, em Estocolmo. Até dezembro de 2026, foi também engenheiro de IA a tempo parcial na Massive Dynamic Sweden.',
  'Harshit finishes his master’s in June 2027. He has been a research intern at Karolinska since June 2026, was a part-time AI engineer from July to December 2026, and did three short internships before that.':
    'O Harshit termina o mestrado em junho de 2027. É estagiário de investigação no Karolinska desde junho de 2026, foi engenheiro de IA a tempo parcial de julho a dezembro de 2026 e, antes disso, fez três estágios curtos.',
  'What kind of job is he looking for?': 'Que tipo de emprego é que ele procura?',
  'At Massive Dynamic Sweden, Harshit and a small team built the AI for two real cybersecurity products. Ask him how far each one got.':
    'Na Massive Dynamic Sweden, o Harshit e uma pequena equipa construíram a IA de dois produtos reais de cibersegurança. Pergunte-lhe até onde chegou cada um.',
  'LungMate finds lung tumours in CT scans. Click where you would look, then see what the model marks.':
    'O LungMate deteta tumores do pulmão em TC. Clique onde procuraria e veja o que o modelo marca.',
  'These are his jobs and internships. A green light means that he still works there, a red one means completed.':
    'Estes são os empregos e estágios dele. Uma luz verde significa que ainda lá trabalha, uma vermelha que já terminou.',
  'Every line goes from a skill to the place where Harshit used it. Pick one and see.':
    'Cada linha vai de uma competência ao local onde o Harshit a usou. Escolha uma e veja.',
  'The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'O dispositivo antiqueda é um design registado no instituto de patentes da Índia. As câmaras detetam uma pessoa a cair e é lançada uma rede. O Harshit trabalhou no modelo que vê a queda.',
  'Harshit registered one design and filed one patent. The fall protection device is a design registered at The Patent Office, India. Cameras notice a falling person, and a net shoots out. Harshit worked on the model that sees the fall.':
    'Harshit registou um design e apresentou um pedido de patente. O dispositivo antiqueda é um design registado no instituto de patentes da Índia. As câmaras detetam uma pessoa a cair e é lançada uma rede. O Harshit trabalhou no modelo que vê a queda.',
  'For agents, Harshit uses LangGraph, tool calling, RAG with hybrid search, text-to-SQL, guardrails and evaluation.':
    'Para agentes, o Harshit usa LangGraph, tool calling, RAG com pesquisa híbrida, text-to-SQL, guardrails e avaliação.',
  'For machine learning, Harshit uses PyTorch, flow matching, state-space models, diffusion, transformers, computer vision, Grad-CAM and SHAP.':
    'Para machine learning, o Harshit usa PyTorch, flow matching, modelos de espaço de estados, difusão, transformers, visão por computador, Grad-CAM e SHAP.',
  'For engineering, Harshit uses Python, SQL, FastAPI, PostgreSQL, Docker, MLflow and MATLAB.':
    'Para engenharia, o Harshit usa Python, SQL, FastAPI, PostgreSQL, Docker, MLflow e MATLAB.',
  'Harshit trains models, builds agents, and measures where they go wrong.':
    'O Harshit treina modelos, constrói agentes e mede onde falham.',
  "Harshit is finishing his master's in machine learning at KTH in Stockholm. At Karolinska Institutet he trains generative models that imitate the tiny movements our eyes make, because real recordings are rare.":
    'O Harshit está a terminar o mestrado em Machine Learning no KTH, em Estocolmo. No Karolinska Institutet, treina modelos generativos que imitam os minúsculos movimentos que os nossos olhos fazem, porque as gravações reais são raras.',
  'In 2026 Harshit also built AI agents at Massive Dynamic Sweden that draft and review security policies, and a person approves every change. In his own projects, an agent repairs code, and another system answers questions from a database with a million rows.':
    'Em 2026, o Harshit também construiu na Massive Dynamic Sweden agentes de IA que redigem e reveem políticas de segurança, e uma pessoa aprova cada alteração. Nos seus próprios projetos, um agente repara código e outro sistema responde a perguntas a partir de uma base de dados com um milhão de linhas.',
  "Before that, Harshit worked on cancer imaging at Tata Memorial Hospital, and on antennas and radar at India's space and defence research agencies. There he worked with tissue slides and antenna simulations.":
    'Antes disso, o Harshit trabalhou em imagiologia oncológica no Tata Memorial Hospital, e em antenas e radar nas agências de investigação espacial e de defesa da Índia. Aí trabalhou com lâminas de tecido e simulações de antenas.',
  'Harshit has 16 papers and book chapters, and is first author on eight. They have been cited 190 times.':
    'O Harshit tem 16 artigos e capítulos de livros, e é o primeiro autor em oito. Foram citados 190 vezes.',
  'Harshit has had seven roles in research, industry and a student rocket team, in Sweden and India.':
    'O Harshit teve sete funções em investigação, na indústria e numa equipa estudantil de foguetes, na Suécia e na Índia.',
  'The safety helmet and wearable is a filed patent. It measures gas, location and pulse at dangerous workplaces, and sends the readings over long-range radio.':
    'O capacete de segurança com wearable tem uma patente requerida. Mede gás, localização e pulsação em locais de trabalho perigosos e envia as leituras por rádio de longo alcance.',
  '43,808.94': '43 808,94',
  'You and the model agree.': 'A sua resposta e a do modelo coincidem.',
  'The model marks this area.': 'O modelo marca esta zona.',
  Gas: 'Gás',
  Location: 'Localização',
  Pulse: 'Pulsação',
  'The camera on the 4th floor sees somebody fall.': 'A câmara do piso 4 vê alguém cair.',
  'A signal runs down to the 2nd floor.': 'Um sinal desce até ao piso 2.',
  'There, the box pushes out two collapsible poles and opens a net.':
    'Aí, a caixa estende duas barras telescópicas e abre uma rede.',
  'The net catches the person.': 'A rede apanha a pessoa.',
  'They answer questions from your data, draft documents and repair code. Nothing changes until a person approves.':
    'Respondem a perguntas a partir dos seus dados, redigem documentos e reparam código. Nada muda até que uma pessoa aprove.',
  'His agents answer questions from data, draft documents and repair code. Nothing changes until a person approves.':
    'Os agentes dele respondem a perguntas a partir de dados, redigem documentos e reparam código. Nada muda até que uma pessoa aprove.',
  'This is the view of the camera in the box. The model looks at every picture, ignores the bird, finds the person and decides that it is a fall. Then the net opens. Harshit worked on this model.':
    'Isto é o que a câmara da caixa vê. O modelo analisa cada imagem, ignora o pássaro, encontra a pessoa e decide que é uma queda. Depois, a rede abre-se. O Harshit trabalhou neste modelo.',
  'What the camera sees': 'O que a câmara vê',
  'Look at the whole picture once': 'Ver a imagem inteira uma só vez',
  'Find the person, ignore the bird': 'Encontrar a pessoa, ignorar o pássaro',
  'It is a fall: open the net': 'É uma queda: abrir a rede',
  'A simulation. The design uses a YOLO model.': 'Uma simulação. O projeto usa um modelo YOLO.',
  'Finding this weak spot was the goal.': 'O objetivo era precisamente encontrar este ponto fraco.',
  '5,000+': '5.000+',
  0.82: '0,82',
  '99.9%': '99,9%',
  Citations: 'Citações',
  'Papers and chapters': 'Artigos e capítulos',
  'h-index': 'Índice h',
  'i10-index': 'Índice i10',
  'Every dot is one citation: another paper that refers to my work.':
    'Cada ponto é uma citação: outro artigo que remete para o meu trabalho.',
  'Every circle is a paper or a book chapter. The bigger it is, the more it is cited.':
    'Cada círculo é um artigo ou um capítulo de livro. Quanto maior, mais citado.',
  'I am the first author of these eight.': 'Sou o primeiro autor destes oito.',
  'Six papers have at least six citations each. That makes an h-index of 6.':
    'Seis artigos têm pelo menos seis citações cada um. Isso dá um índice h de 6.',
  'Five papers have at least ten citations each. That makes an i10-index of 5.':
    'Cinco artigos têm pelo menos dez citações cada um. Isso dá um índice i10 de 5.',
  'By topic': 'Por tema',
  'By year': 'Por ano',
  'Medical imaging': 'Imagiologia médica',
  'Internet of Things': 'Internet das Coisas',
  'Materials and electronics': 'Materiais e eletrónica',
  'Book chapter': 'Capítulo de livro',
  Preprint: 'Preprint',
  'Show all 17': 'Ver os 17',
  'Show fewer': 'Ver menos',
  'Every dot is one citation. Harshit’s h-index is 6: six papers have at least six citations each. His i10-index is 5.':
    'Cada ponto é uma citação. O índice h de Harshit é 6: seis artigos têm pelo menos seis citações cada um. O seu índice i10 é 5.',
  'Done. The page speaks your language now.': 'Pronto. A página já fala a sua língua.',
  'Harshit has studied at KTH since August 2025. Before that, he studied at VIT in India, from 2021 to 2025.':
    'Harshit estuda no KTH desde agosto de 2025. Antes disso, estudou no VIT, na Índia, de 2021 a 2025.',
};

export const drawnWords = {
  question: 'Perguntas',
  plan: 'Plano',
  search: 'Pesquisa',
  code: 'Código',
  data: 'Dados',
  model: 'Modelo',
  check: 'Verificar',
  answer: 'Respostas',
  board: 'Resultado simulado',
  retry: 'Nova tentativa',
};

export const phrases = {
  show: ['mostre-me', 'mostra-me', 'leve-me a', 'mostrar', 'ir para', 'vá para', 'abrir', 'abra'],
  stop: ['pare', 'parar', 'chega'],
};
