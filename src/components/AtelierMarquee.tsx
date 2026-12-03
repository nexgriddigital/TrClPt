import { SITE_CONFIG } from '../config/siteConfig';

export function AtelierMarquee() {
  const items = SITE_CONFIG.marqueeItems;

  return (
    <section
      aria-label="Atölye uzmanlık alanları"
      className="marquee-wrapper border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden py-4"
    >
      <div className="animate-atelier-marquee">
        {[0, 1].map((loopIndex) => (
          <div
            key={loopIndex}
            aria-hidden={loopIndex === 1}
            className="flex items-center gap-6 px-3 shrink-0"
          >
            {items.map((item, idx) => (
              <span
                key={`${loopIndex}-${idx}`}
                className="inline-flex items-center gap-6 text-sm sm:text-base text-[var(--text-secondary)] whitespace-nowrap"
              >
                <span className="font-display text-lg sm:text-xl tracking-wide text-[var(--text-primary)]">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[var(--accent-brass)] text-xs"
                >
                  ·
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
