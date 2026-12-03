import { useId } from 'react';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'w-8 h-8' }: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const rimId = `btn-rim-${uid}`;
  const dishId = `btn-dish-${uid}`;
  const sheenId = `btn-sheen-${uid}`;
  const silkId = `btn-silk-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={`${className} drop-shadow-[0_2px_8px_rgba(205,164,96,0.22)]`}
    >
      <defs>
        <linearGradient id={rimId} x1="0.12" y1="0.08" x2="0.88" y2="0.92">
          <stop offset="0%" stopColor="#F7E3AC" />
          <stop offset="38%" stopColor="#D4AA63" />
          <stop offset="72%" stopColor="#9A7234" />
          <stop offset="100%" stopColor="#5B3F17" />
        </linearGradient>
        <radialGradient id={dishId} cx="35%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#56361D" />
          <stop offset="48%" stopColor="#2B1A0E" />
          <stop offset="85%" stopColor="#170E08" />
          <stop offset="100%" stopColor="#0D0805" />
        </radialGradient>
        <linearGradient id={sheenId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF4D8" stopOpacity="0.24" />
          <stop offset="45%" stopColor="#FFF4D8" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#FFF4D8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={silkId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E7D3AA" />
          <stop offset="50%" stopColor="#FAF2E1" />
          <stop offset="100%" stopColor="#C9A86A" />
        </linearGradient>
      </defs>

      {/* Dış pahlı fırçalanmış pirinç çerçeve */}
      <circle
        cx="32"
        cy="32"
        r="29.5"
        fill={`url(#${rimId})`}
        stroke="#3D290F"
        strokeWidth="1.2"
      />
      <circle
        cx="32"
        cy="32"
        r="27"
        fill="none"
        stroke="rgba(255, 245, 215, 0.48)"
        strokeWidth="0.9"
      />

      {/* İç koyu kehribar-boynuz çanak */}
      <circle
        cx="32"
        cy="32"
        r="22.5"
        fill={`url(#${dishId})`}
        stroke="#140C07"
        strokeWidth="1.4"
      />
      {/* İnce pirinç kakma halka */}
      <circle
        cx="32"
        cy="32"
        r="19.8"
        fill="none"
        stroke="rgba(229, 195, 128, 0.45)"
        strokeWidth="0.9"
      />
      {/* Üst-sol saten ışık yansıması */}
      <path d="M12 28 A21 21 0 0 1 44 13 A23 23 0 0 0 14 35 Z" fill={`url(#${sheenId})`} />

      {/* 4 adet parlak kenarlı düğme deliği */}
      <circle
        cx="24"
        cy="24"
        r="3.4"
        fill="#070503"
        stroke="rgba(231, 198, 134, 0.42)"
        strokeWidth="0.8"
      />
      <circle
        cx="40"
        cy="24"
        r="3.4"
        fill="#070503"
        stroke="rgba(231, 198, 134, 0.42)"
        strokeWidth="0.8"
      />
      <circle
        cx="24"
        cy="40"
        r="3.4"
        fill="#070503"
        stroke="rgba(231, 198, 134, 0.42)"
        strokeWidth="0.8"
      />
      <circle
        cx="40"
        cy="40"
        r="3.4"
        fill="#070503"
        stroke="rgba(231, 198, 134, 0.42)"
        strokeWidth="0.8"
      />

      {/* Paralel ipek terzi dikişi */}
      <path
        d="M24 25H40M24 41H40"
        stroke="rgba(0,0,0,0.75)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M24 24H40M24 40H40"
        stroke={`url(#${silkId})`}
        strokeWidth="2.3"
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
  size = 'sm',
  label = 'Yükleniyor',
}: CircularLogoLoaderProps) {
  const isLarge = size === 'lg';
  const boxSize = isLarge ? 'w-32 h-32 sm:w-36 sm:h-36' : 'w-20 h-20';
  const logoSize = isLarge ? 'w-[72px] h-[72px] sm:w-20 sm:h-20' : 'w-11 h-11';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className="flex flex-col items-center justify-center gap-4"
    >
      <div className={`relative ${boxSize} flex items-center justify-center`}>
        {/* Yavaş ters yöne dönen teyel dikişi halkası */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="atelier-stitch-ring absolute inset-0 w-full h-full"
        >
          <circle
            cx="50"
            cy="50"
            r="48.5"
            fill="none"
            stroke="rgba(205, 164, 96, 0.22)"
            strokeWidth="1"
            strokeDasharray="3.2 5.2"
            strokeLinecap="round"
          />
        </svg>

        {/* Uzayıp kısalan pirinç iplik yayı */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="atelier-arc-wrap absolute inset-0 w-full h-full"
        >
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="rgba(205, 164, 96, 0.12)"
            strokeWidth="1.5"
          />
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="#CDA460"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="atelier-arc-stroke"
          />
        </svg>

        {/* İkinci yörüngede gezinen altın iğne ucu ışıltısı */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="atelier-orbit-dot absolute inset-0 w-full h-full"
        >
          <circle cx="94" cy="50" r="2.2" fill="#F7E3AC" />
        </svg>

        <BrandLogo
          className={`${logoSize} atelier-logo-breathe relative z-10`}
        />
      </div>

      {isLarge && (
        <span className="font-display text-lg tracking-wide text-[var(--text-secondary)]">
          İlik Düğmeci Dükkan
        </span>
      )}
    </div>
  );
}
