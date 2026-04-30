'use client';

import { useEffect, useState } from 'react';

const FRASES = [
  'O Oráculo escuta...',
  'A razão se assenta...',
  'A emoção se revela...',
  'Uma carta se aproxima...',
];

const INTERVALO_MS = 3500;

export function RitualAnimation() {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndice((i) => (i + 1) % FRASES.length);
    }, INTERVALO_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[var(--ink)]/97 backdrop-blur-md"
    >
      <div className="flex flex-col items-center gap-12 max-w-md px-8 text-center">
        <span className="smallcaps">Aguarde</span>

        <div className="w-72 h-px relative overflow-visible">
          <span className="block absolute inset-0 h-px bg-[var(--gold)] ritual-respira" />
        </div>

        <span className="text-[var(--gold)] text-base tracking-[0.5em] pl-[0.5em] opacity-65">
          ⁂
        </span>

        <p
          key={indice}
          className="serif italic text-2xl md:text-3xl text-[var(--bone)] ritual-frase font-light"
        >
          {FRASES[indice]}
        </p>
      </div>

      <style jsx>{`
        @keyframes ritual-respira {
          0%,
          100% {
            transform: scaleX(0.15);
            opacity: 0.3;
          }
          50% {
            transform: scaleX(1);
            opacity: 1;
          }
        }
        @keyframes ritual-fade-loop {
          0% {
            opacity: 0;
            transform: translateY(8px);
            filter: blur(4px);
          }
          15%,
          85% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
          100% {
            opacity: 0;
            transform: translateY(-8px);
            filter: blur(4px);
          }
        }
        .ritual-respira {
          animation: ritual-respira 4.8s cubic-bezier(0.45, 0, 0.55, 1) infinite;
          transform-origin: center;
        }
        .ritual-frase {
          animation: ritual-fade-loop 3.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}
