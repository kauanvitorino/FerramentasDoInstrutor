// Caderno completo em PDF A4: todo o conteúdo do Caderno do Instrutor
// organizado para impressão e encadernação — capa, sumário com páginas,
// guia do MSA por período/fase (61 itens), complementos (7 temas, com a
// terminação em destaque), grade do curso (63 aulas), aulas salvas pelo
// instrutor e apêndice
// com fontes, anotações e pautas. Textos adaptados ao papel: sem
// referências a tela, botões ou navegação do aplicativo.
// Sumário em duas passadas: a primeira mede em que página cada parte
// começa, a segunda imprime os números (o sumário tem tamanho fixo,
// então a paginação não muda entre as passadas).
import { PdfWriter } from "./pdf-roteiro";
import { ITENS_MSA, PERIODOS } from "./msa-data";
import { FONTES_UFMS, TEMAS_INSTRUTOR } from "./temas-data";
import { AULAS_GRADE, aulasDoItem } from "./grade-data";
import { blocoDoItem, blocoDoTema, totalMinutos, type BlocoAula, type BlocoMontado } from "./blocos";

export type AulaSalvaPdf = {
  nome: string;
  turma: string;
  data: string | null;
  observacoes: string;
  blocos: BlocoMontado[];
};

type Marcas = Record<string, number>;

function fmtData(data: string | null): string {
  if (!data) return "sem data";
  const [y = "", m = "", d = ""] = data.split("-");
  return `${d}/${m}/${y}`;
}

function tituloParte(w: PdfWriter, rotulo: string, titulo: string, intro: string) {
  w.newPage();
  w.gap(60);
  w.text(rotulo, 12, true, 48, 4);
  w.text(titulo, 24, true, 48, 8);
  w.rule(0.25, 1.2, 12);
  w.text(intro, 11.5, false, 48, 6);
}

/** Um capítulo do caderno: item do MSA ou tema complementar, completo. */
function capitulo(w: PdfWriter, bloco: BlocoAula, minutos?: number[], nota?: string) {
  const mins = minutos ?? bloco.roteiro.map((e) => e.minutos);
  const total = mins.reduce((a, m) => a + m, 0);
  w.ensure(120);
  w.gap(10);
  w.text(bloco.selo, 9.5, false, 48, 0);
  w.text(`${bloco.titulo} (${total} min)`, 16, true, 48, 2);
  w.rule(0.6, 0.8, 8);
  if (bloco.destaque) {
    w.text(
      "Tema em destaque, fora do MSA — mas presente em toda frase cantada ou tocada. Regra: terminação masculina só quando a última nota da frase é atacada no tempo 1; qualquer outro ataque, inclusive nota ligada por cima da barra sem ataque no tempo 1, é feminina.",
      11,
      true,
      48,
      8,
    );
  }
  w.text("Objetivo", 12.5, true, 48, 2);
  w.text(bloco.objetivo, 11, false, 48, 8);

  w.text("O que ensinar", 12.5, true, 48, 2);
  bloco.ensinar.forEach((p) => w.bullet(p));
  w.gap(4);

  if (bloco.visuais.length > 0) {
    w.text("Símbolos para mostrar no quadro", 12.5, true, 48, 4);
    bloco.visuais.forEach((v) => {
      w.visual(v.spec);
      w.text(v.legenda, 9.5, false, 66, 6);
    });
  }

  w.text("Como ensinar (passo a passo)", 12.5, true, 48, 2);
  let acumulado = 0;
  bloco.roteiro.forEach((etapa, i) => {
    const min = mins[i] ?? etapa.minutos;
    const inicio = acumulado;
    acumulado += min;
    w.ensure(48);
    w.text(`${inicio}-${acumulado} min - ${etapa.etapa} (${min} min)`, 11, true, 48, 0);
    w.text(etapa.conducao, 11, false, 62, 6);
  });

  if (bloco.exemplos.length > 0 || bloco.exemplosHinos.length > 0) {
    w.text("Exemplos de aplicação", 12.5, true, 48, 2);
    bloco.exemplos.forEach((e) => w.bullet(e));
    bloco.exemplosHinos.forEach((e) => w.bullet(`${e.rotulo}: ${e.detalhe}`));
    w.gap(4);
  }

  w.text("Armadilhas comuns dos alunos", 12.5, true, 48, 2);
  bloco.armadilhas.forEach((a) => w.bullet(a));
  w.gap(4);

  w.text("Exercícios sugeridos", 12.5, true, 48, 2);
  bloco.exercicios.forEach((e) => w.bullet(e));
  w.gap(4);

  if (bloco.origem === "msa") {
    const aulas = aulasDoItem(bloco.ref);
    if (aulas.length > 0) {
      w.text(
        `Na grade do curso: ${aulas.map((a) => `${a.periodo}º período, aula ${a.numero}`).join("; ")}.`,
        9.5,
        false,
        48,
        4,
      );
    }
  }
  if (nota?.trim()) {
    w.text("Minha nota para este bloco", 12.5, true, 48, 2);
    w.text(nota.trim(), 11, false, 48, 8);
  }
  if (bloco.fonte) {
    w.text(`Fonte: ${bloco.fonte.nome}${bloco.fonte.url ? ` (${bloco.fonte.url})` : ""}`, 9, false, 48, 4);
  }
}

