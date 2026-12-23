// Guia didático dos 61 itens do MSA (Método Simplificado de Aprendizagem
// Musical), em palavras próprias a partir do texto estruturado do método
// (~/workspace/cronograma-gem/msa-estruturado/): objetivo, o que ensinar,
// como ensinar com tempos, armadilhas comuns, exercícios do próprio MSA
// (número e página impressa, do catálogo) e prática sugerida. Sem letras
// de hinos; exemplos de hinos são só número e dados musicais da base.
// Os tempos são ponto de partida editável ao montar a aula.
import type { VisualSpec } from "./visual-spec";

export type EtapaRoteiro = [etapa: string, minutos: number, conducao: string];

export type ItemMSA = {
  item: string;
  periodo: number;
  fase: number;
  titulo: string;
  pagina: number; // página impressa do MSA
  objetivo: string;
  ensinar: string[];
  roteiro: EtapaRoteiro[];
  armadilhas: string[];
  exerciciosMSA?: string;
  pratica: string[];
  exemplos?: string[];
  pools?: string[]; // chaves de exemplos calculados da base (exemplos.ts)
  visuais?: { spec: VisualSpec; legenda: string }[];
};

export const PERIODOS: { numero: number; fases: number[] }[] = [
  { numero: 1, fases: [1, 2, 3] },
  { numero: 2, fases: [4, 5] },
  { numero: 3, fases: [6, 7, 8, 9] },
  { numero: 4, fases: [10, 11, 12, 13, 14, 15, 16] },
];

