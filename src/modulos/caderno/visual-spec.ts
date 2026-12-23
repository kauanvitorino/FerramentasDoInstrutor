// Especificação de um desenho musical de exemplo (pauta com glifos
// Bravura). Mesmo formato usado no Provas MSA, para a geometria
// (symbol-geometry.ts) ser compartilhada sem alteração.
export type VisualSpec = {
  kind: "figura" | "pausa" | "acidente" | "clave" | "simbolo" | "compasso" | "armadura" | "endecagrama";
  qtd?: number;
  figura?: string;
  ponto?: boolean;
  acidente?: string;
  clave?: string;
  simbolo?: string;
  formula?: [number, number];
  notas?: { pos: number; figura: string; ponto?: boolean; pausa?: boolean }[];
};
