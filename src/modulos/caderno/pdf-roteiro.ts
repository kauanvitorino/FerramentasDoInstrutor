// PDF A4 do roteiro de aula, gerado no aparelho, sem biblioteca: fontes
// padrão Helvetica em WinAnsi (acentos do português ok). Os símbolos
// musicais são os glifos Bravura do material da transcrição desenhados
// como vetor a partir das mesmas primitivas da tela (symbol-geometry),
// então o impresso sai idêntico à tela. Motor adaptado do Provas MSA.
import { drawVisual, glyphSegments, GLYPH_SCALE } from "./symbol-geometry";
import type { VisualSpec } from "./visual-spec";
import { totalMinutos, type BlocoMontado } from "./blocos";

export type AulaPdf = {
  nome: string;
  turma: string;
  data: string | null; // yyyy-mm-dd
  observacoes: string;
};

function sanitize(text: string): string {
  return text
    .replace(/♯/g, "#")
    .replace(/♭/g, "b")
    .replace(/—/g, "-")
    .replace(/–/g, "-")
    .replace(/·/g, "-")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrap(text: string, size: number, widthPt: number): string[] {
  const maxChars = Math.max(10, Math.floor(widthPt / (size * 0.47)));
  const lines: string[] = [];
  for (const paragraph of text.split("\n")) {
    let current = "";
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      if (current && (current + " " + word).length > maxChars) {
        lines.push(current);
        current = word;
      } else {
        current = current ? current + " " + word : word;
      }
      while (current.length > maxChars) {
        lines.push(current.slice(0, maxChars));
        current = current.slice(maxChars);
      }
    }
    lines.push(current);
  }
  return lines;
}

type Op =
  | { kind: "text"; x: number; y: number; size: number; bold: boolean; text: string }
  | { kind: "line"; x1: number; x2: number; y: number; gray: number; width: number }
  | { kind: "seg"; x1: number; y1: number; x2: number; y2: number; width: number }
  | { kind: "path"; pts: [number, number][]; fill: boolean; width: number; close?: boolean }
  | { kind: "ellipse"; cx: number; cy: number; rx: number; ry: number; fill: boolean; rotate: number }
  | { kind: "rect"; x: number; y: number; w: number; h: number; fill: boolean }
  | { kind: "glyph"; code: string; x: number; y: number; k: number };

const PAGE_W = 595;
const PAGE_H = 842;
const MARGIN = 48;
const CONTENT_W = PAGE_W - MARGIN * 2;
const TOP = PAGE_H - 52;
const BOTTOM = 56;

export class PdfWriter {
  pages: Op[][] = [[]];
  y = TOP;

  /** Página atual (1-based), para o sumário do caderno completo. */
  get paginaAtual(): number {
    return this.pages.length;
  }

