# CLAUDE.md — Briefing do Projeto Oráculo

> ✅ VERSÃO VÁLIDA — atualizada em 2026-07-13
> Este arquivo é lido automaticamente pelo Claude Code / OpenClaude ao iniciar.
> Não deletar. Não commitar informações sensíveis aqui.

---

## ⚠️ Leia primeiro: estado atual do repositório

**O app ainda NÃO foi construído.** O repositório é hoje um scaffold recém-criado
pelo `create-next-app`, com as dependências do Oráculo já instaladas, mas **sem
nenhuma tela ou rota do produto implementada**.

- `app/page.tsx` e `app/layout.tsx` ainda são o template padrão do Next.js
  ("To get started, edit the page.tsx file").
- **Não existem** ainda: `app/api/consulta/route.ts`, `app/resultado/`,
  `components/`, `lib/`, `.env.example`.
- O `<title>`/`<description>` em `app/layout.tsx` ainda dizem "Create Next App".

As seções abaixo marcadas com **📐 PLANEJADO** descrevem o **alvo** do produto —
a arquitetura e as regras que devem ser seguidas quando o código for escrito.
As seções marcadas com **✅ ATUAL** descrevem o que realmente existe hoje.

---

## Quem você é

Você é o engenheiro sênior do projeto Oráculo. Escreva código limpo, seguro e
funcional. O builder (Dom) é iniciante — explique decisões importantes em
português, mas foque em entregar.

---

## O que é o projeto

App web onde o usuário descreve uma decisão difícil e recebe uma experiência em
três camadas: perspectiva racional, perspectiva emocional, e uma carta do seu eu
do futuro. A experiência é um ritual — lenta, visual, íntima.

---

## ✅ ATUAL — Stack instalada

Confira sempre em `package.json` antes de assumir versões.

- **Next.js `16.2.4`** (App Router) — ⚠️ não é o Next.js 15 (veja `AGENTS.md`)
- **React `19.2.4`** / **React DOM `19.2.4`**
- **Tailwind CSS `v4`** — configuração CSS-first, **sem `tailwind.config.js`**
- **TypeScript `5`** (modo `strict`)
- **`openai` `v6`** (cliente compatível com OpenRouter)
- **`@upstash/ratelimit` `v2`** + **`@upstash/redis` `v1`** (rate limiting)
- **`clsx`** (composição de classes)
- Fontes atuais do scaffold: **Geist** e **Geist Mono** (via `next/font/google`)
- Deploy alvo: **Vercel**

### ⚠️ AGENTS.md — Next.js com breaking changes

Existe um `AGENTS.md` na raiz avisando: **esta versão do Next.js tem breaking
changes** em relação ao que você conhece. Antes de escrever código que dependa
de APIs do Next, **consulte o guia relevante em `node_modules/next/dist/docs/`**
e respeite avisos de deprecação. Não presuma que padrões do Next 13/14/15
continuam válidos.

---

## ✅ ATUAL — Comandos

```bash
npm run dev     # servidor de desenvolvimento (next dev)
npm run build   # build de produção (next build)
npm run start   # roda o build de produção (next start)
npm run lint    # ESLint (eslint-config-next: core-web-vitals + typescript)
```

Não há suíte de testes configurada ainda.

---

## ✅ ATUAL — Convenções do projeto

- **Path alias:** `@/*` → raiz do projeto (definido em `tsconfig.json`).
  Ex.: `import { client } from '@/lib/openrouter'`.
- **Tailwind v4:** o tema fica em `app/globals.css` via `@import "tailwindcss"`
  e o bloco `@theme inline` — **não** existe `tailwind.config.js`. Tokens de cor
  (`--background`, `--foreground`) e fontes são declarados ali. PostCSS usa o
  plugin `@tailwindcss/postcss` (`postcss.config.mjs`).
- **TypeScript `strict`** ligado — trate tipos com cuidado.
- Dark mode via `prefers-color-scheme` já está esboçado no `globals.css`.

---

## 📐 PLANEJADO — Regras invioláveis de segurança

Ao implementar as chamadas ao modelo, siga à risca:

