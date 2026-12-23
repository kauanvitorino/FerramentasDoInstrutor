// Caderno do Instrutor — montar aulas baseadas no MSA, com complementos
// além do método (terminação em destaque), exemplos da base dos 486 hinos
// sem letras, roteiro imprimível em PDF A4, aulas salvas por turma e o
// Não é aplicativo de prova: o foco é preparar e montar a aula.
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, type AulaSalva } from "./api";
import {
BookOpen,
CalendarDays,
ChevronLeft,
ChevronRight,
Clock,
Copy,
Download,
FileText,
GraduationCap,
Layers,
ListMusic,
NotebookPen,
Plus,
Save,
Search,
Share2,
Sparkles,
Trash2,
TriangleAlert,
X,
} from "lucide-react";
import { ITENS_MSA, PERIODOS, type ItemMSA } from "./msa-data";
import { FONTES_UFMS, TEMAS_INSTRUTOR } from "./temas-data";
import { AULAS_GRADE, aulasDoItem } from "./grade-data";
import { blocoDoItem, blocoDoTema, resolverBloco, totalMinutos, type BlocoAula, type BlocoMontado } from "./blocos";
import { buildRoteiroPdf } from "./pdf-roteiro";
import { buildCadernoPdf } from "./pdf-caderno";
import { MusicSymbol } from "./symbol";

const FIELDS = { saveAula: { nome: { maxLength: 120, required: true }, turma: { maxLength: 80 } } };

function SafeAreaTopScrim({ backgroundColor }: { backgroundColor: string }) {
  return <div aria-hidden style={{ height: "env(safe-area-inset-top)", backgroundColor }} />;
}
type Aba = "msa" | "complementos" | "grade" | "aulas";
type BlocoConfig = { origem: "msa" | "tema"; ref: string; minutos: number[]; nota: string };
type Montagem = {
  id: number | null;
  nome: string;
  turma: string;
  data: string;
  observacoes: string;
  blocos: BlocoConfig[];
};

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius)] bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] disabled:opacity-50";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)] disabled:opacity-50";
const inputCls =
  "w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-base text-[var(--text)]";
const chipCls = (ativo: boolean) =>
  `rounded-full border px-3 py-1.5 text-sm font-medium ${
    ativo
      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]"
      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
  }`;

function montagemVazia(): Montagem {
  return { id: null, nome: "", turma: "", data: "", observacoes: "", blocos: [] };
}

function configDoBloco(bloco: BlocoAula): BlocoConfig {
  return {
    origem: bloco.origem,
    ref: bloco.ref,
    minutos: bloco.roteiro.map((e) => e.minutos),
    nota: "",
  };
}

function resolverMontagem(m: Montagem): BlocoMontado[] {
  return m.blocos.flatMap((c) => {
    const bloco = resolverBloco(c.origem, c.ref);
    if (!bloco) return [];
    const minutos = bloco.roteiro.map((e, i) => c.minutos[i] ?? e.minutos);
    return [{ bloco, minutos, nota: c.nota }];
  });
}

function fmtDataCurta(data: string | null): string {
  if (!data) return "sem data";
  const [y = "", m = "", d = ""] = data.split("-");
  return `${d}/${m}/${y}`;
}

