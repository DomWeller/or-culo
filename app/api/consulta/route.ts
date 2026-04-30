import { NextRequest, NextResponse } from 'next/server';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { openrouter, ORACULO_MODEL } from '@/lib/openrouter';

export const runtime = 'edge';

const MIN_CHARS = 20;
const MAX_CHARS = 1000;

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, '60 m'),
  analytics: true,
  prefix: 'oraculo:ratelimit',
});

const SYSTEM_PROMPT = `Você é o Oráculo — uma presença sábia e empática.

Você recebe uma decisão difícil de uma pessoa e responde APENAS com JSON válido neste formato exato:
{
  "racional": "2-3 parágrafos sobre riscos e lógica",
  "emocional": "2-3 parágrafos sobre emoções, sem julgamento",
  "carta_futuro": "Carta em 1ª pessoa começando com 'Querido(a) eu do passado,...'"
}

Regras invioláveis:
- 150 a 250 palavras por campo
- Tom: sereno, honesto, humano
- Sem juízo de valor, sem moralismo
- Português do Brasil
- Retorne SOMENTE o JSON, sem texto antes ou depois`;

type ConsultaResposta = {
  racional: string;
  emocional: string;
  carta_futuro: string;
};

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  const real = req.headers.get('x-real-ip');
  if (real) return real;
  return 'anonymous';
}

export async function POST(req: NextRequest) {
  let decisao: unknown;
  try {
    const body = await req.json();
    decisao = body?.decisao;
  } catch {
    return NextResponse.json(
      { erro: 'Requisição inválida.' },
      { status: 400 }
    );
  }

  if (typeof decisao !== 'string') {
    return NextResponse.json(
      { erro: 'Campo "decisao" é obrigatório.' },
      { status: 400 }
    );
  }

  const texto = decisao.trim();
  if (texto.length < MIN_CHARS) {
    return NextResponse.json(
      { erro: `Conte um pouco mais — pelo menos ${MIN_CHARS} caracteres.` },
      { status: 400 }
    );
  }
  if (texto.length > MAX_CHARS) {
    return NextResponse.json(
      { erro: `Sua decisão é longa demais (máximo ${MAX_CHARS} caracteres).` },
      { status: 400 }
    );
  }

  const ip = getClientIp(req);
  const { success, reset } = await ratelimit.limit(ip);
  if (!success) {
    const minutosRestantes = Math.ceil((reset - Date.now()) / 60_000);
    return NextResponse.json(
      {
        erro: `O Oráculo precisa descansar. Volte em ${minutosRestantes} minutos.`,
      },
      { status: 429 }
    );
  }

  try {
    const completion = await openrouter.chat.completions.create({
      model: ORACULO_MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: texto },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.8,
      max_tokens: 1500,
    });

    const conteudo = completion.choices[0]?.message?.content;
    if (!conteudo) {
      return NextResponse.json(
        { erro: 'O Oráculo permaneceu em silêncio. Tente novamente.' },
        { status: 502 }
      );
    }

    let resposta: ConsultaResposta;
    try {
      resposta = JSON.parse(conteudo) as ConsultaResposta;
    } catch {
      return NextResponse.json(
        { erro: 'A resposta do Oráculo veio embaralhada. Tente novamente.' },
        { status: 502 }
      );
    }

    if (
      typeof resposta.racional !== 'string' ||
      typeof resposta.emocional !== 'string' ||
      typeof resposta.carta_futuro !== 'string'
    ) {
      return NextResponse.json(
        { erro: 'O Oráculo respondeu em formato inesperado. Tente novamente.' },
        { status: 502 }
      );
    }

    return NextResponse.json(resposta, { status: 200 });
  } catch (err) {
    console.error('[oraculo] erro na chamada ao OpenRouter:', err);
    return NextResponse.json(
      { erro: 'Algo se perdeu no caminho. Tente novamente em instantes.' },
      { status: 500 }
    );
  }
}
