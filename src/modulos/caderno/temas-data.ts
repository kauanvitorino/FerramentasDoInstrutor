// Temas complementares ao MSA do instrutor, para montar aulas além
// das 16 fases (reaproveitados do módulo Instrutor que nasceu no Provas
// MSA e virou aplicação própria, sem questões: foco em preparar aula). Referência temática e de nível: materiais públicos
// da UFMS (matriz do curso de Música, repositório, conteúdo programático da
// prova de habilidades musicais UFMS/FAPEC). Nenhum texto copiado:
// resumos em palavras próprias. Terminação não tem fonte UFMS
// localizada — é ancorada no Guia Musical e na regra do instrutor, com
// exemplos calculados da base dos 486 hinos (sem letras).

export type TemaInstrutor = {
  id: string;
  item: string;
  titulo: string;
  destaque?: boolean;
  objetivo: string;
  explicacao: string[];
  exemplos: string[];
  armadilhas: string[];
  roteiro: { etapa: string; tempo: string; conducao: string }[];
  exercicios: string[];
  fonteNome: string;
  fonteUrl: string;
};

export const FONTES_UFMS: { nome: string; url: string; uso: string }[] = [
  {
    nome: "Matriz do curso de Música da UFMS",
    url: "https://ensino.ufms.br/cursos/grade/2906",
    uso: "Referência de nível e de disciplinas (Teoria, Percepção I–IV, Análise I–III, Regência Coral).",
  },
  {
    nome: "Conteúdo programático da prova de habilidades musicais (UFMS/FAPEC)",
    url: "https://fundacaofapec.org.br/uploads/edital/53269/38.pdf",
    uso: "Referência temática: cadências, estruturação melódica e rítmica, sinais de expressão, síncope, contratempo e anacruse.",
  },
  {
    nome: "TCC UFMS — Técnicas de desenvolvimento motívico na música tonal",
    url: "https://repositorio.ufms.br/server/api/core/bitstreams/2a3f005b-62a4-4ac4-96ae-18d482042f97/content",
    uso: "Referência temática de fraseologia: motivo, repetição, sequência, fragmentação e frase pergunta/resposta.",
  },
  {
    nome: "TCC UFMS — Aprendizados em Percepção Musical (Licenciatura em Música)",
    url: "https://repositorio.ufms.br/jspui/retrieve/2b49d53c-e9c3-45f0-b0e6-3a9e84cfae9e/2529.pdf",
    uso: "Referência de ementas e materiais de percepção musical.",
  },
  {
    nome: "Sequência didática UFMS — regência e canto coral",
    url: "https://repositorio.ufms.br/server/api/core/bitstreams/c1ccea4c-1130-4eb8-957c-29772f69e893/content",
    uso: "Referência temática de condução: postura, respiração, articulação e expressão corporal.",
  },
  {
    nome: "Percursos na formação em arte (Ed. UFMS) — regência coral infantojuvenil",
    url: "https://repositorio.ufms.br/bitstream/123456789/5115/1/PERCURSOS_NA_FORMA%c3%87%c3%83O_EM_ARTE.digital.pdf",
    uso: "Referência temática de regência e trabalho com grupo.",
  },
  {
    nome: "Matriz curricular discutida em periódico da UFMS",
    url: "https://periodicos.ufms.br/index.php/intm/article/download/5078/3770/",
    uso: "Referência de organização curricular do curso de Música.",
  },
];

