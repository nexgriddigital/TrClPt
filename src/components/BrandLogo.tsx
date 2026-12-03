interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'w-8 h-8' }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
    >
      <circle cx="32" cy="32" r="29" fill="#171512" stroke="#CDA460" strokeWidth="3" />
      <circle
        cx="32"
        cy="32"
        r="22"
        fill="none"
        stroke="rgba(245, 240, 230, 0.22)"
        strokeWidth="1.5"
      />
      <circle cx="24" cy="24" r="3" fill="#0B0A09" />
      <circle cx="40" cy="24" r="3" fill="#0B0A09" />
      <circle cx="24" cy="40" r="3" fill="#0B0A09" />
      <circle cx="40" cy="40" r="3" fill="#0B0A09" />
      <path
        d="M24 24L40 40M40 24L24 40"
        stroke="#CDA460"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface CircularLogoLoaderProps {
  size?: 'sm' | 'lg';
  label?: string;
}

export function CircularLogoLoader({
  size = 'lg',
  label = 'Yükleniyor',
}: CircularLogoLoaderProps) {
  const isLarge = size === 'lg';
  const boxSize = isLarge ? 'w-24 h-24' : 'w-14 h-14';
  const logoSize = isLarge ? 'w-11 h-11' : 'w-6 h-6';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className="flex flex-col items-center justify-center gap-4"
    >
      <div className={`relative ${boxSize} flex items-center justify-center`}>
        {/* Sabit ince pirinç dış iz ve dönen dikiş yayı */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full animate-[spin_1.15s_linear_infinite] motion-reduce:animate-none"
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="rgba(205, 164, 96, 0.16)"
            strokeWidth="2"
          />
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="#CDA460"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="78 212"
          />
        </svg>

        {/* Merkezde sabit duran favicon/düğme logosu */}
        <BrandLogo className={`${logoSize} relative z-10 drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)]`} />
      </div>

      {isLarge && (
        <span className="font-display text-lg tracking-wide text-[var(--text-secondary)]">
          İlik Düğmeci Dükkan
        </span>
      )}
    </div>
  );
}
