'use client';

import { useState } from 'react';

type Props = {
  carta: string;
};

type Estado = 'inicial' | 'guardada' | 'erro';

const ASSINATURA = '\n\n— recebido do Oráculo';

export function BotaoCompartilhar({ carta }: Props) {
  const [estado, setEstado] = useState<Estado>('inicial');

  async function compartilhar() {
    if (estado !== 'inicial') return;
    const texto = carta.trim() + ASSINATURA;

    try {
      if (typeof navigator !== 'undefined' && 'share' in navigator) {
        await navigator.share({
          title: 'Carta do meu eu do futuro',
          text: texto,
        });
        marcar('guardada');
        return;
      }
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') return;
    }

    try {
      await navigator.clipboard.writeText(texto);
      marcar('guardada');
    } catch {
      marcar('erro');
    }
  }

  function marcar(novo: Estado) {
    setEstado(novo);
    setTimeout(() => setEstado('inicial'), 2400);
  }

  const rotulo =
    estado === 'guardada'
      ? '✦  Carta guardada'
      : estado === 'erro'
      ? '— Não foi possível guardar'
      : 'Guardar esta carta';

  return (
    <button
      onClick={compartilhar}
      disabled={estado !== 'inicial'}
      className="serif italic text-xl md:text-[1.35rem] text-[var(--bone-soft)] hover:text-[var(--gold)] transition-colors duration-700 underline-grow disabled:opacity-90"
    >
      {rotulo}
    </button>
  );
}