export function CadernoApp() {
  const queryClient = useQueryClient();
  const [aba, setAba] = useState<Aba>("msa");
  const [detalhe, setDetalhe] = useState<BlocoAula | null>(null);
  const [montagem, setMontagem] = useState<Montagem | null>(null);
  const [montando, setMontando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [erro, setErro] = useState("");
  const [pdfPreview, setPdfPreview] = useState<{
    url: string;
    titulo: string;
    blob: Blob;
    nomeArquivo: string;
  } | null>(null);

  const aulasQuery = useQuery({ queryKey: ["caderno-aulas"], queryFn: () => api.listAulas({}) });
  const invalidateAulas = () => queryClient.invalidateQueries({ queryKey: ["caderno-aulas"] });

  const saveMutation = useMutation({
    mutationFn: (m: Montagem) =>
      api.saveAula({
        id: m.id,
        nome: m.nome.trim(),
        turma: m.turma.trim(),
        data: m.data || null,
        config: { observacoes: m.observacoes, blocos: m.blocos },
      }),
    onSuccess: ({ id }, m) => {
      setMontagem({ ...m, id });
      setErro("");
      setAviso(`Aula "${m.nome.trim()}" salva${m.turma.trim() ? ` para a turma ${m.turma.trim()}` : ""}.`);
      void invalidateAulas();
    },
    onError: (e) => setErro(`Não consegui salvar: ${e instanceof Error ? e.message : String(e)}`),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.deleteAula({ id }),
    onSuccess: () => {
      setAviso("Aula excluída.");
      void invalidateAulas();
    },
    onError: (e) => setErro(`Não consegui excluir: ${e instanceof Error ? e.message : String(e)}`),
  });

  function adicionarBloco(bloco: BlocoAula) {
    setMontagem((m) => {
      const base = m ?? montagemVazia();
      if (base.blocos.some((b) => b.origem === bloco.origem && b.ref === bloco.ref)) return base;
      return { ...base, blocos: [...base.blocos, configDoBloco(bloco)] };
    });
    setAviso(`"${bloco.titulo}" entrou na aula em montagem.`);
  }

  function montarCom(blocos: BlocoAula[], nomeSugerido = "") {
    setMontagem({
      ...montagemVazia(),
      nome: nomeSugerido,
      blocos: blocos.map(configDoBloco),
    });
    setDetalhe(null);
    setMontando(true);
    setAviso("");
    setErro("");
  }

  function abrirAulaSalva(aula: AulaSalva) {
    setMontagem({
      id: aula.id,
      nome: aula.nome,
      turma: aula.turma,
      data: aula.data ?? "",
      observacoes: aula.config.observacoes,
      blocos: aula.config.blocos,
    });
    setDetalhe(null);
    setMontando(true);
    setAviso(`Aula "${aula.nome}" reaberta para editar.`);
    setErro("");
  }

  function gerarPdf(m: Montagem) {
    const blocos = resolverMontagem(m);
    if (blocos.length === 0) {
      setErro("Adicione pelo menos um item do MSA ou tema complementar antes de gerar o roteiro.");
      return;
    }
    const nome = m.nome.trim() || blocos.map((b) => b.bloco.titulo).join(" + ");
    const blob = buildRoteiroPdf(
      { nome, turma: m.turma.trim(), data: m.data || null, observacoes: m.observacoes },
      blocos,
    );
    if (pdfPreview) URL.revokeObjectURL(pdfPreview.url);
    setPdfPreview({
      url: URL.createObjectURL(blob),
      titulo: `Roteiro · ${nome}`,
      blob,
      nomeArquivo: `roteiro-${nome.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-")}.pdf`,
    });
    setErro("");
  }

  function gerarCadernoCompleto() {
    const aulas = (aulasQuery.data?.aulas ?? []).map((aula) => ({
      nome: aula.nome,
      turma: aula.turma,
      data: aula.data,
      observacoes: aula.config.observacoes,
      blocos: resolverMontagem({
        id: aula.id,
        nome: aula.nome,
        turma: aula.turma,
        data: aula.data ?? "",
        observacoes: aula.config.observacoes,
        blocos: aula.config.blocos,
      }),
    }));
    const blob = buildCadernoPdf(aulas);
    if (pdfPreview) URL.revokeObjectURL(pdfPreview.url);
    setPdfPreview({
      url: URL.createObjectURL(blob),
      titulo: "Caderno completo do Instrutor",
      blob,
      nomeArquivo: "caderno-do-instrutor-completo.pdf",
    });
    setErro("");
    setAviso(
      aulas.length > 0
        ? `Caderno completo gerado, com suas ${aulas.length} aula(s) salva(s) na Parte IV.`
        : "Caderno completo gerado. Como ainda não há aula salva, a Parte IV traz roteiros em branco para preencher à mão.",
    );
  }

  function baixarPdf() {
    if (!pdfPreview) return;
    const a = document.createElement("a");
    a.href = pdfPreview.url;
    a.download = pdfPreview.nomeArquivo;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function compartilharPdf() {
    if (!pdfPreview) return;
    const arquivo = new File([pdfPreview.blob], pdfPreview.nomeArquivo, { type: "application/pdf" });
    if (navigator.canShare?.({ files: [arquivo] })) {
      try {
        await navigator.share({ files: [arquivo], title: pdfPreview.titulo });
        return;
      } catch {
        /* cancelado ou recusado: cai para baixar */
      }
    }
    baixarPdf();
  }

  function fecharPdf() {
    if (pdfPreview) URL.revokeObjectURL(pdfPreview.url);
    setPdfPreview(null);
  }

  const totalMontagem = montagem ? totalMinutos(resolverMontagem(montagem)) : 0;

  return (
    <div className="pauta-bg min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <main className="mx-auto w-full max-w-3xl px-4 pb-28">
        <header className="pt-5 pb-3">
          <p className="flex items-center gap-2 text-sm font-medium text-[var(--dim)]">
            <NotebookPen size={16} aria-hidden /> Caderno do Instrutor
          </p>
          <h1 className="font-serif text-2xl font-bold leading-tight">
            {detalhe
              ? detalhe.titulo
               : montando && montagem
                ? "Montar aula"
                : aba === "msa"
                  ? "O que ensinar do MSA"
                  : aba === "complementos"
                    ? "Complementos além do MSA"
                    : aba === "grade"
                      ? "Grade do curso"
                      : "Minhas aulas"}
          </h1>
          <p className="mt-1 text-sm text-[var(--dim)]">
            {detalhe
              ? detalhe.selo
              : montando && montagem
                ? `${montagem.blocos.length} bloco(s) · ${totalMontagem} min previstos`
                : "Escolha o item ou tema, monte o roteiro com tempos e imprima em PDF A4."}
          </p>
          {!detalhe && !montando && (
            <button
              type="button"
              className={`${btnPrimary} mt-3 w-full sm:w-auto`}
              onClick={gerarCadernoCompleto}
              disabled={aulasQuery.isPending}
            >
              <BookOpen size={16} aria-hidden />
              {aulasQuery.isPending
                ? "Carregando suas aulas…"
                : "Exportar caderno completo em PDF (tudo)"}
            </button>
          )}
          {!detalhe && !montando && (
            <p className="mt-1.5 text-xs text-[var(--dim)]">
              Capa, sumário, os 61 itens do MSA, os complementos, a grade do curso e suas aulas
              salvas, num PDF A4 só, pronto para imprimir e encadernar.
            </p>
          )}
        </header>

        {aviso && (
          <p role="status" className="mb-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm">
            {aviso}
          </p>
        )}
        {erro && (
          <p role="alert" className="mb-3 flex items-start gap-2 rounded-[var(--radius)] bg-[var(--warn-bg)] px-3 py-2 text-sm text-[var(--warn)]">
            <TriangleAlert size={16} className="mt-0.5 shrink-0" aria-hidden /> {erro}
          </p>
        )}

        {detalhe ? (
          <DetalheBloco
            bloco={detalhe}
            jaNaAula={!!montagem?.blocos.some((b) => b.origem === detalhe.origem && b.ref === detalhe.ref)}
            onVoltar={() => setDetalhe(null)}
            onAdicionar={() => adicionarBloco(detalhe)}
            onMontarSoComEste={() => montarCom([detalhe], detalhe.titulo)}
            onPdf={() =>
              gerarPdf({ ...montagemVazia(), nome: detalhe.titulo, blocos: [configDoBloco(detalhe)] })
            }
            onVerMontagem={() => setDetalhe(null)}
            temMontagem={!!montagem && montagem.blocos.length > 0}
          />
        ) : montando && montagem ? (
          <MontarAula
            montagem={montagem}
            setMontagem={setMontagem}
            onFechar={() => setMontando(false)}
            onSalvar={() => {
              if (!montagem.nome.trim()) {
                setErro("Dê um nome para a aula antes de salvar (ex.: o tema e a turma).");
                return;
              }
              if (montagem.blocos.length === 0) {
                setErro("Adicione pelo menos um bloco antes de salvar.");
                return;
              }
              saveMutation.mutate(montagem);
            }}
            salvando={saveMutation.isPending}
            onPdf={() => gerarPdf(montagem)}
            onAbrirDetalhe={setDetalhe}
          />
        ) : (
          <>
            {aba === "msa" && <ListaMSA onAbrir={(item) => setDetalhe(blocoDoItem(item))} onAdicionar={(item) => adicionarBloco(blocoDoItem(item))} />}
            {aba === "complementos" && (
              <Complementos
                onAbrir={(id) => {
                  const tema = TEMAS_INSTRUTOR.find((t) => t.id === id);
                  if (tema) setDetalhe(blocoDoTema(tema));
                }}
                onAdicionar={(id) => {
                  const tema = TEMAS_INSTRUTOR.find((t) => t.id === id);
                  if (tema) adicionarBloco(blocoDoTema(tema));
                }}
              />
            )}
            {aba === "grade" && (
              <Grade
                onMontar={(itens, assunto) =>
                  montarCom(
                    itens.flatMap((codigo) => {
                      const item = ITENS_MSA.find((i) => i.item === codigo);
                      return item ? [blocoDoItem(item)] : [];
                    }),
                    assunto.replace(/\.\s*Exercícios.*$/, "").trim(),
                  )
                }
                onAbrirItem={(codigo) => {
                  const item = ITENS_MSA.find((i) => i.item === codigo);
                  if (item) setDetalhe(blocoDoItem(item));
                }}
              />
            )}
            {aba === "aulas" && (
              <MinhasAulas
                aulas={aulasQuery.data?.aulas ?? []}
                carregando={aulasQuery.isPending}
                erroCarregar={aulasQuery.isError}
                onAbrir={abrirAulaSalva}
                onPdf={(aula) =>
                  gerarPdf({
                    id: aula.id,
                    nome: aula.nome,
                    turma: aula.turma,
                    data: aula.data ?? "",
                    observacoes: aula.config.observacoes,
                    blocos: aula.config.blocos,
                  })
                }
                onDuplicar={(aula) => {
                  setMontagem({
                    id: null,
                    nome: `${aula.nome} (cópia)`,
                    turma: aula.turma,
                    data: "",
                    observacoes: aula.config.observacoes,
                    blocos: aula.config.blocos,
                  });
                  setMontando(true);
                  setAviso("Cópia aberta para editar e salvar com outro nome ou turma.");
                }}
                onExcluir={(id) => deleteMutation.mutate(id)}
                onNova={() => montarCom([], "")}
              />
            )}
          </>
        )}
      </main>

      {/* Barra inferior: abas + aula em montagem */}
      {!detalhe && (
        <nav
          aria-label="Seções do caderno"
          className="fixed inset-x-0 bottom-0 border-t border-[var(--border)] bg-[var(--surface)] pb-safe"
        >
          {montagem && montagem.blocos.length > 0 && !montando && (
            <div className="mx-auto flex w-full max-w-3xl items-center gap-2 px-4 pt-2 text-sm">
              <Layers size={16} aria-hidden className="shrink-0 text-[var(--accent)]" />
              <span className="flex-1 truncate">
                Aula em montagem: {montagem.blocos.length} bloco(s) · {totalMontagem} min
              </span>
              <button type="button" className={`${btnPrimary} px-3 py-1.5`} onClick={() => setMontando(true)}>
                Ver roteiro
              </button>
            </div>
          )}
          <div className="mx-auto grid w-full max-w-3xl grid-cols-4 px-1 py-1.5">
            {(
              [
                ["msa", "MSA", BookOpen],
                ["complementos", "Complementos", Sparkles],
                ["grade", "Grade", CalendarDays],
                ["aulas", "Aulas", GraduationCap],
              ] as [Aba, string, typeof BookOpen][]
            ).map(([id, rotulo, Icone]) => (
              <button
                key={id}
                type="button"
                aria-label={id === "aulas" ? "Minhas aulas" : rotulo}
                aria-pressed={!montando && aba === id}
                onClick={() => {
                  setMontando(false);
                  setAba(id);
                }}
                className={`flex flex-col items-center gap-0.5 rounded-[var(--radius)] px-0.5 py-1.5 text-[11px] font-medium leading-tight ${
                  !montando && aba === id ? "text-[var(--accent)]" : "text-[var(--dim)]"
                }`}
              >
                <Icone size={20} aria-hidden />
                {rotulo}
              </button>
            ))}
          </div>
        </nav>
      )}

      {pdfPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Prévia do PDF: ${pdfPreview.titulo}`}
          className="fixed inset-0 z-50 flex flex-col bg-[var(--bg)]"
        >
          <SafeAreaTopScrim backgroundColor="var(--bg)" />
          <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center gap-2 px-4 py-3">
            <h2 className="min-w-0 flex-1 truncate font-serif text-lg font-bold">{pdfPreview.titulo}</h2>
            <button type="button" className={`${btnGhost} font-semibold`} onClick={baixarPdf}>
              <Download size={16} aria-hidden /> Baixar PDF
            </button>
            <button type="button" className={`${btnGhost} font-semibold`} onClick={() => void compartilharPdf()}>
              <Share2 size={16} aria-hidden /> Compartilhar
            </button>
            <button type="button" className={`${btnGhost} font-semibold`} onClick={fecharPdf}>
              <X size={16} aria-hidden /> Fechar
            </button>
          </div>
          <div className="mx-auto w-full max-w-3xl flex-1 overflow-hidden px-4 pb-safe">
            <iframe src={pdfPreview.url} title={`PDF ${pdfPreview.titulo}`} className="h-full w-full border-0" />
          </div>
        </div>
      )}
    </div>
  );
}

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="font-serif text-lg font-bold">{titulo}</h2>
      <div className="mt-2">{children}</div>
    </section>
  );
}

function ListaMSA({
  onAbrir,
  onAdicionar,
}: {
  onAbrir: (item: ItemMSA) => void;
  onAdicionar: (item: ItemMSA) => void;
}) {
  const [busca, setBusca] = useState("");
  const [periodo, setPeriodo] = useState(0);
  const filtrados = useMemo(
    () =>
      ITENS_MSA.filter(
        (i) =>
          (periodo === 0 || i.periodo === periodo) &&
          (!busca.trim() ||
            `${i.item} ${i.titulo} fase ${i.fase}`.toLowerCase().includes(busca.trim().toLowerCase())),
      ),
    [busca, periodo],
  );
  const fases = [...new Set(filtrados.map((i) => i.fase))];

  return (
    <div>
      <label className="relative block">
        <span className="sr-only">Buscar item do MSA</span>
        <Search size={18} aria-hidden className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--dim)]" />
        <input
          aria-label="Buscar item do MSA"
          className={`${inputCls} pl-10`}
          placeholder="Buscar por número ou assunto (ex.: 13.1, fermata, claves)"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </label>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filtrar por período">
        <button type="button" className={chipCls(periodo === 0)} aria-pressed={periodo === 0} onClick={() => setPeriodo(0)}>
          Todos
        </button>
        {PERIODOS.map((p) => (
          <button
            key={p.numero}
            type="button"
            className={chipCls(periodo === p.numero)}
            aria-pressed={periodo === p.numero}
            onClick={() => setPeriodo(p.numero)}
          >
            {p.numero}º período
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-[var(--dim)]">
        61 itens em 16 fases. Toque num item para ver o que ensinar, como ensinar e os exemplos; use o + para
        juntar o item à aula em montagem.
      </p>
      {filtrados.length === 0 && (
        <p className="mt-6 text-center text-sm text-[var(--dim)]">Nenhum item encontrado para essa busca.</p>
      )}
      {fases.map((fase) => {
        const itens = filtrados.filter((i) => i.fase === fase);
        const primeiro = itens[0];
        if (!primeiro) return null;
        return (
          <section key={fase} className="mt-6">
            <h2 className="font-serif text-lg font-bold">
              Fase {fase} <span className="text-sm font-normal text-[var(--dim)]">· {primeiro.periodo}º período</span>
            </h2>
            <ul className="mt-2 divide-y divide-[var(--border)] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]">
              {itens.map((item) => (
                <li key={item.item} className="flex items-stretch">
                  <button
                    type="button"
                    onClick={() => onAbrir(item)}
                    className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-left"
                    aria-label={`Abrir item ${item.item} ${item.titulo}`}
                  >
                    <span className="w-12 shrink-0 font-serif text-lg font-bold text-[var(--accent)]">{item.item}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium leading-snug">{item.titulo}</span>
                      <span className="block text-xs text-[var(--dim)]">
                        pág. {item.pagina} · {item.roteiro.reduce((s, e) => s + e[1], 0)} min de roteiro
                      </span>
                    </span>
                    <ChevronRight size={18} aria-hidden className="shrink-0 text-[var(--dim)]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onAdicionar(item)}
                    aria-label={`Adicionar item ${item.item} ${item.titulo} à aula em montagem`}
                    className="flex w-11 shrink-0 items-center justify-center text-[var(--accent)]"
                  >
                    <Plus size={20} aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function Complementos({
  onAbrir,
  onAdicionar,
}: {
  onAbrir: (id: string) => void;
  onAdicionar: (id: string) => void;
}) {
  const destaque = TEMAS_INSTRUTOR.find((t) => t.destaque);
  const demais = TEMAS_INSTRUTOR.filter((t) => !t.destaque);
  return (
    <div>
      <p className="text-sm text-[var(--dim)]">
        Temas que o MSA não aprofunda e o instrutor precisa dominar para montar boas aulas, com exemplos da base
        dos 486 hinos.
      </p>
      {destaque && (
        <article className="mt-4 rounded-[var(--radius)] border-2 border-[var(--warn)] bg-[var(--warn-bg)] p-4">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[var(--warn)]">
            <Sparkles size={14} aria-hidden /> Destaque · fora do MSA
          </p>
          <h2 className="mt-1 font-serif text-xl font-bold">{destaque.titulo}</h2>
          <p className="mt-1 text-sm">{destaque.objetivo}</p>
          <p className="mt-2 text-sm">
            <strong>Regra:</strong> masculina só quando a última nota da frase é atacada no tempo 1; qualquer outro
            ataque — inclusive nota ligada por cima da barra sem ataque no tempo 1 — é feminina.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={btnPrimary} onClick={() => onAbrir(destaque.id)}>
              Abrir o tema
            </button>
            <button type="button" className={btnGhost} onClick={() => onAdicionar(destaque.id)}>
              <Plus size={16} aria-hidden /> Adicionar à aula
            </button>
          </div>
        </article>
      )}
      <ul className="mt-4 divide-y divide-[var(--border)] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]">
        {demais.map((tema) => (
          <li key={tema.id} className="flex items-stretch">
            <button
              type="button"
              onClick={() => onAbrir(tema.id)}
              className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-left"
              aria-label={`Abrir tema ${tema.titulo}`}
            >
              <span className="w-12 shrink-0 font-serif text-lg font-bold text-[var(--accent)]">{tema.item}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{tema.titulo}</span>
                <span className="block truncate text-xs text-[var(--dim)]">{tema.objetivo}</span>
              </span>
              <ChevronRight size={18} aria-hidden className="shrink-0 text-[var(--dim)]" />
            </button>
            <button
              type="button"
              onClick={() => onAdicionar(tema.id)}
              aria-label={`Adicionar tema ${tema.titulo} à aula em montagem`}
              className="flex w-11 shrink-0 items-center justify-center text-[var(--accent)]"
            >
              <Plus size={20} aria-hidden />
            </button>
          </li>
        ))}
      </ul>
      <Secao titulo="Fontes de referência dos complementos">
        <p className="text-sm text-[var(--dim)]">
          Materiais públicos da UFMS usados só como referência de tema e nível; os textos dos temas são em palavras
          próprias. Para terminação não foi localizada fonte da UFMS: o tema se ancora no Guia Musical e na regra do
          instrutor.
        </p>
        <ul className="mt-2 space-y-2">
          {FONTES_UFMS.map((f) => (
            <li key={f.url} className="text-sm">
              <a href={f.url} target="_blank" rel="noreferrer" className="font-medium text-[var(--accent)] underline">
                {f.nome}
              </a>
              <span className="block text-[var(--dim)]">{f.uso}</span>
            </li>
          ))}
        </ul>
      </Secao>
    </div>
  );
}

function Grade({
  onMontar,
  onAbrirItem,
}: {
  onMontar: (itens: string[], assunto: string) => void;
  onAbrirItem: (codigo: string) => void;
}) {
  const [periodo, setPeriodo] = useState(1);
  const aulas = AULAS_GRADE.filter((a) => a.periodo === periodo);
  return (
    <div>
      <p className="text-sm text-[var(--dim)]">
        As 63 aulas do curso (15 + 16 + 16 + 16), espelhadas da grade original para montar a aula a partir da
        aula da grade.
      </p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Período da grade">
        {PERIODOS.map((p) => (
          <button
            key={p.numero}
            type="button"
            className={chipCls(periodo === p.numero)}
            aria-pressed={periodo === p.numero}
            onClick={() => setPeriodo(p.numero)}
          >
            {p.numero}º período
          </button>
        ))}
      </div>
      <ol className="mt-4 space-y-2">
        {aulas.map((aula) => (
          <li
            key={`${aula.periodo}-${aula.numero}`}
            className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--dim)]">
              {aula.periodo}º período · aula {aula.numero}
              {aula.tipo === "avaliacao" ? " · avaliação" : ""}
              {aula.topico ? ` · ${aula.topico}` : ""}
            </p>
            <p className="mt-0.5 font-medium">{aula.assunto}</p>
            {aula.itens.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" className={btnPrimary} onClick={() => onMontar(aula.itens, aula.assunto)}>
                  <NotebookPen size={16} aria-hidden /> Montar esta aula
                </button>
                {aula.itens.map((codigo) => (
                  <button key={codigo} type="button" className={btnGhost} onClick={() => onAbrirItem(codigo)}>
                    Item {codigo}
                  </button>
                ))}
              </div>
            ) : (
              <p className="mt-1 text-sm text-[var(--dim)]">
                {aula.tipo === "avaliacao"
                  ? "Aula de avaliação do período — sem roteiro de conteúdo aqui."
                  : "Aula de conclusão de exercícios — monte a revisão a partir dos itens da fase."}
              </p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function MinhasAulas({
  aulas,
  carregando,
  erroCarregar,
  onAbrir,
  onPdf,
  onDuplicar,
  onExcluir,
  onNova,
}: {
  aulas: AulaSalva[];
  carregando: boolean;
  erroCarregar: boolean;
  onAbrir: (aula: AulaSalva) => void;
  onPdf: (aula: AulaSalva) => void;
  onDuplicar: (aula: AulaSalva) => void;
  onExcluir: (id: number) => void;
  onNova: () => void;
}) {
  const [confirmarExcluir, setConfirmarExcluir] = useState<number | null>(null);
  return (
    <div>
      <button type="button" className={`${btnPrimary} w-full`} onClick={onNova}>
        <Plus size={18} aria-hidden /> Montar uma aula nova
      </button>
      {carregando && <p className="mt-6 text-center text-sm text-[var(--dim)]">Carregando suas aulas…</p>}
      {erroCarregar && (
        <p className="mt-6 text-center text-sm text-[var(--danger)]">
          Não consegui carregar as aulas salvas. Feche e abra o caderno de novo.
        </p>
      )}
      {!carregando && !erroCarregar && aulas.length === 0 && (
        <p className="mt-6 text-center text-sm text-[var(--dim)]">
          Nenhuma aula salva ainda. Monte a primeira a partir de um item do MSA, de um tema complementar ou da grade
          do curso, e salve com o nome da turma.
        </p>
      )}
      <ul className="mt-4 space-y-2">
        {aulas.map((aula) => {
          const blocos = resolverMontagem({
            id: aula.id,
            nome: aula.nome,
            turma: aula.turma,
            data: aula.data ?? "",
            observacoes: aula.config.observacoes,
            blocos: aula.config.blocos,
          });
          return (
            <li key={aula.id} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3">
              <p className="font-serif text-lg font-bold leading-snug">{aula.nome}</p>
              <p className="mt-0.5 text-sm text-[var(--dim)]">
                {aula.turma ? `Turma ${aula.turma} · ` : ""}
                {fmtDataCurta(aula.data)} · {blocos.length} bloco(s) · {totalMinutos(blocos)} min
              </p>
              <p className="mt-1 truncate text-sm text-[var(--dim)]">
                {blocos.map((b) => b.bloco.titulo).join(" + ")}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" className={btnPrimary} onClick={() => onAbrir(aula)}>
                  Abrir e editar
                </button>
                <button type="button" className={btnGhost} onClick={() => onPdf(aula)}>
                  <FileText size={16} aria-hidden /> PDF
                </button>
                <button type="button" className={btnGhost} onClick={() => onDuplicar(aula)}>
                  <Copy size={16} aria-hidden /> Duplicar
                </button>
                {confirmarExcluir === aula.id ? (
                  <>
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 rounded-[var(--radius)] bg-[var(--danger)] px-3 py-2 text-sm font-semibold text-white"
                      onClick={() => {
                        onExcluir(aula.id);
                        setConfirmarExcluir(null);
                      }}
                    >
                      Confirmar exclusão
                    </button>
                    <button type="button" className={btnGhost} onClick={() => setConfirmarExcluir(null)}>
                      Cancelar
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className={btnGhost}
                    aria-label={`Excluir aula ${aula.nome}`}
                    onClick={() => setConfirmarExcluir(aula.id)}
                  >
                    <Trash2 size={16} aria-hidden /> Excluir
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function DetalheBloco({
  bloco,
  jaNaAula,
  temMontagem,
  onVoltar,
  onAdicionar,
  onMontarSoComEste,
  onPdf,
  onVerMontagem,
}: {
  bloco: BlocoAula;
  jaNaAula: boolean;
  temMontagem: boolean;
  onVoltar: () => void;
  onAdicionar: () => void;
  onMontarSoComEste: () => void;
  onPdf: () => void;
  onVerMontagem: () => void;
}) {
  const total = bloco.roteiro.reduce((s, e) => s + e.minutos, 0);
  const aulasGrade = bloco.origem === "msa" ? aulasDoItem(bloco.ref) : [];
  return (
    <article>
      <button type="button" className={btnGhost} onClick={onVoltar}>
        <ChevronLeft size={16} aria-hidden /> Voltar
      </button>

      {bloco.destaque && (
        <p className="mt-4 flex items-center gap-2 rounded-[var(--radius)] bg-[var(--warn-bg)] px-3 py-2 text-sm font-semibold text-[var(--warn)]">
          <Sparkles size={16} aria-hidden /> Tema em destaque, fora do MSA — mas presente em toda frase cantada ou
          tocada.
        </p>
      )}

      <Secao titulo="Objetivo da aula">
        <p>{bloco.objetivo}</p>
      </Secao>

      <Secao titulo="O que ensinar">
        <ul className="list-disc space-y-2 pl-5">
          {bloco.ensinar.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </Secao>

      {bloco.visuais.length > 0 && (
        <Secao titulo="Símbolos para mostrar no quadro">
          <div className="flex flex-wrap gap-3">
            {bloco.visuais.map((v, i) => (
              <figure
                key={i}
                className={`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 ${
                  v.spec.kind === "endecagrama" ? "basis-full" : ""
                }`}
              >
                <MusicSymbol spec={v.spec} label={v.legenda} />
                <figcaption
                  className={`${v.spec.kind === "endecagrama" ? "max-w-[330px]" : "max-w-56"} text-xs text-[var(--dim)]`}
                >
                  {v.legenda}
                </figcaption>
              </figure>
            ))}
          </div>
        </Secao>
      )}

      <Secao titulo={`Como ensinar · passo a passo (${total} min)`}>
        <ol className="space-y-2">
          {bloco.roteiro.map((etapa, i) => {
            const inicio = bloco.roteiro.slice(0, i).reduce((s, e) => s + e.minutos, 0);
            return (
              <li key={i} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3">
                <p className="flex flex-wrap items-center gap-2 font-semibold">
                  <span className="inline-flex items-center gap-1 text-sm text-[var(--accent)]">
                    <Clock size={14} aria-hidden /> {inicio}–{inicio + etapa.minutos} min
                  </span>
                  {etapa.etapa}
                  <span className="text-sm font-normal text-[var(--dim)]">({etapa.minutos} min)</span>
                </p>
                <p className="mt-1 text-sm">{etapa.conducao}</p>
              </li>
            );
          })}
        </ol>
      </Secao>

      {(bloco.exemplos.length > 0 || bloco.exemplosHinos.length > 0) && (
        <Secao titulo="Exemplos de aplicação">
          <ul className="list-disc space-y-2 pl-5">
            {bloco.exemplos.map((e, i) => (
              <li key={`e${i}`}>{e}</li>
            ))}
            {bloco.exemplosHinos.map((e, i) => (
              <li key={`h${i}`}>
                <strong>{e.rotulo}:</strong> {e.detalhe}
              </li>
            ))}
          </ul>
          <p className="mt-2 flex items-center gap-2 text-xs text-[var(--dim)]">
            <ListMusic size={14} aria-hidden /> Exemplos só com número e dados musicais dos hinos, sem letras.
          </p>
        </Secao>
      )}

      <Secao titulo="Armadilhas comuns dos alunos">
        <ul className="space-y-2">
          {bloco.armadilhas.map((a, i) => (
            <li key={i} className="flex items-start gap-2">
              <TriangleAlert size={16} aria-hidden className="mt-0.5 shrink-0 text-[var(--warn)]" />
              <span>{a}</span>
            </li>
          ))}
        </ul>
      </Secao>

      <Secao titulo="Exercícios sugeridos">
        <ul className="list-disc space-y-2 pl-5">
          {bloco.exercicios.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>
      </Secao>

      {aulasGrade.length > 0 && (
        <Secao titulo="Na grade do curso">
          <ul className="space-y-1 text-sm">
            {aulasGrade.map((a) => (
              <li key={`${a.periodo}-${a.numero}`}>
                {a.periodo}º período, aula {a.numero}: {a.assunto}
              </li>
            ))}
          </ul>
          <p className="mt-1 text-xs text-[var(--dim)]">
            Referência espelhada da grade original de aulas.
          </p>
        </Secao>
      )}

      {bloco.fonte && (
        <p className="mt-6 text-xs text-[var(--dim)]">
          Fonte:{" "}
          {bloco.fonte.url ? (
            <a href={bloco.fonte.url} target="_blank" rel="noreferrer" className="text-[var(--accent)] underline">
              {bloco.fonte.nome}
            </a>
          ) : (
            bloco.fonte.nome
          )}
        </p>
      )}

      <div className="sticky bottom-0 -mx-4 mt-8 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 pb-safe">
        <div className="flex flex-wrap gap-2">
          <button type="button" className={btnPrimary} onClick={onMontarSoComEste}>
            <NotebookPen size={16} aria-hidden /> Montar aula com este
          </button>
          <button type="button" className={btnGhost} onClick={onAdicionar} disabled={jaNaAula}>
            <Plus size={16} aria-hidden /> {jaNaAula ? "Já está na aula" : "Adicionar à aula"}
          </button>
          <button type="button" className={btnGhost} onClick={onPdf}>
            <FileText size={16} aria-hidden /> PDF deste roteiro
          </button>
          {temMontagem && (
            <button type="button" className={btnGhost} onClick={onVerMontagem}>
              Voltar à lista
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function MontarAula({
  montagem,
  setMontagem,
  onFechar,
  onSalvar,
  salvando,
  onPdf,
  onAbrirDetalhe,
}: {
  montagem: Montagem;
  setMontagem: (m: Montagem) => void;
  onFechar: () => void;
  onSalvar: () => void;
  salvando: boolean;
  onPdf: () => void;
  onAbrirDetalhe: (bloco: BlocoAula) => void;
}) {
  const [adicionando, setAdicionando] = useState(false);
  const [buscaBloco, setBuscaBloco] = useState("");
  const blocos = resolverMontagem(montagem);
  const total = totalMinutos(blocos);

  function atualizarBloco(indice: number, patch: Partial<BlocoConfig>) {
    setMontagem({
      ...montagem,
      blocos: montagem.blocos.map((b, i) => (i === indice ? { ...b, ...patch } : b)),
    });
  }

  function mover(indice: number, direcao: -1 | 1) {
    const destino = indice + direcao;
    if (destino < 0 || destino >= montagem.blocos.length) return;
    const copia = [...montagem.blocos];
    const [item] = copia.splice(indice, 1);
    if (!item) return;
    copia.splice(destino, 0, item);
    setMontagem({ ...montagem, blocos: copia });
  }

  const candidatos = useMemo(() => {
    const termo = buscaBloco.trim().toLowerCase();
    const itens = ITENS_MSA.filter(
      (i) => !termo || `${i.item} ${i.titulo}`.toLowerCase().includes(termo),
    ).map((i) => blocoDoItem(i));
    const temas = TEMAS_INSTRUTOR.filter(
      (t) => !termo || `${t.item} ${t.titulo}`.toLowerCase().includes(termo),
    ).map((t) => blocoDoTema(t));
    return [...temas, ...itens].filter(
      (b) => !montagem.blocos.some((c) => c.origem === b.origem && c.ref === b.ref),
    );
  }, [buscaBloco, montagem.blocos]);

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-sm font-medium">Nome da aula</span>
          <input
            {...FIELDS.saveAula.nome}
            aria-label="Nome da aula"
            className={inputCls}
            placeholder="Ex.: Ritmos iniciais e terminação"
            value={montagem.nome}
            onChange={(e) => setMontagem({ ...montagem, nome: e.target.value })}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Turma</span>
          <input
            {...FIELDS.saveAula.turma}
            aria-label="Turma"
            className={inputCls}
            placeholder="Ex.: 4º período — sábado"
            value={montagem.turma}
            onChange={(e) => setMontagem({ ...montagem, turma: e.target.value })}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Data da aula</span>
          <input
            aria-label="Data da aula"
            type="date"
            className={inputCls}
            value={montagem.data}
            onChange={(e) => setMontagem({ ...montagem, data: e.target.value })}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-sm font-medium">Observações do instrutor</span>
          <textarea
            aria-label="Observações do instrutor"
            className={inputCls}
            rows={2}
            placeholder="Material para levar, ponto de atenção da turma, tarefa combinada…"
            value={montagem.observacoes}
            onChange={(e) => setMontagem({ ...montagem, observacoes: e.target.value })}
          />
        </label>
      </div>

      <p className="mt-4 flex items-center gap-2 text-sm font-medium">
        <Clock size={16} aria-hidden className="text-[var(--accent)]" />
        Duração prevista: {total} min em {blocos.length} bloco(s)
      </p>

      {blocos.length === 0 && (
        <p className="mt-3 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] p-4 text-center text-sm text-[var(--dim)]">
          Nenhum bloco ainda. Adicione um item do MSA ou um tema complementar para montar o roteiro.
        </p>
      )}

      <ol className="mt-3 space-y-3">
        {blocos.map((b, indice) => (
          <li key={`${b.bloco.origem}-${b.bloco.ref}`} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--dim)]">
              Bloco {indice + 1} · {b.bloco.selo}
            </p>
            <div className="mt-0.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="min-w-0 flex-1 text-left font-serif text-lg font-bold leading-snug"
                onClick={() => onAbrirDetalhe(b.bloco)}
                aria-label={`Abrir detalhes de ${b.bloco.titulo}`}
              >
                {b.bloco.titulo}
              </button>
              <span className="text-sm text-[var(--dim)]">{b.minutos.reduce((a, m) => a + m, 0)} min</span>
            </div>
            <p className="mt-1 text-sm text-[var(--dim)]">{b.bloco.objetivo}</p>

            <ul className="mt-3 space-y-2">
              {b.bloco.roteiro.map((etapa, ei) => (
                <li key={ei} className="flex items-start gap-2">
                  <label className="flex shrink-0 items-center gap-1 text-sm">
                    <input
                      aria-label={`Minutos da etapa ${etapa.etapa} de ${b.bloco.titulo}`}
                      type="number"
                      min={0}
                      max={240}
                      className="w-16 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-center text-sm"
                      value={b.minutos[ei] ?? etapa.minutos}
                      onChange={(e) => {
                        const valor = Math.max(0, Math.min(240, Number(e.target.value) || 0));
                        const minutos = b.bloco.roteiro.map((et, j) =>
                          j === ei ? valor : (montagem.blocos[indice]?.minutos[j] ?? et.minutos),
                        );
                        atualizarBloco(indice, { minutos });
                      }}
                    />
                    min
                  </label>
                  <span className="min-w-0 text-sm">
                    <strong>{etapa.etapa}.</strong> {etapa.conducao}
                  </span>
                </li>
              ))}
            </ul>

            <label className="mt-3 block">
              <span className="mb-1 block text-sm font-medium">Minha nota para este bloco</span>
              <textarea
                aria-label={`Minha nota para ${b.bloco.titulo}`}
                className={inputCls}
                rows={2}
                placeholder="Ex.: usar o hino que a turma está ensaiando; revisar a tarefa anterior…"
                value={b.nota}
                onChange={(e) => atualizarBloco(indice, { nota: e.target.value })}
              />
            </label>

            <div className="mt-2 flex flex-wrap gap-2">
              <button type="button" className={btnGhost} onClick={() => mover(indice, -1)} disabled={indice === 0} aria-label={`Subir bloco ${b.bloco.titulo}`}>
                ↑ Subir
              </button>
              <button
                type="button"
                className={btnGhost}
                onClick={() => mover(indice, 1)}
                disabled={indice === blocos.length - 1}
                aria-label={`Descer bloco ${b.bloco.titulo}`}
              >
                ↓ Descer
              </button>
              <button
                type="button"
                className={btnGhost}
                onClick={() =>
                  setMontagem({ ...montagem, blocos: montagem.blocos.filter((_, i) => i !== indice) })
                }
                aria-label={`Remover bloco ${b.bloco.titulo}`}
              >
                <Trash2 size={16} aria-hidden /> Remover
              </button>
            </div>
          </li>
        ))}
      </ol>

      {adicionando ? (
        <div className="mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3">
          <label className="relative block">
            <span className="sr-only">Buscar bloco para adicionar</span>
            <Search size={18} aria-hidden className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--dim)]" />
            <input
              aria-label="Buscar bloco para adicionar"
              className={`${inputCls} pl-10`}
              placeholder="Buscar item do MSA ou tema (ex.: fermata, terminação, 7.1)"
              value={buscaBloco}
              onChange={(e) => setBuscaBloco(e.target.value)}
            />
          </label>
          <ul className="mt-2 max-h-72 divide-y divide-[var(--border)] overflow-y-auto">
            {candidatos.slice(0, 30).map((b) => (
              <li key={`${b.origem}-${b.ref}`}>
                <button
                  type="button"
                  className="flex w-full items-center gap-2 px-2 py-2.5 text-left"
                  aria-label={`Adicionar ${b.titulo} à aula`}
                  onClick={() => {
                    setMontagem({ ...montagem, blocos: [...montagem.blocos, configDoBloco(b)] });
                    setBuscaBloco("");
                  }}
                >
                  <Plus size={16} aria-hidden className="shrink-0 text-[var(--accent)]" />
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{b.titulo}</span>
                    <span className="block text-xs text-[var(--dim)]">{b.selo}</span>
                  </span>
                </button>
              </li>
            ))}
            {candidatos.length === 0 && (
              <li className="px-2 py-3 text-sm text-[var(--dim)]">Nada encontrado para essa busca.</li>
            )}
          </ul>
          <button type="button" className={`${btnGhost} mt-2`} onClick={() => setAdicionando(false)}>
            Fechar busca
          </button>
        </div>
      ) : (
        <button type="button" className={`${btnGhost} mt-4 w-full`} onClick={() => setAdicionando(true)}>
          <Plus size={16} aria-hidden /> Adicionar item do MSA ou tema complementar
        </button>
      )}

      <div className="-mx-4 mt-6 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="flex flex-wrap gap-2">
          <button type="button" className={btnPrimary} onClick={onSalvar} disabled={salvando}>
            <Save size={16} aria-hidden /> {salvando ? "Salvando…" : montagem.id ? "Salvar alterações" : "Salvar aula"}
          </button>
          <button type="button" className={btnGhost} onClick={onPdf}>
            <FileText size={16} aria-hidden /> Roteiro em PDF A4
          </button>
          <button type="button" className={btnGhost} onClick={onFechar}>
            Voltar às listas
          </button>
        </div>
        <p className="mt-2 text-xs text-[var(--dim)]">
          O PDF abre em prévia de tela cheia, com Baixar e Compartilhar, pronto para imprimir e levar para a aula.
        </p>
      </div>
    </div>
  );
}
