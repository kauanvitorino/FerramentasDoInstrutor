# Ferramentas do Instrutor

Site único, com menu lateral, reunindo as quatro ferramentas do instrutor:

- **Cronograma** — aulas do MSA e ensaios no calendário mensal imprimível
  (PDF, CSV e .ics), grade editável, férias e feriados.
- **Provas MSA** — banco de questões, gerador de avaliações por fases,
  provas salvas, calculadora de nota e gabarito em PDF.
- **Cadastro de Ensaio** — cadastre o ensaio uma vez (toda semana, uma vez
  por mês ou único) e gere o convite vertical 1080×1920 pronto pra baixar
  e enviar pros músicos no WhatsApp, com busca de igrejas por cidade e
  fundo personalizável com imagem do aparelho.
- **Caderno do Instrutor** — montar aulas baseadas no MSA, com temas
  complementares, roteiro da aula em PDF A4 e caderno completo em PDF.

Trocar de ferramenta pelo menu não perde o que estava sendo montado, e o
endereço guarda o módulo (`#/cronograma`, `#/provas`, `#/ensaio`,
`#/caderno`).

## Como funciona

- Site estático (GitHub Pages), sem servidor e sem login.
- Tudo fica salvo **no aparelho de quem usa** (`localStorage` do
  navegador): cronogramas, banco/provas, ensaios (inclusive a imagem de
  fundo escolhida do aparelho) e aulas. Nada sobe para nenhum servidor e
  não sincroniza entre celular e computador. Limpar os dados do navegador
  apaga o que foi salvo — exporte PDF/arquivos para guardar.
- **Comunidade de questões sem servidor:** em Provas MSA → Banco, exporte
  suas questões em arquivo JSON e envie para outro instrutor; ele importa
  no mesmo lugar e elas entram no banco dele (duplicatas são ignoradas).
- A base de igrejas do Cadastro de Ensaio (`public/igrejas.json`, ~2,4 MB)
  fica fora do JavaScript: só é baixada quando alguém pesquisa uma cidade.

## Estrutura

- `src/App.tsx` — o hub (menu lateral recolhível / gaveta no celular).
- `src/modulos/cronograma|provas|ensaio|caderno/` — cada ferramenta, com
  sua própria camada de dados local (`api.ts` em `localStorage`). O
  Cadastro de Ensaio carrega sob demanda (ilustrações do convite).
- `public/igrejas.json` — base de igrejas (copiada para `docs/` no build).
- `docs/` — site publicado pelo GitHub Pages (gerado pelo build; não
  editar na mão).

## Atualizar

Pré-requisito: [Bun](https://bun.sh).

```bash
bun install
bun run build   # gera docs/ (index.html, assets/, igrejas.json)
```

Depois é só commitar e dar push na branch `main`: o GitHub Pages publica
a pasta `docs/` automaticamente (Settings → Pages → Deploy from a branch
→ `main` / `/docs`).