  private ops(): Op[] {
    return this.pages[this.pages.length - 1] as Op[];
  }
  newPage() {
    this.pages.push([]);
    this.y = TOP;
  }
  ensure(height: number) {
    if (this.y - height < BOTTOM && this.ops().length > 0) this.newPage();
  }
  gap(h: number) {
    this.y -= h;
  }
  text(str: string, size = 11, bold = false, x = MARGIN, gapAfter = 0) {
    const lines = wrap(str, size, CONTENT_W - (x - MARGIN));
    for (const line of lines) {
      this.ensure(size + 5);
      this.y -= size + 3;
      this.ops().push({ kind: "text", x, y: this.y, size, bold, text: line });
      this.y -= 2;
    }
    this.y -= gapAfter;
  }
  bullet(str: string, size = 11) {
    const lines = wrap(str, size, CONTENT_W - 16);
    lines.forEach((line, i) => {
      this.ensure(size + 5);
      this.y -= size + 3;
      this.ops().push({ kind: "text", x: MARGIN + (i === 0 ? 0 : 14), y: this.y, size, bold: false, text: (i === 0 ? "- " : "") + line });
      this.y -= 2;
    });
    this.y -= 2;
  }
  rule(gray = 0.75, width = 0.7, gapAfter = 8) {
    this.ensure(6 + gapAfter);
    this.y -= 4;
    this.ops().push({ kind: "line", x1: MARGIN, x2: PAGE_W - MARGIN, y: this.y, gray, width });
    this.y -= gapAfter;
  }
  pauta(systems = 2, gapAfter = 12) {
    for (let s = 0; s < systems; s++) {
      this.ensure(52);
      this.y -= 10;
      for (let l = 0; l < 5; l++) {
        this.ops().push({ kind: "line", x1: MARGIN, x2: PAGE_W - MARGIN, y: this.y - l * 8, gray: 0.35, width: 0.7 });
      }
      this.y -= 32 + 14;
    }
    this.y -= gapAfter;
  }
  visual(spec: VisualSpec) {
    const d = drawVisual(spec);
    // O endecagrama é alto (11 linhas): escala 1 já dá espaçamento de
    // pauta legível no papel sem tomar meia página do roteiro.
    const scale = Math.min(spec.kind === "endecagrama" ? 1 : 1.15, (CONTENT_W - 36) / d.width);
    const height = d.height * scale;
    this.ensure(height + 8);
    const ox = MARGIN + 18;
    const oy = this.y;
    const X = (x: number) => ox + x * scale;
    const Y = (y: number) => oy - y * scale;
    for (const p of d.prims) {
      if (p.kind === "line") {
        this.ops().push({ kind: "seg", x1: X(p.x1), y1: Y(p.y1), x2: X(p.x2), y2: Y(p.y2), width: p.w * scale });
      } else if (p.kind === "path") {
        this.ops().push({ kind: "path", pts: p.pts.map(([x, y]) => [X(x), Y(y)] as [number, number]), fill: p.fill, width: p.w * scale, close: p.close });
      } else if (p.kind === "ellipse") {
        this.ops().push({ kind: "ellipse", cx: X(p.cx), cy: Y(p.cy), rx: p.rx * scale, ry: p.ry * scale, fill: p.fill, rotate: -p.rotate });
      } else if (p.kind === "rect") {
        this.ops().push({ kind: "rect", x: X(p.x), y: Y(p.y + p.h), w: p.w * scale, h: p.h * scale, fill: p.fill });
      } else if (p.kind === "glyph") {
        this.ops().push({ kind: "glyph", code: p.code, x: X(p.x), y: Y(p.y), k: GLYPH_SCALE * scale });
      }
    }
    this.y -= height + 4;
  }
  build(rodape: string): Blob {
    const objects: string[] = [];
    const pageIds: number[] = [];
    this.pages.forEach((ops, i) => {
      const contentId = 5 + i * 2;
      const pageId = contentId + 1;
      pageIds.push(pageId);
      let stream = "";
      for (const op of ops) {
        if (op.kind === "text") {
          stream += `BT /${op.bold ? "F2" : "F1"} ${op.size} Tf ${op.x} ${op.y.toFixed(1)} Td (${sanitize(op.text)}) Tj ET\n`;
        } else if (op.kind === "seg") {
          stream += `0 G ${op.width.toFixed(2)} w 1 J ${op.x1.toFixed(1)} ${op.y1.toFixed(1)} m ${op.x2.toFixed(1)} ${op.y2.toFixed(1)} l S\n`;
        } else if (op.kind === "path") {
          const [first, ...rest] = op.pts;
          if (first) {
            stream += `0 G 0 g ${op.width.toFixed(2)} w 1 J 1 j ${first[0].toFixed(1)} ${first[1].toFixed(1)} m `;
            for (const [x, y] of rest) stream += `${x.toFixed(1)} ${y.toFixed(1)} l `;
            stream += `${op.close ? "h " : ""}${op.fill ? "f" : "S"}\n`;
          }
        } else if (op.kind === "ellipse") {
          const k = 0.5523;
          const rad = (op.rotate * Math.PI) / 180;
          const pt = (x: number, y: number): [number, number] => [
            op.cx + x * Math.cos(rad) - y * Math.sin(rad),
            op.cy + x * Math.sin(rad) + y * Math.cos(rad),
          ];
          const c: [number, number][] = [
            pt(op.rx, 0), pt(op.rx, k * op.ry), pt(k * op.rx, op.ry), pt(0, op.ry),
            pt(-k * op.rx, op.ry), pt(-op.rx, k * op.ry), pt(-op.rx, 0),
            pt(-op.rx, -k * op.ry), pt(-k * op.rx, -op.ry), pt(0, -op.ry),
            pt(k * op.rx, -op.ry), pt(op.rx, -k * op.ry), pt(op.rx, 0),
          ];
          const p0 = c[0] ?? [op.cx, op.cy];
          stream += `0 G 0 g 1.4 w ${p0[0].toFixed(1)} ${p0[1].toFixed(1)} m `;
          for (let j = 1; j + 2 < c.length; j += 3) {
            const a = c[j] ?? p0;
            const b = c[j + 1] ?? p0;
            const d = c[j + 2] ?? p0;
            stream += `${a[0].toFixed(1)} ${a[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)} ${d[0].toFixed(1)} ${d[1].toFixed(1)} c `;
          }
          stream += `h ${op.fill ? "f" : "S"}\n`;
        } else if (op.kind === "rect") {
          stream += `0 G 0 g 1.2 w ${op.x.toFixed(1)} ${op.y.toFixed(1)} ${op.w.toFixed(1)} ${op.h.toFixed(1)} re ${op.fill ? "f" : "S"}\n`;
        } else if (op.kind === "glyph") {
          const gx = (v: number) => (op.x + v * op.k).toFixed(2);
          const gy = (v: number) => (op.y + v * op.k).toFixed(2);
          stream += "0 g ";
          for (const seg of glyphSegments(op.code)) {
            if (seg.t === "M") stream += `${gx(seg.x)} ${gy(seg.y)} m `;
            else if (seg.t === "L") stream += `${gx(seg.x)} ${gy(seg.y)} l `;
            else if (seg.t === "C") stream += `${gx(seg.x1)} ${gy(seg.y1)} ${gx(seg.x2)} ${gy(seg.y2)} ${gx(seg.x)} ${gy(seg.y)} c `;
            else stream += "h ";
          }
          stream += "f\n";
        } else {
          stream += `${op.gray} G ${op.width} w ${op.x1} ${op.y.toFixed(1)} m ${op.x2} ${op.y.toFixed(1)} l S\n`;
        }
      }
      const footer = `${rodape} - Página ${i + 1} de ${this.pages.length}`;
      stream += `BT /F1 8.5 Tf ${MARGIN} 34 Td (${sanitize(footer)}) Tj ET\n`;
      objects[contentId] = `<< /Length ${stream.length} >>\nstream\n${stream}endstream`;
      objects[pageId] =
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] ` +
        `/Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>`;
    });
    objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
    objects[2] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;
    objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
    objects[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";

    let pdf = "%PDF-1.4\n";
    const offsets: number[] = [];
    const maxId = objects.length - 1;
    for (let id = 1; id <= maxId; id++) {
      offsets[id] = pdf.length;
      pdf += `${id} 0 obj\n${objects[id] ?? ""}\nendobj\n`;
    }
    const xrefStart = pdf.length;
    pdf += `xref\n0 ${maxId + 1}\n0000000000 65535 f \n`;
    for (let id = 1; id <= maxId; id++) {
      pdf += `${String(offsets[id] ?? 0).padStart(10, "0")} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${maxId + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;
    return new Blob([bytes], { type: "application/pdf" });
  }
}

function fmtData(data: string | null): string {
  if (!data) return "____/____/________";
  const [y = "", m = "", d = ""] = data.split("-");
  return `${d}/${m}/${y}`;
}

export function buildRoteiroPdf(aula: AulaPdf, blocos: BlocoMontado[]): Blob {
  const w = new PdfWriter();
  const total = totalMinutos(blocos);
  w.text("Caderno do Instrutor - roteiro de aula", 9.5);
  w.text(aula.nome || "Aula sem nome", 17, true, MARGIN, 2);
  w.text(
    `Turma: ${aula.turma || "________________"}    Data: ${fmtData(aula.data)}    Duração prevista: ${total} min`,
    11,
    false,
    MARGIN,
    2,
  );
  w.rule(0.25, 1, 10);

  if (blocos.length > 1) {
    w.text("Nesta aula", 12.5, true, MARGIN, 4);
    blocos.forEach((b, i) => {
      const mins = b.minutos.reduce((a, m) => a + m, 0);
      w.bullet(`${i + 1}. ${b.bloco.titulo} (${b.bloco.selo}) - ${mins} min`);
    });
    w.gap(6);
  }
  if (aula.observacoes.trim()) {
    w.text("Observações do instrutor", 12.5, true, MARGIN, 4);
    w.text(aula.observacoes.trim(), 11, false, MARGIN, 8);
  }

  blocos.forEach((b, bi) => {
    const bloco = b.bloco;
    const mins = b.minutos.reduce((a, m) => a + m, 0);
    if (bi > 0) w.rule(0.6, 0.8, 10);
    w.text(bloco.selo, 9.5, false, MARGIN, 0);
    w.text(`${bloco.titulo} (${mins} min)`, 15, true, MARGIN, 4);
    w.text("Objetivo", 12.5, true, MARGIN, 2);
    w.text(bloco.objetivo, 11, false, MARGIN, 8);

    w.text("O que ensinar", 12.5, true, MARGIN, 2);
    bloco.ensinar.forEach((p) => w.bullet(p));
    w.gap(4);

    if (bloco.visuais.length > 0) {
      bloco.visuais.forEach((v) => {
        w.visual(v.spec);
        w.text(v.legenda, 9.5, false, MARGIN + 18, 6);
      });
    }

    w.text("Como ensinar (passo a passo)", 12.5, true, MARGIN, 2);
    let acumulado = 0;
    bloco.roteiro.forEach((etapa, i) => {
      const min = b.minutos[i] ?? etapa.minutos;
      const inicio = acumulado;
      acumulado += min;
      w.text(`${inicio}-${acumulado} min - ${etapa.etapa} (${min} min)`, 11, true, MARGIN, 0);
      w.text(etapa.conducao, 11, false, MARGIN + 14, 6);
    });

    if (bloco.exemplos.length > 0 || bloco.exemplosHinos.length > 0) {
      w.text("Exemplos de aplicação", 12.5, true, MARGIN, 2);
      bloco.exemplos.forEach((e) => w.bullet(e));
      bloco.exemplosHinos.forEach((e) => w.bullet(`${e.rotulo}: ${e.detalhe}`));
      w.gap(4);
    }

    w.text("Armadilhas comuns dos alunos", 12.5, true, MARGIN, 2);
    bloco.armadilhas.forEach((a) => w.bullet(a));
    w.gap(4);

    w.text("Exercícios sugeridos", 12.5, true, MARGIN, 2);
    bloco.exercicios.forEach((e) => w.bullet(e));
    w.gap(4);

    if (b.nota.trim()) {
      w.text("Minha nota para este bloco", 12.5, true, MARGIN, 2);
      w.text(b.nota.trim(), 11, false, MARGIN, 8);
    }
    if (bloco.fonte) {
      w.text(`Fonte: ${bloco.fonte.nome}${bloco.fonte.url ? ` (${bloco.fonte.url})` : ""}`, 9, false, MARGIN, 4);
    }
  });

  w.rule(0.6, 0.8, 10);
  w.text("Anotações da aula", 12.5, true, MARGIN, 6);
  for (let i = 0; i < 6; i++) w.rule(0.8, 0.6, 16);
  w.text("Pauta para exemplos no quadro", 12.5, true, MARGIN, 6);
  w.pauta(3, 4);

  return w.build("Caderno do Instrutor");
}
