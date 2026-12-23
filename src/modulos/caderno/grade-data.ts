// Espelho da grade original do cronograma de aulas (63 aulas: 15 + 16 + 16 + 16;
// 1º período dos Planos de Aulas do MSA, períodos 2 a 4 do "Acesso rápido"
// V1.1). É uma cópia de referência para montar a aula a partir da aula da
// grade: os dois aplicativos são independentes e edições feitas na grade
// do Cronograma não sincronizam para cá (declarado na tela).

export type AulaGrade = {
  periodo: number;
  numero: number; // posição dentro do período, a partir de 1
  topico: string;
  assunto: string;
  tipo: "aula" | "avaliacao";
  itens: string[]; // itens do MSA citados no tópico (ex.: ["1.1","1.2"])
};

const GRADE: Record<number, Array<[string, string, "aula" | "avaliacao"]>> = {
  1: [
    ["Introdução", "Origem e finalidade da orquestra na CCB (aula inaugural)", "aula"],
    ["Tópicos 1.1, 1.2, 1.3", "Música - Som - Elementos - Propriedades", "aula"],
    ["Tópico 1.4", "Notas Musicais", "aula"],
    ["Tópicos 1.5, 1.6", "Pentagrama - Claves", "aula"],
    ["Tópico 2.1", "Figuras Musicais", "aula"],
    ["Tópicos 2.2, 2.3", "Compasso - Barras de Compasso", "aula"],
    ["Tópico 2.4", "Fórmula de Compasso em 4", "aula"],
    ["Tópicos 2.5, 2.6", "Ritmo, Pulsação e Formas de realização de exercícios rítmicos", "aula"],
    ["Tópico 2.6", "Formas de realização de exercícios rítmicos (continuação)", "aula"],
    ["Tópico 3.1", "Endecagrama", "aula"],
    ["Tópico 3.2", "Leitura Rítmica - Leitura Métrica e Solfejo", "aula"],
    ["Tópicos 3.3, 3.4", "Movimentos de Condução – Movimentos de solfejo em 4", "aula"],
    ["Tópico 3.4", "Movimentos de solfejo em 4 (continuação)", "aula"],
    ["Tópico 3.5", "Metrônomo", "aula"],
    ["Tópicos 1.1 a 3.5", "Avaliação do Período", "avaliacao"],
  ],
  2: [
    ["4.1, 4.2, 4.3", "Ligadura. Ponto de aumento. Intervalo.", "aula"],
    ["4.4, 4.5", "Fórmula de Compasso em 3. Movimento de Solfejo em 3. Exercícios.", "aula"],
    ["4.5", "Movimento de Solfejo em 3. Exercícios de Leitura Rítmica.", "aula"],
    ["4.5", "Movimento de Solfejo em 3. Exercícios de Leitura Métrica.", "aula"],
    ["4.5", "Movimento de Solfejo em 3. Exercícios de Leitura Métrica (continuação).", "aula"],
    ["4.6, 4.7", "Fórmula de Compasso em 2. Movimento de Solfejo em 2. Exercícios.", "aula"],
    ["4.7", "Movimento de Solfejo em 2. Exercícios de Leitura Rítmica.", "aula"],
    ["4.7", "Movimento de Solfejo em 2. Exercícios de Leitura Métrica.", "aula"],
    ["4.7", "Movimento de Solfejo em 2. Exercícios de Leitura Métrica (Continuação).", "aula"],
    ["5.1", "Tercinas. Exercícios de Leitura Rítmica e Solfejo. Hinos.", "aula"],
    ["5.1", "Tercinas. Exercícios de Leitura Rítmica e Solfejo. Hinos (Continuação).", "aula"],
    ["5.2", "Fermata. Exercícios.", "aula"],
    ["5.3, 5.4", "Fórmula de Compasso em 6. Movimento de Solfejo em 6. Exercícios.", "aula"],
    ["5.5", "Movimento alternativo de Solfejo em 6. Exercícios.", "aula"],
    ["5.5", "Conclusão dos exercícios individuais.", "aula"],
    ["4.1 a 5.5", "Avaliação do 2º Período.", "avaliacao"],
  ],
  3: [
    ["6.1, 6.2", "Tom e semitom. Acidentes – Sustenido e Bemol.", "aula"],
    ["6.3, 6.4", "Escalas. Escalas Diatônicas.", "aula"],
    ["6.5, 6.6", "Escalas Maiores. Escalas Maiores com Sustenidos. Exercícios.", "aula"],
    ["6.7", "Escalas Maiores com Bemóis. Exercícios.", "aula"],
    ["7.1", "Armadura de Clave.", "aula"],
    ["7.2, 7.3", "Fórmula de Compasso em 9. Movimento de Solfejo em 9.", "aula"],
    ["7.4", "Movimento alternativo para Solfejo em 9. Exercícios.", "aula"],
    ["7.5, 7.6", "Fórmula de Compasso em 12. Movimento de Solfejo em 12. Exercício.", "aula"],
    ["7.7", "Movimento alternativo para Solfejo em 12. Exercícios.", "aula"],
    ["7.7", "Movimento alternativo para Solfejo em 12. Exercícios (Continuação).", "aula"],
    ["7.7", "Movimento alternativo para Solfejo em 12. Exercícios (Continuação).", "aula"],
    ["8.1", "Tonalidade. Exercícios.", "aula"],
    ["8.2", "Acidentes ocorrentes e de precaução. Exercícios.", "aula"],
    ["9.1", "Barra de Compasso – Repetição.", "aula"],
    ["", "Conclusão dos exercícios individuais.", "aula"],
    ["6.1 a 9.1", "Avaliação do 3º Período.", "avaliacao"],
  ],
  4: [
    ["10.1", "Dinâmica. Exercícios.", "aula"],
    ["11.1, 11.2, 11.3", "Acento métrico. Compasso simples. Compasso composto.", "aula"],
    ["11.4", "Compassos alternados. Exercícios.", "aula"],
    ["12.1, 12.2", "Síncopa. Contratempo. Exercícios.", "aula"],
    ["12.1, 12.2", "Síncopa. Contratempo. Exercícios (Continuação).", "aula"],
    ["13.1", "Ritmos iniciais. Exercícios.", "aula"],
    ["13.1", "Ritmos iniciais. Exercícios (Continuação).", "aula"],
    ["14.1", "Notas Pontuadas. Diferenças na subdivisão. Exercícios.", "aula"],
    ["14.1", "Notas Pontuadas. Diferenças na subdivisão. Exercícios (Continuação).", "aula"],
    ["14.1", "Notas Pontuadas. Diferenças na subdivisão. Exercícios (Continuação).", "aula"],
    ["15.1, 15.2", "Andamento. Modificação de andamento – poco rallentando.", "aula"],
    ["15.3", "Modificação indevida de andamento.", "aula"],
    ["16.1, 16.2", "Frases e Semifrases. Interpretação musical.", "aula"],
    ["16.3", "Indicações interpretativas. Exercícios.", "aula"],
    ["16.3", "Indicações interpretativas. Exercícios (Continuação).", "aula"],
    ["10.1 a 16.3", "Avaliação do 4º Período.", "avaliacao"],
  ],
};

function itensDoTopico(topico: string): string[] {
  const faixa = topico.match(/(\d+)\.(\d+)\s+a\s+(\d+)\.(\d+)/);
  if (faixa) return []; // aula de avaliação: sem item único de roteiro
  return [...topico.matchAll(/\d+\.\d+/g)].map((m) => m[0]);
}

export const AULAS_GRADE: AulaGrade[] = Object.entries(GRADE).flatMap(([periodo, aulas]) =>
  aulas.map(([topico, assunto, tipo], i) => ({
    periodo: Number(periodo),
    numero: i + 1,
    topico,
    assunto,
    tipo,
    itens: itensDoTopico(topico),
  })),
);

/** Aulas da grade em que um item do MSA aparece (para a referência cruzada). */
export function aulasDoItem(item: string): AulaGrade[] {
  return AULAS_GRADE.filter((a) => a.itens.includes(item));
}
