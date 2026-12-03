import { MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    'Merhaba, ilik açma ve düğme dikimi hakkında bilgi almak istiyorum.'
  );

  return (
    <>
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 pb-24 md:pb-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5">
              <a
                href="#hero"
                className="inline-flex items-center gap-2.5 font-display text-2xl font-semibold text-[var(--text-primary)]"
              >
                <BrandLogo className="w-7 h-7 shrink-0" />
                <span>{SITE_CONFIG.brandName}</span>
              </a>
              <p className="mt-2.5 text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
                {SITE_CONFIG.tagline}. Tek parça özenli onarımdan terzi ve atölye
                serilerine kadar temiz işçilik.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-medium text-[var(--text-muted)] mb-3">
                Hızlı Bağlantılar
              </p>
              <nav aria-label="Alt menü" className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
                <a
                  href="#hakkimizda"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Hakkımızda
                </a>
                <a
                  href="#hizmetler"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Hizmetler
                </a>
                <a
                  href="#surec"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Süreç
                </a>
                <a
                  href="#ilkeler"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  İlkeler
                </a>
                <a
                  href="#galeri"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Galeri
                </a>
                <a
                  href="#rehber"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Rehber
                </a>
              </nav>
            </div>

            <div className="md:col-span-3 space-y-2 text-sm">
              <p className="text-xs font-medium text-[var(--text-muted)] mb-3">
                Atölye Bilgileri
              </p>
              <p className="text-[var(--text-secondary)]">{SITE_CONFIG.contact.address}</p>
              {SITE_CONFIG.contact.workingHours && (
                <p className="font-tabular text-[var(--text-secondary)]">
                  {SITE_CONFIG.contact.workingHours}
                </p>
              )}
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="font-tabular block text-[var(--accent-brass)] hover:underline pt-1"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <span>© {new Date().getFullYear()} {SITE_CONFIG.brandName}</span>
            <span>İlik açma, düğme dikme ve giysi aksesuar atölyesi</span>
          </div>
        </div>
      </footer>

      {/* Mobil Sabit Alt Bar (WhatsApp / Ara) */}
      <div
        aria-label="Hızlı iletişim çubuğu"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 min-h-[50px] pb-[env(safe-area-inset-bottom)] bg-[var(--bg-surface)]/95 backdrop-blur-md border-t border-[var(--border-hairline)] grid grid-cols-2"
      >
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[50px] flex items-center justify-center gap-2 text-sm font-medium bg-[var(--accent-brass)] text-[var(--accent-ink)] whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href={SITE_CONFIG.contact.phoneHref}
          className="min-h-[50px] flex items-center justify-center gap-2 text-sm font-medium text-[var(--text-primary)] font-tabular whitespace-nowrap"
        >
          <Phone className="w-4 h-4 text-[var(--accent-brass)]" aria-hidden="true" />
          <span>Ara</span>
        </a>
      </div>
    </>
  );
}
