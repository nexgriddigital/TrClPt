import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, Scissors, X } from 'lucide-react';
import {
  SITE_CONFIG,
  type GalleryCategory,
  type GalleryItem,
} from '../config/siteConfig';

const FILTER_CATEGORIES: GalleryCategory[] = [
  'Tümü',
  'Sedef & Doğal',
  'Boynuz & Korozo',
  'Metal & Pirinç',
  'Kaplama & İlik',
];

export function GallerySection() {
  const allItems = SITE_CONFIG.gallery;
  const shouldReduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('Tümü');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleItems = useMemo(() => {
    if (activeCategory === 'Tümü') return allItems;
    return allItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, allItems]);

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const activeItem: GalleryItem | null =
    selectedIndex !== null ? visibleItems[selectedIndex] ?? null : null;

  return (
    <section
      id="galeri"
      className="border-b border-[var(--border-hairline)] bg-black/20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div className="max-w-xl">
            <p className="text-xs text-[var(--accent-brass)] mb-3">
              Düğme Koleksiyonu &amp; Atölye
            </p>
            <h2
              className="font-display font-normal text-[var(--text-primary)] leading-tight"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Doğal malzemeler,{' '}
              <em className="italic text-[var(--accent-brass)] font-normal">zengin</em>{' '}
              renk tonları.
            </h2>
          </div>

          {/* Etkileşimli Malzeme Filtre Sekmeleri (Mobilde yatay kaydırmalı) */}
          <div
            role="group"
            aria-label="Düğme koleksiyonu filtreleri"
            className="flex sm:flex-wrap items-center gap-1.5 p-1 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-sm overflow-x-auto no-scrollbar max-w-full"
          >
            {FILTER_CATEGORIES.map((category) => {
              const selected = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
                  aria-pressed={selected}
                  className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-[var(--accent-brass)] text-[var(--accent-ink)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtrelenebilir Düğme ve Atölye Izgarası (Mobilde 2 sütun) */}
        <motion.div
          layout={!shouldReduceMotion}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => {
              const isBroken = brokenImages[item.id];
              return (
                <motion.button
                  key={item.id}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="group text-left bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--border-brass)] rounded-sm overflow-hidden transition-colors duration-200 focus-visible:outline-2 flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-elevated)]">
                    {!isBroken ? (
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[var(--bg-elevated)] to-[var(--bg-canvas)]">
                        <Scissors
                          className="w-7 h-7 text-[var(--accent-brass)] mb-2"
                          aria-hidden="true"
                        />
                        <span className="font-display text-lg text-[var(--text-primary)]">
                          {item.title}
                        </span>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-65 group-hover:opacity-85 transition-opacity duration-200"
                    />

                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 w-8 h-8 rounded-sm bg-black/55 border border-white/15 flex items-center justify-center text-[var(--text-primary)] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between w-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[11px] text-[var(--accent-brass)] truncate">
                          {item.category}
                        </span>
                        {/* Gerçek Malzeme Renk Tonu Örnekleri */}
                        <span className="flex items-center gap-1 shrink-0" aria-hidden="true">
                          {item.toneSwatches.map((hex) => (
                            <span
                              key={hex}
                              className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full border border-white/25"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </span>
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-[var(--text-primary)] leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="hidden sm:block text-xs text-[var(--text-muted)] mt-2 leading-relaxed">
                      {item.toneNote}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Erişilebilir Lightbox Modal (Yumuşak geçişli) */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-3 sm:p-8"
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-sm overflow-hidden"
            >
              <div className="px-4 sm:px-5 py-3.5 border-b border-[var(--border-hairline)] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-display text-lg sm:text-xl text-[var(--text-primary)] truncate">
                    {activeItem.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] truncate">
                    {activeItem.category} · {selectedIndex + 1} / {visibleItems.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Görseli kapat"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-sm border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--border-brass)] transition-colors shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative bg-black flex items-center justify-center max-h-[65vh] sm:max-h-[70vh]">
                <motion.img
                  key={activeItem.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  src={activeItem.src}
                  alt={activeItem.alt}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[65vh] sm:max-h-[70vh] object-contain"
                />
              </div>

              <div className="px-4 sm:px-5 py-3.5 border-t border-[var(--border-hairline)] flex items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-2">
                  {activeItem.alt}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Önceki görsel"
                    className="w-11 h-11 inline-flex items-center justify-center rounded-sm border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--border-brass)] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Sonraki görsel"
                    className="w-11 h-11 inline-flex items-center justify-center rounded-sm border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--border-brass)] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
