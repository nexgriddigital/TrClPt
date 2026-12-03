/**
 * ============================================================================
 * İLİK DÜĞMECİ DÜKKAN — ANA UYGULAMA
 * ============================================================================
 * İçerik, telefon/WhatsApp numarası, adres ve çalışma saatlerini güncellemek
 * için `src/config/siteConfig.ts` dosyasındaki `SITE_CONFIG` nesnesini
 * düzenleyin. Renk paletini değiştirmek için `src/index.css` içindeki `:root`
 * CSS değişkenlerini güncelleyebilirsiniz.
 * ============================================================================
 */

import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, MapPin, Scissors } from 'lucide-react';
import { SITE_CONFIG } from './config/siteConfig';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AtelierMarquee } from './components/AtelierMarquee';
import { Footer } from './components/Footer';
import { CircularLogoLoader } from './components/BrandLogo';
import crocodileLeatherTexture from './assets/images/crocodile_leather_texture_1796317686060.webp';

const ButtonConfigurator = lazy(() =>
  import('./components/ButtonConfigurator').then((m) => ({
    default: m.ButtonConfigurator,
  }))
);
const ProcessSection = lazy(() =>
  import('./components/ProcessSection').then((m) => ({
    default: m.ProcessSection,
  }))
);
const GallerySection = lazy(() =>
  import('./components/GallerySection').then((m) => ({
    default: m.GallerySection,
  }))
);
const GuideSection = lazy(() =>
  import('./components/GuideSection').then((m) => ({
    default: m.GuideSection,
  }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({
    default: m.ContactSection,
  }))
);

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hakkimizda');
  const [aboutImgError, setAboutImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const [showLoader, setShowLoader] = useState(() => !shouldReduceMotion);

  // İlk açılışta kısa ve akıcı dairesel logo yükleme geçişi
  useEffect(() => {
    if (!showLoader) return;
    let dismissed = false;
    const hide = () => {
      if (!dismissed) {
        dismissed = true;
        setShowLoader(false);
      }
    };
    const minTimer = window.setTimeout(hide, 550);
    return () => window.clearTimeout(minTimer);
  }, [showLoader]);

  // İlk ekran açıldıktan sonra boş zamanda alt bölüm paketlerini arka planda hazırla
  useEffect(() => {
    const preload = () => {
      void import('./components/ButtonConfigurator');
      void import('./components/ProcessSection');
      void import('./components/GallerySection');
      void import('./components/GuideSection');
      void import('./components/ContactSection');
    };
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(preload, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(preload, 2200);
    return () => window.clearTimeout(timer);
  }, []);

  // Üst menü aktif bölüm göstergesi (IntersectionObserver)
  useEffect(() => {
    const sectionIds = SITE_CONFIG.navigation.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative isolate bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[var(--accent-brass)] selection:text-[var(--accent-ink)]">
        {/* Timsah derisi dokulu sabit arka plan katmanı */}
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
        >
          <img
            src={crocodileLeatherTexture}
            alt=""
            decoding="async"
            fetchPriority="low"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 90% 60% at 50% 10%, rgba(16, 15, 13, 0.32), rgba(10, 9, 8, 0.72) 100%)',
            }}
          />
        </div>
        {/* Giriş Dairesel Logo Yükleme Animasyonu */}
        <AnimatePresence>
          {showLoader && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-50 bg-[var(--bg-canvas)] flex items-center justify-center"
            >
              <CircularLogoLoader size="lg" label="Sayfa yükleniyor" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Klavye ile hızlı ana içeriğe atlama bağlantısı */}
        <a
          href="#hakkimizda"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--accent-brass)] focus:text-[var(--accent-ink)] focus:text-sm focus:font-medium"
        >
          İçeriğe geç
        </a>

        {/* 1. Üst Menü */}
        <Header activeSection={activeSection} />

        <main>
          {/* 2. Kahraman (Hero) Bölümü */}
          <HeroSection />

          {/* 3. Yatay Kayan Şerit (Marquee) */}
          <AtelierMarquee />

          {/* 4. Hakkımızda Bölümü */}
          <section
            id="hakkimizda"
            className="border-b border-[var(--border-hairline)] bg-black/20"
          >
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-stretch">
                {/* Atölye Fotoğrafı */}
                <motion.div
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                  className="lg:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:min-h-[360px] rounded-sm overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                >
                  {!aboutImgError ? (
                    <img
                      src={SITE_CONFIG.about.image.src}
                      alt={SITE_CONFIG.about.image.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setAboutImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                      <Scissors className="w-8 h-8 text-[var(--accent-brass)] mb-3" aria-hidden="true" />
                      <p className="font-display text-2xl text-[var(--text-primary)]">
                        {SITE_CONFIG.brandName}
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[var(--text-primary)]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[var(--accent-brass)]" aria-hidden="true" />
                      <span>{SITE_CONFIG.contact.address}</span>
                    </span>
                  </div>
                </motion.div>

                {/* Hikaye, 3 Temel Bilgi ve Google Değerlendirme Bloğu */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[var(--accent-brass)] mb-3">Hakkımızda</p>
                    <h2
                      className="font-display font-normal text-[var(--text-primary)] leading-tight"
                      style={{
                        fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                        textWrap: 'balance',
                      }}
                    >
                      {SITE_CONFIG.about.title}
                    </h2>

                    <p className="mt-5 text-base text-[var(--text-secondary)] leading-relaxed">
                      {SITE_CONFIG.about.story}
                    </p>
                    <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
                      {SITE_CONFIG.about.secondaryStory}
                    </p>
                  </div>

                  {/* 3 Temel Bilgi (Boşluk ve ince çizgi ile ayrılmış) */}
                  <div className="mt-6 sm:mt-8 pt-6 sm:pt-7 border-t border-[var(--border-hairline)] grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
                    {SITE_CONFIG.about.facts.map((fact, idx) => (
                      <div key={fact.label}>
                        <span className="font-tabular text-xs text-[var(--accent-brass)] block mb-1.5">
                          0{idx + 1}
                        </span>
                        <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1">
                          {fact.label}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                          {fact.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Sosyal Kanıt / Google Değerlendirme Bloğu (Uydurma veri yok) */}
                  <div className="mt-6 sm:mt-8 pt-5 stitch-divider flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {SITE_CONFIG.contact.googleRatingScore
                          ? `Google Değerlendirmesi: ${SITE_CONFIG.contact.googleRatingScore} / 5`
                          : SITE_CONFIG.contact.googleRatingPlaceholder}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">
                        {SITE_CONFIG.contact.googleReviewNote}
                      </p>
                    </div>
                    {SITE_CONFIG.contact.googleMapsUrl ? (
                      <a
                        href={SITE_CONFIG.contact.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-brass)] hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>Google Haritalar&apos;da Gör</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href="#iletisim"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-brass)] hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>Konum Bilgisi</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Hizmetlerimiz + Etkileşimli Düğme Seçici */}
          <section
            id="hizmetler"
            className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/45"
          >
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 sm:mb-10">
                <div className="max-w-xl">
                  <p className="text-xs text-[var(--accent-brass)] mb-3">
                    Düğme &amp; Hizmetlerimiz
                  </p>
                  <h2
                    className="font-display font-normal text-[var(--text-primary)] leading-tight"
                    style={{
                      fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                      textWrap: 'balance',
                    }}
                  >
                    Zengin{' '}
                    <em className="italic text-[var(--accent-brass)] font-normal">
                      düğme
                    </em>{' '}
                    seçkisi ve temiz dikim işçiliği.
                  </h2>
                </div>
                <p className="text-sm text-[var(--text-secondary)] max-w-sm">
                  Tekil düğme yenilemeden terzi ve modaevleri için adetli düğme teminine kadar.
                </p>
              </div>

              {/* Asimetrik Bento Hizmet Izgarası */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
                {SITE_CONFIG.services.map((service, index) => (
                  <motion.div
                    key={service.number}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: index * 0.04 }}
                    className={`p-5 sm:p-6 bg-[var(--bg-canvas)]/94 border border-[var(--border-hairline)] hover:border-[var(--border-brass)] transition-colors duration-200 rounded-sm flex flex-col justify-between ${
                      service.featured ? 'lg:col-span-2' : 'lg:col-span-1'
                    }`}
                  >
                    <div>
                      <span className="font-tabular text-xs text-[var(--accent-brass)] block mb-4">
                        {service.number}
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)] mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {service.summary}
                      </p>
                    </div>
                    <p className="mt-5 pt-4 border-t border-[var(--border-hairline)] text-xs text-[var(--text-muted)] leading-relaxed">
                      {service.detail}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Etkileşimli Düğme Seçici */}
              <Suspense
                fallback={
                  <div className="py-12 flex items-center justify-center">
                    <CircularLogoLoader size="sm" label="Düğme seçici yükleniyor" />
                  </div>
                }
              >
                <ButtonConfigurator />
              </Suspense>
            </div>
          </section>

          {/* 6. Çalışma Süreci (5 Adım) */}
          <Suspense
            fallback={
              <div className="py-10 flex items-center justify-center">
                <CircularLogoLoader size="sm" label="Süreç bölümü yükleniyor" />
              </div>
            }
          >
            <ProcessSection />
          </Suspense>

          {/* 7. Çalışma İlkeleri (4 İlke) */}
          <section
            id="ilkeler"
            className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/45"
          >
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24">
              <div className="max-w-2xl mb-8 sm:mb-10">
                <p className="text-xs text-[var(--accent-brass)] mb-3">Çalışma İlkeleri</p>
                <h2
                  className="font-display font-normal text-[var(--text-primary)] leading-tight"
                  style={{
                    fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                    textWrap: 'balance',
                  }}
                >
                  Atölyemizi ayakta tutan{' '}
                  <em className="italic text-[var(--accent-brass)] font-normal">dört</em>{' '}
                  basit ilke.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
                {SITE_CONFIG.principles.map((principle, idx) => (
                  <motion.div
                    key={principle.number}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="p-5 sm:p-6 bg-[var(--bg-canvas)]/94 border border-[var(--border-hairline)] hover:border-[var(--border-brass)] transition-colors duration-200 rounded-sm"
                  >
                    <span className="font-tabular text-xs text-[var(--accent-brass)] block mb-3">
                      {principle.number}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)] mb-2.5">
                      {principle.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {principle.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 8. Galeri */}
          <Suspense
            fallback={
              <div className="py-10 flex items-center justify-center">
                <CircularLogoLoader size="sm" label="Galeri yükleniyor" />
              </div>
            }
          >
            <GallerySection />
          </Suspense>

          {/* 9. Rehber */}
          <Suspense
            fallback={
              <div className="py-10 flex items-center justify-center">
                <CircularLogoLoader size="sm" label="Rehber yükleniyor" />
              </div>
            }
          >
            <GuideSection />
          </Suspense>

          {/* 10. İletişim ve WhatsApp Formu */}
          <Suspense
            fallback={
              <div className="py-10 flex items-center justify-center">
                <CircularLogoLoader size="sm" label="İletişim bölümü yükleniyor" />
              </div>
            }
          >
            <ContactSection />
          </Suspense>
        </main>

        {/* 11. Alt Menü ve Mobil Sabit İletişim Çubuğu */}
        <Footer />
      </div>
    </MotionConfig>
  );
}
