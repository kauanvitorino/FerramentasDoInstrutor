// Bloco de aula: a unidade que entra no roteiro montado, venha de um item
// do MSA ou de um tema complementar. A aula salva guarda só a referência
// (origem + ref), os tempos editados e a nota do instrutor; o conteúdo é
// resolvido na abertura, então correções no guia aparecem nas aulas salvas.
import { itemPorCodigo, type ItemMSA } from "./msa-data";
import { TEMAS_INSTRUTOR, type TemaInstrutor } from "./temas-data";
import { exemplosDaChave, type ExemploHino } from "./exemplos";
import type { VisualSpec } from "./visual-spec";

export type EtapaBloco = { etapa: string; minutos: number; conducao: string };

export type BlocoAula = {
  origem: "msa" | "tema";
  ref: string; // "2.1" ou "terminacao"
  selo: string; // "MSA · 1º período · Fase 2 · item 2.1 · pág. 17"
  titulo: string;
  destaque?: boolean;
  objetivo: string;
  ensinar: string[];
  roteiro: EtapaBloco[];
  armadilhas: string[];
  exemplos: string[];
  exemplosHinos: ExemploHino[];
  exercicios: string[];
  visuais: { spec: VisualSpec; legenda: string }[];
  fonte?: { nome: string; url: string };
};

export function blocoDoItem(item: ItemMSA): BlocoAula {
  return {
    origem: "msa",
    ref: item.item,
    selo: `MSA · ${item.periodo}º período · Fase ${item.fase} · item ${item.item} · pág. ${item.pagina}`,
    titulo: item.titulo,
    objetivo: item.objetivo,
    ensinar: item.ensinar,
    roteiro: item.roteiro.map(([etapa, minutos, conducao]) => ({ etapa, minutos, conducao })),
    armadilhas: item.armadilhas,
    exemplos: item.exemplos ?? [],
    exemplosHinos: (item.pools ?? []).flatMap((p) => exemplosDaChave(p)),
    exercicios: [...(item.exerciciosMSA ? [item.exerciciosMSA] : []), ...item.pratica],
    visuais: item.visuais ?? [],
  };
}

export function blocoDoTema(tema: TemaInstrutor): BlocoAula {
  const pools =
    tema.id === "terminacao"
      ? ["terminacao-masculina", "terminacao-feminina"]
      : tema.id === "ritmos-iniciais"
        ? ["ritmo-tetico", "ritmo-anacrusico", "ritmo-acefalo"]
        : tema.id === "fraseologia"
          ? ["frases"]
          : tema.id === "articulacao-expressao"
            ? ["expressao", "fermata"]
            : [];
  return {
    origem: "tema",
    ref: tema.id,
    selo: `Complemento · tema ${tema.item}${tema.destaque ? " · destaque" : ""}`,
    titulo: tema.titulo,
    destaque: tema.destaque,
    objetivo: tema.objetivo,
    ensinar: tema.explicacao,
    roteiro: tema.roteiro.map((e) => ({
      etapa: e.etapa,
      minutos: Number.parseInt(e.tempo, 10) || 10,
      conducao: e.conducao,
    })),
    armadilhas: tema.armadilhas,
    exemplos: tema.exemplos,
    exemplosHinos: pools.flatMap((p) => exemplosDaChave(p)),
    exercicios: tema.exercicios,
    visuais:
      tema.id === "terminacao"
        ? [{ spec: { kind: "simbolo", simbolo: "decrescendo" }, legenda: "Decrescendo do pouso da frase — na masculina a partir do tempo 1; na feminina já em curso antes da nota final" }]
        : tema.id === "articulacao-expressao"
          ? [
              { spec: { kind: "simbolo", simbolo: "crescendo" }, legenda: "Crescendo" },
              { spec: { kind: "simbolo", simbolo: "fermata" }, legenda: "Fermata — suspensão com retomada" },
            ]
          : [],
    fonte: { nome: tema.fonteNome, url: tema.fonteUrl },
  };
}

export function resolverBloco(origem: "msa" | "tema", ref: string): BlocoAula | null {
  if (origem === "msa") {
    const item = itemPorCodigo(ref);
    return item ? blocoDoItem(item) : null;
  }
  const tema = TEMAS_INSTRUTOR.find((t) => t.id === ref);
  return tema ? blocoDoTema(tema) : null;
}

/** Bloco já com os tempos editados pelo instrutor e a nota dele. */
export type BlocoMontado = {
  bloco: BlocoAula;
  minutos: number[]; // um por etapa do roteiro
  nota: string;
};

export function totalMinutos(blocos: BlocoMontado[]): number {
  return blocos.reduce((s, b) => s + b.minutos.reduce((a, m) => a + m, 0), 0);
}
