'use client';

type Variante = 'racional' | 'emocional' | 'futuro';

type Props = {
  numero: 'I' | 'II' | 'III';
  titulo: string;
  texto: string;
  variante: Variante;
  delayMs?: number;
};

export function CartaVisual({
  numero,
  titulo,
  texto,
  variante,
  delayMs = 0,
}: Props) {
  const isFuturo = variante === 'futuro';

  return (
    <article
      className="ink-bleed"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <header className="mb-12 text-center">
        <p className="smallcaps mb-4">— Camada {numero} —</p>
        <h2
          className={[
            'serif italic font-light tracking-tight text-[var(--bone)]',
            isFuturo
              ? 'text-3xl md:text-[2.6rem] leading-tight'
              : 'text-3xl md:text-[2.4rem] leading-tight',
          ].join(' ')}
        >
          {titulo}
        </h2>
      </header>

      <div
        className={[
          'serif text-[1.18rem] md:text-[1.22rem] leading-[1.85] text-[var(--bone)]/95 whitespace-pre-line max-w-[58ch] mx-auto',
          isFuturo ? 'italic drop-cap' : '',
        ].join(' ')}
      >
        {texto}
      </div>

      <div className="asterism mt-16">⁂</div>
    </article>
  );
}
