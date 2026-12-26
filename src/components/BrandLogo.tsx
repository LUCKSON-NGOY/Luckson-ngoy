interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
};

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${SIZE_CLASSES[size]} shrink-0 transition-transform duration-200 group-hover:scale-[1.04] ${className}`}
    >
      {/* Cadre géométrique : noir profond en clair, bleu cobalt en sombre */}
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        className="fill-zinc-950 transition-colors duration-200 dark:fill-blue-600"
      />
      {/* Liseré intérieur subtil */}
      <rect
        x="1.75"
        y="1.75"
        width="36.5"
        height="36.5"
        rx="9.25"
        className="stroke-white/10 transition-colors duration-200 dark:stroke-white/20"
        strokeWidth="1"
      />
      {/* Monogramme L (barre verticale blanche + socle accentué bleu/clair) */}
      <path d="M9 12H12.5V28H9V12Z" className="fill-white" />
      <path
        d="M9 24.5H18.4V28H9V24.5Z"
        className="fill-blue-500 transition-colors duration-200 dark:fill-blue-100"
      />
      {/* Monogramme N géométrique équilibré */}
      <path
        d="M20.2 12H23.6L27.8 20.8V12H31.2V28H27.8L23.6 19.2V28H20.2V12Z"
        className="fill-white"
      />
    </svg>
  );
}