export const ITENS_MSA: ItemMSA[] = [
  // ---------- 1º período · Fase 1 ----------
  {
    item: "1.1", periodo: 1, fase: 1, titulo: "Música e som", pagina: 9,
    objetivo: "O aluno entende o que é música no nosso contexto e de onde vem o som que ele vai produzir na orquestra.",
    ensinar: [
      "Música, no contexto sacro, é a arte de expressar sentimentos por meio de sons coordenados, produzidos por voz ou instrumento.",
      "Som é tudo o que ouvimos: nasce da vibração que se propaga pelo ar até o ouvido. Sem vibração, não há som.",
      "Apresente as famílias da orquestra (teclados, cordas, madeiras e metais) e onde o instrumento do aluno se encaixa; o MOO lista os instrumentos e permite ouvir cada um.",
    ],
    roteiro: [
      ["Abertura", 5, "Pergunte o que a turma entende por música e por som; recolha as respostas sem corrigir ainda."],
      ["Conceitos", 10, "Defina música e som com as palavras do método e mostre a vibração na prática (corda, membrana, coluna de ar)."],
      ["A orquestra", 15, "Percorra as famílias de instrumentos; cada aluno localiza o seu e diz a que família pertence."],
      ["Escuta", 10, "Ouça com a turma o timbre de 3 ou 4 instrumentos de famílias diferentes (MOO Digital) e peça que descrevam cada som."],
      ["Fechamento", 5, "Recapitule: música é som coordenado com intenção; na próxima aula, os elementos que organizam esse som."],
    ],
    armadilhas: [
      "Tratar som e música como sinônimos: todo som não é música; a coordenação e a intenção fazem a diferença.",
      "Pular esta aula por parecer 'só conversa': é aqui que o candidato entende o propósito do estudo e se localiza na orquestra.",
    ],
    pratica: [
      "Cada aluno escreve, em duas linhas, por que quer aprender música e qual instrumento pretende tocar.",
      "Em casa: ouvir dois hinos prestando atenção em quais famílias de instrumentos aparecem.",
    ],
  },
  {
    item: "1.2", periodo: 1, fase: 1, titulo: "Elementos da música", pagina: 9,
    objetivo: "O aluno distingue melodia, harmonia e ritmo e reconhece os três num hino a quatro vozes.",
    ensinar: [
      "Melodia: sons sucessivos, um depois do outro. Cada voz do hino (soprano, contralto, tenor, baixo), sozinha, é uma melodia — inclusive o baixo, que deve ser entoado como linha melódica.",
      "Harmonia: sons diferentes soando ao mesmo tempo. Quando as vozes se juntam, cada uma passa a fazer parte da harmonia.",
      "Ritmo: a disposição dos sons no tempo, combinando sons curtos, longos e silêncios.",
      "O mesmo trecho muda de leitura conforme o foco: uma voz isolada é melodia; o conjunto é harmonia; a distribuição no tempo é ritmo.",
    ],
    roteiro: [
      ["Abertura", 5, "Cante uma frase conhecida só com a melodia e pergunte o que está faltando para 'encher' o som."],
      ["Conceitos", 15, "Melodia, harmonia e ritmo com exemplos cantados: uma voz, depois duas, depois marcando o ritmo com palmas."],
      ["Aplicação no hino", 15, "Abra um hino simples: cante o soprano (melodia), depois o baixo sozinho (também melodia), depois os dois juntos (harmonia)."],
      ["Ritmo", 10, "Bata palmas só no ritmo da frase, sem altura, para isolar o terceiro elemento."],
      ["Fechamento", 5, "Cada aluno diz um exemplo de cada elemento com as próprias palavras."],
    ],
    armadilhas: [
      "Achar que só o soprano é melodia e as outras vozes são 'acompanhamento': no hino, as quatro vozes são linhas melódicas.",
      "Confundir harmonia com 'tocar bonito junto': harmonia é simultaneidade de sons diferentes, agradável ou não.",
    ],
    pratica: [
      "Ouvir um hino e anotar em que momento percebe cada elemento.",
      "Cantar a voz do baixo de um hino conhecido como se fosse a melodia principal.",
    ],
  },
  {
    item: "1.3", periodo: 1, fase: 1, titulo: "Propriedades do som", pagina: 10,
    objetivo: "O aluno nomeia timbre, duração, altura e intensidade e percebe cada propriedade separadamente.",
    ensinar: [
      "Timbre: a 'cor' do som, o que distingue um violino de um trompete tocando a mesma nota com a mesma força.",
      "Duração: quanto tempo o som se sustenta — som curto ou som longo.",
      "Altura: grave, médio ou agudo, conforme a frequência da vibração; quanto maior a frequência, mais agudo.",
      "Intensidade: o volume, do som fraco ao som forte.",
      "As quatro propriedades variam de forma independente: dá para mudar a intensidade sem mudar a altura, e assim por diante.",
    ],
    roteiro: [
      ["Abertura", 5, "Produza o mesmo som mudando uma propriedade por vez e pergunte o que mudou."],
      ["As quatro propriedades", 15, "Timbre, duração, altura e intensidade, cada uma com demonstração e nome escrito no quadro."],
      ["Escuta guiada", 15, "Toque pares de sons e a turma diz qual propriedade mudou em cada par."],
      ["Ligação com a partitura", 10, "Mostre que a escrita musical registra altura e duração com precisão, e intensidade e timbre de forma mais geral."],
      ["Fechamento", 5, "Recapitulação relâmpago: você produz, a turma nomeia a propriedade."],
    ],
    armadilhas: [
      "Confundir altura com intensidade: 'mais alto' na fala do dia a dia costuma ser volume; em música, altura é grave/agudo.",
      "Achar que nota aguda é necessariamente forte, ou grave necessariamente fraca.",
    ],
    pratica: [
      "Listar sons do dia a dia classificando cada um pelas quatro propriedades.",
      "No instrumento ou na voz: mesma nota em três intensidades e três durações.",
    ],
  },
  {
    item: "1.4", periodo: 1, fase: 1, titulo: "Notas musicais", pagina: 11,
    objetivo: "O aluno sabe os nomes das sete notas, a ordem delas e que elas se repetem em ciclos.",
    ensinar: [
      "As notas musicais são os sinais que representam a altura do som na escrita.",
      "São sete nomes, do grave para o agudo: Dó, Ré, Mi, Fá, Sol, Lá, Si — e depois o ciclo recomeça, mais agudo.",
      "O mesmo nome aparece em várias alturas: há vários Dós, do grave ao agudo; a posição na pauta é que diz qual deles.",
      "Decorar a ordem nos dois sentidos (subindo e descendo) é base para tudo o que vem depois.",
    ],
    roteiro: [
      ["Abertura", 5, "Cante a sequência Dó a Si subindo e descendo com a turma, em coro."],
      ["Conceito", 10, "Sete nomes, ciclo que se repete; mostre no teclado ou no instrumento onde o ciclo recomeça."],
      ["Treino de ordem", 15, "Perguntas rápidas: 'o que vem depois do Fá?', 'antes do Dó, descendo?'; depois em duplas, um pergunta e o outro responde."],
      ["Aplicação", 10, "Localize as sete notas no instrumento de cada aluno ou no teclado do órgão."],
      ["Fechamento", 5, "A turma recita a ordem subindo e descendo sem olhar."],
    ],
    armadilhas: [
      "Só saber a ordem subindo: na leitura, o aluno precisa reconhecer a nota vizinha nos dois sentidos.",
      "Achar que depois do Si 'acabam' as notas: o ciclo recomeça uma oitava acima.",
    ],
    pratica: [
      "Escrever a sequência subindo e descendo dez vezes, sem consultar.",
      "Nomear as notas brancas do teclado a partir de qualquer tecla.",
    ],
  },
  {
    item: "1.5", periodo: 1, fase: 1, titulo: "Pentagrama (pauta musical)", pagina: 12,
    objetivo: "O aluno reconhece linhas, espaços e linhas suplementares, contando sempre de baixo para cima.",
    ensinar: [
      "O pentagrama é o conjunto de 5 linhas e 4 espaços onde as notas são escritas.",
      "Linhas e espaços são lidos e numerados de baixo para cima: 1ª linha embaixo, 5ª em cima.",
      "Nota acima ou abaixo da pauta usa linhas suplementares (e os espaços entre elas), contadas a partir do pentagrama; na prática, até umas 5.",
      "A posição da nota na pauta — linha ou espaço — é o que define a altura dela junto com a clave.",
    ],
    roteiro: [
      ["Abertura", 5, "Desenhe a pauta no quadro e pergunte quantas linhas e quantos espaços ela tem."],
      ["Conceito", 10, "Numere linhas e espaços de baixo para cima, com a turma contando junto; insista no sentido da contagem."],
      ["Linhas suplementares", 10, "Acrescente notas acima e abaixo, desenhando as linhas suplementares uma a uma; mostre um caso real (ex.: voz do baixo em hinário de instrumento grave)."],
      ["Prática no caderno", 15, "Cada aluno desenha a pauta, numera linhas e espaços e coloca notas nas posições que você ditar."],
      ["Fechamento", 5, "Confira um caderno de cada fileira e corrija o sentido da contagem se alguém numerou de cima para baixo."],
    ],
    armadilhas: [
      "Numerar as linhas de cima para baixo, como quem lê texto: na pauta, conta-se de baixo para cima.",
      "Confundir linha com espaço ao ditar posição: '3ª linha' e '3º espaço' são alturas diferentes.",
    ],
    pratica: [
      "Desenhar pautas e numerar linhas e espaços até sair sem pensar.",
      "Colocar notas em posições ditadas por um colega e conferir.",
    ],
    visuais: [{ spec: { kind: "compasso", clave: "sol", notas: [{ pos: 0, figura: "semibreve" }, { pos: 2, figura: "semibreve" }, { pos: 4, figura: "semibreve" }, { pos: 6, figura: "semibreve" }, { pos: 8, figura: "semibreve" }] }, legenda: "As cinco linhas do pentagrama, contadas de baixo para cima" }],
  },
  {
    item: "1.6", periodo: 1, fase: 1, titulo: "Claves", pagina: 13,
    objetivo: "O aluno sabe para que serve a clave e reconhece as três claves do hinário e a linha que cada uma fixa.",
    ensinar: [
      "A clave é o sinal que fixa o nome da nota escrita na sua linha de referência; a partir dela, nomeiam-se todas as outras.",
      "No hinário usam-se três posições: clave de Sol na 2ª linha (sons agudos), clave de Dó na 3ª linha (sons médios) e clave de Fá na 4ª linha (sons graves).",
      "A clave aparece no início de todos os pentagramas; sem ela, a posição da nota não diz o nome.",
      "Cada aluno deve dominar primeiro a clave do método do seu instrumento; as outras vêm depois.",
    ],
    roteiro: [
      ["Abertura", 5, "Mostre uma nota na pauta sem clave e pergunte o nome dela: a turma percebe que falta a referência."],
      ["As três claves", 15, "Sol na 2ª linha, Dó na 3ª, Fá na 4ª: desenhe cada uma, marque a linha de referência e nomeie as notas vizinhas."],
      ["Desenho guiado", 10, "A turma desenha as três claves no caderno, devagar, conferindo a linha que cada uma abraça."],
      ["Leitura inicial", 15, "Nomeie notas em cada clave, começando pela linha de referência e andando por graus conjuntos."],
      ["Fechamento", 5, "Cada aluno diz qual é a clave do seu instrumento e em que linha ela fica."],
    ],
    armadilhas: [
      "Desenhar a clave de Fá com os dois pontos abraçando a linha errada: os pontos ficam um acima e um abaixo da 4ª linha.",
      "Decorar nome de nota por posição sem entender a referência: quando muda a clave, o aluno trava.",
      "Querer aprender as três claves ao mesmo tempo antes de firmar a do próprio instrumento.",
    ],
    exerciciosMSA: "Exercícios 1 a 9 do MSA (págs. 14–16): desenhar claves, numerar linhas e espaços, nomear e desenhar notas.",
    pratica: [
      "Desenhar a clave do seu instrumento dez vezes, conferindo a linha de referência.",
      "Nomear, em voz alta, as notas das linhas e dos espaços na clave do instrumento.",
    ],
    visuais: [
      { spec: { kind: "clave", clave: "sol" }, legenda: "Clave de Sol — fixa o Sol na 2ª linha" },
      { spec: { kind: "clave", clave: "do" }, legenda: "Clave de Dó — fixa o Dó na 3ª linha" },
      { spec: { kind: "clave", clave: "fa" }, legenda: "Clave de Fá — fixa o Fá na 4ª linha, entre os dois pontos" },
      { spec: { kind: "endecagrama" }, legenda: "As três claves alinhadas no endecagrama (item 3.1): Sol nas 5 linhas superiores, Dó na linha do meio e Fá nas 5 inferiores" },
    ],
  },
  // ---------- 1º período · Fase 2 ----------
  {
    item: "2.1", periodo: 1, fase: 2, titulo: "Figuras musicais", pagina: 17,
    objetivo: "O aluno reconhece as figuras de som e de silêncio, seus números de equivalência e a proporção entre elas.",
    ensinar: [
      "Figura de som (nota) representa o som; figura de silêncio (pausa) representa o silêncio — cada duração tem as duas versões.",
      "No hinário usam-se semibreve, mínima, semínima, colcheia e semicolcheia (fusa e semifusa não aparecem).",
      "O número de equivalência diz quantas figuras daquela cabem numa semibreve: mínima 2, semínima 4, colcheia 8, semicolcheia 16.",
      "A proporção é sempre de metade: cada figura vale metade da anterior e o dobro da seguinte, em som ou em silêncio.",
      "Partes da nota: cabeça, haste (para cima à direita ou para baixo à esquerda) e bandeirola, sempre à direita da haste; bandeirolas vizinhas podem ser ligadas por traço.",
    ],
    roteiro: [
      ["Abertura", 5, "Sustente um som longo e um curto e pergunte como escrever a diferença de duração."],
      ["Tabela das figuras", 15, "Apresente som e pausa lado a lado, com número de equivalência e fração em relação à semibreve."],
      ["Proporções", 10, "Monte a escada: 1 semibreve = 2 mínimas = 4 semínimas = 8 colcheias; a turma completa as equivalências."],
      ["Desenho", 10, "Cabeça, haste e bandeirola: desenho guiado de cada figura e de cada pausa, cuidando do sentido da haste."],
      ["Caça no hinário", 10, "Em duplas, localizar figuras num hino e dizer o nome e o número de equivalência de cada uma."],
    ],
    armadilhas: [
      "Confundir pausa de semibreve (pendurada na linha) com pausa de mínima (apoiada sobre a linha): são desenhos espelhados.",
      "Achar que o número maior vale mais: é o contrário — quanto maior o número de equivalência, menor a duração.",
      "Desenhar bandeirola do lado errado da haste ou haste do lado errado da cabeça.",
    ],
    exerciciosMSA: "Exercícios 1 a 6 do MSA (págs. 19–20): identificar figuras em hinos, agrupar figuras e completar a tabela de equivalências.",
    pratica: [
      "Desenhar a tabela completa de figuras e pausas de memória.",
      "Contar quantas colcheias aparecem no soprano de um hino curto.",
    ],
    exemplos: [
      "O próprio MSA manda caçar figuras nos hinos 131 e 197 e contar as colcheias do soprano do hino 2: use como tarefa de casa.",
    ],
    visuais: [
      { spec: { kind: "figura", figura: "semibreve" }, legenda: "Semibreve — número de equivalência 1" },
      { spec: { kind: "figura", figura: "minima" }, legenda: "Mínima — número 2" },
      { spec: { kind: "figura", figura: "seminima" }, legenda: "Semínima — número 4" },
      { spec: { kind: "figura", figura: "colcheia" }, legenda: "Colcheia — número 8" },
      { spec: { kind: "pausa", figura: "semibreve" }, legenda: "Pausa de semibreve — pendurada na 4ª linha" },
      { spec: { kind: "pausa", figura: "minima" }, legenda: "Pausa de mínima — apoiada na 3ª linha" },
      { spec: { kind: "pausa", figura: "seminima" }, legenda: "Pausa de semínima" },
      { spec: { kind: "pausa", figura: "colcheia" }, legenda: "Pausa de colcheia" },
    ],
  },
  {
    item: "2.2", periodo: 1, fase: 2, titulo: "Compasso", pagina: 21,
    objetivo: "O aluno entende o compasso como a divisão da música em séries regulares de tempos.",
    ensinar: [
      "Compasso é a divisão de um trecho musical em séries regulares de tempos — pequenas seções que organizam a leitura.",
      "Dentro de cada compasso cabe uma quantidade definida de tempos, sempre a mesma enquanto a fórmula não muda.",
      "Numerar os compassos ajuda a localizar trechos no ensaio ('a partir do compasso 9').",
    ],
    roteiro: [
      ["Abertura", 5, "Bata uma pulsação regular e peça que a turma conte de 4 em 4, recomeçando: nasceram os compassos."],
      ["Conceito", 10, "Compasso como 'caixinha' de tempos iguais; mostre num hino onde um compasso termina e o outro começa."],
      ["Contagem", 15, "Conte os compassos de um hino conhecido, marcando o primeiro tempo de cada um com a mão."],
      ["Aplicação", 10, "Dite um número de compasso e a turma localiza o trecho na partitura."],
      ["Fechamento", 5, "Recapitule: compasso organiza o tempo em porções iguais; quem define o tamanho da porção é a fórmula, na próxima aula."],
    ],
    armadilhas: [
      "Confundir compasso com pentagrama/sistema: um sistema tem vários compassos.",
      "Achar que compasso é só a barra: o compasso é o trecho entre as barras.",
    ],
    pratica: [
      "Contar e numerar os compassos de dois hinos do hinário do instrumento.",
    ],
  },
  {
    item: "2.3", periodo: 1, fase: 2, titulo: "Barras de compasso simples, dupla e final", pagina: 21,
    objetivo: "O aluno distingue barra simples, dupla e final e sabe o que cada uma comunica.",
    ensinar: [
      "Barra simples: linha vertical que fecha um compasso e abre o seguinte.",
      "Barra dupla: duas linhas paralelas que marcam o fim de uma seção — no hinário, separa estrofe de 'Coro' ou de 'Final'.",
      "Atenção: às vezes a barra dupla também fecha o compasso; outras vezes só separa seções, no meio do compasso (o MSA cita os hinos 46 e 54).",
      "Barra final: linha fina seguida de linha grossa; encerra o hino ou a peça.",
      "As barras de repetição existem, mas só serão estudadas na Fase 9.",
    ],
    roteiro: [
      ["Abertura", 5, "Mostre três fins de trecho diferentes num hinário e pergunte o que cada desenho está dizendo."],
      ["Os três tipos", 15, "Simples, dupla e final: desenho, função e exemplo de cada uma no hinário."],
      ["O caso da barra dupla", 10, "Compare um hino em que a dupla fecha o compasso com um em que ela só separa a seção (hinos 46 e 54)."],
      ["Caça às barras", 15, "Em duplas, localizar e classificar as barras de um hino inteiro."],
      ["Fechamento", 5, "A turma resume: simples separa compassos, dupla separa seções, final encerra."],
    ],
    armadilhas: [
      "Ler toda barra dupla como fim de compasso: quando ela cai no meio, o compasso continua depois dela.",
      "Confundir barra final com barra de repetição (que tem dois pontos) — a repetição vem na Fase 9.",
    ],
    pratica: [
      "Classificar todas as barras de um hino com seção 'Coro' ou 'Final'.",
    ],
    exemplos: [
      "Hino 3: barra dupla separando estrofe e Coro, fechando também o compasso.",
      "Hino 41: seção 'Final' depois das estrofes.",
      "Hinos 46 e 54: barra dupla só de seção, sem fechar o compasso.",
    ],
    visuais: [
      { spec: { kind: "simbolo", simbolo: "barra_simples" }, legenda: "Barra simples" },
      { spec: { kind: "simbolo", simbolo: "barra_dupla" }, legenda: "Barra dupla (fim de seção)" },
      { spec: { kind: "simbolo", simbolo: "barra_final" }, legenda: "Barra final" },
    ],
  },
  {
    item: "2.4", periodo: 1, fase: 2, titulo: "Fórmula de compasso em 4", pagina: 21,
    objetivo: "O aluno lê a fórmula de compasso: o número de cima conta os tempos, o de baixo diz qual figura vale um tempo.",
    ensinar: [
      "A fórmula define quantos tempos tem o compasso e qual figura representa cada tempo (pulso ou movimento).",
      "Número superior: quantidade de tempos. Número inferior: a figura de cada tempo, pelo número de equivalência.",
      "Em 4/4: quatro tempos por compasso, e a semínima (figura de número 4) vale um tempo.",
      "Neste método só entram as fórmulas que aparecem no hinário; as outras chegam nas fases seguintes.",
    ],
    roteiro: [
      ["Abertura", 5, "Mostre o 4/4 no início de um hino e pergunte o que cada número pode significar."],
      ["Conceito", 15, "Número de cima conta tempos; número de baixo nomeia a figura do tempo. Relacione com a tabela de equivalências do item 2.1."],
      ["Soma dos tempos", 15, "Monte compassos de 4/4 com figuras variadas e confira a soma com a turma; depois retire uma figura e peça o que falta."],
      ["Aplicação", 10, "Num hino em 4/4, conte os tempos de três compassos seguidos somando as figuras."],
      ["Fechamento", 5, "Cada aluno explica o 4/4 com as próprias palavras para o colega do lado."],
    ],
    armadilhas: [
      "Ler a fórmula como fração matemática ('quatro quartos') e perder o significado musical de cada número.",
      "Achar que o número de baixo é quantidade de figuras no compasso: ele nomeia a figura que vale um tempo.",
    ],
    exerciciosMSA: "Exercício 1 do MSA (pág. 22): colocar as barras de compasso faltantes, incluindo a barra final.",
    pratica: [
      "Escrever quatro compassos de 4/4 com combinações diferentes de figuras, somando 4 tempos cada um.",
    ],
    pools: ["formula-4-4"],
    visuais: [{ spec: { kind: "compasso", clave: "sol", formula: [4, 4], notas: [{ pos: 4, figura: "seminima" }, { pos: 4, figura: "seminima" }, { pos: 4, figura: "seminima" }, { pos: 4, figura: "seminima" }] }, legenda: "4/4 — quatro tempos, semínima valendo um tempo" }],
  },
  {
    item: "2.5", periodo: 1, fase: 2, titulo: "Ritmo e pulsação", pagina: 22,
    objetivo: "O aluno sente a pulsação como batida regular e entende o ritmo como a distribuição dos sons sobre ela.",
    ensinar: [
      "Ritmo é a distribuição dos sons no tempo: sons longos, curtos e silêncios organizados.",
      "Pulsação é a batida regular que marca o andamento — intervalos iguais entre uma batida e outra, como o coração ou o pisca-alerta.",
      "O ritmo acontece sobre a pulsação: as figuras ocupam um, meio ou vários pulsos, mas o pulso não para.",
    ],
    roteiro: [
      ["Abertura", 5, "Peça que a turma sinta o próprio pulso e depois bata palmas nesse andamento."],
      ["Conceitos", 10, "Pulsação regular contra ritmo variado: você mantém o pulso, a turma canta uma frase por cima."],
      ["Vivência", 15, "Andar no pulso pela sala; a um sinal, palmas no ritmo de uma frase conhecida sem perder o passo."],
      ["Aplicação", 10, "Num hino, marcar o pulso com a mão enquanto canta a melodia."],
      ["Fechamento", 5, "Resumo: pulso é a régua; ritmo é o desenho sobre a régua."],
    ],
    armadilhas: [
      "Acelerar o pulso nos trechos com muitas notas e arrastar nas notas longas.",
      "Confundir pulsação com ritmo: bater palmas só onde há nota não é marcar o pulso.",
    ],
    pratica: [
      "Marcar o pulso de um hino inteiro sem parar, inclusive nas pausas e notas longas.",
    ],
  },
  {
    item: "2.6", periodo: 1, fase: 2, titulo: "Forma de realização dos exercícios rítmicos", pagina: 23,
    objetivo: "O aluno executa os exercícios rítmicos do método com gesto correto e leitura 'TAAAA' sustentada.",
    ensinar: [
      "O objetivo dos exercícios é desenvolver a pulsação: batidas constantes, com a mesma duração.",
      "Formas de marcar: palmas; mão sobre superfície; lápis ou objeto rígido; baqueta ou similar.",
      "Técnica do gesto: preparação com a mão na altura do peito, batida sempre na parte de baixo, movimento reto de baixo para cima sem passar da linha dos olhos, movendo o braço e não o pulso.",
      "Leitura rítmica: falar 'TAAAA' sustentando a vogal durante todo o valor da figura, sem repetir 'TÁ TÁ TÁ'; onde não há som, silêncio — mas a mão continua batendo.",
      "A mesma figura pode valer quantidades diferentes de batidas conforme o exercício: o que manda é a proporção entre as figuras.",
    ],
    roteiro: [
      ["Abertura", 5, "Demonstre o gesto correto e um incorreto (pulso mole, curva, batida em cima) e peça que apontem as diferenças."],
      ["Técnica do gesto", 10, "Preparação, batida embaixo, subida reta: treino coletivo em pulso lento e regular."],
      ["Leitura 'TAAAA'", 15, "Exercícios de traços ligados: voz sustentada, silêncio onde não há traço, mão sem parar."],
      ["Figuras e batidas", 15, "Leitura com semibreve valendo 4 batidas, mínima 2, semínima 1; depois variando a referência como nos exercícios do método."],
      ["Fechamento", 5, "Um voluntário conduz a pulsação da turma por um minuto sem acelerar."],
    ],
    armadilhas: [
      "Falar 'TÁ Á Á' picotando a nota longa em vez de sustentar 'TAAAA'.",
      "Parar a mão nas pausas: o silêncio também é contado no pulso.",
      "Mover só o pulso da mão, com gesto curvo e irregular, em vez do braço em linha reta.",
      "Respirar no meio da nota longa e cortar o som.",
    ],
    exerciciosMSA: "Exercícios 1 a 13 do MSA (págs. 23–26): séries de batidas e leituras rítmicas com referências variadas de figura por batida.",
    pratica: [
      "Cinco minutos por dia de leitura rítmica com metrônomo, gravando para conferir a regularidade.",
    ],
  },
  // ---------- 1º período · Fase 3 ----------
  {
    item: "3.1", periodo: 1, fase: 3, titulo: "Endecagrama", pagina: 27,
    objetivo: "O aluno visualiza as três claves alinhadas num sistema de 11 linhas e entende que a mesma altura se escreve em posições diferentes.",
    ensinar: [
      "A clave determina o nome e a região da nota: Sol é mais aguda que Dó, que é mais aguda que Fá.",
      "A mesma nota (o MSA usa o Dó central, Dó3) se escreve em três posições diferentes, uma em cada clave, soando exatamente igual.",
      "Endecagrama é o sistema de 11 linhas que alinha as três claves pela altura real dos sons.",
      "Quem lê mais de uma clave no hinário usa essa imagem mental para não se perder ao trocar de voz.",
    ],
    roteiro: [
      ["Abertura", 5, "Escreva o Dó central nas três claves e pergunte se são três sons ou um só."],
      ["Conceito", 15, "Monte o endecagrama no quadro, alinhando as claves, e mostre a linha que atravessa o mesmo som nas três."],
      ["Localização", 15, "Dite notas e a turma diz em que linha/espaço elas caem em cada clave, usando o endecagrama como mapa."],
      ["Aplicação", 10, "Compare a mesma frase escrita em clave de Sol e de Fá num hinário de vozes diferentes."],
      ["Fechamento", 5, "Resumo: a clave muda o endereço da nota na pauta, não o som."],
    ],
    armadilhas: [
      "Achar que nota escrita mais alta na pauta soa mais aguda mesmo trocando a clave.",
      "Decorar três tabelas separadas sem a imagem do alinhamento: o endecagrama é justamente o atalho.",
    ],
    pratica: [
      "Desenhar o endecagrama e escrever a mesma sequência de notas nas três claves.",
    ],
    visuais: [
      { spec: { kind: "endecagrama" }, legenda: "Endecagrama — 11 linhas num sistema só: clave de Sol nas 5 superiores, clave de Dó na linha do meio (a semibreve é o Dó central) e clave de Fá nas 5 inferiores" },
    ],
  },
  {
    item: "3.2", periodo: 1, fase: 3, titulo: "Leitura rítmica, leitura métrica e solfejo", pagina: 27,
    objetivo: "O aluno distingue as três leituras e sabe qual delas está praticando em cada exercício.",
    ensinar: [
      "Leitura rítmica: falar a sílaba 'TA' executando com precisão o ritmo das figuras, sem nome de nota nem altura.",
      "Leitura métrica: falar o nome da nota, sem cantar, no ritmo escrito.",
      "Solfejo: cantar as notas na altura, dizendo o nome de cada uma, dentro do ritmo da partitura.",
      "Nesta fase pratica-se a leitura rítmica; a métrica entra na fase seguinte, e nela o aluno pode optar por solfejar.",
    ],
    roteiro: [
      ["Abertura", 5, "Execute o mesmo trecho das três maneiras e pergunte o que mudou em cada uma."],
      ["Conceitos", 10, "Defina as três leituras e em que ordem o método as apresenta."],
      ["Prática rítmica", 20, "Leitura rítmica de exercícios da fase, com gesto de condução e 'TA' sustentado nas notas longas."],
      ["Amostra das outras", 10, "Um trecho curto em leitura métrica e o mesmo solfejado, só para a turma ouvir o destino do caminho."],
      ["Fechamento", 5, "Perguntas rápidas de identificação: você executa, a turma diz qual leitura é."],
    ],
    armadilhas: [
      "Chamar qualquer leitura de 'solfejo': solfejar é cantar na altura dizendo o nome da nota.",
      "Na leitura rítmica, tentar adivinhar altura e perder a precisão do ritmo.",
    ],
    exerciciosMSA: "Exercícios 1 a 4 do MSA (pág. 28): identificar cada tipo de leitura.",
    pratica: [
      "Leitura rítmica diária dos exercícios da fase, sempre com a mão marcando a pulsação.",
    ],
  },
  {
    item: "3.3", periodo: 1, fase: 3, titulo: "Movimentos de condução para solfejo", pagina: 28,
    objetivo: "O aluno conduz o solfejo dentro da janela de movimento, batendo cada tempo na 'mesa invisível'.",
    ensinar: [
      "O movimento de condução é a representação visual da pulsação definida pela fórmula de compasso; serve para leitura rítmica, métrica e solfejo.",
      "Destros usam a mão direita; canhotos podem escolher a mão, mas mantêm a mesma durante todo o aprendizado.",
      "Janela de movimento: o espaço imaginário à frente do corpo onde o gesto acontece — nem pequeno demais, nem expansivo, usando a maior parte da área.",
      "Mesa invisível: cada tempo é batido como se a mão tocasse uma superfície rígida no ar.",
      "O pé pode ajudar na pulsação, com movimentos leves dos dedos, sem som nem exagero, junto com o metrônomo.",
    ],
    roteiro: [
      ["Abertura", 5, "Conduza um trecho com gesto miúdo e depois expansivo; pergunte qual a turma conseguiria seguir."],
      ["Janela e mesa", 15, "Delimite a janela de movimento e treine bater tempos na mesa invisível, com o braço, não o pulso."],
      ["Escolha da mão", 5, "Cada aluno define a mão de condução e registra a escolha."],
      ["Prática", 20, "Leitura rítmica conduzida dentro da janela, em pulso constante, primeiro todos juntos, depois em fileiras alternadas."],
      ["Fechamento", 5, "Confira postura e amplitude; corrija quem sai da janela ou bate 'no ar mole'."],
    ],
    armadilhas: [
      "Gesto fora da janela: pequeno demais ninguém lê; grande demais cansa e perde a precisão.",
      "Bater o tempo sem ponto definido, 'flutuando': sem mesa invisível, cada um entende um tempo.",
      "Trocar de mão a cada exercício e nunca firmar o gesto.",
      "Bater o pé com a planta ou o calcanhar fazendo barulho no culto.",
    ],
    pratica: [
      "Conduzir a leitura rítmica diária sempre dentro da janela, diante do espelho se possível.",
    ],
  },
  {
    item: "3.4", periodo: 1, fase: 3, titulo: "Movimento de solfejo em 4", pagina: 30,
    objetivo: "O aluno executa o padrão de condução em 4 tempos com os pontos certos e a preparação correta.",
    ensinar: [
      "Em 4/4, cada tempo é um movimento: 1º embaixo, 2º para dentro, 3º para fora, 4º em cima (mão direita; espelhado para a esquerda).",
      "O movimento começa com a batida num ponto e só termina quando a mão chega ao ponto seguinte.",
      "Preparação: mão na altura do peito; a primeira batida cai no ponto 1, embaixo.",
      "Lembretes do método: mover o braço e não o pulso, bater na mesa invisível, ficar dentro da janela.",
    ],
    roteiro: [
      ["Abertura", 5, "Conduza em 4 sem falar e peça que a turma conte os tempos em voz alta seguindo a mão."],
      ["O padrão", 15, "Ponto a ponto, devagar: embaixo, dentro, fora, cima; a turma imita em coro, depois sem a sua ajuda."],
      ["Preparação e entrada", 10, "Treine o gesto de preparação e a queda no tempo 1, com respiração junto."],
      ["Aplicação", 15, "Leitura rítmica em 4/4 conduzida pelos alunos em rodízio, corrigindo ponto e amplitude."],
      ["Fechamento", 5, "Um minuto de condução em 4 com metrônomo, sem acelerar."],
    ],
    armadilhas: [
      "Trocar a ordem dos pontos 2 e 3 (dentro/fora), espelhando o padrão sem perceber.",
      "Começar sem preparação, caindo no tempo 1 de surpresa.",
      "Acelerar nos tempos 3 e 4, encurtando o compasso.",
    ],
    pratica: [
      "Conduzir em 4 acompanhando um hino em 4/4, do início ao fim, sem perder o padrão.",
    ],
    pools: ["formula-4-4"],
  },
  {
    item: "3.5", periodo: 1, fase: 3, titulo: "Metrônomo", pagina: 31,
    objetivo: "O aluno usa o metrônomo para fixar e manter a velocidade, entendendo a marcação em batidas por minuto.",
    ensinar: [
      "O metrônomo produz cliques regulares em velocidade ajustável: serve para determinar a velocidade e para manter a pulsação estável.",
      "Tipos: mecânico (de Maelzel, M.M.) e digital, incluindo aplicativos de celular; vale um que também seja afinador.",
      "A marcação indica a figura e as batidas por minuto (bpm): por exemplo, semínima = 100.",
      "Nos hinos, a marcação traz mínimo e máximo; o andamento deve ficar dentro da faixa, de preferência na média.",
      "Estudar com metrônomo é hábito permanente: nos exercícios do método e no instrumento.",
    ],
    roteiro: [
      ["Abertura", 5, "Ligue o metrônomo em duas velocidades bem diferentes e pergunte qual serviria para um hino solene."],
      ["Conceito e marcação", 10, "O que é bpm, como ler a marcação com a figura de referência e a faixa mínimo–máximo dos hinos."],
      ["Prática com clique", 20, "Leitura rítmica com metrônomo em velocidade confortável; depois subir de 4 em 4 bpm mantendo a precisão."],
      ["Aplicação no hino", 10, "Escolha um hino, calcule a média da faixa de andamento e conduza nesse bpm."],
      ["Fechamento", 5, "Combine a meta: todo estudo em casa começa com o metrônomo ligado."],
    ],
    armadilhas: [
      "Lutar contra o clique em vez de tocar com ele: o metrônomo é referência, não adversário.",
      "Ignorar a figura da marcação: 60 com mínima não é a mesma velocidade que 60 com semínima.",
      "Estudar sempre rápido e nunca firmar a leitura em andamento lento e preciso.",
    ],
    exerciciosMSA: "Exercícios 1 a 5 do MSA (págs. 32–36): leitura rítmica conduzida, com pausas pronunciadas ou em silêncio e 'TAAAA' sustentado.",
    pratica: [
      "Instalar um metrônomo (de preferência com afinador) e registrar o bpm de estudo de cada exercício.",
    ],
    pools: ["andamento"],
  },
  // ---------- 2º período · Fase 4 ----------
  {
    item: "4.1", periodo: 2, fase: 4, titulo: "Ligadura", pagina: 34,
    objetivo: "O aluno distingue ligadura de valor e de portamento e executa cada uma sem interromper o som.",
    ensinar: [
      "Ligadura é a linha curva sobre ou sob duas ou mais notas indicando que o som passa de uma para outra sem interrupção.",
      "Ligadura de valor (prolongamento): liga notas da mesma altura; somam-se os valores e soa uma nota só, mais longa.",
      "Ligadura de portamento: liga notas de alturas diferentes, com o som deslizando de uma para outra sem corte.",
      "A ligadura permite escrever durações que nenhuma figura sozinha representa e atravessar a barra de compasso.",
    ],
    roteiro: [
      ["Abertura", 5, "Toque duas notas iguais separadas e depois ligadas; pergunte quantos ataques a turma ouviu em cada caso."],
      ["Os dois tipos", 15, "Valor × portamento: desenho, regra da soma e exemplos cantados de cada um."],
      ["Leitura", 15, "Exercícios rítmicos com ligaduras: contar os tempos somados antes de executar, para não atacar a segunda nota."],
      ["Aplicação no hino", 10, "Localizar ligaduras num hino e dizer de que tipo é cada uma."],
      ["Fechamento", 5, "Resumo: mesma altura soma; altura diferente desliza; nas duas, sem interrupção."],
    ],
    armadilhas: [
      "Atacar de novo a segunda nota da ligadura de valor, como se fossem duas notas.",
      "Confundir ligadura com fraseado: aqui ela é instrução de duração/passagem, não enfeite.",
      "Cortar o som na troca de nota do portamento.",
    ],
    pratica: [
      "Escrever durações pedidas usando ligadura de valor (ex.: 3 tempos em 4/4 de três maneiras).",
      "Cantar frases com portamento sem deixar 'buraco' entre as notas.",
    ],
    visuais: [{ spec: { kind: "simbolo", simbolo: "ligadura" }, legenda: "Ligadura entre duas notas da mesma altura (valor somado)" }],
  },
  {
    item: "4.2", periodo: 2, fase: 4, titulo: "Ponto de aumento", pagina: 35,
    objetivo: "O aluno calcula o valor de figuras e pausas pontuadas, incluindo o ponto duplo.",
    ensinar: [
      "O ponto de aumento, à direita da cabeça da figura, acrescenta metade da duração dela — vale para nota e para pausa.",
      "Semínima pontuada = semínima + colcheia; mínima pontuada = mínima + semínima, e assim por diante.",
      "Ponto duplo: o primeiro ponto vale metade da figura; o segundo, metade do primeiro ponto.",
      "No hinário, ponto duplo aparece num único hino, o 228 — vale mostrar como curiosidade e treino de cálculo.",
    ],
    roteiro: [
      ["Abertura", 5, "Mostre uma semínima pontuada e pergunte quanto ela vale em colcheias."],
      ["Regra e cálculo", 15, "Metade da figura, sempre; tabela de figuras pontuadas calculada com a turma, som e pausa."],
      ["Ponto duplo", 5, "A regra aplicada duas vezes; o caso do hino 228."],
      ["Leitura", 15, "Exercícios rítmicos com figuras pontuadas, contando a subdivisão antes de executar."],
      ["Fechamento", 5, "Cálculo relâmpago: você mostra a figura pontuada, a turma diz o valor."],
    ],
    armadilhas: [
      "Achar que o ponto vale sempre um tempo: ele vale metade da figura que acompanha.",
      "Esquecer que pausa também pode ser pontuada.",
      "Encurtar a figura pontuada na execução e 'roubar' o tempo do ponto (o assunto volta na Fase 14).",
    ],
    pratica: [
      "Calcular o valor, em colcheias, de todas as figuras pontuadas da tabela.",
      "Localizar o ponto duplo no hino 228 e conferir a soma do compasso.",
    ],
    visuais: [
      { spec: { kind: "figura", figura: "minima", ponto: true }, legenda: "Mínima pontuada — vale mínima + semínima" },
      { spec: { kind: "figura", figura: "seminima", ponto: true }, legenda: "Semínima pontuada — vale semínima + colcheia" },
    ],
  },
  {
    item: "4.3", periodo: 2, fase: 4, titulo: "Intervalo", pagina: 35,
    objetivo: "O aluno classifica intervalos melódicos e harmônicos contando as notas entre os dois sons.",
    ensinar: [
      "Intervalo é a distância entre dois sons.",
      "Melódico: as notas soam uma depois da outra. Harmônico: soam ao mesmo tempo.",
      "Classifica-se pelo número de notas contidas, contando as duas pontas: de Dó a Mi são 3 notas (Dó, Ré, Mi) — intervalo de 3ª, também chamado salto de 3ª.",
      "Intervalos simples vão de 2ª a 8ª; acima da oitava, são compostos.",
    ],
    roteiro: [
      ["Abertura", 5, "Toque dois sons seguidos e os mesmos juntos; pergunte o que muda na relação entre eles."],
      ["Conceito e contagem", 15, "Contar incluindo as pontas, com exemplos de 2ª a 8ª cantados e escritos."],
      ["Classificação guiada", 15, "Você toca ou mostra pares de notas; a turma classifica e diz se é melódico ou harmônico."],
      ["Aplicação", 10, "Numa frase de hino, classificar os saltos da melodia do soprano."],
      ["Fechamento", 5, "Resumo da regra de contagem com um exemplo feito pela turma."],
    ],
    armadilhas: [
      "Contar só as notas do meio e errar por um: as duas pontas entram na conta.",
      "Achar que intervalo de 2ª é 'nenhum salto': notas vizinhas formam 2ª.",
    ],
    pratica: [
      "Classificar dez pares de notas escritos, conferindo a contagem em voz alta.",
      "Cantar saltos de 3ª, 4ª e 5ª a partir de uma nota dada.",
    ],
  },
  {
    item: "4.4", periodo: 2, fase: 4, titulo: "Fórmula de compasso em 3", pagina: 36,
    objetivo: "O aluno lê as fórmulas em 3 do hinário (3/4 e 3/2) e soma os tempos de cada compasso.",
    ensinar: [
      "Fórmula em 3: três tempos por compasso; o número de baixo diz a figura de cada tempo.",
      "3/4: três tempos de semínima. 3/2: três tempos de mínima — o compasso 'anda' mais largo.",
      "A lógica é a mesma do 4/4: muda a quantidade de tempos e a figura de referência.",
    ],
    roteiro: [
      ["Abertura", 5, "Conduza um trecho em 3 sem falar e peça que a turma conte os tempos por compasso."],
      ["As fórmulas em 3", 10, "3/4 e 3/2 lado a lado: o que muda e o que fica igual."],
      ["Soma dos tempos", 15, "Montar e conferir compassos de 3/4 e 3/2 com figuras variadas."],
      ["Aplicação", 10, "Contar os tempos de compassos de um hino em 3/4 e de um em 3/2, se houver na base da turma."],
      ["Fechamento", 5, "Cada aluno explica a diferença entre 3/4 e 3/2 para o colega."],
    ],
    armadilhas: [
      "Tratar 3/2 como se fosse 3/4 com notas 'mais longas' sem ajustar a figura do tempo.",
      "Somar figuras pelo nome e não pelo valor em tempos da fórmula.",
    ],
    exerciciosMSA: "Exercício 2 do MSA (pág. 36): marcar a fórmula de compasso correta.",
    pratica: [
      "Escrever três compassos de 3/4 e três de 3/2 somando os tempos certos.",
    ],
    pools: ["formula-3-4"],
    visuais: [{ spec: { kind: "compasso", clave: "sol", formula: [3, 4], notas: [{ pos: 4, figura: "seminima" }, { pos: 4, figura: "seminima" }, { pos: 4, figura: "seminima" }] }, legenda: "3/4 — três tempos de semínima" }],
  },
  {
    item: "4.5", periodo: 2, fase: 4, titulo: "Movimento de solfejo em 3", pagina: 37,
    objetivo: "O aluno conduz em 3 tempos e inicia a leitura métrica na clave do seu instrumento.",
    ensinar: [
      "Padrão em 3: 1º tempo embaixo, 2º para fora, 3º em cima, voltando ao ponto 1 (mão direita; espelhado na esquerda).",
      "Valem as regras de sempre: preparação na altura do peito, batida na mesa invisível, janela de movimento, braço e não pulso.",
      "A partir daqui, os exercícios de notas pedem que o aluno desenhe no início de cada pauta a clave do método do seu instrumento (Sol, Dó ou Fá); quem ainda não escolheu instrumento usa a de Sol.",
      "Os exercícios passam a trazer faixa de velocidade mínima e máxima: executar dentro dela.",
    ],
    roteiro: [
      ["Abertura", 5, "Conduza em 3 e peça que a turma identifique onde cai o tempo forte."],
      ["O padrão em 3", 10, "Ponto a ponto, devagar, até o triângulo sair sem pensar."],
      ["Clave do instrumento", 5, "Cada aluno desenha sua clave no caderno e confirma a linha de referência."],
      ["Leitura métrica", 20, "Exercícios da fase dizendo o nome das notas no ritmo, conduzindo em 3 e respeitando a faixa de velocidade."],
      ["Fechamento", 5, "Um aluno conduz e outro lê; trocam os papéis."],
    ],
    armadilhas: [
      "Fazer o 2º tempo para dentro, como no padrão em 4: em 3, o segundo ponto é para fora.",
      "Ler na clave errada por esquecer de desenhar a própria no início da pauta.",
      "Ignorar a faixa de velocidade e ler sempre no mesmo andamento.",
    ],
    exerciciosMSA: "Exercícios 6 a 16 do MSA (págs. 37–40): leitura rítmica e métrica em 3, com faixa de velocidade.",
    pratica: [
      "Leitura métrica diária na clave do instrumento, conduzindo em 3 com metrônomo.",
    ],
  },
  {
    item: "4.6", periodo: 2, fase: 4, titulo: "Fórmula de compasso em 2", pagina: 40,
    objetivo: "O aluno lê as fórmulas em 2 do hinário (2/4 e 2/2) e reconhece os sinais C e C cortado.",
    ensinar: [
      "Fórmula em 2: dois tempos por compasso; o número de baixo nomeia a figura de cada tempo.",
      "2/4: dois tempos de semínima. 2/2: dois tempos de mínima.",
      "Sinais tradicionais: C representa 4/4 e o C cortado representa 2/2.",
    ],
    roteiro: [
      ["Abertura", 5, "Marche com a turma em dois tempos e pergunte quantos tempos tem cada compasso da marcha."],
      ["As fórmulas em 2", 10, "2/4 e 2/2 lado a lado, mais os sinais C e C cortado."],
      ["Soma dos tempos", 15, "Montar e conferir compassos de 2/4 e 2/2; completar compassos incompletos."],
      ["Aplicação", 10, "Localizar hinos em 2/4 e 2/2 na base e contar os tempos de alguns compassos."],
      ["Fechamento", 5, "Resumo: em 2, o compasso é curto; a figura do tempo é que muda o tamanho dele."],
    ],
    armadilhas: [
      "Confundir 2/2 com 4/4: os dois podem ter as mesmas notas escritas, mas o tempo de referência muda.",
      "Ler o C cortado como letra e não como fórmula.",
    ],
    exerciciosMSA: "Exercício do MSA (pág. 40): marcar a fórmula de compasso correta.",
    pratica: [
      "Escrever compassos de 2/4 e 2/2 e reescrever um trecho de 4/4 em 2/2.",
    ],
    pools: ["formula-2-4", "formula-2-2"],
    visuais: [{ spec: { kind: "compasso", clave: "sol", formula: [2, 4], notas: [{ pos: 4, figura: "seminima" }, { pos: 4, figura: "seminima" }] }, legenda: "2/4 — dois tempos de semínima" }],
  },
  {
    item: "4.7", periodo: 2, fase: 4, titulo: "Movimento de solfejo em 2", pagina: 41,
    objetivo: "O aluno conduz em 2 tempos com gesto limpo de desce-e-sobe.",
    ensinar: [
      "Padrão em 2: o 1º movimento começa embaixo e termina em cima; o 2º começa em cima e termina embaixo.",
      "Cada movimento começa com a batida num ponto e só termina ao chegar ao ponto seguinte.",
      "Preparação na altura do peito e primeira batida embaixo, como nos outros padrões.",
    ],
    roteiro: [
      ["Abertura", 5, "Conduza em 2 acompanhando uma marcha conhecida da turma."],
      ["O padrão em 2", 10, "Desce e sobe com pontos definidos, sem transformar em 'balanço' mole."],
      ["Leitura conduzida", 20, "Exercícios da fase em leitura rítmica e métrica, em rodízio de regentes."],
      ["Contraste", 10, "Alternar trechos em 2, 3 e 4 para firmar a troca de padrão."],
      ["Fechamento", 5, "Condução em 2 com metrônomo por um minuto, sem acelerar."],
    ],
    armadilhas: [
      "Fazer os dois tempos no mesmo ponto, sem o deslocamento vertical que distingue 1 e 2.",
      "Acelerar o tempo 2 para 'chegar logo' no próximo tempo 1.",
    ],
    exerciciosMSA: "Exercícios 17 a 29 do MSA (págs. 41–44): leitura rítmica e métrica conduzida em 2.",
    pratica: [
      "Conduzir em 2 um hino em 2/4 inteiro, mantendo os pontos definidos.",
    ],
  },
  // ---------- 2º período · Fase 5 ----------
  {
    item: "5.1", periodo: 2, fase: 5, titulo: "Tercinas", pagina: 44,
    objetivo: "O aluno reconhece e executa tercinas dividindo o tempo em três partes iguais.",
    ensinar: [
      "Tercina é o grupo de 3 figuras colocado no espaço em que normalmente cabem 2 do mesmo valor.",
      "Indica-se pelo número 3 acima ou abaixo do grupo.",
      "Cada figura da tercina vale um terço do espaço total: três colcheias de tercina ocupam o tempo de duas colcheias comuns.",
      "A divisão é em três partes iguais — não é 'duas rápidas e uma lenta' nem ritmo pontuado.",
    ],
    roteiro: [
      ["Abertura", 5, "Bata duas palmas por tempo e depois três, no mesmo andamento; pergunte o que mudou na divisão."],
      ["Conceito", 10, "Divisão normal × divisão em tercina, com desenho e contagem '1-2-3' dentro do tempo."],
      ["Execução", 15, "Leitura rítmica com tercinas, primeiro contando a subdivisão, depois só sentindo."],
      ["Aplicação no hino", 15, "Solfejar trecho de hino com tercinas (o MSA usa os hinos 12 e 182) na velocidade indicada."],
      ["Fechamento", 5, "Resumo: tercina é 3 no lugar de 2, em partes iguais."],
    ],
    armadilhas: [
      "Executar a tercina como colcheia pontuada + semicolcheia: são divisões diferentes.",
      "Acelerar o tempo inteiro ao entrar na tercina em vez de só subdividir.",
      "Esquecer que o número 3 vale para o grupo todo, não para uma nota só.",
    ],
    exerciciosMSA: "Exercícios 30 a 34 do MSA (págs. 44–45), incluindo solfejar os hinos 12 e 182 nas velocidades indicadas.",
    pratica: [
      "Alternar compassos de divisão binária e tercinas com metrônomo, sem mudar o andamento.",
    ],
    exemplos: [
      "Hino 12: tercinas na melodia; o MSA pede o solfejo a semínima = 66.",
      "Hino 182: solfejo pedido pelo MSA a semínima = 60.",
    ],
  },
  {
    item: "5.2", periodo: 2, fase: 5, titulo: "Fermata", pagina: 46,
    objetivo: "O aluno executa a fermata com prolongamento, decrescendo, respiração e retomada no andamento anterior.",
    ensinar: [
      "A fermata, sobre nota ou pausa, indica prolongamento do valor seguido de breve parada em silêncio, com respiração.",
      "A duração é indefinida: nem o dobro automático nem 'metade a mais' — manda o bom gosto, o andamento e o caráter do hino.",
      "A nota da fermata não soa como buzina: diminui gradativamente até o silêncio, respira-se e retoma-se na mesma velocidade de antes.",
      "Sem regência, segue-se o combinado nos ensaios com o encarregado; com regência, obedece-se ao gesto, segurar e cortar quando ele mandar.",
      "Metrificar a fermata (escrever os valores) é só recurso de compreensão: na execução, ela continua livre.",
    ],
    roteiro: [
      ["Abertura", 5, "Cante o fim de uma frase com fermata de dois jeitos: buzina reta e com decrescendo; pergunte qual soa musical."],
      ["Conceito e execução", 15, "Prolongamento indefinido, decrescendo, silêncio com respiração e retomada 'a tempo'."],
      ["Prática em grupo", 15, "Fermatas conduzidas: segurar, cortar, respirar e retomar juntos, em rodízio de regentes."],
      ["Aplicação no hino", 10, "Executar a fermata de um hino da base observando onde ela cai e como a frase retoma."],
      ["Fechamento", 5, "Resumo das quatro fases: prolonga, afrouxa, respira, retoma no andamento."],
    ],
    armadilhas: [
      "Sustentar a nota em intensidade constante até cortar de repente.",
      "Retomar mais devagar depois da fermata, como se fosse um novo começo lento.",
      "Prolongar demais e perder o sentido da frase, ou de menos e apagar o efeito.",
      "Ignorar o gesto do regente e cortar por conta própria.",
    ],
    exerciciosMSA: "Exercícios 35 a 37 do MSA (págs. 46–47): leitura com fermatas.",
    pratica: [
      "Cantar frases com fermata gravando para conferir decrescendo e retomada no andamento.",
    ],
    pools: ["fermata"],
    visuais: [{ spec: { kind: "simbolo", simbolo: "fermata" }, legenda: "Fermata sobre a nota" }],
  },
  {
    item: "5.3", periodo: 2, fase: 5, titulo: "Fórmula de compasso em 6", pagina: 48,
    objetivo: "O aluno lê as fórmulas em 6 do hinário (6/8 e 6/4) contando seis pulsos por compasso.",
    ensinar: [
      "Fórmula em 6: seis pulsos por compasso; o número de baixo diz a figura de cada pulso.",
      "6/8: seis pulsos de colcheia. 6/4: seis pulsos de semínima.",
      "Aqui ainda se contam os seis pulsos um a um; o agrupamento em dois tempos vem no item seguinte e se aprofunda na Fase 11.",
    ],
    roteiro: [
      ["Abertura", 5, "Conte seis pulsos em coro marcando com a mão e pergunte onde o ciclo recomeça."],
      ["As fórmulas em 6", 10, "6/8 e 6/4 lado a lado: mesmo número de pulsos, figura de pulso diferente."],
      ["Soma dos pulsos", 15, "Montar e conferir compassos de 6/8 e 6/4 somando as figuras em pulsos."],
      ["Aplicação", 10, "Contar os pulsos de compassos de um hino em 6/8 e de um em 6/4."],
      ["Fechamento", 5, "Resumo: em 6 são seis pulsos; quem manda no tamanho do pulso é o número de baixo."],
    ],
    armadilhas: [
      "Confundir 6/8 com 3/4: o total pode coincidir, mas a organização dos pulsos é outra.",
      "Somar as figuras como se o pulso fosse sempre a semínima.",
    ],
    pratica: [
      "Escrever compassos de 6/8 e 6/4 com combinações variadas somando seis pulsos.",
    ],
    pools: ["formula-6-8", "formula-6-4"],
    visuais: [{ spec: { kind: "compasso", clave: "sol", formula: [6, 8], notas: [{ pos: 4, figura: "colcheia" }, { pos: 4, figura: "colcheia" }, { pos: 4, figura: "colcheia" }, { pos: 4, figura: "colcheia" }, { pos: 4, figura: "colcheia" }, { pos: 4, figura: "colcheia" }] }, legenda: "6/8 — seis pulsos de colcheia" }],
  },
  {
    item: "5.4", periodo: 2, fase: 5, titulo: "Movimento de solfejo em 6", pagina: 48,
    objetivo: "O aluno conduz os seis pulsos do compasso em 6 com pontos definidos e pulso constante.",
    ensinar: [
      "O padrão em 6 distribui os seis pulsos em pontos distintos dentro da janela, com o tempo 1 embaixo como referência.",
      "Todos os pulsos têm a mesma duração, mesmo os de deslocamento maior da mão.",
      "Preparação, mesa invisível e janela de movimento valem como nos outros padrões.",
    ],
    roteiro: [
      ["Abertura", 5, "Conduza em 6 e peça que a turma conte os pulsos seguindo a mão."],
      ["O padrão em 6", 15, "Ponto a ponto, devagar, até a sequência sair automática; depois no andamento de leitura."],
      ["Leitura conduzida", 20, "Exercícios da fase em 6/8 e 6/4, em rodízio de regentes."],
      ["Fechamento", 5, "Um minuto de condução em 6 com metrônomo, sem acelerar nos deslocamentos longos."],
    ],
    armadilhas: [
      "Acelerar os pulsos de deslocamento curto e arrastar os de deslocamento longo.",
      "Perder o tempo 1 no meio do padrão e não saber onde o compasso recomeça.",
    ],
    exerciciosMSA: "Exercícios 38 e 39 do MSA (págs. 49–50): fórmula correta e leitura conduzida em 6.",
    pratica: [
      "Conduzir em 6 um hino em 6/8 inteiro, contando os pulsos em voz baixa.",
    ],
  },
  {
    item: "5.5", periodo: 2, fase: 5, titulo: "Movimento alternativo para solfejo em 6", pagina: 50,
    objetivo: "O aluno conduz 6/8 e 6/4 em dois tempos agrupados, para andamentos mais rápidos.",
    ensinar: [
      "Em andamento rápido, os seis pulsos se agrupam de três em três: dois tempos por compasso.",
      "O gesto é o mesmo padrão em 2 já aprendido (pág. 41), com cada tempo valendo três pulsos.",
      "O agrupamento não muda a escrita nem a soma: muda só a condução e a sensação do compasso.",
      "O porquê do agrupamento (compasso composto) será explicado na Fase 11; aqui, aprende-se a fazer.",
    ],
    roteiro: [
      ["Abertura", 5, "Conduza o mesmo trecho em 6 pulsos e depois em 2 tempos; pergunte qual gesto acompanha melhor o andamento rápido."],
      ["O agrupamento", 10, "Três pulsos por tempo, gesto em 2; contar '1-2-3, 1-2-3' dentro de cada tempo até firmar."],
      ["Leitura conduzida", 20, "Exercícios da fase conduzidos em 2, alternando com a condução em 6 no mesmo trecho."],
      ["Aplicação", 10, "Conduzir um hino em 6/8 em dois tempos, sentindo o balanço do compasso."],
      ["Fechamento", 5, "Resumo: seis pulsos escritos, dois tempos conduzidos quando o andamento pede."],
    ],
    armadilhas: [
      "Agrupar de dois em dois e transformar o compasso em três tempos: o grupo é de três pulsos.",
      "Acelerar ao trocar para o gesto em 2, como se o andamento tivesse mudado.",
    ],
    exerciciosMSA: "Exercícios 40 a 42 do MSA (págs. 50–53): leitura em 6 conduzida em dois tempos.",
    pratica: [
      "Alternar, no mesmo hino em 6/8, um sistema conduzido em 6 e outro em 2.",
    ],
    pools: ["formula-6-8"],
  },
  // ---------- 3º período · Fase 6 ----------
  {
    item: "6.1", periodo: 3, fase: 6, titulo: "Tom e semitom", pagina: 52,
    objetivo: "O aluno sabe onde ficam os semitons naturais e mede distâncias entre notas em tons e semitons.",
    ensinar: [
      "Semitom é o menor intervalo da música ocidental; tom é o intervalo de dois semitons.",
      "Entre as notas naturais, há semitom só entre Mi–Fá e Si–Dó; os demais pares vizinhos (Dó–Ré, Ré–Mi, Fá–Sol, Sol–Lá, Lá–Si) são de um tom.",
      "No teclado, os semitons naturais são as teclas brancas vizinhas sem tecla preta entre elas.",
      "Essa geografia irregular é a chave para construir escalas e entender os acidentes.",
    ],
    roteiro: [
      ["Abertura", 5, "Toque a escala de Dó no teclado e pergunte se todos os passos têm o mesmo tamanho."],
      ["Conceito", 15, "Semitom e tom; os dois semitons naturais marcados no quadro e no teclado."],
      ["Medição guiada", 15, "Medir distâncias entre pares de notas naturais, contando tons e semitons em voz alta."],
      ["Aplicação", 10, "Cantar Dó–Ré (tom) e Mi–Fá (semitom) alternando, para o ouvido registrar a diferença."],
      ["Fechamento", 5, "A turma recita onde estão os semitons naturais sem olhar."],
    ],
    armadilhas: [
      "Supor que notas vizinhas estão sempre à mesma distância: Mi–Fá e Si–Dó são metade do caminho.",
      "Confundir semitom (distância) com 'meia nota' como figura: aqui se fala de altura, não de duração.",
    ],
    pratica: [
      "Escrever a sequência das notas naturais marcando T e st entre cada par, de memória.",
    ],
  },
  {
    item: "6.2", periodo: 3, fase: 6, titulo: "Acidentes — sustenido e bemol", pagina: 52,
    objetivo: "O aluno lê sustenido e bemol, nomeia notas alteradas e distingue semitom cromático de diatônico.",
    ensinar: [
      "Acidentes (sinais de alteração) ficam à esquerda da nota e modificam a altura dela; a nota passa a se chamar nota alterada.",
      "Sustenido eleva a altura em um semitom; bemol abaixa em um semitom.",
      "Escreve-se o acidente antes da nota, mas fala-se o nome da nota primeiro: 'Fá sustenido', 'Si bemol'.",
      "Semitom cromático: entre notas de mesmo nome (Dó–Dó sustenido). Semitom diatônico: entre notas de nomes diferentes (Mi–Fá, Si–Dó — os naturais).",
    ],
    roteiro: [
      ["Abertura", 5, "Toque Fá e Fá sustenido e pergunte o que o sinal fez com o som."],
      ["Os dois acidentes", 15, "Sustenido sobe meio tom, bemol desce meio tom; posição do sinal e nome falado da nota alterada."],
      ["Cromático × diatônico", 10, "Mesmo nome contra nomes diferentes, com exemplos tocados e escritos."],
      ["Leitura", 10, "Nomear notas alteradas em trechos curtos, na clave do instrumento."],
      ["Fechamento", 5, "Resumo: sustenido +1 semitom, bemol −1 semitom, sempre à esquerda da nota."],
    ],
    armadilhas: [
      "Falar 'sustenido de Fá' em vez de 'Fá sustenido'.",
      "Colocar o acidente depois da nota ou na altura errada da pauta: ele fica na mesma linha/espaço da nota que altera.",
      "Achar que Fá sustenido e Sol bemol são 'a mesma nota' em qualquer contexto: soam igual no teclado, mas o nome e a função mudam.",
    ],
    pratica: [
      "Escrever e nomear todas as notas com sustenido e com bemol a partir das sete naturais.",
    ],
    visuais: [
      { spec: { kind: "acidente", acidente: "sustenido" }, legenda: "Sustenido — eleva a nota em um semitom" },
      { spec: { kind: "acidente", acidente: "bemol" }, legenda: "Bemol — abaixa a nota em um semitom" },
      { spec: { kind: "acidente", acidente: "bequadro" }, legenda: "Bequadro — anula a alteração (detalhe na Fase 8)" },
    ],
  },
  {
    item: "6.3", periodo: 3, fase: 6, titulo: "Escalas", pagina: 55,
    objetivo: "O aluno distingue escala cromática e diatônica e nomeia os graus da escala.",
    ensinar: [
      "Escala é uma sequência ascendente ou descendente de notas consecutivas.",
      "Cromática: doze semitons seguidos; subindo usam-se sustenidos, descendo, bemóis.",
      "Diatônica: oito notas consecutivas de nomes diferentes, com tons e semitons; a oitava repete a primeira.",
      "Graus da escala, em algarismos romanos: I tônica, II supertônica, III mediante, IV subdominante, V dominante, VI submediante, VII sensível. O grau acompanha a nota em qualquer oitava.",
    ],
    roteiro: [
      ["Abertura", 5, "Toque uma subida por semitons e outra por notas da escala de Dó; pergunte qual 'anda de degrau em degrau'."],
      ["Os dois tipos", 15, "Cromática de doze semitons contra diatônica de oito notas; sustenido subindo, bemol descendo."],
      ["Graus", 15, "Nomear os graus na escala de Dó, com o nome de função de cada um; a tônica dá nome à escala."],
      ["Aplicação", 10, "Dada uma nota da escala de Sol, dizer o grau; dado o grau, dizer a nota."],
      ["Fechamento", 5, "A turma recita os nomes dos graus em ordem."],
    ],
    armadilhas: [
      "Contar a oitava nota como grau novo: ela repete a tônica, são sete graus.",
      "Misturar grau (posição na escala) com intervalo (distância entre dois sons).",
    ],
    pratica: [
      "Escrever a escala cromática subindo e descendo, com os acidentes certos em cada sentido.",
      "Nomear os graus de duas escalas conhecidas sem consultar a tabela.",
    ],
  },
  {
    item: "6.4", periodo: 3, fase: 6, titulo: "Escalas diatônicas", pagina: 56,
    objetivo: "O aluno sabe o que separa escalas maiores de menores e por que o método trata só das maiores.",
    ensinar: [
      "As diatônicas se dividem em maiores e menores.",
      "Na maior, os semitons ficam entre os graus III–IV e VII–I.",
      "As menores têm formas natural, harmônica e melódica.",
      "Todos os hinos estão em tonalidades maiores; por isso o método aprofunda só as escalas maiores.",
    ],
    roteiro: [
      ["Abertura", 5, "Toque uma escala maior e uma menor e pergunte qual soa como os nossos hinos."],
      ["Maior × menor", 15, "Onde caem os semitons em cada uma; as três formas da menor só apresentadas, sem aprofundar."],
      ["Por que só maiores", 5, "A razão prática: o repertório do hinário é todo em tonalidade maior."],
      ["Verificação", 15, "Marcar os semitons em escalas escritas e dizer se o padrão é de maior."],
      ["Fechamento", 5, "Resumo do padrão da maior, que será a régua das próximas aulas."],
    ],
    armadilhas: [
      "Achar que 'maior' é escala mais longa ou mais aguda: é o padrão de tons e semitons que define.",
      "Querer decorar as menores agora e perder o foco do repertório.",
    ],
    pratica: [
      "Marcar T e st entre os graus de uma escala maior escrita, conferindo os semitons III–IV e VII–I.",
    ],
  },
  {
    item: "6.5", periodo: 3, fase: 6, titulo: "Escalas maiores", pagina: 56,
    objetivo: "O aluno domina o padrão Tom-Tom-semitom-Tom-Tom-Tom-semitom e o reconhece na escala modelo de Dó maior.",
    ensinar: [
      "A escala maior tem oito notas diferentes e consecutivas, subindo ou descendo.",
      "O padrão de distâncias é sempre o mesmo: T T st T T T st.",
      "Dó maior é a escala modelo: sem nenhum acidente, o padrão aparece nas notas naturais, com semitons Mi–Fá e Si–Dó.",
      "O nome da escala vem da tônica, a nota do primeiro grau.",
    ],
    roteiro: [
      ["Abertura", 5, "Cante a escala de Dó com a turma marcando onde os passos são curtos."],
      ["O padrão", 15, "T T st T T T st no quadro, no teclado e na pauta; a turma confere cada distância."],
      ["Conferência", 10, "Dada uma sequência de notas, verificar se obedece ao padrão e onde ele quebra."],
      ["Aplicação", 10, "Cantar a escala nomeando os graus e apontando os semitons."],
      ["Fechamento", 5, "A turma recita o padrão de memória, batendo palma nos semitons."],
    ],
    armadilhas: [
      "Decorar as notas de Dó maior sem o padrão: sem a régua T T st T T T st, não se constrói nenhuma outra escala.",
      "Trocar a posição dos semitons (eles ficam depois do 2º e do 7º graus).",
    ],
    pratica: [
      "Escrever o padrão sobre a escala de Dó e cantá-la nomeando T e st entre os graus.",
    ],
  },
  {
    item: "6.6", periodo: 3, fase: 6, titulo: "Escalas maiores com sustenidos", pagina: 57,
    objetivo: "O aluno constrói as escalas maiores com sustenidos subindo de quinta em quinta a partir de Dó.",
    ensinar: [
      "Método de construção: a tônica da nova escala é a 5ª nota (dominante) da escala anterior.",
      "De Dó maior nasce Sol maior, e o padrão T T st T T T st obriga o Fá sustenido.",
      "De Sol nasce Ré, repetindo o Fá sustenido e acrescentando o Dó sustenido; e assim por diante: Lá, Mi, Si, Fá sustenido, Dó sustenido.",
      "Os sustenidos entram sempre na mesma ordem: Fá, Dó, Sol, Ré, Lá, Mi, Si.",
      "Se a tônica é alterada, o acidente faz parte do nome: Fá sustenido maior, Dó sustenido maior.",
    ],
    roteiro: [
      ["Abertura", 5, "Pergunte como construir uma escala maior começando no Sol sem quebrar o padrão."],
      ["Construção guiada", 20, "Sol maior e Ré maior passo a passo: tônica na 5ª nota, padrão aplicado, sustenido descoberto onde o padrão exige."],
      ["Continuação em duplas", 15, "Cada dupla constrói a próxima escala da cadeia e apresenta o sustenido novo e a ordem acumulada."],
      ["Fechamento", 5, "Recitar a ordem dos sustenidos e a cadeia das tônicas."],
    ],
    armadilhas: [
      "Colocar sustenido 'onde soa estranho' sem conferir o padrão grau a grau.",
      "Esquecer de repetir os sustenidos das escalas anteriores: eles acumulam.",
      "Nomear 'Fá maior' a escala de seis sustenidos: é Fá sustenido maior.",
    ],
    exerciciosMSA: "Exercício do MSA (pág. 59): continuar criando as escalas com sustenidos no teclado e na pauta, na clave do instrumento.",
    pratica: [
      "Construir a cadeia completa até Dó sustenido maior, escrevendo cada escala na pauta.",
    ],
    pools: ["tonalidade-sustenidos"],
  },
  {
    item: "6.7", periodo: 3, fase: 6, titulo: "Escalas maiores com bemóis", pagina: 61,
    objetivo: "O aluno constrói as escalas maiores com bemóis subindo de quarta em quarta a partir de Dó.",
    ensinar: [
      "Método de construção: a tônica da nova escala é a 4ª nota (subdominante) da escala anterior.",
      "De Dó maior nasce Fá maior, e o padrão obriga o Si bemol.",
      "De Fá nasce Si bemol maior, repetindo o Si bemol e acrescentando o Mi bemol; e assim por diante: Mi bemol, Lá bemol, Ré bemol, Sol bemol, Dó bemol.",
      "Os bemóis entram sempre na mesma ordem: Si, Mi, Lá, Ré, Sol, Dó, Fá — o caminho inverso dos sustenidos.",
      "Tônica alterada entra no nome: Si bemol maior, Mi bemol maior etc.",
    ],
    roteiro: [
      ["Abertura", 5, "Pergunte qual nota precisa mudar para a escala de Fá obedecer ao padrão."],
      ["Construção guiada", 20, "Fá maior e Si bemol maior passo a passo, com o padrão conferido grau a grau."],
      ["Continuação em duplas", 15, "Cada dupla constrói a próxima escala da cadeia dos bemóis e apresenta a ordem acumulada."],
      ["Fechamento", 5, "Recitar a ordem dos bemóis e notar que ela é a dos sustenidos ao contrário."],
    ],
    armadilhas: [
      "Subir de quinta como nos sustenidos: nos bemóis, a tônica nova é a 4ª nota da anterior.",
      "Esquecer que o bemol da tônica faz parte do nome da escala.",
    ],
    exerciciosMSA: "Exercício do MSA (pág. 63): continuar criando as escalas com bemóis no teclado e na pauta, na clave do instrumento.",
    pratica: [
      "Construir a cadeia completa até Dó bemol maior, escrevendo cada escala na pauta.",
    ],
    pools: ["tonalidade-bemois"],
  },
  // ---------- 3º período · Fase 7 ----------
  {
    item: "7.1", periodo: 3, fase: 7, titulo: "Armadura de clave", pagina: 65,
    objetivo: "O aluno lê a armadura de clave, sabe seu efeito sobre a partitura inteira e identifica a escala por ela.",
    ensinar: [
      "Armadura de clave é o conjunto de acidentes fixos entre a clave e a fórmula de compasso.",
      "Efeito: toda nota com o mesmo nome do acidente fica alterada, em qualquer oitava e em toda a partitura, salvo indicação contrária ou mudança de tonalidade.",
      "A armadura é só de sustenidos ou só de bemóis, nunca misturada; os acidentes são os da escala correspondente.",
      "Identificação rápida com sustenidos: o nome da escala é uma nota acima do último sustenido (conferindo se a tônica também está alterada, como em Fá sustenido maior).",
      "Com bemóis: o nome é o do penúltimo bemol — exceção: Fá maior, de um bemol só.",
      "As posições dos acidentes na pauta seguem a clave: a mesma armadura se desenha diferente em Sol, Dó e Fá.",
    ],
    roteiro: [
      ["Abertura", 5, "Mostre o início de um hino e pergunte o que aqueles sinais entre a clave e a fórmula estão fazendo ali."],
      ["Conceito e efeito", 15, "Acidentes fixos valendo para a partitura toda, em qualquer oitava; exemplos de notas atingidas longe da armadura."],
      ["Identificação rápida", 15, "As duas dicas (último sustenido +1; penúltimo bemol) treinadas com armaduras variadas nas três claves."],
      ["Aplicação", 10, "Identificar a tonalidade de hinos da base só olhando a armadura."],
      ["Fechamento", 5, "Cada aluno identifica uma armadura sorteada e justifica pela dica."],
    ],
    armadilhas: [
      "Achar que o acidente da armadura vale só para a nota naquela linha: vale para o nome da nota em qualquer oitava.",
      "Aplicar a dica do penúltimo bemol em Fá maior, que é a exceção.",
      "Esquecer de conferir se a tônica está alterada ao usar a dica dos sustenidos.",
    ],
    pratica: [
      "Desenhar as armaduras mais usadas do hinário na clave do instrumento e nomear cada escala.",
      "Identificar a tonalidade de cinco hinos só pela armadura.",
    ],
    pools: ["tonalidade-bemois", "tonalidade-sustenidos"],
    visuais: [
      { spec: { kind: "armadura", acidente: "bemol", qtd: 3 }, legenda: "Armadura de 3 bemóis (Si, Mi, Lá) — Mi bemol maior" },
      { spec: { kind: "armadura", acidente: "sustenido", qtd: 2 }, legenda: "Armadura de 2 sustenidos (Fá, Dó) — Ré maior" },
    ],
  },
  {
    item: "7.2", periodo: 3, fase: 7, titulo: "Fórmula de compasso em 9", pagina: 68,
    objetivo: "O aluno lê as fórmulas em 9 do hinário (9/8 e 9/4) contando nove pulsos por compasso.",
    ensinar: [
      "Fórmula em 9: nove pulsos por compasso; o número de baixo diz a figura de cada pulso.",
      "9/8: nove pulsos de colcheia. 9/4: nove pulsos de semínima.",
      "É o compasso 'em 3' ampliado: três grupos de três pulsos, como se verá no movimento alternativo.",
    ],
    roteiro: [
      ["Abertura", 5, "Conte nove pulsos em coro e pergunte como agrupar para não se perder."],
      ["As fórmulas em 9", 10, "9/8 e 9/4 lado a lado; relação com o compasso em 3 já conhecido."],
      ["Soma dos pulsos", 15, "Montar e conferir compassos de 9/8 somando as figuras em pulsos de colcheia."],
      ["Aplicação", 10, "Contar os pulsos de compassos de um hino em 9/8 da base."],
      ["Fechamento", 5, "Resumo: nove pulsos, figura do pulso no número de baixo."],
    ],
    armadilhas: [
      "Confundir 9/8 com 3/4 de tercinas: a escrita e a organização são diferentes.",
      "Perder a conta no meio do compasso por não agrupar os pulsos de três em três.",
    ],
    pratica: [
      "Escrever compassos de 9/8 com combinações variadas somando nove pulsos.",
    ],
    pools: ["formula-9-8"],
    visuais: [{ spec: { kind: "compasso", clave: "sol", formula: [9, 8], notas: [{ pos: 4, figura: "colcheia" }, { pos: 4, figura: "colcheia" }, { pos: 4, figura: "colcheia" }] }, legenda: "9/8 — nove pulsos de colcheia (início do compasso)" }],
  },
  {
    item: "7.3", periodo: 3, fase: 7, titulo: "Movimento de solfejo em 9", pagina: 68,
    objetivo: "O aluno conduz os nove pulsos com velocidade constante, ampliando o gesto nos deslocamentos maiores.",
    ensinar: [
      "O padrão em 9 distribui os nove pulsos em pontos distintos, com o tempo 1 embaixo.",
      "A velocidade da pulsação é constante, mesmo quando a distância entre pontos é maior ou menor.",
      "Os movimentos entre os pontos 3–4 e 6–7 são mais amplos, para atravessar a janela sem acelerar.",
    ],
    roteiro: [
      ["Abertura", 5, "Conduza em 9 e peça que a turma conte os pulsos seguindo a mão."],
      ["O padrão em 9", 15, "Ponto a ponto, devagar; atenção aos deslocamentos amplos do 3º e do 6º movimentos."],
      ["Leitura conduzida", 20, "Exercícios da fase em 9/8, em rodízio de regentes, com metrônomo de apoio."],
      ["Fechamento", 5, "Um minuto de condução em 9 sem acelerar nos trechos curtos do padrão."],
    ],
    armadilhas: [
      "Acelerar onde os pontos são próximos e arrastar onde são distantes: o pulso não muda, o gesto é que amplia.",
      "Perder a referência do tempo 1 num padrão longo.",
    ],
    exerciciosMSA: "Exercícios 43 e 44 do MSA (págs. 69–70): fórmula correta e leitura conduzida em 9.",
    pratica: [
      "Conduzir em 9 um trecho de hino em 9/8 contando os pulsos em voz baixa.",
    ],
  },
  {
    item: "7.4", periodo: 3, fase: 7, titulo: "Movimento alternativo para solfejo em 9", pagina: 70,
    objetivo: "O aluno conduz 9/8 e 9/4 em três tempos agrupados, para andamentos mais rápidos.",
    ensinar: [
      "Em andamento rápido, os nove pulsos se agrupam de três em três: três tempos por compasso.",
      "O gesto é o padrão em 3 já aprendido (pág. 37), com cada tempo valendo três pulsos.",
      "O agrupamento se aprofunda na Fase 11 (compasso composto); aqui, aprende-se a fazer.",
    ],
    roteiro: [
      ["Abertura", 5, "Conduza o mesmo trecho em 9 pulsos e em 3 tempos; pergunte qual acompanha o andamento do hino."],
      ["O agrupamento", 10, "Três pulsos por tempo, gesto em 3; contar a subdivisão até firmar."],
      ["Leitura conduzida", 20, "Exercícios da fase conduzidos em 3, alternando com a condução em 9."],
      ["Aplicação", 10, "Conduzir um hino em 9/8 em três tempos, sentindo os três grupos."],
      ["Fechamento", 5, "Resumo: nove pulsos escritos, três tempos conduzidos quando o andamento pede."],
    ],
    armadilhas: [
      "Agrupar os pulsos de forma desigual e deformar o compasso.",
      "Acelerar ao passar para o gesto em 3.",
    ],
    exerciciosMSA: "Exercícios 45 a 47 do MSA (pág. 71), incluindo solfejar o hino 269.",
    pratica: [
      "Alternar sistemas conduzidos em 9 e em 3 no mesmo hino em 9/8.",
    ],
    pools: ["formula-9-8"],
  },
  {
    item: "7.5", periodo: 3, fase: 7, titulo: "Fórmula de compasso em 12", pagina: 72,
    objetivo: "O aluno lê a fórmula 12/8 contando doze pulsos de colcheia por compasso.",
    ensinar: [
      "No hinário, a fórmula em 12 é o 12/8: doze pulsos de colcheia por compasso.",
      "É o compasso 'em 4' ampliado: quatro grupos de três pulsos.",
      "A soma das figuras se confere em pulsos de colcheia, como nas outras fórmulas compostas.",
    ],
    roteiro: [
      ["Abertura", 5, "Conte doze pulsos em coro agrupando de três em três."],
      ["A fórmula 12/8", 10, "Doze pulsos de colcheia; relação com o 4/4 e com os agrupamentos já vistos."],
      ["Soma dos pulsos", 15, "Montar e conferir compassos de 12/8 somando em colcheias."],
      ["Aplicação", 10, "Contar os pulsos de compassos de um hino em 12/8 da base."],
      ["Fechamento", 5, "Resumo: doze pulsos, quatro grupos de três."],
    ],
    armadilhas: [
      "Tratar 12/8 como 4/4 com notas 'picadas' e perder a subdivisão em três.",
      "Errar a soma por contar em semínimas em vez de colcheias.",
    ],
    pratica: [
      "Escrever compassos de 12/8 somando doze pulsos de colcheia.",
    ],
    pools: ["formula-12-8"],
  },
  {
    item: "7.6", periodo: 3, fase: 7, titulo: "Movimento de solfejo em 12", pagina: 72,
    objetivo: "O aluno conduz os doze pulsos com pulso constante e gestos amplos nos deslocamentos maiores.",
    ensinar: [
      "O padrão em 12 distribui os doze pulsos em pontos distintos, com o tempo 1 embaixo.",
      "Movimentos mais amplos entre os pontos 3–4, 6–7 e 9–10, sem mudar a velocidade da pulsação.",
    ],
    roteiro: [
      ["Abertura", 5, "Conduza em 12 e peça que a turma conte os pulsos seguindo a mão."],
      ["O padrão em 12", 15, "Ponto a ponto, devagar, marcando os três deslocamentos amplos."],
      ["Leitura conduzida", 20, "Exercício da fase em 12/8, em rodízio de regentes."],
      ["Fechamento", 5, "Um minuto de condução em 12 com metrônomo, sem acelerar."],
    ],
    armadilhas: [
      "Acelerar nos trechos de pontos próximos do padrão.",
      "Perder a contagem dos grupos e não saber em que quarto do compasso está.",
    ],
    exerciciosMSA: "Exercício 48 do MSA (pág. 73): leitura conduzida em 12.",
    pratica: [
      "Conduzir em 12 um trecho em 12/8 contando os pulsos em voz baixa.",
    ],
  },
  {
    item: "7.7", periodo: 3, fase: 7, titulo: "Movimento alternativo para solfejo em 12", pagina: 73,
    objetivo: "O aluno conduz 12/8 em quatro tempos agrupados e consolida a leitura nas três claves.",
    ensinar: [
      "Em andamento rápido, os doze pulsos se agrupam de três em três: quatro tempos por compasso.",
      "O gesto é o padrão em 4 já aprendido (pág. 30), com cada tempo valendo três pulsos.",
      "Daqui em diante, os exercícios de leitura métrica vêm com as claves definidas, em três versões (Sol, Dó e Fá, cada uma com sua cor): estuda-se primeiro a versão da clave do instrumento, até firmar, e só depois as outras.",
      "Sem indicação de velocidade nos exercícios: manter andamento constante, de preferência com metrônomo, subindo aos poucos.",
    ],
    roteiro: [
      ["Abertura", 5, "Conduza o mesmo trecho em 12 pulsos e em 4 tempos; compare a sensação."],
      ["O agrupamento", 10, "Três pulsos por tempo, gesto em 4; subdivisão contada até firmar."],
      ["Leitura nas claves", 25, "Exercícios da fase na versão da clave de cada aluno, conduzindo em 4 e com metrônomo."],
      ["Fechamento", 5, "Resumo dos agrupamentos: 6 em 2, 9 em 3, 12 em 4 — sempre de três em três."],
    ],
    armadilhas: [
      "Querer ler as três versões de clave ao mesmo tempo antes de firmar a do instrumento.",
      "Acelerar ao passar para o gesto em 4.",
      "Estudar sem metrônomo e deixar o andamento oscilar nos exercícios longos.",
    ],
    exerciciosMSA: "Exercícios 49 a 61 do MSA (págs. 73–79), incluindo solfejar o hino 67; versões em clave de Sol, Dó e Fá.",
    pratica: [
      "Leitura métrica diária na clave do instrumento, com metrônomo e andamento registrado.",
    ],
    pools: ["formula-12-8"],
  },
  // ---------- 3º período · Fases 8 e 9 ----------
  {
    item: "8.1", periodo: 3, fase: 8, titulo: "Tonalidade", pagina: 80,
    objetivo: "O aluno identifica a tonalidade de um hino pela armadura e entende o papel da tônica como centro.",
    ensinar: [
      "Tonalidade é a organização da música em torno da tônica (grau I): a peça usa essencialmente as notas de uma escala e 'gira' em torno dela.",
      "Nos hinos, a última nota do baixo é sempre a tônica, dando a sensação de conclusão.",
      "Tonalidade e escala têm as mesmas notas e acidentes, mas na tonalidade as notas não precisam vir em sequência.",
      "Todos os hinos estão em tonalidades maiores (com alterações momentâneas raras, como no compasso 9 do hino 385).",
      "Identifica-se a tonalidade pela armadura de clave — nunca pela última nota do soprano, que nem sempre é a tônica (o MSA cita o hino 208).",
    ],
    roteiro: [
      ["Abertura", 5, "Toque o fim de um hino parando antes da última nota do baixo; pergunte o que falta para concluir."],
      ["Conceito", 15, "Centro tonal, papel da tônica e diferença entre escala (sequência) e tonalidade (organização)."],
      ["Identificação", 15, "Identificar tonalidades pela armadura, com as dicas da Fase 7, em hinos variados da base."],
      ["A armadilha do soprano", 5, "Mostrar um hino em que o soprano não termina na tônica e reforçar: quem manda é a armadura (e o baixo confirma)."],
      ["Fechamento", 5, "Cada aluno identifica a tonalidade de um hino sorteado e justifica."],
    ],
    armadilhas: [
      "Identificar a tonalidade pela última nota do soprano.",
      "Confundir tonalidade com escala: uma é o campo de notas organizado em torno da tônica; a outra é a sequência ordenada.",
    ],
    exerciciosMSA: "Exercícios 1 a 3 do MSA (pág. 81): desenhar armaduras, localizar tonalidades no hinário e ligar tonalidade ao número de acidentes.",
    pratica: [
      "Localizar no hinário dois hinos de cada tonalidade pedida no exercício do MSA.",
    ],
    exemplos: [
      "Hino 208: o soprano não termina na tônica — a tonalidade se lê na armadura.",
      "Hino 385, compasso 9: alteração momentânea para tonalidade menor, exceção que confirma a regra.",
    ],
    pools: ["tonalidade-bemois", "tonalidade-sustenidos"],
  },
  {
    item: "8.2", periodo: 3, fase: 8, titulo: "Acidentes ocorrentes e de precaução", pagina: 82,
    objetivo: "O aluno aplica as regras de duração dos acidentes dentro do compasso e reconhece o acidente de precaução.",
    ensinar: [
      "Acidente ocorrente fica à esquerda da nota e altera essa nota e todas as de mesmo nome e mesma altura dentro do compasso.",
      "Além de sustenido e bemol: dobrado sustenido sobe dois semitons (um tom), dobrado bemol desce dois, e o bequadro anula qualquer alteração, voltando à altura original.",
      "Ligadura de valor entre compassos prolonga o efeito do acidente para a nota ligada, mas não contamina as outras notas iguais daquele compasso.",
      "O acidente vale dentro do compasso mesmo se houver barra dupla no meio dele (o MSA mostra o caso do hino 7).",
      "Acidente de precaução repete uma alteração que já vale (pela armadura ou pelo compasso) só para evitar erro de leitura (ex.: hino 14).",
    ],
    roteiro: [
      ["Abertura", 5, "Mostre um compasso com um Fá sustenido e três Fás depois; pergunte quantos soam alterados."],
      ["Regras do ocorrente", 15, "Validade no compasso, mesma altura, dobrados e bequadro, com exemplos escritos."],
      ["Casos especiais", 10, "Ligadura atravessando a barra e barra dupla no meio do compasso: o que continua valendo e o que não."],
      ["Precaução", 5, "Reconhecer o acidente repetido sem necessidade e por que ele está ali."],
      ["Aplicação", 10, "Num trecho de hino, marcar todas as notas atingidas por cada acidente."],
    ],
    armadilhas: [
      "Achar que o acidente ocorrente vale para o resto da peça: ele morre na barra de compasso (salvo a nota ligada).",
      "Aplicar o acidente a notas de mesmo nome em outra oitava dentro do compasso: a regra é mesma altura.",
      "Confundir acidente de precaução com mudança de altura: ele só confirma o que já valia.",
    ],
    exerciciosMSA: "Exercícios 62 a 66 do MSA (págs. 84–85): leitura com acidentes ocorrentes e de precaução.",
    pratica: [
      "Marcar, num hino, cada acidente ocorrente e todas as notas que ele atinge.",
    ],
    exemplos: [
      "Hino 7, 3º sistema: o Ré continua bemolizado depois da barra dupla por estar no mesmo compasso.",
      "Hino 14, 1º sistema: acidentes de precaução repetindo armadura e ocorrente do compasso.",
    ],
    visuais: [{ spec: { kind: "acidente", acidente: "bequadro" }, legenda: "Bequadro — anula sustenido, bemol e dobrados" }],
  },
  {
    item: "9.1", periodo: 3, fase: 9, titulo: "Barra de compasso — repetição", pagina: 86,
    objetivo: "O aluno lê ritornello e casas de repetição e executa a forma dos hinos com 'Final'.",
    ensinar: [
      "Barra de início de repetição: linha grossa, linha fina e dois pontos; barra de fim: dois pontos, linha fina e linha grossa. Usam-se sempre em conjunto.",
      "Sem outro sinal, toca-se duas vezes o trecho entre as barras e segue-se adiante.",
      "Casas de ritornello mudam os últimos compassos: na 1ª passagem toca-se a casa 1; na repetição, pula-se a casa 1 e toca-se a casa 2 (e a 3, se houver, numa nova repetição).",
      "Nos hinos, todos os sinais de repetição usam casas de ritornello.",
      "Hinos com 'Final': tocam-se todas as estrofes e, só depois da última, a seção Final uma única vez (ex.: hino 41); reconhecem-se pelo ritornello já no início e pelas casas no fim da estrofe.",
    ],
    roteiro: [
      ["Abertura", 5, "Mostre o fim de uma estrofe com casas 1 e 2 e pergunte o caminho que a leitura faz."],
      ["Ritornello e casas", 15, "Início, fim e casas: desenhar o mapa da leitura e percorrê-lo com o dedo na partitura."],
      ["Forma com 'Final'", 10, "Estrofes repetidas e Final único no fim, com o exemplo do hino 41."],
      ["Aplicação", 15, "Em duplas, traçar o caminho completo de um hino com 2 casas e de um com 3 casas, compasso a compasso."],
      ["Fechamento", 5, "Resumo: casa 1 só na ida, casa 2 na volta, Final só depois da última estrofe."],
    ],
    armadilhas: [
      "Tocar a casa 1 também na repetição, ou pular direto para a casa 2 na primeira passagem.",
      "Tocar a seção 'Final' a cada estrofe em vez de só no encerramento.",
      "Confundir barra de repetição com barra dupla de seção: os dois pontos são a assinatura do ritornello.",
    ],
    exerciciosMSA: "Exercícios 67 a 71 do MSA (págs. 88–92): leitura com repetições nas três claves.",
    pratica: [
      "Traçar por escrito o caminho de leitura de um hino com casas, numerando as passagens.",
    ],
    exemplos: [
      "Duas casas de ritornello: hinos 21, 63, 298, 372 e 459.",
      "Três casas: hinos 6, 41, 42, 272, 457, 465 e 475.",
    ],
    visuais: [{ spec: { kind: "simbolo", simbolo: "repeticao" }, legenda: "Barra de fim de repetição (ritornello)" }],
  },
  // ---------- 4º período · Fase 10 ----------
  {
    item: "10.1", periodo: 4, fase: 10, titulo: "Dinâmica", pagina: 93,
    objetivo: "O aluno gradua a intensidade com naturalidade, usando a dinâmica natural dos hinos e os sinais quando aparecem.",
    ensinar: [
      "Dinâmica é a variação gradual da intensidade, para mais forte ou mais fraco.",
      "No hinário não há indicação de dinâmica escrita: segue-se a dinâmica natural, conforme o discurso musical e a poesia do hino.",
      "Quando escrita, gradua-se em termos italianos: do molto pianissimo ao molto fortissimo, passando por pp, p, mp, mf, f, ff.",
      "Crescendo e decrescendo são os sinais de aumento e diminuição gradual; sem dinâmica inicial/final indicada, sobe-se ou desce-se um nível apenas.",
      "A dinâmica é sempre gradual e relativa ao instrumento: o pp de um oboé não é o pp de um clarinete; cada um executa dentro dos limites do seu instrumento, sem sobressair no conjunto.",
      "Nos ensaios, o sinal de mão do regente para aumentar ou diminuir também se atende gradualmente, um nível de cada vez.",
    ],
    roteiro: [
      ["Abertura", 5, "Cante uma frase toda no mesmo volume e depois com dinâmica natural; pergunte qual acompanha melhor o sentido."],
      ["Conceito e gradações", 15, "Dinâmica natural dos hinos, escala de termos italianos e sinais de crescendo/decrescendo."],
      ["Um nível de cada vez", 10, "Praticar crescendos curtos subindo um nível (mp para mf), sem saltar para ff."],
      ["Aplicação no hino", 15, "Montar o plano de dinâmica natural de um hino conforme a poesia e executar com o grupo."],
      ["Fechamento", 5, "Resumo: dinâmica é gradual, relativa e a serviço do sentido do hino."],
    ],
    armadilhas: [
      "Tratar crescendo como ordem de acelerar: é intensidade, não andamento.",
      "Saltar de pp para ff num sinal de crescendo sem dinâmica indicada: sobe-se um nível.",
      "Exigir o mesmo volume absoluto de instrumentos diferentes e desequilibrar o conjunto.",
      "Tocar o hino inteiro num volume só por não haver dinâmica escrita: a natural é obrigatória.",
    ],
    exerciciosMSA: "Exercícios 72 a 76 do MSA (págs. 94–99): leitura nas três claves com atenção à execução.",
    pratica: [
      "Escrever o plano de dinâmica natural de um hino, frase a frase, justificando pela poesia.",
    ],
    exemplos: [
      "O MSA indica o hino 55 como exemplo sonoro de dinâmica natural (QR Code da pág. 93).",
    ],
    visuais: [
      { spec: { kind: "simbolo", simbolo: "crescendo" }, legenda: "Crescendo — aumento gradual da intensidade" },
      { spec: { kind: "simbolo", simbolo: "decrescendo" }, legenda: "Decrescendo — diminuição gradual da intensidade" },
    ],
  },
  // ---------- 4º período · Fase 11 ----------
  {
    item: "11.1", periodo: 4, fase: 11, titulo: "Acento métrico", pagina: 100,
    objetivo: "O aluno percebe a hierarquia de tempos fortes e fracos sem precisar acentuar artificialmente.",
    ensinar: [
      "Como nas palavras, em que uma sílaba é tônica, cada compasso tem tempos de acentuação diferente: esse é o acento métrico.",
      "Em 4/4: 1º tempo forte, 2º fraco, 3º meio forte, 4º fraco. O padrão muda conforme a fórmula e permite reconhecer a fórmula só ouvindo.",
      "O acento métrico não se executa aumentando o volume no tempo forte: ele aparece naturalmente quando a métrica escrita é respeitada.",
      "A poesia dos hinos foi preparada com o acento métrico em mente: as sílabas tônicas caem, em geral, nos tempos fortes.",
      "Articular com precisão a nota do início de cada compasso (sem ligar nem prolongar a anterior fora da métrica) já produz o acento sutil necessário para a irmandade encaixar as palavras.",
    ],
    roteiro: [
      ["Abertura", 5, "Fale palavras com a tônica deslocada ('con-DU-zir') e mostre como o acento muda o sentido; leve a ideia para o compasso."],
      ["Hierarquia dos tempos", 15, "Forte, fraco, meio forte em 4/4 e o padrão correspondente em 3/4 e 2/4, marcados com palmas diferenciadas só para estudo."],
      ["Ouvir a fórmula", 10, "Toque trechos sem mostrar a partitura e a turma identifica a fórmula pelos acentos."],
      ["Aplicação", 10, "Cantar um hino respeitando a métrica escrita, sem forçar acentos, e perceber o acento natural."],
      ["Fechamento", 5, "Resumo: o acento métrico se sente e se respeita; não se martela."],
    ],
    armadilhas: [
      "Acentuar com volume todo tempo forte, quebrando a linha musical e a poesia.",
      "Ligar ou prolongar a nota anterior sobre o início do compasso e apagar a articulação que marca o tempo forte.",
    ],
    pratica: [
      "Marcar F, mF e f sobre os tempos de compassos de um hino em 4/4 e de um em 3/4.",
    ],
  },
  {
    item: "11.2", periodo: 4, fase: 11, titulo: "Compasso simples", pagina: 101,
    objetivo: "O aluno reconhece compassos simples pela unidade de tempo de subdivisão binária.",
    ensinar: [
      "Unidade de tempo (U.T.) é a figura que vale um tempo, indicada pelo número inferior da fórmula.",
      "Compasso simples: a U.T. é figura simples (mínima, semínima ou colcheia), que se divide em duas partes iguais — subdivisão binária.",
      "Atalho de identificação nos hinos: número superior 2, 3 ou 4 indica compasso simples (binário, ternário ou quaternário simples).",
    ],
    roteiro: [
      ["Abertura", 5, "Divida um tempo de semínima em duas colcheias e pergunte em quantas partes o tempo se partiu."],
      ["Conceito", 15, "U.T., subdivisão binária e o atalho do número superior (2, 3, 4)."],
      ["Classificação", 15, "Classificar fórmulas variadas como binário, ternário ou quaternário simples, justificando pela U.T."],
      ["Aplicação", 10, "Num hino em compasso simples, subdividir os tempos em voz alta contando as metades."],
      ["Fechamento", 5, "Resumo: simples divide o tempo em dois."],
    ],
    armadilhas: [
      "Classificar só pelo número de cima sem olhar a U.T. quando a fórmula foge do padrão do hinário.",
      "Confundir 'simples' com 'fácil': o nome fala da subdivisão, não da dificuldade.",
    ],
    pratica: [
      "Classificar as fórmulas de dez hinos da base e dizer a U.T. de cada uma.",
    ],
    pools: ["formula-4-4", "formula-3-4"],
  },
  {
    item: "11.3", periodo: 4, fase: 11, titulo: "Compasso composto", pagina: 102,
    objetivo: "O aluno entende o agrupamento de três pulsos por tempo e conduz 6, 9 e 12 como 2, 3 e 4 tempos.",
    ensinar: [
      "Compasso composto: cada tempo se divide em três pulsos iguais — subdivisão ternária; a U.T. é uma figura pontuada.",
      "Atalho nos hinos: número superior 6, 9 ou 12 indica composto (binário, ternário ou quaternário composto).",
      "No andamento dos hinos, agrupam-se os pulsos de três em três: 6 vira 2 tempos, 9 vira 3, 12 vira 4, com os acentos dos compassos simples correspondentes.",
      "Os gestos de condução são os mesmos dos compassos simples em 2, 3 e 4 — é o movimento alternativo já praticado nas Fases 5 e 7, agora com o porquê.",
      "Solfejar compasso composto equivale a solfejar o simples correspondente com tercinas.",
    ],
    roteiro: [
      ["Abertura", 5, "Conduza um 6/8 em seis gestos e depois em dois; pergunte qual mostra os tempos de verdade."],
      ["Conceito", 15, "Subdivisão ternária, U.T. pontuada e o mapa 6→2, 9→3, 12→4 com os acentos de cada um."],
      ["Equivalência com tercinas", 10, "Solfejar o mesmo padrão como 2/4 com tercinas e como 6/8, ouvindo a igualdade."],
      ["Aplicação", 10, "Conduzir hinos em 6/8, 9/8 e 12/8 nos tempos agrupados."],
      ["Fechamento", 5, "Resumo: composto divide o tempo em três; conduz-se pelos tempos, não pelos pulsos."],
    ],
    armadilhas: [
      "Reger 6/8 em seis gestos iguais no andamento normal do hino, apagando os dois tempos reais.",
      "Achar que a U.T. do 6/8 é a colcheia: a colcheia é o pulso; o tempo é a semínima pontuada.",
    ],
    pratica: [
      "Classificar fórmulas da base em simples/composto e dizer quantos tempos se conduz em cada uma.",
    ],
    pools: ["formula-6-8", "formula-9-8", "formula-12-8"],
  },
  {
    item: "11.4", periodo: 4, fase: 11, titulo: "Compassos alternados", pagina: 105,
    objetivo: "O aluno lê hinos em que duas fórmulas de compasso se alternam compasso a compasso.",
    ensinar: [
      "Compassos alternados juntam duas ou mais fórmulas diferentes, aplicadas alternadamente a cada compasso; no hinário, são sempre duas.",
      "As fórmulas podem vir escritas no início, junto à armadura, ou em cada compasso alternado.",
      "No hinário, elas vêm escritas em cada compasso, para facilitar a leitura e a regência.",
      "A condução muda de padrão a cada compasso, conforme a fórmula dele — o pulso, porém, se mantém.",
    ],
    roteiro: [
      ["Abertura", 5, "Mostre um trecho com fórmulas trocando a cada compasso e pergunte como conduzir sem se perder."],
      ["Conceito", 10, "Duas fórmulas alternadas, onde elas vêm escritas e o que muda na leitura."],
      ["Leitura e condução", 20, "Solfejar trecho alternado trocando o padrão de gesto a cada compasso, sem quebrar o pulso."],
      ["Aplicação", 10, "Localizar as fórmulas alternadas num hino e marcar onde o padrão de condução troca."],
      ["Fechamento", 5, "Resumo: a fórmula manda em cada compasso; o pulso costura tudo."],
    ],
    armadilhas: [
      "Continuar conduzindo no padrão do compasso anterior depois da troca de fórmula.",
      "Acelerar ou arrastar na virada de compasso para 'compensar' a diferença de tempos.",
    ],
    exerciciosMSA: "Exercícios 77 a 81 do MSA (págs. 106–110): leitura com compassos alternados nas três claves.",
    pratica: [
      "Conduzir um trecho alternado contando os tempos de cada compasso em voz alta.",
    ],
    exemplos: [
      "O MSA exemplifica com o hino 415, de compassos alternados escritos compasso a compasso.",
    ],
  },
  // ---------- 4º período · Fase 12 ----------
  {
    item: "12.1", periodo: 4, fase: 12, titulo: "Síncopa", pagina: 111,
    objetivo: "O aluno reconhece a síncopa como deslocamento do acento e a executa sem acentuar, no estilo dos hinos.",
    ensinar: [
      "Síncopa: som articulado em tempo fraco (ou parte fraca) e prolongado sobre o tempo forte seguinte, que fica sem ataque — o acento esperado é suprimido.",
      "Regular: notas de mesma duração. Irregular: durações diferentes.",
      "Em outros estilos (música popular, jazz) a síncopa costuma ser acentuada, e o compositor pode pedir esse acento com sinal próprio.",
      "Nos hinos, acentuar a síncopa descaracteriza o estilo sacro e a acentuação da poesia: mantém-se a mesma dinâmica e o acento métrico é sentido naturalmente — sem reforçar nem enfraquecer a nota sincopada.",
    ],
    roteiro: [
      ["Abertura", 5, "Toque um ritmo com síncopa e o mesmo sem; pergunte onde o tempo forte 'sumiu'."],
      ["Conceito", 15, "Ataque no fraco prolongado sobre o forte; regular × irregular, com desenho dos acentos deslocados."],
      ["Execução no estilo", 15, "Cantar trecho sincopado de hino sem acentuar a síncopa e sem reduzir o som dela: dinâmica constante."],
      ["Aplicação", 10, "Localizar síncopas num hino e marcar os tempos fortes suprimidos."],
      ["Fechamento", 5, "Resumo: síncopa desloca o acento; no hino, ela se executa sem golpe."],
    ],
    armadilhas: [
      "Acentuar a nota sincopada como na música popular, quebrando a poesia e o estilo.",
      "Reduzir o som da síncopa para 'mostrar' que ela está no tempo fraco: também está errado.",
      "Chamar de síncopa qualquer nota em tempo fraco: sem prolongamento sobre o forte, é contratempo.",
    ],
    pratica: [
      "Marcar as síncopas de um hino e cantá-lo mantendo a dinâmica constante nelas.",
    ],
    exemplos: [
      "Hino 261: as síncopas da melodia não devem ser acentuadas nem enfraquecidas.",
    ],
  },
  {
    item: "12.2", periodo: 4, fase: 12, titulo: "Contratempo", pagina: 112,
    objetivo: "O aluno reconhece o contratempo e o distingue da síncopa e do ritmo inicial acéfalo.",
    ensinar: [
      "Contratempo: notas executadas em tempo fraco (ou parte fraca), com os tempos fortes preenchidos por pausas.",
      "Regular: pausa e nota de mesma duração. Irregular: durações diferentes.",
      "Diferença para a síncopa: no contratempo não há prolongamento sobre o forte — o forte é silêncio.",
      "Contratempo no meio do hino é só contratempo; no primeiro tempo do hino, ele ganha o nome de ritmo inicial acéfalo (Fase 13).",
    ],
    roteiro: [
      ["Abertura", 5, "Bata palmas só nos tempos fracos com silêncio nos fortes e pergunte onde está o tempo forte."],
      ["Conceito", 10, "Pausa no forte, nota no fraco; regular × irregular."],
      ["Contraste com a síncopa", 10, "Mesmo desenho rítmico com e sem prolongamento sobre o forte: nomear cada caso."],
      ["Aplicação", 15, "Solfejar trecho com contratempos contando os tempos fortes em silêncio, sem antecipar a entrada."],
      ["Fechamento", 5, "Resumo: contratempo é ataque no fraco com forte em pausa."],
    ],
    armadilhas: [
      "Antecipar a nota do contratempo e cair no tempo forte.",
      "Chamar de acéfalo um contratempo no meio do hino: acéfalo é só no início.",
    ],
    exerciciosMSA: "Exercícios 82 a 89 do MSA (págs. 113–116), incluindo solfejar os hinos 403, 404 e 408 nas velocidades indicadas.",
    pratica: [
      "Solfejar padrões de contratempo com metrônomo, contando os fortes em silêncio.",
    ],
    exemplos: [
      "Hino 303: contratempo no fim da estrofe — contratempo comum, não ritmo acéfalo, por estar no meio do hino.",
    ],
  },
  // ---------- 4º período · Fase 13 ----------
  {
    item: "13.1", periodo: 4, fase: 13, titulo: "Ritmos iniciais", pagina: 118,
    objetivo: "O aluno classifica o início do hino como tético, anacrúsico ou acéfalo e prepara a entrada conforme o tipo.",
    ensinar: [
      "Ritmo inicial classifica como a partitura começa — e só o começo: nunca aparece no meio do hino.",
      "Tético: primeira nota no primeiro tempo do primeiro compasso, o tempo forte (ex.: hino 1).",
      "Anacrúsico: notas iniciais (anacruses) antes do primeiro compasso, como um compasso 'zero', sem pausas escritas para completar; vale até metade do compasso binário/quaternário ou dois terços do ternário (ex.: hino 39).",
      "No anacrúsico, o último compasso costuma vir incompleto para compensar a anacruse — ajuste comum, mas não obrigatório (o hino 362 não o tem).",
      "Acéfalo: início por contratempo, com o primeiro tempo ocupado por pausa escrita ou não; as notas do primeiro compasso passam da metade (binário/quaternário) ou de dois terços (ternário). No hinário há só dois, sem pausa escrita: hinos 208 e 377.",
    ],
    roteiro: [
      ["Abertura", 5, "Cante o começo de três hinos de tipos diferentes e pergunte onde está o tempo forte em cada um."],
      ["Os três tipos", 20, "Tético, anacrúsico e acéfalo com desenho em relação à barra, limites de cada um e exemplos do hinário."],
      ["Ajuste do último compasso", 5, "Conferir a compensação da anacruse no fim do hino 39 e a ausência dela no 362."],
      ["Classificação e entrada", 15, "Classificar inícios de hinos da base e praticar a entrada de cada tipo com gesto de preparo."],
      ["Fechamento", 5, "Resumo: tético começa no forte, anacrúsico antes dele, acéfalo depois dele."],
    ],
    armadilhas: [
      "Chamar de anacruse qualquer nota antes da barra sem conferir o limite de metade/dois terços do compasso.",
      "Procurar pausas escritas antes da anacruse: elas não são grafadas.",
      "No acéfalo, preencher o tempo forte vazio antecipando a entrada.",
      "Aplicar os nomes no meio do hino: ritmo inicial é só do início.",
    ],
    exerciciosMSA: "Exercícios 90 a 95 do MSA (págs. 122–124), incluindo solfejar os hinos 433 e 440.",
    pratica: [
      "Classificar o ritmo inicial de dez hinos da base antes de cantar o começo de cada um.",
    ],
    exemplos: [
      "Hino 1: tético. Hino 39: anacrúsico com ajuste no último compasso. Hino 362: anacrúsico sem ajuste.",
      "Hinos 208 e 377: os únicos acéfalos do hinário, sem pausa inicial escrita.",
    ],
    pools: ["ritmo-tetico", "ritmo-anacrusico", "ritmo-acefalo"],
  },
  // ---------- 4º período · Fase 14 ----------
  {
    item: "14.1", periodo: 4, fase: 14, titulo: "Notas pontuadas — diferenças na subdivisão", pagina: 126,
    objetivo: "O aluno executa colcheia pontuada + semicolcheia na proporção exata, sem virar tercina nem fusa.",
    ensinar: [
      "A proporção entre as figuras deve ser respeitada sempre; o caso crítico é a colcheia pontuada seguida de semicolcheia.",
      "Subdividindo: o tempo se parte em semicolcheias e a colcheia pontuada ocupa três delas, restando uma para a semicolcheia — proporção 3 para 1.",
      "Erros típicos: esticar a semicolcheia até virar movimento de tercina, ou encolhê-la até soar como fusa.",
      "Grafia idêntica pode ter subdivisão em velocidades diferentes conforme a fórmula e o andamento: o MSA compara os hinos 19 e 118, em que a mesma escrita pede proporções sentidas de forma distinta — quem lê um com a subdivisão do outro deforma a semicolcheia.",
    ],
    roteiro: [
      ["Abertura", 5, "Toque o padrão pontuado de três jeitos (certo, tercina, fusa) e peça que a turma identifique o correto."],
      ["A subdivisão", 15, "Bi-subdividir o tempo em semicolcheias e contar 3+1 em voz alta, com metrônomo lento."],
      ["Execução", 15, "Solfejo rítmico com padrões pontuados, primeiro contando a subdivisão, depois só sentindo."],
      ["Grafia igual, subdivisão diferente", 10, "Comparar os casos dos hinos 19 e 118 e executar cada um na sua proporção."],
      ["Fechamento", 5, "Resumo: pontuada vale três partes, a seguinte vale uma — nem tercina, nem fusa."],
    ],
    armadilhas: [
      "Transformar o padrão em tercina por preguiça de subdividir.",
      "Encolher a semicolcheia até ela soar como fusa, principalmente em andamento rápido.",
      "Ler a grafia idêntica de outro compasso com a subdivisão errada.",
    ],
    exerciciosMSA: "Exercícios 96 a 105 do MSA (págs. 128–129): solfejar hinos como 118, 141, 148, 142 e 181 nas velocidades indicadas.",
    pratica: [
      "Treinar o padrão 3+1 com metrônomo em velocidades crescentes, gravando para conferir a proporção.",
    ],
    exemplos: [
      "Hinos 19 e 118: mesma grafia pontuada, velocidades de subdivisão diferentes — o MSA detalha as contas na pág. 127.",
    ],
    visuais: [{ spec: { kind: "compasso", clave: "sol", formula: [2, 4], notas: [{ pos: 4, figura: "colcheia", ponto: true }, { pos: 4, figura: "semicolcheia" }, { pos: 4, figura: "seminima" }] }, legenda: "Colcheia pontuada + semicolcheia: proporção de 3 para 1 no tempo" }],
  },
  // ---------- 4º período · Fase 15 ----------
  {
    item: "15.1", periodo: 4, fase: 15, titulo: "Andamento", pagina: 130,
    objetivo: "O aluno escolhe o andamento dentro da faixa indicada e mantém a proporção das figuras em qualquer velocidade.",
    ensinar: [
      "Andamento é a indicação de velocidade no início da peça, por expressões italianas (allegro, andante, presto, adagio) ou por marcação numérica.",
      "Nos hinos, a marcação traz mínimo e máximo; recomenda-se ficar perto da média da faixa.",
      "Em qualquer andamento, a proporção entre os valores das figuras se mantém: nada de cortar nota longa no andamento lento nem esticá-la no rápido — inclusive na meia-hora, mais lenta.",
      "O andamento do culto varia com o tipo de serviço, o momento e a comoção da irmandade; o músico acompanha o conjunto e a introdução da organista, sem impor andamento próprio.",
    ],
    roteiro: [
      ["Abertura", 5, "Cante uma frase em dois andamentos e pergunte o que mudou além da velocidade."],
      ["Conceito e faixa", 15, "Expressões italianas, marcação mínimo–máximo e a média recomendada, com cálculo em hinos da base."],
      ["Proporção em qualquer velocidade", 10, "Mesmo trecho lento e rápido com metrônomo, conferindo que as figuras guardam a proporção."],
      ["Aplicação", 10, "Escolher o andamento de um hino pela média da faixa e conduzir a turma nele."],
      ["Fechamento", 5, "Resumo: andamento se escolhe na faixa, se mantém com proporção e se acompanha do conjunto."],
    ],
    armadilhas: [
      "Cortar o valor das figuras longas quando o andamento está lento.",
      "Tentar impor andamento próprio diferente do conjunto e da introdução da organista.",
      "Ignorar a faixa indicada e tocar sempre na mesma velocidade.",
    ],
    pratica: [
      "Calcular a média de andamento de cinco hinos e registrar o bpm escolhido para cada um.",
    ],
    pools: ["andamento"],
  },
  {
    item: "15.2", periodo: 4, fase: 15, titulo: "Modificação de andamento — poco rallentando", pagina: 131,
    objetivo: "O aluno executa o poco rallentando como redução pequena e gradativa, sem cair em ritenuto.",
    ensinar: [
      "Modificações de andamento são indicadas no decorrer da peça; nos hinos, além da fermata, aparece uma única expressão: poco rallentando (poco rall.).",
      "Poco rallentando é uma pequena redução gradativa da velocidade, a partir do ponto marcado.",
      "Gradativa quer dizer proporcional: reduz-se um pouco em cada nota, sem fazer toda a redução de uma vez — redução abrupta seria ritenuto, outra coisa.",
      "O MSA exemplifica com o último compasso do hino 15, nas três últimas notas.",
    ],
    roteiro: [
      ["Abertura", 5, "Toque um final com redução abrupta e outro gradativo; pergunte qual soa como 'poco'."],
      ["Conceito", 10, "Poco rallentando contra ritenuto; onde a redução começa e como ela se distribui."],
      ["Execução guiada", 15, "Finais de frase com redução em degraus contados no metrônomo, depois sem contar."],
      ["Aplicação", 10, "Executar o trecho final do hino 15 respeitando o ponto de início da redução."],
      ["Fechamento", 5, "Resumo: pouco, aos poucos, só onde está marcado."],
    ],
    armadilhas: [
      "Reduzir de uma vez no início do sinal, transformando poco rallentando em ritenuto.",
      "Começar a redução antes do ponto marcado.",
      "Exagerar a redução e arrastar o final do hino.",
    ],
    pratica: [
      "Treinar finais com redução gradativa gravando e conferindo os degraus de andamento.",
    ],
    exemplos: [
      "Hino 15, último compasso: poco rall. nas três últimas notas, a partir da letra 'p' da indicação.",
    ],
  },
  {
    item: "15.3", periodo: 4, fase: 15, titulo: "Modificação indevida de andamento", pagina: 132,
    objetivo: "O aluno só modifica o andamento onde há indicação, sem confundir expressão com velocidade.",
    ensinar: [
      "A modificação de andamento só acontece onde está indicada; fora dali, o andamento se preserva.",
      "Erro comum: fazer poco rallentando indevido na frase final depois da fermata — o MSA mostra o caso do hino 1, em que se deve retomar e manter a velocidade.",
      "Expressão e dinâmica não são andamento: pode-se tocar com mais ou menos intensidade sem mudar a velocidade nem a proporção das figuras.",
    ],
    roteiro: [
      ["Abertura", 5, "Cante um final arrastando sem indicação e pergunte se a partitura pediu aquilo."],
      ["Conceito", 10, "Onde pode e onde não pode modificar; o caso da frase final após a fermata."],
      ["Contraste", 15, "Mesmo trecho com dinâmica variada e andamento firme, depois com andamento oscilando: ouvir a diferença."],
      ["Aplicação", 10, "Executar a frase final de um hino com fermata retomando e mantendo a velocidade."],
      ["Fechamento", 5, "Resumo: sem indicação, andamento constante; expressão se faz com dinâmica, não com relógio."],
    ],
    armadilhas: [
      "Arrastar o final de todo hino por hábito, sem indicação escrita.",
      "Confundir decrescendo com rallentando e diminuir volume e velocidade juntos sem perceber.",
      "Retomar da fermata mais devagar e nunca voltar ao andamento.",
    ],
    exerciciosMSA: "Exercícios 106 e 107 do MSA (págs. 133–134): leitura nas três claves mantendo o andamento.",
    pratica: [
      "Gravar um hino inteiro e conferir com o metrônomo se o andamento se manteve do início ao fim.",
    ],
    exemplos: [
      "Hino 1, frase final após a fermata: retomar e manter a velocidade, sem poco rallentando indevido.",
    ],
  },
  // ---------- 4º período · Fase 16 ----------
  {
    item: "16.1", periodo: 4, fase: 16, titulo: "Frases e semifrases", pagina: 136,
    objetivo: "O aluno enxerga frases e semifrases do hino e fraseia evidenciando início e fim de cada uma.",
    ensinar: [
      "Frase é a unidade musical com sentido de conclusão; nos hinos, normalmente tem 4 compassos, divididos em duas semifrases.",
      "Frasear é evidenciar, com acentuações e dinâmica, o início e o fim de cada frase.",
      "Teste da semifrase: parar nela deixa sensação de que falta algo; a frase completa resolve.",
      "As vírgulas de respiração não definem as semifrases: vírgula maior é respiração normal, menor é respiração curta — há hinos só com vírgulas maiores nas semifrases (ex.: 19) e hinos que misturam (ex.: 26).",
    ],
    roteiro: [
      ["Abertura", 5, "Cante uma semifrase e pare; pergunte se a música 'acabou' ou ficou faltando algo."],
      ["Conceito", 15, "Frase de 4 compassos, duas semifrases, e o que é frasear; exemplo com a estrofe do hino 3 (duas frases, quatro semifrases)."],
      ["Vírgulas não mandam", 5, "Respiração normal × curta; os casos dos hinos 19 e 26."],
      ["Aplicação", 15, "Marcar frases e semifrases de um hino da base e cantar fraseando os inícios e fins."],
      ["Fechamento", 5, "Resumo: frase conclui, semifrase pede continuação, vírgula só manda respirar."],
    ],
    armadilhas: [
      "Definir semifrase só pela vírgula de respiração.",
      "Tocar o hino inteiro sem frasear, como uma linha reta sem pontuação.",
      "Respirar no meio da frase quebrando o sentido, ignorando as vírgulas.",
    ],
    pratica: [
      "Marcar frases e semifrases de dois hinos e cantá-los fraseando.",
    ],
    exemplos: [
      "Hino 3: estrofe com duas frases e quatro semifrases.",
      "Hino 19: só vírgulas maiores dividindo as semifrases. Hino 26: mistura de maiores e menores.",
    ],
    pools: ["frases"],
  },
  {
    item: "16.2", periodo: 4, fase: 16, titulo: "Interpretação musical", pagina: 137,
    objetivo: "O aluno interpreta a partir da inspiração da poesia, e não da fórmula de compasso nem de palavras isoladas.",
    ensinar: [
      "Interpretação é compreender as intenções e sentimentos do compositor e transmiti-los pelo som: é a expressão musical.",
      "Nos hinos, quem determina a execução é a inspiração da poesia — a mensagem da letra — sempre de modo sacro e com reverência.",
      "Não se interpreta por palavras isoladas ou sílabas tônicas, e sim pela mensagem do hino como um todo.",
      "A interpretação considera intensidade, forma de execução e velocidade; não considera a fórmula de compasso: a mesma fórmula pode pedir execuções opostas.",
    ],
    roteiro: [
      ["Abertura", 5, "Toque dois hinos na mesma fórmula com caráter oposto e pergunte o que decidiu a diferença."],
      ["Conceito", 15, "Inspiração da poesia como guia; o que entra (intensidade, execução, velocidade) e o que não entra (fórmula) na decisão."],
      ["Contraste guiado", 15, "Comparar um hino de conversa íntima e suave com um de declaração decidida, na mesma fórmula, e montar a execução de cada um."],
      ["Aplicação", 10, "Ler a poesia de um hino (sem cantar) e propor andamento, dinâmica e caráter antes de tocar."],
      ["Fechamento", 5, "Resumo: interpreta-se a mensagem, não a fórmula."],
    ],
    armadilhas: [
      "Decidir caráter e velocidade pela fórmula de compasso.",
      "Interpretar por uma palavra isolada da letra em vez da mensagem do hino.",
      "Tocar todos os hinos com a mesma dinâmica e o mesmo andamento.",
    ],
    pratica: [
      "Para três hinos, escrever em uma linha a inspiração da poesia e a execução que ela pede.",
    ],
    exemplos: [
      "Hinos 208 e 31 têm a mesma fórmula: o 208 pede suavidade e andamento menor; o 31, decisão e maior intensidade.",
    ],
  },
  {
    item: "16.3", periodo: 4, fase: 16, titulo: "Indicações interpretativas", pagina: 138,
    objetivo: "O aluno executa conforme as indicações de expressão dos hinos e ajusta a dinâmica às circunstâncias do conjunto.",
    ensinar: [
      "Alguns hinos trazem indicação interpretativa impressa: Solene (grandiosidade respeitosa diante da autoridade de Deus), Majestoso (imponente, falando entre nós da grandeza de Deus), Com júbilo (contentamento e louvor), Com veneração (reverência suave), Com submissão (suavidade e cuidado), Com humildade (clamor com leveza e momentos de intensificação).",
      "As indicações são exemplificativas: cada hino tem expressão própria, identificada pela análise da poesia, mesmo sem indicação impressa.",
      "A execução depende do instrumento e das circunstâncias: naipe sozinho ou cheio, orquestra de 10 ou de 100, irmandade cantando forte ou suave.",
      "O alvo é o equilíbrio: sensibilidade para ajustar a própria dinâmica até a expressão pretendida aparecer no conjunto.",
    ],
    roteiro: [
      ["Abertura", 5, "Mostre indicações de expressão de hinos diferentes e pergunte o que cada uma pede do som."],
      ["As seis indicações", 20, "Solene, Majestoso, Júbilo, Veneração, Submissão e Humildade: sentido de cada uma e a quem o hino se dirige."],
      ["Sem indicação impressa", 10, "Identificar a expressão pela poesia em hinos sem indicação, como nos exemplos do método."],
      ["Ajuste ao conjunto", 10, "Executar a mesma indicação em dinâmicas diferentes conforme o tamanho imaginado do conjunto e do canto."],
      ["Fechamento", 5, "Resumo do curso: ler com precisão e executar com expressão a serviço da poesia."],
    ],
    armadilhas: [
      "Confundir Solene com Majestoso: no solene falamos com Deus reconhecendo Sua grandeza; no majestoso, falamos entre nós dessa grandeza.",
      "Tocar sempre na mesma dinâmica para a mesma indicação, sem olhar o conjunto e o canto da irmandade.",
      "Ignorar a expressão dos hinos sem indicação impressa.",
    ],
    exerciciosMSA: "Exercícios 108 a 113 do MSA (págs. 139–154): leitura final nas três claves.",
    pratica: [
      "Classificar a expressão de cinco hinos pela poesia e justificar cada escolha.",
    ],
    exemplos: [
      "Hino 142: interpretação com humildade, por ser clamor. Hino 169: com submissão, por tratar de como se apresentar em oração.",
    ],
    pools: ["expressao"],
  },
];

export function itemPorCodigo(codigo: string): ItemMSA | undefined {
  return ITENS_MSA.find((i) => i.item === codigo);
}
