import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  activeSection: string;
}

export function Header({ activeSection }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    'Merhaba, ilik açma ve düğme dikimi hakkında bilgi almak istiyorum.'
  );

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[var(--bg-canvas)]/92 backdrop-blur-md border-b border-[var(--border-hairline)]'
          : 'bg-[var(--bg-canvas)]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Bölge 1: Logo ve tek satırlık marka adı */}
        <a
          href="#hero"
          className="group inline-flex items-center gap-2.5 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-95"
        >
          <BrandLogo className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 transition-transform duration-300 group-hover:rotate-12 motion-reduce:group-hover:rotate-0" />
          <span>{SITE_CONFIG.brandName}</span>
        </a>

        {/* Bölge 2: Masaüstü tek satır gezinme bağlantıları */}
        <nav
          aria-label="Ana gezinme"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {SITE_CONFIG.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={shouldReduceMotion ? undefined : 'nav-active-underline'}
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-px bg-[var(--accent-brass)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Bölge 3: Tek birincil aksiyon + mobil menü düğmesi */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[var(--accent-brass)] text-[var(--accent-ink)] hover:bg-[var(--accent-brass-hover)] transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp&apos;tan yazın</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[var(--text-primary)] border border-[var(--border-hairline)] rounded-sm hover:border-[var(--border-brass)] transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobil Açılır Menü (Yumuşak geçişli) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3"
          >
            <nav aria-label="Mobil gezinme" className="flex flex-col">
              {SITE_CONFIG.navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`min-h-[44px] flex items-center px-2 text-base font-medium border-b border-[var(--border-hairline)] last:border-b-0 transition-colors ${
                      isActive
                        ? 'text-[var(--accent-brass)]'
                        : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-3 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium bg-[var(--accent-brass)] text-[var(--accent-ink)] rounded-sm"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp&apos;tan yazın</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
