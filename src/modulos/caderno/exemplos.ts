// Exemplos de aplicação calculados da base dos 486 hinos (480 + 6 coros),
// sem letras — só número e dados musicais. Os 6 hinos com divergência
// pendente na leitura (231, 233, 235, 248, 342, 393) ficam fora de todas
// as listas. As escolhas são determinísticas: os primeiros hinos da base
// que casam o critério, para a aula sair igual toda vez que abrir.
import { HINOS, type HinoRow } from "./hinos-data";
import { FRASES_TERMINACAO } from "./frases-terminacao";

export type ExemploHino = { rotulo: string; detalhe: string };

const utilizaveis = HINOS.filter((h) => h[12] === 1);
const num = (h: HinoRow) => (h[0].startsWith("C-") ? `Coro ${h[0].slice(2)}` : `Hino ${h[0]}`);

function primeiros(pred: (h: HinoRow) => boolean, n: number): HinoRow[] {
  return utilizaveis.filter(pred).slice(0, n);
}

const RITMO_NOME: Record<string, string> = {
  tetico: "tético",
  anacrusico: "anacrúsico",
  acefalo: "acéfalo",
};

/** Listas prontas por chave, referenciadas pelos itens do MSA e temas. */
export function exemplosDaChave(chave: string): ExemploHino[] {
  switch (chave) {
    case "ritmo-tetico":
      return primeiros((h) => h[6] === "tetico", 4).map((h) => ({
        rotulo: num(h),
        detalhe: `começa no tempo forte · ${h[1]} · ${h[2]}`,
      }));
    case "ritmo-anacrusico":
      return primeiros((h) => h[6] === "anacrusico", 4).map((h) => ({
        rotulo: num(h),
        detalhe: `entrada de impulso antes do tempo forte · ${h[1]} · ${h[2]}`,
      }));
    case "ritmo-acefalo":
      return primeiros((h) => h[6] === "acefalo", 4).map((h) => ({
        rotulo: num(h),
        detalhe: `tempo forte inicial sem nota do soprano · ${h[1]} · ${h[2]}`,
      }));
    case "terminacao-masculina":
      return primeiros((h) => h[7] === "masculina", 4).map((h) => ({
        rotulo: num(h),
        detalhe: `frases pousando com ataque no tempo 1 · ${h[1]} · ritmo inicial ${RITMO_NOME[h[6]] ?? h[6]}`,
      }));
    case "terminacao-feminina":
      return primeiros((h) => h[7] === "feminina", 4).map((h) => ({
        rotulo: num(h),
        detalhe: `frases pousando sem ataque no tempo 1 · ${h[1]} · ritmo inicial ${RITMO_NOME[h[6]] ?? h[6]}`,
      }));
    case "fermata":
      return [...utilizaveis]
        .filter((h) => h[10] >= 2)
        .sort((a, b) => b[10] - a[10])
        .slice(0, 4)
        .map((h) => ({
          rotulo: num(h),
          detalhe: `${h[10]} fermatas no soprano · ${h[1]} · ${h[3]}`,
        }));
    case "formula-4-4":
    case "formula-3-4":
    case "formula-2-4":
    case "formula-2-2":
    case "formula-6-8":
    case "formula-6-4":
    case "formula-9-8":
    case "formula-12-8": {
      const formula = chave.replace("formula-", "").replace("-", "/");
      const total = utilizaveis.filter((h) => h[1] === formula).length;
      return primeiros((h) => h[1] === formula, 4).map((h) => ({
        rotulo: num(h),
        detalhe: `${formula} · ${h[2]} · ${h[3]} (${total} hinos da base nesta fórmula)`,
      }));
    }
    case "tonalidade-bemois":
      return ["Fá maior", "Si bemol maior", "Mi bemol maior", "Lá bemol maior"].flatMap((t) =>
        primeiros((h) => h[2] === t, 1).map((h) => ({
          rotulo: num(h),
          detalhe: `${t} · ${h[1]} · ${h[3]}`,
        })),
      );
    case "tonalidade-sustenidos":
      return ["Sol maior", "Ré maior", "Lá maior", "Mi maior"].flatMap((t) =>
        primeiros((h) => h[2] === t, 1).map((h) => ({
          rotulo: num(h),
          detalhe: `${t} · ${h[1]} · ${h[3]}`,
        })),
      );
    case "andamento":
      return primeiros((h) => h[4] > 0, 4).map((h) => ({
        rotulo: num(h),
        detalhe: `marcação ${h[4]}–${h[5]} · média recomendada ≈ ${Math.round((h[4] + h[5]) / 2)} · ${h[3]}`,
      }));
    case "expressao":
      return ["Solene", "Majestoso", "Júbilo", "Veneração", "Submissão", "Humildade"].flatMap((e) =>
        primeiros((h) => h[3] === e, 1).map((h) => ({
          rotulo: num(h),
          detalhe: `${e} · ${h[1]} · ${h[2]} · andamento ${h[4]}–${h[5]}`,
        })),
      );
    case "frases":
      return primeiros((h) => h[8].length >= 3, 4).map((h) => ({
        rotulo: num(h),
        detalhe: `vírgulas maiores nos compassos ${h[8].join(", ")} · ${h[11]} compassos · ${h[1]}`,
      }));
    default:
      return [];
  }
}

/** Resumo da terminação de um hino, frase a frase, pela regra do instrutor. */
export function frasesDoHino(numero: string): { frase: number; compassoFinal: number; tipo: string; ligada: boolean }[] {
  return FRASES_TERMINACAO.filter((f) => f[0] === numero).map((f) => ({
    frase: f[1],
    compassoFinal: f[3],
    tipo: f[8] === 1 ? "masculina" : "feminina",
    ligada: f[7] === 1,
  }));
}

export const TOTAL_HINOS = HINOS.length;
export const TOTAL_FRASES = FRASES_TERMINACAO.length;
