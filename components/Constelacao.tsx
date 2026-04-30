export function Constelacao() {
  return (
    <svg
      aria-hidden
      className="fixed top-20 right-6 md:top-28 md:right-14 z-[3] pointer-events-none"
      width="110"
      height="110"
      viewBox="0 0 110 110"
      fill="none"
    >
      <line x1="20" y1="24" x2="46" y2="16" stroke="var(--gold)" strokeWidth="0.4" opacity="0.22" />
      <line x1="46" y1="16" x2="80" y2="36" stroke="var(--gold)" strokeWidth="0.4" opacity="0.22" />
      <line x1="80" y1="36" x2="62" y2="76" stroke="var(--gold)" strokeWidth="0.4" opacity="0.22" />
      <line x1="62" y1="76" x2="22" y2="66" stroke="var(--gold)" strokeWidth="0.4" opacity="0.22" />
      <line x1="22" y1="66" x2="20" y2="24" stroke="var(--gold)" strokeWidth="0.4" opacity="0.22" />

      <circle cx="20" cy="24" r="1.4" fill="var(--gold-leaf)" className="estrela-twinkle" style={{ animationDelay: '0s' }} />
      <circle cx="46" cy="16" r="1.9" fill="var(--gold-leaf)" className="estrela-twinkle" style={{ animationDelay: '1.1s' }} />
      <circle cx="80" cy="36" r="1.5" fill="var(--gold-leaf)" className="estrela-twinkle" style={{ animationDelay: '2.2s' }} />
      <circle cx="62" cy="76" r="1.7" fill="var(--gold-leaf)" className="estrela-twinkle" style={{ animationDelay: '3.3s' }} />
      <circle cx="22" cy="66" r="1.3" fill="var(--gold-leaf)" className="estrela-twinkle" style={{ animationDelay: '4.4s' }} />
    </svg>
  );
}
