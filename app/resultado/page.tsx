'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CartaVisual } from '@/components/CartaVisual';
import { BotaoCompartilhar } from '@/components/BotaoCompartilhar';
import { Folio } from '@/components/Folio';
import { Constelacao } from '@/components/Constelacao';

const STORAGE_KEY = 'oraculo:resposta';

type Resposta = {
  racional: string;
  emocional: string;
  carta_futuro: string;
};

export default function Resultado() {
  const [resposta, setResposta] = useState<Resposta | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setResposta(JSON.parse(raw));
      } catch {
        setResposta(null);
      }
    }
    setCarregando(false);
  }, []);

  if (carregando) return null;

  if (!resposta) {
    return (
      <>
        <Folio numero="II" />
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
          <p className="serif italic text-2xl md:text-3xl text-[var(--bone-soft)] mb-12 max-w-md font-light">
            — Nenhuma consulta encontrada.
          </p>
          <Link
            href="/"
            className="serif italic text-xl text-[var(--bone)] hover:text-[var(--gold)] transition-colors duration-700 underline-grow"
          >
            Voltar
          </Link>
        </main>
      </>
    );
  }

  return (
    <>
      <Constelacao />
      <Folio numero="II" />

      <main className="flex-1 flex flex-col items-center px-6 py-16 md:py-24">
        <div className="w-full max-w-2xl">
          <header className="text-center mb-24 ink-bleed">
            <p className="smallcaps mb-8">Tomo Segundo — A Resposta</p>

            <h1 className="serif italic font-light text-[2.6rem] md:text-[3.4rem] leading-[1.05] tracking-tight text-[var(--bone)]">
              Três caminhos
              <br />
              para uma só pergunta.
            </h1>

            <div className="asterism mt-14">⁂</div>
          </header>

          <div className="space-y-24">
            <CartaVisual
              numero="I"
              titulo="A Razão"
              texto={resposta.racional}
              variante="racional"
              delayMs={400}
            />
            <CartaVisual
              numero="II"
              titulo="A Emoção"
              texto={resposta.emocional}
              variante="emocional"
              delayMs={2200}
            />
            <CartaVisual
              numero="III"
              titulo="Carta do seu eu do futuro"
              texto={resposta.carta_futuro}
              variante="futuro"
              delayMs={4000}
            />
          </div>

          <div
            className="text-center mt-12 ink-bleed"
            style={{ animationDelay: '5800ms' }}
          >
            <BotaoCompartilhar carta={resposta.carta_futuro} />
          </div>

          <div
            className="asterism mt-24 ink-bleed"
            style={{ animationDelay: '6400ms' }}
          >
            ⁂
          </div>

          <div
            className="mt-12 text-center ink-bleed"
            style={{ animationDelay: '6800ms' }}
          >
            <Link
              href="/"
              className="serif italic text-xl md:text-[1.4rem] text-[var(--bone)] hover:text-[var(--gold)] transition-colors duration-700 underline-grow"
            >
              Nova consulta
            </Link>
          </div>
        </div>
      </main>

      <footer className="px-8 md:px-16 py-10 flex items-center justify-between smallcaps text-[var(--gold-deep)]/70">
        <span>Fim</span>
        <span className="text-[var(--bone-soft)]/40">⁂</span>
        <span>Silêncio</span>
      </footer>
    </>
  );
}
