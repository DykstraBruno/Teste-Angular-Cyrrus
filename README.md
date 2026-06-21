# Vacina Kids

Aplicação para acompanhamento da jornada de vacinação infantil, desenvolvida com **Ionic Framework + Angular** (standalone components), como solução para o desafio técnico de plataforma de saúde infantil.

🔗 **Deploy:** https://teste-angular-cyrrus-dojv.vercel.app/criancas

## Como rodar

Pré-requisitos: Node.js 18+ e npm.

```bash
npm install
npm start
```

A aplicação sobe em `http://localhost:4200`.

Build de produção:

```bash
npm run build
```

Os arquivos finais ficam em `dist/vacina-kids/browser`. Por usar Angular Router, o servidor de produção precisa redirecionar todas as rotas para `index.html` (comportamento padrão do Firebase Hosting, Netlify, Vercel etc. para SPAs).

## Stack

- **Ionic 8 + Angular 18**, standalone components (sem NgModules)
- **Signals** do Angular para estado reativo local (sem necessidade de NgRx para este escopo)
- **Dados mockados** localmente em `core/data/` (sem backend), simulando o que viria de uma API/Firestore
- Sem dependências de UI além do Ionic — ícones via `ionicons`

## Decisões de produto

**Situação vacinal é sempre calculada, nunca armazenada.** Para cada dose do calendário nacional, o `VaccineScheduleService` compara a data prevista (nascimento + idade da dose) com a data de aplicação (se houver) e a data atual, derivando o status: `aplicada`, `pendente` ou `atrasada`. Isso evita duplicar a regra de negócio entre o dado salvo e a UI.

**Calendário de vacinação completo**, baseado no Programa Nacional de Imunizações (PNI) brasileiro, cobrindo de 0 a 4 anos com 13 vacinas e suas respectivas doses/reforços (`core/data/vaccine-schedule.data.ts`).

**Três crianças de exemplo**, propositalmente com idades e situações distintas, para evidenciar os cenários do desafio:
- **Alice** (7 meses): vacinação em dia até a idade atual.
- **Bento** (2 anos e 6 meses): uma dose vencida e não aplicada (pendência em atraso).
- **Clara** (5 anos e 2 meses): calendário quase completo, com um atraso pontual num reforço mais tardio.

**Navegação:** duas seções principais (Crianças e Campanhas), com barra de navegação fixa — embaixo no mobile, lateral em telas largas (tablet/desktop) — sem usar `ion-tabs` aninhado, para manter as rotas simples.

**Identidade visual:** paleta obrigatória (`#ABC270`, `#FEC868`, `#FDA769`, `#473C33`) mapeada nas cores semânticas do Ionic (`primary`, `secondary`, `tertiary`, `dark`) e nos status de vacina (aplicada/pendente/atrasada). Como o contraste de texto branco sobre essas cores claras não atinge o mínimo de acessibilidade (WCAG AA), o marrom escuro (`#473C33`) é usado como cor de texto sobre elas. Tipografia: **Fredoka** para títulos/display, **Inter** para corpo e dados.

## Estrutura de pastas

```
src/app/
├── core/
│   ├── data/          # mocks (crianças, calendário PNI, aplicações, campanhas)
│   ├── models/        # interfaces TypeScript
│   └── services/       # regras de negócio (status vacinal, crianças, campanhas)
├── features/
│   ├── children/       # lista, dashboard e cadastro de crianças
│   ├── vaccines/        # histórico vacinal e detalhe de vacina
│   └── campaigns/       # lista e detalhe de campanhas
└── shared/
    └── components/      # badge de status, anel de progresso, navegação
```

## Não implementado (fora do escopo do desafio)

- Persistência real (Firestore) — usado mock local, conforme indicado como diferencial opcional.
- Autenticação/múltiplos responsáveis por família.
- Edição/exclusão de criança e registro manual de aplicação de dose (o cadastro de criança e a leitura completa do histórico estão implementados; essas duas ações específicas de escrita adicional não foram, para manter o escopo enxuto).
