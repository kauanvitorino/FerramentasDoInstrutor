// Ferramentas do Instrutor — site unificado: menu lateral moderno escolhendo
// Cronograma, Provas MSA e Caderno do Instrutor, com a mesma identidade
// visual. Os três módulos ficam montados (só o escolhido aparece), para
// trocar de ferramenta sem perder o que estava sendo montado.
import { lazy, Suspense, useEffect, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Menu,
  Music4,
  NotebookPen,
  Send,
  X,
} from "lucide-react";
import { CronogramaApp } from "./modulos/cronograma/App";

// Provas (banco semeado), Cadastro de Ensaio (ilustrações do convite) e
// Caderno entram sob demanda, na primeira visita, e depois ficam montados
// — trocar de ferramenta não perde o que estava sendo montado, e a abertura
// não baixa os módulos pesados. A base de igrejas (igrejas.json) só é
// buscada ao pesquisar uma cidade.
const ProvasApp = lazy(() =>
  import("./modulos/provas/App").then((m) => ({ default: m.ProvasApp })),
);
const EnsaioApp = lazy(() =>
  import("./modulos/ensaio/App").then((m) => ({ default: m.EnsaioApp })),
);
const CadernoApp = lazy(() =>
  import("./modulos/caderno/App").then((m) => ({ default: m.CadernoApp })),
);

type Modulo = "cronograma" | "provas" | "caderno" | "ensaio";

const MODULOS: Array<{
  id: Modulo;
  nome: string;
  descricao: string;
  Icon: typeof CalendarDays;
}> = [
  {
    id: "cronograma",
    nome: "Cronograma",
    descricao: "Aulas e ensaios no calendário",
    Icon: CalendarDays,
  },
  {
    id: "provas",
    nome: "Provas MSA",
    descricao: "Banco, gerador e calculadora",
    Icon: ClipboardCheck,
  },
  {
    id: "ensaio",
    nome: "Cadastro de Ensaio",
    descricao: "Convite pronto pros músicos",
    Icon: Send,
  },
  {
    id: "caderno",
    nome: "Caderno do Instrutor",
    descricao: "Roteiros de aula do MSA",
    Icon: NotebookPen,
  },
];

