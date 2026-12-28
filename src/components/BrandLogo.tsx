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
      className={`${SIZE_CLASSES[size]} shrink-0 transition-transform duration-300 group-hover:scale-[1.06] ${className}`}
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="12"
        className="fill-[#050409] transition-colors duration-300 dark:fill-[#1D18A8]"
      />
      <rect
        x="1.75"
        y="1.75"
        width="36.5"
        height="36.5"
        rx="11.25"
        className="stroke-white/10 dark:stroke-white/20"
        strokeWidth="1"
      />
      <path d="M9 12H12.5V28H9V12Z" className="fill-white" />
      <path
        d="M9 24.5H18.4V28H9V24.5Z"
        className="fill-[#6476FF] transition-colors duration-300 dark:fill-[#ECEEFF]"
      />
      <path
        d="M20.2 12H23.6L27.8 20.8V12H31.2V28H27.8L23.6 19.2V28H20.2V12Z"
        className="fill-white"
      />
    </svg>
  );
}
