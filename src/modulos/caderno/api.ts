// Versão GitHub Pages: sem servidor. As aulas montadas ficam salvas no
// aparelho de quem usa (localStorage do navegador) — não sobem para
// nenhum servidor e não sincronizam entre aparelhos.

export type BlocoConfig = {
  origem: "msa" | "tema";
  ref: string;
  minutos: number[];
  nota: string;
};

export type AulaConfig = { observacoes: string; blocos: BlocoConfig[] };

export type AulaSalva = {
  id: number;
  nome: string;
  turma: string;
  data: string | null;
  config: AulaConfig;
  updated_at: string;
};

const CHAVE = "caderno-do-instrutor:aulas:v1";

function ler(): AulaSalva[] {
  try {
    const raw = localStorage.getItem(CHAVE);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as AulaSalva[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function gravar(aulas: AulaSalva[]) {
  localStorage.setItem(CHAVE, JSON.stringify(aulas));
}

export const api = {
  async listAulas(_args: Record<string, never>): Promise<{ aulas: AulaSalva[] }> {
    const aulas = ler().sort((a, b) => b.updated_at.localeCompare(a.updated_at));
    return { aulas };
  },

  async saveAula(args: {
    id: number | null;
    nome: string;
    turma: string;
    data: string | null;
    config: AulaConfig;
  }): Promise<{ id: number }> {
    const nome = args.nome.trim();
    if (!nome) throw new Error("Dê um nome para a aula.");
    const aulas = ler();
    const agora = new Date().toISOString();
    let id = args.id;
    const existente = id ? aulas.find((a) => a.id === id) : undefined;
    if (existente) {
      existente.nome = nome;
      existente.turma = args.turma.trim();
      existente.data = args.data;
      existente.config = args.config;
      existente.updated_at = agora;
    } else {
      id = aulas.reduce((max, a) => Math.max(max, a.id), 0) + 1;
      aulas.push({
        id,
        nome,
        turma: args.turma.trim(),
        data: args.data,
        config: args.config,
        updated_at: agora,
      });
    }
    gravar(aulas);
    return { id: id as number };
  },

  async deleteAula(args: { id: number }): Promise<{ ok: boolean }> {
    gravar(ler().filter((a) => a.id !== args.id));
    return { ok: true };
  },
};
