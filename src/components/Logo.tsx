/*
 * Brand mark: NT monogram framed by print crop marks (ember).
 * Ties to the site's print-sheet signature. See DESIGN.md.
 */
export function LogoMark({
  size = 40,
  onDark = false,
}: {
  size?: number;
  onDark?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      role="img"
      aria-label="Naznin Hasan Tithy logo — NT monogram inside print crop marks"
      className="flex-none"
    >
      <g stroke="var(--color-accent)" strokeWidth="3.5" fill="none">
        <path d="M5 17 V5 H17" />
        <path d="M39 5 H51 V17" />
        <path d="M51 39 V51 H39" />
        <path d="M17 51 H5 V39" />
      </g>
      <text
        x="28"
        y="37"
        textAnchor="middle"
        fontFamily="'Bricolage Grotesque', sans-serif"
        fontWeight="600"
        fontSize="20"
        fill={onDark ? 'var(--color-dark-text)' : 'var(--color-ink)'}
      >
        NT
      </text>
    </svg>
  );
}