1. `OPENROUTER_API_KEY` **NUNCA** vai para o frontend
2. Toda chamada ao OpenRouter acontece **APENAS** em `app/api/consulta/route.ts`
3. Preferir edge runtime na route para evitar timeout do Vercel
   (`export const runtime = 'edge'`) — **confirme a sintaxe/validade dessa API na
   versão instalada do Next 16** antes de usar (ver aviso do `AGENTS.md`)
4. **NENHUMA** variável de ambiente começa com `NEXT_PUBLIC_`
5. `.env.local` nunca é commitado — `.gitignore` já ignora `.env*`

---

## 📐 PLANEJADO — Variáveis de ambiente necessárias

Crie um `.env.example` (commitável, **sem valores**) e um `.env.local` local:

```bash
# .env.local (nunca commitar)
OPENROUTER_API_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

Modelo alvo no OpenRouter: `meta-llama/llama-4-maverick:free`.

---

## 📐 PLANEJADO — Estrutura de pastas alvo

Estrutura a ser construída (hoje só existem `app/page.tsx`, `app/layout.tsx`,
`app/globals.css` e os configs):

```
oraculo/
├── app/
│   ├── page.tsx                    ← tela inicial + campo de input
│   ├── layout.tsx                  ← layout raiz (atualizar metadata!)
│   ├── globals.css                 ← tema Tailwind v4
│   ├── resultado/
│   │   └── page.tsx                ← carta visual final          (a criar)
│   └── api/
│       └── consulta/
│           └── route.ts            ← ÚNICA ponte com OpenRouter  (a criar)
├── components/                                                   (a criar)
│   ├── RitualAnimation.tsx
│   ├── CartaVisual.tsx
│   └── BotaoCompartilhar.tsx
├── lib/
│   └── openrouter.ts               ← config server-only          (a criar)
├── .env.local                      ← nunca commitar
├── .env.example                    ← commitar (sem valores)      (a criar)
└── README.md
```

---

## 📐 PLANEJADO — Como chamar o OpenRouter

Server-only, dentro de `lib/openrouter.ts` / `app/api/consulta/route.ts`:

```typescript
import OpenAI from 'openai';

const client = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});
```

---

## 📐 PLANEJADO — Prompt base

```
Você é o Oráculo — uma presença sábia e empática.

O usuário compartilhou: "{decisao}"

Responda APENAS com JSON válido:
{
  "racional": "2-3 parágrafos sobre riscos e lógica",
  "emocional": "2-3 parágrafos sobre emoções, sem julgamento",
  "carta_futuro": "Carta em 1ª pessoa começando com 'Querido(a) eu do passado,...'"
}

Regras: 150-250 palavras por campo. Tom: sereno, honesto, humano.
```

---

## 📐 PLANEJADO — Rate limiting

- Máx. **5 requests por IP a cada 60 minutos**
- Usar `@upstash/ratelimit` + `@upstash/redis` (já instalados)
- Retornar **429** com mensagem amigável se exceder

---

## 📐 PLANEJADO — Validação de input

- Mínimo: **20 caracteres**
- Máximo: **1.000 caracteres**
- Validar no **frontend E no backend**

---

## 📐 PLANEJADO — Identidade visual

- Paleta: fundo escuro, dourado, off-white
  (hoje o `globals.css` ainda usa o preto/branco padrão do scaffold — trocar)
- Tipografia: serifada para a carta, sans-serif para a UI
  (hoje: Geist / Geist Mono — ajustar quando a carta for construída)
- Animações: lentas e intencionais — a espera é parte da experiência

---

## Fluxo de trabalho (git)

- Branch de desenvolvimento designada: `claude/claude-md-docs-gwqr1g`
- Commits claros e descritivos, em português.
- Não abrir Pull Request a menos que seja pedido explicitamente.
- `push` sempre com `git push -u origin <branch>`.

---

## Documentação no Obsidian (referência do builder)

Vault: `/Users/dominiquelealweller/Desktop/Estudo_IA/Claude_Estudo_IA`
Diário: `Projetos/Oráculo/04 — Diário de Build.md`
