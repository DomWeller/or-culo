type Props = {
  numero: 'I' | 'II';
};

export function Folio({ numero }: Props) {
  return (
    <header className="pt-8 px-8 md:pt-12 md:px-16 flex items-center justify-between text-[var(--gold-deep)] z-[3] relative">
      <span className="smallcaps">Oráculo</span>
      <span className="smallcaps text-[var(--bone-soft)]">— {numero} —</span>
      <span className="smallcaps">MMXXVI</span>
    </header>
  );
}