function gerar(aulasSalvas: AulaSalvaPdf[], marcas: Marcas | null): { blob: Blob; marcas: Marcas } {
  const w = new PdfWriter();
  const m: Marcas = {};
  const pg = (chave: string) => (marcas ? ` - pág. ${marcas[chave] ?? "-"}` : " - pág. -");
  const hoje = new Date().toLocaleDateString("pt-BR");

  // ---- Capa ----
  w.gap(110);
  w.text("Caderno do Instrutor", 30, true, 48, 6);
  w.text("Montar e conduzir aulas a partir do MSA", 15, false, 48, 10);
  w.rule(0.25, 1.2, 14);
  w.text(
    "Guia completo dos 61 itens do Método Simplificado de Aprendizagem Musical (MSA), dos complementos que o método não aprofunda — com a terminação masculina e feminina em destaque —, da grade do curso e das aulas salvas pelo instrutor.",
    12,
    false,
    48,
    10,
  );
  w.text(
    "Cada capítulo traz objetivo, o que ensinar, como ensinar passo a passo com tempos sugeridos, exemplos de aplicação com hinos (só número e dados musicais, sem letras), armadilhas comuns dos alunos e exercícios sugeridos.",
    12,
    false,
    48,
    16,
  );
  w.text(`Gerado em ${hoje}`, 11, false, 48, 2);
  w.text(
    [
      aulasSalvas.length > 0
        ? `Inclui ${aulasSalvas.length} aula(s) salva(s) pelo instrutor (Parte IV).`
        : "Nenhuma aula salva no momento da geração; a Parte IV traz folhas de roteiro em branco para preencher à mão.",
    ]
      .filter(Boolean)
      .join(" "),
    11,
    false,
    48,
    2,
  );

  // ---- Sumário + como usar ----
  w.newPage();
  m.sumario = w.paginaAtual;
  w.text("Sumário", 20, true, 48, 8);
  w.rule(0.25, 1, 12);
  const sumario: [string, string][] = [
    ["Como usar este caderno", "sumario"],
    ["Parte I - Guia do MSA, item a item", "parte1"],
    ...PERIODOS.map((p): [string, string] => [
      `    ${p.numero}º período (fases ${p.fases.join(", ")})`,
      `periodo${p.numero}`,
    ]),
    ["Parte II - Complementos além do MSA", "parte2"],
    ["Parte III - Grade do curso (63 aulas)", "parte3"],
    ["Parte IV - Minhas aulas", "parte4"],
    ["Apêndice - Fontes de referência", "fontes"],
    ["Anotações e pautas", "anotacoes"],
  ];
  sumario.forEach(([rotulo, chave]) => w.text(`${rotulo}${pg(chave)}`, 12, false, 48, 3));

  w.gap(14);
  w.text("Como usar este caderno", 16, true, 48, 6);
  [
    "Para preparar uma aula, comece pela grade do curso (Parte III): ela mostra em que aula cada item do MSA entra. Depois leia o capítulo do item na Parte I e monte o roteiro ajustando os tempos à sua turma — os minutos de cada etapa são ponto de partida, não regra.",
    "Os complementos da Parte II entram quando a turma já domina o item correspondente do MSA ou quando a dúvida aparece na prática do hino. A terminação masculina e feminina, em destaque, vale para toda frase cantada ou tocada e pode ser trabalhada desde cedo, de forma oral.",
    "Os exemplos citam hinos só pelo número e por dados musicais (fórmula, tonalidade, ritmo inicial, terminação), calculados da base dos 486 hinos; abra o hinário no número citado para mostrar à turma.",
    "As páginas de anotações e pautas no fim servem para registrar o que funcionou em cada turma e esboçar exemplos de quadro.",
  ].forEach((p) => w.text(p, 11.5, false, 48, 8));

  // ---- Parte I: guia do MSA ----
  tituloParte(
    w,
    "PARTE I",
    "Guia do MSA, item a item",
    "Os 61 itens do Método Simplificado de Aprendizagem Musical na ordem do método: 4 períodos, 16 fases. Em cada capítulo, a página citada é a página impressa do MSA, para acompanhar com o livro aberto.",
  );
  m.parte1 = w.paginaAtual;
  for (const periodo of PERIODOS) {
    w.newPage();
    m[`periodo${periodo.numero}`] = w.paginaAtual;
    w.text(`${periodo.numero}º período`, 20, true, 48, 2);
    w.text(`Fases ${periodo.fases.join(", ")}`, 12, false, 48, 4);
    w.rule(0.25, 1, 8);
    let faseAtual = 0;
    for (const item of ITENS_MSA.filter((i) => i.periodo === periodo.numero)) {
      if (item.fase !== faseAtual) {
        faseAtual = item.fase;
        w.ensure(90);
        w.gap(8);
        w.text(`Fase ${faseAtual}`, 16, true, 48, 2);
        w.rule(0.6, 0.8, 6);
      }
      capitulo(w, blocoDoItem(item));
    }
  }

  // ---- Parte II: complementos ----
  tituloParte(
    w,
    "PARTE II",
    "Complementos além do MSA",
    "Temas que o MSA não aprofunda e o instrutor precisa dominar para montar boas aulas, na ordem de trabalho: primeiro a frase e o seu pouso (terminação, fraseologia, cadências), depois ritmo e acentuação, e por fim expressão e condução.",
  );
  m.parte2 = w.paginaAtual;
  for (const tema of TEMAS_INSTRUTOR) {
    capitulo(w, blocoDoTema(tema));
  }

  // ---- Parte III: grade ----
  tituloParte(
    w,
    "PARTE III",
    "Grade do curso",
    "As 63 aulas do curso (15 + 16 + 16 + 16), com o item do MSA de cada aula. Use a grade para localizar o capítulo certo na Parte I ao preparar a aula da semana.",
  );
  m.parte3 = w.paginaAtual;
  for (const periodo of PERIODOS) {
    w.ensure(110);
    w.gap(10);
    w.text(`${periodo.numero}º período`, 16, true, 48, 4);
    for (const aula of AULAS_GRADE.filter((a) => a.periodo === periodo.numero)) {
      w.ensure(44);
      w.text(
        `Aula ${aula.numero}${aula.tipo === "avaliacao" ? " (avaliação)" : ""} - ${aula.assunto}`,
        11,
        true,
        48,
        0,
      );
      const detalhe =
        aula.itens.length > 0
          ? `Itens do MSA: ${aula.itens.join(", ")} (Parte I).`
          : aula.tipo === "avaliacao"
            ? "Avaliação do período."
            : "Conclusão de exercícios individuais; revisão a partir dos itens da fase.";
      w.text(detalhe, 10, false, 62, 2);
    }
  }

  // ---- Parte IV: aulas salvas ----
  tituloParte(
    w,
    "PARTE IV",
    "Minhas aulas",
    aulasSalvas.length > 0
      ? "As aulas montadas e salvas pelo instrutor, com os tempos ajustados, as observações e as notas de cada bloco, na ordem em que foram salvas por último."
      : "Nenhuma aula salva no momento da geração. As folhas a seguir são roteiros em branco para preencher à mão; ao salvar aulas no caderno, elas passam a sair impressas nesta parte.",
  );
  m.parte4 = w.paginaAtual;
  if (aulasSalvas.length === 0) {
    for (let folha = 1; folha <= 3; folha++) {
      w.ensure(220);
      w.gap(10);
      w.text(`Roteiro de aula ${folha}`, 15, true, 48, 4);
      w.text("Nome da aula: ________________________________________", 11, false, 48, 2);
      w.text("Turma: ____________________    Data: ____/____/________    Duração prevista: _______ min", 11, false, 48, 8);
      for (let i = 0; i < 8; i++) w.rule(0.8, 0.6, 18);
    }
  } else {
    aulasSalvas.forEach((aula, indice) => {
      w.newPage();
      w.text(`Aula salva ${indice + 1} de ${aulasSalvas.length}`, 9.5, false, 48, 0);
      w.text(aula.nome, 18, true, 48, 2);
      w.text(
        `Turma: ${aula.turma || "-"}    Data: ${fmtData(aula.data)}    Duração prevista: ${totalMinutos(aula.blocos)} min`,
        11,
        false,
        48,
        2,
      );
      w.rule(0.25, 1, 10);
      if (aula.observacoes.trim()) {
        w.text("Observações do instrutor", 12.5, true, 48, 2);
        w.text(aula.observacoes.trim(), 11, false, 48, 8);
      }
      aula.blocos.forEach((b) => capitulo(w, b.bloco, b.minutos, b.nota));
    });
  }

  // ---- Apêndice: fontes ----
  tituloParte(
    w,
    "APÊNDICE",
    "Fontes de referência",
    "Materiais públicos da UFMS usados só como referência de tema e nível para os complementos da Parte II; os textos dos capítulos são em palavras próprias. Para a terminação não foi localizada fonte da UFMS: o tema se ancora no Guia Musical e na regra do instrutor declarada no capítulo.",
  );
  m.fontes = w.paginaAtual;
  FONTES_UFMS.forEach((f) => {
    w.ensure(52);
    w.text(f.nome, 11, true, 48, 0);
    w.text(f.uso, 10.5, false, 62, 0);
    w.text(f.url, 9.5, false, 62, 8);
  });
  w.gap(6);
  w.text(
    "Os capítulos da Parte I acompanham o MSA (Método Simplificado de Aprendizagem Musical) item a item, citando a página impressa de cada item; o texto do método não é reproduzido neste caderno.",
    11,
    false,
    48,
    4,
  );

  // ---- Anotações e pautas ----
  w.newPage();
  m.anotacoes = w.paginaAtual;
  w.text("Anotações", 18, true, 48, 6);
  w.rule(0.25, 1, 12);
  for (let i = 0; i < 24; i++) w.rule(0.8, 0.6, 20);
  w.newPage();
  w.text("Pautas para exemplos de quadro", 18, true, 48, 6);
  w.rule(0.25, 1, 12);
  w.pauta(6, 4);
  w.newPage();
  w.text("Pautas (continuação)", 18, true, 48, 6);
  w.rule(0.25, 1, 12);
  w.pauta(6, 4);

  return { blob: w.build("Caderno do Instrutor"), marcas: m };
}

/** PDF do caderno completo, com sumário paginado (duas passadas). */
export function buildCadernoPdf(aulasSalvas: AulaSalvaPdf[]): Blob {
  const primeira = gerar(aulasSalvas, null);
  return gerar(aulasSalvas, primeira.marcas).blob;
}
