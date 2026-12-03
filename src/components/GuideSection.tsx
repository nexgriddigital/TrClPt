import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { SITE_CONFIG, type GuideArticle } from '../config/siteConfig';

export function GuideSection() {
  const [activeArticle, setActiveArticle] = useState<GuideArticle | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!activeArticle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeArticle]);

  return (
    <section
      id="rehber"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/45"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-xs text-[var(--accent-brass)] mb-3">Atölye Rehberi</p>
          <h2
            className="font-display font-normal text-[var(--text-primary)] leading-tight"
            style={{
              fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
              textWrap: 'balance',
            }}
          >
            Giysilerinize özen göstermek için{' '}
            <em className="italic text-[var(--accent-brass)] font-normal">pratik</em>{' '}
            notlar.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {SITE_CONFIG.guides.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="flex flex-col justify-between p-5 sm:p-6 bg-[var(--bg-canvas)]/92 backdrop-blur-[2px] border border-[var(--border-hairline)] hover:border-[var(--border-brass)] transition-colors duration-200 rounded-sm"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-4">
                  <span className="text-[var(--accent-brass)]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)] leading-snug mb-3">
                  {article.title}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-5 sm:mt-6 pt-3 sm:pt-4 border-t border-[var(--border-hairline)]">
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="min-h-[44px] sm:min-h-0 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-brass)] hover:text-[var(--accent-brass-hover)] transition-colors whitespace-nowrap group"
                >
                  <span>Yazıyı oku</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Okuma Penceresi (Yumuşak geçişli) */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeArticle.title}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.article
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-sm overflow-hidden max-h-[85vh] flex flex-col"
            >
              <div className="px-6 py-4 border-b border-[var(--border-hairline)] flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-1">
                    <span className="text-[var(--accent-brass)]">{activeArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeArticle.readTime}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                    {activeArticle.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Yazıyı kapat"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-sm border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--border-brass)] transition-colors shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {activeArticle.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}

                <div className="mt-6 p-4 bg-[var(--bg-canvas)] border border-[var(--border-brass)] rounded-sm">
                  <p className="text-xs font-medium text-[var(--accent-brass)] mb-1">
                    Atölyeden Kısa İpucu
                  </p>
                  <p className="text-sm text-[var(--text-primary)]">{activeArticle.tip}</p>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