function moduloDaHash(): Modulo {
  const h = window.location.hash.replace(/^#\/?/, "");
  return h === "provas" || h === "caderno" || h === "ensaio" ? h : "cronograma";
}

export function App() {
  const [modulo, setModulo] = useState<Modulo>(() => {
    try {
      const salvo = localStorage.getItem("ferramentas-instrutor-modulo");
      if (salvo === "provas" || salvo === "caderno" || salvo === "cronograma" || salvo === "ensaio") {
        return window.location.hash ? moduloDaHash() : salvo;
      }
    } catch {
      // sem memória: abre no Cronograma
    }
    return moduloDaHash();
  });
  const [recolhido, setRecolhido] = useState(false);
  const [menuCelular, setMenuCelular] = useState(false);
  const [visitados, setVisitados] = useState<ReadonlySet<Modulo>>(() => new Set([modulo]));
  useEffect(() => {
    setVisitados((v) => (v.has(modulo) ? v : new Set(v).add(modulo)));
  }, [modulo]);

  useEffect(() => {
    const onHash = () => setModulo(moduloDaHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  function escolher(id: Modulo) {
    setModulo(id);
    setMenuCelular(false);
    try {
      localStorage.setItem("ferramentas-instrutor-modulo", id);
    } catch {
      // memória opcional
    }
    if (window.location.hash !== `#/${id}`) {
      window.history.replaceState(null, "", `#/${id}`);
    }
  }

  const atual = MODULOS.find((m) => m.id === modulo) ?? MODULOS[0]!;

  const botoes = (compacto: boolean) => (
    <nav aria-label="Ferramentas" className="flex flex-col gap-1.5">
      {MODULOS.map(({ id, nome, descricao, Icon }) => {
        const ativo = id === modulo;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={ativo}
            aria-current={ativo ? "page" : undefined}
            title={compacto ? nome : undefined}
            onClick={() => escolher(id)}
            className={`flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors ${
              ativo
                ? "bg-[var(--sidebar-active)] font-bold text-[#16263f]"
                : "text-[var(--sidebar-text)] hover:bg-white/10"
            } ${compacto ? "justify-center px-0" : ""}`}
          >
            <Icon size={21} aria-hidden className="shrink-0" />
            {!compacto && (
              <span className="min-w-0">
                <span className="block truncate text-[15px] leading-tight">{nome}</span>
                <span
                  className={`block truncate text-xs leading-tight ${
                    ativo ? "text-[#16263f]/70" : "text-[var(--sidebar-dim)]"
                  }`}
                >
                  {descricao}
                </span>
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );

  const marca = (compacto: boolean) => (
    <div className={`flex items-center gap-2.5 ${compacto ? "justify-center" : ""}`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--sidebar-active)] text-[#16263f]">
        <Music4 size={22} aria-hidden />
      </span>
      {!compacto && (
        <span className="min-w-0">
          <span
            className="block truncate text-[17px] font-bold leading-tight text-[var(--sidebar-text)]"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Ferramentas do Instrutor
          </span>
          <span className="block text-xs text-[var(--sidebar-dim)]">
            Cronograma · Provas · Ensaio · Caderno
          </span>
        </span>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">

      {/* Barra superior no celular */}
      <header className="no-print sticky top-0 z-40 flex items-center gap-3 border-b border-[var(--border)] bg-[var(--sidebar-bg)] px-3 py-2.5 pt-safe lg:hidden">
        <button
          type="button"
          aria-label="Abrir menu de ferramentas"
          aria-expanded={menuCelular}
          onClick={() => setMenuCelular(true)}
          className="flex min-h-11 min-w-11 items-center justify-center rounded-xl text-[var(--sidebar-text)] hover:bg-white/10"
        >
          <Menu size={24} aria-hidden />
        </button>
        <div className="min-w-0">
          <p
            className="truncate text-base font-bold leading-tight text-[var(--sidebar-text)]"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Ferramentas do Instrutor
          </p>
          <p className="truncate text-xs text-[var(--sidebar-dim)]">{atual.nome}</p>
        </div>
      </header>

      {/* Gaveta do menu no celular */}
      {menuCelular && (
        <div className="no-print fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu de ferramentas">
          <button
            type="button"
            aria-label="Fechar menu"
            className="absolute inset-0 bg-black/50"
            onClick={() => setMenuCelular(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-[82vw] max-w-xs flex-col gap-5 bg-[var(--sidebar-bg)] p-4 pt-safe shadow-2xl">
            <div className="flex items-start justify-between gap-2">
              {marca(false)}
              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => setMenuCelular(false)}
                className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl text-[var(--sidebar-text)] hover:bg-white/10"
              >
                <X size={22} aria-hidden />
              </button>
            </div>
            {botoes(false)}
            <p className="mt-auto text-xs leading-relaxed text-[var(--sidebar-dim)]">
              Um site só para preparar aulas, montar provas e organizar o
              calendário da turma.
            </p>
          </aside>
        </div>
      )}

      <div
        className="lg:flex lg:items-stretch"
        style={{ ["--sidebar-w" as string]: recolhido ? "76px" : "256px" }}
      >
        {/* Menu lateral (telas grandes), recolhível */}
        <aside
          className={`no-print sticky top-0 hidden h-screen shrink-0 flex-col gap-5 bg-[var(--sidebar-bg)] p-3 pt-safe transition-[width] lg:flex ${
            recolhido ? "w-[76px]" : "w-64"
          }`}
        >
          <div className="px-1 pt-2">{marca(recolhido)}</div>
          {botoes(recolhido)}
          <div className="mt-auto flex flex-col gap-3">
            {!recolhido && (
              <p className="px-1 text-xs leading-relaxed text-[var(--sidebar-dim)]">
                Um site só para preparar aulas, montar provas e organizar o
                calendário da turma.
              </p>
            )}
            <button
              type="button"
              aria-label={recolhido ? "Expandir menu lateral" : "Recolher menu lateral"}
              aria-expanded={!recolhido}
              onClick={() => setRecolhido((v) => !v)}
              className={`flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium text-[var(--sidebar-text)] hover:bg-white/10 ${
                recolhido ? "justify-center px-0" : ""
              }`}
            >
              {recolhido ? (
                <ChevronRight size={20} aria-hidden />
              ) : (
                <>
                  <ChevronLeft size={20} aria-hidden />
                  Recolher menu
                </>
              )}
            </button>
          </div>
        </aside>

        {/* Módulos: todos montados, só o escolhido visível */}
        <main className="min-w-0 flex-1">
          <div hidden={modulo !== "cronograma"}>
            <CronogramaApp />
          </div>
          {visitados.has("provas") && (
            <div hidden={modulo !== "provas"}>
              <Suspense fallback={<p className="px-4 py-10 text-[var(--dim)]">Carregando as Provas MSA…</p>}>
                <ProvasApp />
              </Suspense>
            </div>
          )}
          {visitados.has("ensaio") && (
            <div hidden={modulo !== "ensaio"}>
              <Suspense fallback={<p className="px-4 py-10 text-[var(--dim)]">Carregando o Cadastro de Ensaio…</p>}>
                <EnsaioApp />
              </Suspense>
            </div>
          )}
          {visitados.has("caderno") && (
            <div hidden={modulo !== "caderno"}>
              <Suspense fallback={<p className="px-4 py-10 text-[var(--dim)]">Carregando o Caderno do Instrutor…</p>}>
                <CadernoApp />
              </Suspense>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
