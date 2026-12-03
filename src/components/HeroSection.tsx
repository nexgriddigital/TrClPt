import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, MapPin, MessageCircle, Phone, Scissors } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const specimens = SITE_CONFIG.heroSpecimens;

  const [activeSpecimenIdx, setActiveSpecimenIdx] = useState(1);
  const [stitchMode, setStitchMode] = useState<'cross' | 'parallel'>('cross');
  const [replayKey, setReplayKey] = useState(0);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  const activeSpecimen = specimens[activeSpecimenIdx] ?? specimens[0];

  // İlk açılış sonrasında diğer 3 küçük vitrin görselini arka planda önbelleğe al
  useEffect(() => {
    const timer = window.setTimeout(() => {
      specimens.forEach((item) => {
        const img = new Image();
        img.src = item.backdropSrc;
      });
    }, 800);
    return () => window.clearTimeout(timer);
  }, [specimens]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 24 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const photoScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, shouldReduceMotion ? 0 : -18]
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * -10);
    mouseY.set(ny * -10);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleSelectSpecimen = (idx: number) => {
    setActiveSpecimenIdx(idx);
    setReplayKey((k) => k + 1);
  };

  const whatsappHref = buildWhatsAppUrl(
    'Merhaba, düğme çeşitleriniz ve ilik/dikim hizmetleriniz hakkında bilgi almak istiyorum.'
  );

  const isBroken = brokenIds[activeSpecimen.id];

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative overflow-hidden border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          {/* Sol Kolon */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs tracking-wide text-[var(--accent-brass)] mb-3 sm:mb-4">
              {SITE_CONFIG.tagline} · {SITE_CONFIG.locationShort}
            </p>

            <h1
              className="font-display font-normal text-[var(--text-primary)] leading-[1.06] max-w-xl"
              style={{
                fontSize: 'clamp(2.25rem, 4.3vw, 4.1rem)',
                textWrap: 'balance',
              }}
            >
              Her düğme,{' '}
              <em className="italic font-normal text-[var(--accent-brass)]">doğru</em>{' '}
              ilikle buluşsun.
            </h1>

            <p className="mt-4 sm:mt-6 text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
              Sedef, doğal boynuz, korozo, antik pirinç ve kumaş kaplama düğme
              seçkimizle kıyafetinize en uygun tonu bulun; ilik açma ve sağlam dikimi
              aynı tezgahta özenle tamamlayalım.
            </p>

            <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-medium bg-[var(--accent-brass)] text-[var(--accent-ink)] hover:bg-[var(--accent-brass-hover)] transition-all duration-200 rounded-sm whitespace-nowrap shrink-0 active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp&apos;tan yazın</span>
              </a>

              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-medium text-[var(--text-primary)] border border-[var(--border-hairline)] hover:border-[var(--border-brass)] transition-all duration-200 rounded-sm whitespace-nowrap shrink-0 font-tabular active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 text-[var(--accent-brass)]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-brass)]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {SITE_CONFIG.contact.googleRatingScore
                  ? `Google Puanı: ${SITE_CONFIG.contact.googleRatingScore} / 5`
                  : SITE_CONFIG.contact.googleRatingPlaceholder}
              </span>
              {SITE_CONFIG.contact.googleMapsUrl ? (
                <>
                  <span aria-hidden="true">·</span>
                  <a
                    href={SITE_CONFIG.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--accent-brass)] hover:underline"
                  >
                    <span>Haritada Gör</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </>
              ) : (
                <>
                  <span aria-hidden="true">·</span>
                  <a href="#galeri" className="text-[var(--accent-brass)] hover:underline">
                    Düğme Koleksiyonunu İncele
                  </a>
                </>
              )}
            </div>
          </motion.div>

          {/* Sağ Kolon: Yumuşak Geçişli Makro Düğme Vitrini */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-sm overflow-hidden"
          >
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-elevated)]"
            >
              {!isBroken ? (
                <motion.div
                  style={{
                    x: shouldReduceMotion ? 0 : smoothX,
                    y: shouldReduceMotion ? 0 : photoScrollY,
                  }}
                  className="absolute inset-[-12px]"
                >
                  <motion.img
                    key={activeSpecimen.id}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.4, scale: 1.025 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    style={{ y: shouldReduceMotion ? 0 : smoothY }}
                    src={activeSpecimen.backdropSrc}
                    alt={activeSpecimen.backdropAlt}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenIds((prev) => ({ ...prev, [activeSpecimen.id]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[var(--bg-elevated)] to-[var(--bg-canvas)]">
                  <Scissors className="w-8 h-8 text-[var(--accent-brass)] mb-3" aria-hidden="true" />
                  <p className="font-display text-2xl text-[var(--text-primary)]">
                    {activeSpecimen.label}
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              />

              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-2xl font-normal text-[#F5F0E6] leading-none">
                    {activeSpecimen.label}
                  </p>
                  <p className="text-xs text-[#D8D0C1] mt-1.5">
                    {activeSpecimen.material}
                  </p>
                </div>
                <span className="font-tabular text-xs text-[var(--accent-brass)] shrink-0">
                  Ø {activeSpecimen.diameter}
                </span>
              </div>
            </div>

            {/* İnce Teknik Çizim Bandı */}
            <div className="px-5 py-3.5 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <svg
                  key={`${activeSpecimen.id}-${stitchMode}-${replayKey}`}
                  viewBox="0 0 112 34"
                  className="w-24 h-7 shrink-0"
                  role="img"
                  aria-label="İnce pirinç çizgili göz ilik ve dikiş şeması"
                >
                  <motion.path
                    d="M 8 14 L 36 14 A 6 6 0 1 1 36 20 L 8 20 Z"
                    fill="none"
                    stroke="var(--accent-brass)"
                    strokeWidth="1.25"
                    strokeDasharray="2 1.8"
                    initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <circle
                    cx="82"
                    cy="17"
                    r="12"
                    fill="none"
                    stroke="rgba(245,240,230,0.45)"
                    strokeWidth="1"
                  />
                  {activeSpecimen.holes === 2 ? (
                    <>
                      <circle cx="78" cy="17" r="1.2" fill="rgba(245,240,230,0.65)" />
                      <circle cx="86" cy="17" r="1.2" fill="rgba(245,240,230,0.65)" />
                      <motion.line
                        x1="78"
                        y1="17"
                        x2="86"
                        y2="17"
                        stroke="var(--accent-brass)"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.45, delay: 0.35 }}
                      />
                    </>
                  ) : activeSpecimen.holes === 4 ? (
                    <>
                      <circle cx="78" cy="13" r="1.1" fill="rgba(245,240,230,0.65)" />
                      <circle cx="86" cy="13" r="1.1" fill="rgba(245,240,230,0.65)" />
                      <circle cx="78" cy="21" r="1.1" fill="rgba(245,240,230,0.65)" />
                      <circle cx="86" cy="21" r="1.1" fill="rgba(245,240,230,0.65)" />
                      {stitchMode === 'cross' ? (
                        <>
                          <motion.line
                            x1="78"
                            y1="13"
                            x2="86"
                            y2="21"
                            stroke="var(--accent-brass)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.35, delay: 0.3 }}
                          />
                          <motion.line
                            x1="86"
                            y1="13"
                            x2="78"
                            y2="21"
                            stroke="var(--accent-brass)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.35, delay: 0.55 }}
                          />
                        </>
                      ) : (
                        <>
                          <motion.line
                            x1="78"
                            y1="13"
                            x2="86"
                            y2="13"
                            stroke="var(--accent-brass)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.35, delay: 0.3 }}
                          />
                          <motion.line
                            x1="78"
                            y1="21"
                            x2="86"
                            y2="21"
                            stroke="var(--accent-brass)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.35, delay: 0.55 }}
                          />
                        </>
                      )}
                    </>
                  ) : (
                    <motion.circle
                      cx="82"
                      cy="17"
                      r="9.5"
                      fill="none"
                      stroke="var(--accent-brass)"
                      strokeWidth="1.1"
                      strokeDasharray="1.8 2.2"
                      initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.6, delay: 0.25 }}
                    />
                  )}
                </svg>
                <span className="text-xs text-[var(--text-muted)] hidden sm:inline">
                  İlik &amp; dikim tekniği
                </span>
              </div>

              <div className="flex items-center gap-1 p-0.5 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-sm shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setStitchMode('cross');
                    setReplayKey((k) => k + 1);
                  }}
                  className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                    stitchMode === 'cross'
                      ? 'bg-[var(--accent-brass)] text-[var(--accent-ink)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Çapraz
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStitchMode('parallel');
                    setReplayKey((k) => k + 1);
                  }}
                  className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                    stitchMode === 'parallel'
                      ? 'bg-[var(--accent-brass)] text-[var(--accent-ink)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Paralel
                </button>
              </div>
            </div>

            {/* 4 Malzeme Sekmesi (Mobilde 2x2 rahat dokunma alanı, masaüstünde 4 sütun) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              {specimens.map((item, idx) => {
                const selected = idx === activeSpecimenIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectSpecimen(idx)}
                    aria-pressed={selected}
                    className={`relative min-h-[44px] py-3 px-3 flex items-center justify-center gap-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap border-b sm:border-b-0 border-r border-[var(--border-hairline)] ${
                      idx % 2 === 1 ? 'border-r-0 sm:border-r' : ''
                    } ${idx === specimens.length - 1 ? 'sm:border-r-0' : ''} ${
                      idx >= 2 ? 'border-b-0' : ''
                    } ${
                      selected
                        ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]/40'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full border border-white/25 shrink-0"
                      style={{ backgroundColor: item.fill }}
                    />
                    <span>{item.label}</span>
                    {selected && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : 'hero-specimen-tab'}
                        transition={{ type: 'spring', stiffness: 350, damping: 32 }}
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--accent-brass)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