export const TEMAS_INSTRUTOR: TemaInstrutor[] = [
  {
    id: "terminacao",
    item: "I.1",
    titulo: "Terminação masculina e feminina",
    destaque: true,
    objetivo:
      "O aluno classifica a terminação de qualquer frase pelo ponto de ataque da última nota e executa o decrescendo do jeito certo para cada tipo.",
    explicacao: [
      "A terminação olha para onde a última nota da frase é atacada. Masculina é só quando essa nota é atacada no primeiro tempo do compasso. Qualquer outro ataque — tempo 2, tempo 3, contratempo, ou nota ligada por cima da barra sem ataque no tempo 1 — é terminação feminina.",
      "Não decide a terminação: a altura da nota final (pode ser a tônica e mesmo assim ser feminina), a duração dela, nem o fato de ela atravessar a barra ligada depois de atacada no tempo 1 (aí continua masculina, porque o ataque foi no tempo 1).",
      "Na execução, a masculina recebe o decrescendo a partir do primeiro tempo: chega com presença no tempo forte e afrouxa dali em diante. Na feminina, o decrescendo já vem em curso antes da nota final, e ela chega sem acento, como pouso e não como golpe.",
      "É um ponto que o MSA não trata, mas que aparece em toda frase cantada ou tocada: quem rege precisa mostrar no gesto onde a frase pousa, e quem toca precisa não acentuar o pouso feminino.",
    ],
    exemplos: [
      "Hino nº 1: as 5 frases terminam com a nota final atacada no tempo 3 do compasso (4/4) — terminação feminina nas 5.",
      "Hino nº 2: as 4 frases atacam a nota final no tempo 1 — terminação masculina nas 4. Compare o gesto e o decrescendo com o hino nº 1.",
      "Hino nº 3: frases femininas (nota final atacada no tempo 3), mesmo com caráter solene — caráter não muda a classificação.",
      "Hino nº 469, frase 2: nota final atacada no tempo 1 e ligada para além da frase — masculina, porque o que conta é o ataque.",
    ],
    armadilhas: [
      "Chamar de masculina porque a nota final é a tônica ou porque é longa: o critério é só o ponto de ataque.",
      "Nota ligada por cima da barra sem ataque no tempo 1: parece que 'caiu no tempo forte', mas sem ataque é feminina.",
      "Acentuar a nota final feminina como se fosse tempo forte, quebrando o decrescendo que já vinha.",
      "Confundir terminação (fim da frase) com ritmo inicial (começo da frase): são pontas opostas da mesma frase.",
    ],
    roteiro: [
      { etapa: "Abertura", tempo: "5 min", conducao: "Cante ou toque o fim de duas frases contrastantes (hino nº 2 e hino nº 1) e pergunte onde a turma sente o 'pouso' de cada uma." },
      { etapa: "Regra", tempo: "10 min", conducao: "Apresente o critério único: ataque no tempo 1 = masculina; qualquer outro ataque = feminina. Mostre a armadilha da nota ligada sem ataque." },
      { etapa: "Leitura guiada", tempo: "15 min", conducao: "Na base dos hinos, classifique frase a frase os hinos nº 1, 2 e 3 marcando o compasso e o tempo do ataque final." },
      { etapa: "Execução", tempo: "15 min", conducao: "Pratique o decrescendo de cada tipo: masculina afrouxando a partir do tempo 1; feminina já afrouxando antes, sem acento no pouso." },
      { etapa: "Fechamento", tempo: "10 min", conducao: "Classifique ao vivo as frases de um hino sorteado da base e deixe a tarefa de casa dos exercícios sugeridos." },
    ],
    exercicios: [
      "Classifique as terminações de 5 hinos sorteados da base, frase a frase, marcando compasso e tempo do ataque final.",
      "Cante duas frases contrastantes (uma masculina, uma feminina) executando o decrescendo de cada tipo.",
      "Ache na base uma frase com nota ligada por cima da barra sem ataque no tempo 1 e explique por que é feminina.",
    ],
    fonteNome: "Guia Musical e regra do instrutor · base dos 486 hinos (sem fonte UFMS localizada para este tema)",
    fonteUrl: "",
  },
  {
    id: "fraseologia",
    item: "I.2",
    titulo: "Fraseologia: motivo, semifrase, frase e período",
    objetivo:
      "O aluno enxerga a arquitetura da melodia — motivo, semifrase, frase e período — e reconhece antecedente e consequente como pergunta e resposta.",
    explicacao: [
      "O motivo é a menor ideia musical com identidade própria, reconhecível quando volta. Repetido, sequenciado (deslocado de altura), fragmentado, aumentado, diminuído, invertido ou retrogradado, ele gera material novo sem perder o parentesco.",
      "A semifrase é um trecho curto que pede continuação; duas semifrases costumam formar uma frase, e duas frases — antecedente (pergunta, sensação suspensiva) e consequente (resposta, sensação conclusiva) — formam um período.",
      "Nos hinos, as vírgulas de respiração ajudam a enxergar as fronteiras: vírgula maior tende a fechar frase, vírgula menor marca respiro interno. Mas quem decide a fronteira é o sentido melódico e harmônico, não só a vírgula.",
    ],
    exemplos: [
      "Hino nº 2: 4 frases regulares atacando o tempo 1 no fim — bom para marcar semifrases e o par pergunta/resposta.",
      "Hino nº 1: 5 frases curtas femininas — bom para mostrar frase que pousa sem acento e pede a seguinte.",
      "Compare um hino de frases regulares com um de frases desiguais e pergunte onde a 'pergunta' fica sem resposta até o consequente.",
    ],
    armadilhas: [
      "Chamar qualquer trecho curto de motivo: motivo precisa de identidade reconhecível ao voltar.",
      "Confundir semifrase com frase: a semifrase sozinha não fecha o sentido.",
      "Achar que antecedente é sempre a primeira metade em compassos iguais: o que define é a função suspensiva/conclusiva.",
    ],
    roteiro: [
      { etapa: "Abertura", tempo: "5 min", conducao: "Toque uma frase de hino e pare no antecedente; pergunte se a turma sente que 'acabou'." },
      { etapa: "Conceitos", tempo: "15 min", conducao: "Motivo e suas transformações (repetição, sequência, fragmentação); depois semifrase, frase e período." },
      { etapa: "Análise guiada", tempo: "15 min", conducao: "Marque na partitura de um hino as fronteiras de semifrase/frase usando vírgulas e cadências como pistas." },
      { etapa: "Prática", tempo: "10 min", conducao: "Em duplas, um canta o antecedente e o outro responde com o consequente, trocando os papéis." },
      { etapa: "Fechamento", tempo: "10 min", conducao: "Recapitule a regra com a turma e deixe a tarefa de casa indicada nos exercícios sugeridos." },
    ],
    exercicios: [
      "Marque semifrases e frases de um hino conhecido usando vírgulas e cadências como pistas.",
      "Identifique o motivo inicial de um hino e onde ele volta repetido ou sequenciado.",
      "Em duplas: um canta o antecedente, o outro responde o consequente; depois troquem.",
    ],
    fonteNome: "Referência temática UFMS: TCC de desenvolvimento motívico (repositório UFMS) e matriz do curso de Música",
    fonteUrl: "https://repositorio.ufms.br/server/api/core/bitstreams/2a3f005b-62a4-4ac4-96ae-18d482042f97/content",
  },
  {
    id: "cadencias",
    item: "I.3",
    titulo: "Cadências e funções harmônicas",
    objetivo:
      "O aluno nomeia as cadências principais pelos graus envolvidos e diz se cada uma conclui ou suspende o discurso.",
    explicacao: [
      "Cadência é a fórmula harmônica que pontua o fim de uma frase ou semifrase. A perfeita (autêntica) vai da dominante à tônica, V–I, e conclui com força. A meia cadência (à dominante) para na dominante e suspende: é a pontuação típica do antecedente.",
      "A plagal, IV–I, conclui com suavidade, sem a tensão da dominante — é o 'amém' clássico. A cadência de engano (interrompida) promete V–I e desvia, em geral para o VI grau, adiando o fechamento.",
      "Ligar cadência e fraseologia: antecedente costuma fechar com cadência suspensiva, consequente com cadência conclusiva. Terminação masculina/feminina é outra camada: fala do ataque da nota final, não dos acordes.",
    ],
    exemplos: [
      "Toque V–I e IV–I na mesma tonalidade e peça à turma qual fecha com mais força e qual fecha com mais suavidade.",
      "Num hino conhecido da turma, localize o fim do antecedente e mostre a suspensão sobre a dominante.",
      "Mostre um desvio V–VI e pergunte por que a sensação é de 'ainda não acabou'.",
    ],
    armadilhas: [
      "Chamar de perfeita qualquer chegada na tônica: sem dominante antes, não é cadência perfeita.",
      "Confundir meia cadência com 'metade da frase': meia é parar na dominante, onde quer que aconteça.",
      "Misturar cadência (acordes) com terminação (ataque da nota final): uma frase pode ter cadência perfeita e terminação feminina.",
    ],
    roteiro: [
      { etapa: "Abertura", tempo: "5 min", conducao: "Toque duas pontuações (V–I e parada no V) e colha a sensação da turma: concluiu ou suspendeu?" },
      { etapa: "Conceitos", tempo: "15 min", conducao: "Perfeita, meia, plagal e engano, sempre pelos graus: V–I, …–V, IV–I, V–VI." },
      { etapa: "Escuta guiada", tempo: "15 min", conducao: "Ditados curtos de cadência ao piano/violão: a turma nomeia e diz conclusiva ou suspensiva." },
      { etapa: "Ligação com frase", tempo: "10 min", conducao: "Antecedente suspensivo × consequente conclusivo num hino da base." },
      { etapa: "Fechamento", tempo: "10 min", conducao: "Recapitule a regra com a turma e deixe a tarefa de casa indicada nos exercícios sugeridos." },
    ],
    exercicios: [
      "Ditados curtos ao instrumento: nomear a cadência e dizer se conclui ou suspende.",
      "Localizar num hino o fim do antecedente e do consequente e nomear as duas cadências.",
      "Tocar V–I, IV–I e V–VI na mesma tonalidade e descrever a sensação de cada uma.",
    ],
    fonteNome: "Referência temática UFMS/FAPEC: conteúdo programático de habilidades musicais (cadências perfeita, à dominante e plagal)",
    fonteUrl: "https://fundacaofapec.org.br/uploads/edital/53269/38.pdf",
  },
  {
    id: "ritmos-iniciais",
    item: "I.4",
    titulo: "Ritmos iniciais aprofundados",
    objetivo:
      "O aluno classifica o começo da frase — tético, anacrúsico ou acéfalo — e prepara a entrada e o gesto de acordo com cada tipo.",
    explicacao: [
      "Ritmo inicial descreve como a frase começa em relação ao tempo forte. Tético: começa no tempo forte. Anacrúsico: começa antes dele, com nota(s) de impulso que apontam para o tempo forte seguinte. Acéfalo: começa depois do tempo forte, que fica sem nota — a frase nasce 'sem cabeça'.",
      "O tipo muda a entrada: no anacrúsico, o gesto de preparo mostra o impulso e o grupo entra antes do tempo forte; no acéfalo, é preciso sustentar o tempo forte em silêncio sem apressar a entrada; no tético, preparo e ataque coincidem com o tempo forte.",
      "Ritmo inicial e terminação se completam: um olha a cabeça da frase, o outro o pouso. Frase anacrúsica frequentemente pousa no tempo forte seguinte ao seu ciclo, e é comum ver os dois fenômenos combinados nos hinos.",
    ],
    exemplos: [
      "Hino nº 1: ritmo inicial tético, frases femininas — começa no tempo forte e pousa fora dele.",
      "Hino nº 39: anacrúsico — a entrada é impulso para o tempo forte; mostre o preparo do gesto.",
      "Hinos nº 208 e 377: acéfalos — o tempo forte inicial fica sem nota do soprano; treine não antecipar a entrada.",
    ],
    armadilhas: [
      "Chamar de anacruse qualquer nota antes da barra: anacruse é função de impulso para o tempo forte, não só posição.",
      "No acéfalo, preencher o tempo forte vazio com entrada adiantada.",
      "Confundir ritmo inicial com fórmula de compasso: o mesmo 4/4 admite os três tipos.",
    ],
    roteiro: [
      { etapa: "Abertura", tempo: "5 min", conducao: "Cante o começo dos hinos nº 1, 39 e 208 e pergunte onde está o tempo forte em cada um." },
      { etapa: "Conceitos", tempo: "10 min", conducao: "Tético, anacrúsico e acéfalo com desenho no quadro em relação à barra de compasso." },
      { etapa: "Gesto e entrada", tempo: "15 min", conducao: "Pratique o preparo de cada tipo com a turma entrando junto, incluindo o silêncio do acéfalo." },
      { etapa: "Classificação", tempo: "15 min", conducao: "Sorteie hinos da base e classifique o ritmo inicial antes de cantar." },
      { etapa: "Fechamento", tempo: "10 min", conducao: "Recapitule a regra com a turma e deixe a tarefa de casa indicada nos exercícios sugeridos." },
    ],
    exercicios: [
      "Classificar o ritmo inicial de 8 hinos da base antes de cantar o começo de cada um.",
      "Praticar a entrada dos três tipos com gesto de preparo, incluindo o silêncio do acéfalo (hinos 208 e 377).",
      "Conferir o ajuste do último compasso num hino anacrúsico (ex.: hino 39) e num sem ajuste (ex.: hino 362).",
    ],
    fonteNome: "Referência temática UFMS/FAPEC (anacruse e estruturação rítmica) · exemplos da base dos 486 hinos",
    fonteUrl: "https://fundacaofapec.org.br/uploads/edital/53269/38.pdf",
  },
  {
    id: "acentuacao",
    item: "I.5",
    titulo: "Acentuação métrica, síncope e contratempo",
    objetivo:
      "O aluno distingue acento métrico, síncope e contratempo e marca os tempos fortes de compassos simples e compostos.",
    explicacao: [
      "Todo compasso tem uma hierarquia de tempos: o primeiro é o forte, os demais são fracos em graus diferentes (em 4/4, o tempo 3 é um forte secundário). Esse é o acento métrico: existe mesmo sem ninguém tocar mais alto.",
      "Síncope é o deslocamento do acento: nota atacada em tempo fraco e sustentada sobre o tempo forte, que fica sem ataque. Contratempo é o ataque no tempo fraco (ou na subdivisão fraca) sem sustentar sobre o forte — o forte pode vir em pausa ou com outra voz.",
      "Em compasso composto como 6/8, os tempos são dois, de semínima pontuada: fortes nas colcheias 1 e 4. Contar 6/8 como seis tempos iguais apaga a acentuação e bagunça o gesto.",
    ],
    exemplos: [
      "Marque os acentos de um trecho em 3/4 e de um em 6/8 lado a lado: um forte a cada três semínimas contra dois tempos compostos.",
      "Toque uma síncope simples (colcheia–semínima–colcheia em 2/4) e depois o mesmo ritmo sem ligar sobre o tempo forte, para ouvir a diferença para o contratempo.",
      "Num hino em 6/8 da base, bata palmas só nos tempos compostos enquanto a turma canta.",
    ],
    armadilhas: [
      "Achar que síncope é 'tocar fora do tempo': a síncope é precisa, só desloca o acento.",
      "Chamar todo ataque em tempo fraco de síncope: sem sustentação sobre o forte, é contratempo.",
      "Reger 6/8 em seis gestos iguais em andamento normal, perdendo os dois tempos reais.",
    ],
    roteiro: [
      { etapa: "Abertura", tempo: "5 min", conducao: "Palmas nos tempos fortes de 4/4, 3/4 e 6/8 com a turma marcando junto." },
      { etapa: "Conceitos", tempo: "15 min", conducao: "Hierarquia de tempos, síncope × contratempo com exemplos tocados e escritos." },
      { etapa: "Leitura", tempo: "15 min", conducao: "Solfejo rítmico de padrões sincopados, primeiro contando, depois sem contar." },
      { etapa: "Aplicação", tempo: "10 min", conducao: "Localize síncopes e contratempos num hino da base e marque os acentos." },
      { etapa: "Fechamento", tempo: "10 min", conducao: "Recapitule a regra com a turma e deixe a tarefa de casa indicada nos exercícios sugeridos." },
    ],
    exercicios: [
      "Bater palmas só nos tempos fortes de trechos em 4/4, 3/4 e 6/8 enquanto a turma canta.",
      "Solfejo rítmico de padrões sincopados, primeiro contando os tempos, depois sem contar.",
      "Localizar síncopes e contratempos num hino da base (ex.: síncopa do hino 261, contratempo do hino 303) sem acentuar a síncopa.",
    ],
    fonteNome: "Referência temática UFMS/FAPEC: síncope, contratempo e anacruse no conteúdo programático",
    fonteUrl: "https://fundacaofapec.org.br/uploads/edital/53269/38.pdf",
  },
  {
    id: "articulacao-expressao",
    item: "I.6",
    titulo: "Articulação, dinâmica, agógica e expressão",
    objetivo:
      "O aluno lê os sinais de expressão como instruções de execução — intensidade, andamento, articulação e caráter — e não como enfeite da partitura.",
    explicacao: [
      "Dinâmica é a intensidade (do pianíssimo ao fortíssimo) e suas gradações, crescendo e decrescendo. Agógica é o movimento do andamento: acelerar, retardar, suspender (fermata) sem perder a referência do pulso.",
      "Articulação é como a nota começa, se sustenta e termina em relação às vizinhas: legato ligado, staccato curto e destacado, acento pontual. A mesma frase muda de sentido conforme a articulação.",
      "A indicação de expressão/carater no início da peça (solene, majestoso, júbilo, veneração…) resume a intenção e orienta dinâmica, articulação e andamento juntos. Nos hinos, ela vem impressa junto da faixa de andamento e deve guiar as escolhas do grupo.",
    ],
    exemplos: [
      "Hino nº 2, 'Majestoso': presença e peso desde a entrada; compare com um hino de 'Veneração' e o decrescendo das terminações.",
      "Toque a mesma frase em legato e em staccato e peça à turma descrever a mudança de caráter.",
      "Mostre uma fermata na base: suspensão do pulso que precisa de gesto claro de retomada.",
    ],
    armadilhas: [
      "Tratar crescendo como 'acelerar': crescendo é intensidade, não andamento.",
      "Fermata sem preparo de retomada: o grupo não sabe quando volta.",
      "Ignorar a indicação de expressão e tocar tudo com a mesma dinâmica e articulação.",
    ],
    roteiro: [
      { etapa: "Abertura", tempo: "5 min", conducao: "Mesma frase em três dinâmicas; a turma descreve o que mudou além do volume." },
      { etapa: "Conceitos", tempo: "15 min", conducao: "Dinâmica, agógica, articulação e caráter, cada um com sinal e exemplo tocado." },
      { etapa: "Leitura de sinais", tempo: "15 min", conducao: "Num hino da base, levante todos os sinais de expressão e monte o plano de execução." },
      { etapa: "Prática", tempo: "10 min", conducao: "Execute o plano com o grupo, ajustando decrescendos de terminação." },
      { etapa: "Fechamento", tempo: "10 min", conducao: "Recapitule a regra com a turma e deixe a tarefa de casa indicada nos exercícios sugeridos." },
    ],
    exercicios: [
      "Levantar todos os sinais de expressão de um hino e montar o plano de execução do grupo.",
      "Tocar a mesma frase em legato, staccato e com acentos, descrevendo a mudança de caráter.",
      "Executar uma fermata com decrescendo, respiração e retomada no andamento anterior.",
    ],
    fonteNome: "Referência temática UFMS/FAPEC: sinais de expressão (dinâmica, andamento, agógica)",
    fonteUrl: "https://fundacaofapec.org.br/uploads/edital/53269/38.pdf",
  },
  {
    id: "conducao",
    item: "I.7",
    titulo: "Condução e regência básica",
    objetivo:
      "O aluno conduz entradas, cortes, fermatas e respirações com gesto claro: preparo, ictus e padrão conforme a fórmula de compasso.",
    explicacao: [
      "O gesto de regência tem três momentos: o preparo (que mostra andamento, dinâmica e respiração antes da entrada), o ictus (o ponto preciso do tempo, onde o gesto 'bate' e muda de direção) e o rebote (o caminho até o próximo tempo). Grupo nenhum entra bem sem preparo legível.",
      "O padrão do gesto segue a fórmula: 2 tempos desce-sobe, 3 tempos desenha o triângulo, 4 tempos cruza o corpo; 6/8 em andamento normal se rege em 2 tempos compostos. O tamanho do gesto comunica dinâmica; a firmeza do ictus comunica articulação.",
      "Corte, fermata e vírgulas de respiração precisam de gesto próprio: segurar a fermata sem perder o grupo, retomar com preparo, e mostrar a respiração nas vírgulas maiores sem quebrar o pulso nas menores. A terminação da frase também se mostra: decrescendo no gesto conforme masculina ou feminina.",
    ],
    exemplos: [
      "Entrada anacrúsica do hino nº 39: preparo curto de impulso, sem gesto de tempo forte antes da hora.",
      "Fermata num hino da base: segure, respire com o grupo e retome com preparo claro.",
      "Compare reger um 6/8 em 2 e em 6 gestos: em andamento normal, o de 2 mantém o balanço do compasso composto.",
    ],
    armadilhas: [
      "Começar sem preparo, só 'contando': o grupo entra sem andamento nem respiração combinados.",
      "Ictus borrado: sem ponto claro, cada músico escolhe um tempo.",
      "Gesto grande em trecho piano e pequeno em forte: o tamanho do gesto é a dinâmica que o grupo lê.",
      "Cortar a frase feminina com gesto de acento no pouso.",
    ],
    roteiro: [
      { etapa: "Abertura", tempo: "5 min", conducao: "Entre sem preparo uma vez e com preparo outra; a turma sente a diferença." },
      { etapa: "Conceitos", tempo: "15 min", conducao: "Preparo, ictus, rebote e padrões de 2, 3, 4 e 6/8 em 2, praticando no ar." },
      { etapa: "Entradas e cortes", tempo: "15 min", conducao: "Entradas téticas e anacrúsicas, corte final e fermata com retomada, em rodízio de regentes." },
      { etapa: "Frase e gesto", tempo: "10 min", conducao: "Mostre no gesto o decrescendo da terminação masculina e o pouso sem acento da feminina." },
      { etapa: "Fechamento", tempo: "10 min", conducao: "Recapitule a regra com a turma e deixe a tarefa de casa indicada nos exercícios sugeridos." },
    ],
    exercicios: [
      "Rodízio de regentes: entradas téticas e anacrúsicas com preparo legível.",
      "Segurar uma fermata e retomar com preparo, sem perder o grupo.",
      "Mostrar no gesto o decrescendo da terminação masculina e o pouso sem acento da feminina.",
    ],
    fonteNome: "Referência temática UFMS: matriz do curso de Música (Regência Coral) e sequência didática de regência/canto coral",
    fonteUrl: "https://ensino.ufms.br/cursos/grade/2906",
  },
];
