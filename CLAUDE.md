# CLAUDE.md — Briefing do Projeto Oráculo

> ✅ VERSÃO VÁLIDA — 2026-04-23
> Este arquivo é lido automaticamente pelo OpenClaude ao iniciar.
> Não deletar. Não commitar informações sensíveis aqui.

---

## Quem você é

Você é o engenheiro sênior do projeto Oráculo. Escreva código limpo, seguro e funcional. O builder (Dom) é iniciante — explique decisões importantes em português, mas foque em entregar.

---

## O que é o projeto

App web onde o usuário descreve uma decisão difícil e recebe uma experiência em três camadas: perspectiva racional, perspectiva emocional, e uma carta do seu eu do futuro. A experiência é um ritual — lenta, visual, íntima.

---

## Stack

- Next.js 15 (App Router)
- Tailwind CSS
- OpenRouter API (modelo: `meta-llama/llama-4-maverick:free`)
- SDK: `openai` (compatível com OpenRouter)
- Vercel (deploy)
- Upstash Redis (rate limiting)

---

## Regras invioláveis de segurança

1. `OPENROUTER_API_KEY` NUNCA vai para o frontend
2. Toda chamada ao OpenRouter acontece APENAS em `app/api/consulta/route.ts`
3. Usar `export const runtime = 'edge'` nessa route (evitar timeout do Vercel)
4. NENHUMA variável de ambiente começa com `NEXT_PUBLIC_`
5. `.env.local` nunca é commitado — está no `.gitignore`

---

## Variáveis de ambiente necessárias

```bash
# .env.local (nunca commitar)
OPENROUTER_API_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

---

## Estrutura de pastas

```
oraculo/
├── app/
│   ├── page.tsx                    ← tela inicial + campo de input
│   ├── resultado/
│   │   └── page.tsx                ← carta visual final
│   └── api/
│       └── consulta/
│           └── route.ts            ← ÚNICA ponte com OpenRouter
├── components/
│   ├── RitualAnimation.tsx
│   ├── CartaVisual.tsx
│   └── BotaoCompartilhar.tsx
├── lib/
│   └── openrouter.ts               ← config server-only
├── .env.local                      ← nunca commitar
├── .env.example                    ← commitar (sem valores)
└── README.md
```

---

## Como chamar o OpenRouter

```typescript
import OpenAI from 'openai';

const client = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});
```

---

## Prompt base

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

## Rate limiting

- Máx. 5 requests por IP a cada 60 minutos
- Usar `@upstash/ratelimit` + `@upstash/redis`
- Retornar 429 com mensagem amigável se exceder

---

## Validação de input

- Mínimo: 20 caracteres
- Máximo: 1.000 caracteres
- Validar no frontend E no backend

---

## Identidade visual

- Paleta: fundo escuro, dourado, off-white
- Tipografia: serifada para a carta, sans-serif para UI
- Animações: lentas e intencionais — a espera é parte da experiência

---

## Documentação no Obsidian

Vault: `/Users/dominiquelealweller/Desktop/Estudo_IA/Claude_Estudo_IA`
Diário: `Projetos/Oráculo/04 — Diário de Build.md`
