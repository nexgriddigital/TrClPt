import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';

export function ContactSection() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2) {
      setError('Lütfen adınızı veya firma adınızı yazın.');
      return;
    }
    if (trimmedMsg.length < 5) {
      setError('Lütfen yaptırmak istediğiniz iş hakkında kısa bir mesaj yazın.');
      return;
    }

    setError(null);
    const fullText = `Merhaba, ben ${trimmedName}. ${trimmedMsg}`;
    const waUrl = buildWhatsAppUrl(fullText);
    setPreparedUrl(waUrl);

    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const directWaHref = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`;

  return (
    <section id="iletisim" className="bg-black/20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Sol Kolon: İletişim Bilgileri ve Konum */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-8"
          >
            <div>
              <p className="text-xs text-[var(--accent-brass)] mb-3">İletişim</p>
              <h2
                className="font-display font-normal text-[var(--text-primary)] leading-tight"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                  textWrap: 'balance',
                }}
              >
                Atölyemize uğrayın veya{' '}
                <em className="italic text-[var(--accent-brass)] font-normal">
                  WhatsApp&apos;tan
                </em>{' '}
                yazın.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] max-w-lg leading-relaxed">
                Parçanızın fotoğrafını veya adedini paylaşarak ön bilgi alabilir,
                doğrudan telefonla ulaşabilirsiniz.
              </p>
            </div>

            <div className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
              <div className="py-4 flex items-start gap-4">
                <Phone className="w-4 h-4 text-[var(--accent-brass)] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Telefon</div>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="font-tabular text-base text-[var(--text-primary)] hover:text-[var(--accent-brass)] transition-colors"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <MessageCircle className="w-4 h-4 text-[var(--accent-brass)] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[var(--text-muted)]">WhatsApp</div>
                  <a
                    href={directWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-tabular inline-flex items-center gap-1.5 text-base text-[var(--accent-brass)] hover:text-[var(--accent-brass-hover)] transition-colors"
                  >
                    <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <MapPin className="w-4 h-4 text-[var(--accent-brass)] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Adres</div>
                  <p className="text-base text-[var(--text-primary)]">
                    {SITE_CONFIG.contact.address}
                  </p>
                  {SITE_CONFIG.contact.googleMapsUrl ? (
                    <a
                      href={SITE_CONFIG.contact.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--accent-brass)] hover:underline"
                    >
                      <span>Google Haritalar&apos;da aç</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {SITE_CONFIG.contact.googleRatingPlaceholder}
                    </p>
                  )}
                </div>
              </div>

              {SITE_CONFIG.contact.workingHours && (
                <div className="py-4 flex items-start gap-4">
                  <Clock className="w-4 h-4 text-[var(--accent-brass)] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[var(--text-muted)]">Çalışma Saatleri</div>
                    <p className="font-tabular text-base text-[var(--text-primary)]">
                      {SITE_CONFIG.contact.workingHours}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Sağ Kolon: WhatsApp Mesaj Formu */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-sm p-6 sm:p-8"
          >
            <h3 className="font-display text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
              Hızlı WhatsApp Mesajı
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mt-1.5 mb-6">
              Bilgilerinizi yazın; mesajınız hazır halde WhatsApp ekranınızda açılsın.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="wa-name"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-2"
                >
                  Adınız veya Atölye Adı
                </label>
                <input
                  id="wa-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Örn. Ayşe Yılmaz"
                  required
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-brass)] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-message"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-2"
                >
                  Mesajınız
                </label>
                <textarea
                  id="wa-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Örn. 1 adet yün kaban için 4 göz ilik ve boynuz düğme dikimi yaptırmak istiyorum."
                  required
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[var(--bg-canvas)] border border-[var(--border-hairline)] rounded-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-brass)] focus:outline-none resize-y transition-colors"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-[#E5988B]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-medium bg-[var(--accent-brass)] text-[var(--accent-ink)] hover:bg-[var(--accent-brass-hover)] transition-all duration-200 rounded-sm whitespace-nowrap active:scale-[0.99]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp&apos;ta Mesajı Gönder</span>
              </button>

              {preparedUrl && (
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 bg-[var(--bg-canvas)] border border-[var(--border-brass)] rounded-sm text-xs text-[var(--text-secondary)] flex flex-wrap items-center justify-between gap-2"
                >
                  <span>Mesajınız WhatsApp bağlantısı olarak hazırlandı.</span>
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent-brass)] font-medium hover:underline inline-flex items-center gap-1"
                  >
                    <span>Tekrar Aç</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
