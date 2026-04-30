'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RitualAnimation } from '@/components/RitualAnimation';
import { Folio } from '@/components/Folio';
import { Constelacao } from '@/components/Constelacao';

const MIN_CHARS = 20;
const MAX_CHARS = 1000;
const STORAGE_KEY = 'oraculo:resposta';

type Resposta = {
  racional: string;
  emocional: string;
  carta_futuro: string;
};

export default function Home() {
  const router = useRouter();
  const [decisao, setDecisao] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [focado, setFocado] = useState(false);

  const tamanho = decisao.trim().length;
  const valido = tamanho >= MIN_CHARS && tamanho <= MAX_CHARS;
  const excedeu = tamanho > MAX_CHARS;

  async function consultar() {
    if (!valido || enviando) return;
    setEnviando(true);
    setErro(null);

    try {
      const res = await fetch('/api/consulta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ decisao: decisao.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErro(data.erro ?? 'Algo se perdeu no caminho.');
        setEnviando(false);
        return;
      }

      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data as Resposta));
      router.push('/resultado');
    } catch {
      setErro('Não foi possível alcançar o Oráculo. Tente novamente.');
      setEnviando(false);
    }
  }

  const contadorTexto =
    tamanho === 0
      ? `i. mínimo de ${MIN_CHARS} caracteres`
      : tamanho < MIN_CHARS
      ? `i. ${MIN_CHARS - tamanho} caracteres restantes`
      : excedeu
      ? `i. excede em ${tamanho - MAX_CHARS}`
      : `i. ${tamanho} de ${MAX_CHARS}`;

  return (
    <>
      {enviando && <RitualAnimation />}
      <Constelacao />
      <Folio numero="I" />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 md:py-24">
        <div className="w-full max-w-xl">
          <header className="text-center mb-20 ink-bleed">
            <p className="smallcaps mb-10">Tomo Primeiro — A Pergunta</p>

            <h1 className="serif italic font-light text-[5.5rem] md:text-[7.5rem] leading-[0.95] tracking-[-0.02em] text-[var(--bone)]">
              Or<span className="text-[var(--gold)]">á</span>culo
            </h1>

            <div className="asterism mt-10 mb-10">⁂</div>

            <p className="serif italic text-xl md:text-[1.5rem] text-[var(--bone-soft)] leading-relaxed font-light max-w-md mx-auto">
              Conte uma decisão difícil.
              <br />
              Receba três respostas.
            </p>
          </header>

          <div
            className="ink-bleed"
            style={{ animationDelay: '0.7s' }}
          >
            <hr className="hairline" />

            <textarea
              value={decisao}
              onChange={(e) => {
                setDecisao(e.target.value);
                if (erro) setErro(null);
              }}
              onFocus={() => setFocado(true)}
              onBlur={() => setFocado(false)}
              disabled={enviando}
              rows={5}
              placeholder="— A decisão que pesa em você."
              className="w-full bg-transparent px-1 py-7 text-[var(--bone)] serif text-xl md:text-[1.4rem] leading-[1.7] resize-none disabled:opacity-50 placeholder:italic"
            />

            <div className="relative">
              <hr className="hairline" />
              <span
                aria-hidden
                className="absolute top-0 left-0 right-0 h-px bg-[var(--gold)] origin-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ transform: `scaleX(${focado ? 1 : 0})` }}
              />
            </div>

            <div className="flex items-center justify-between mt-5 px-1">
              <span
                className={
                  'serif italic text-base text-[var(--bone-soft)] ' +
                  (excedeu ? 'text-[var(--gold)]' : '')
                }
              >
                {contadorTexto}
              </span>
              <span className="smallcaps">
                {tamanho > 0 && !excedeu ? `${tamanho}` : '·'}
              </span>
            </div>

            {erro && (
              <p
                className="mt-8 text-center serif italic text-base md:text-lg text-[var(--gold)] ink-bleed"
                role="alert"
              >
                — {erro}
              </p>
            )}

            <div className="mt-20 flex justify-center">
              <button
                onClick={consultar}
                disabled={!valido || enviando}
                className="serif italic text-2xl md:text-[1.85rem] font-light text-[var(--bone)] hover:text-[var(--gold)] transition-colors duration-700 underline-grow disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Consultar o Oráculo
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="px-8 md:px-16 py-10 flex items-center justify-between smallcaps text-[var(--gold-deep)]/70">
        <span>Silêncio</span>
        <span className="text-[var(--bone-soft)]/40">⁂</span>
        <span>Presença</span>
      </footer>
    </>
  );
}
