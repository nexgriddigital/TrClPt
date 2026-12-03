import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import buttonsMotherOfPearlImg from '../assets/images/buttons_mother_of_pearl_1796313203964.webp';
import buttonsHornTortoiseImg from '../assets/images/buttons_horn_tortoise_1796313204343.webp';
import galleryCoveredButtonsImg from '../assets/images/gallery_covered_buttons_1796312758933.webp';
import buttonsBrassMetalImg from '../assets/images/buttons_brass_metal_1796313203311.webp';

const TYPE_PHOTO_MAP: Record<string, { src: string; alt: string }> = {
  sedef: {
    src: buttonsMotherOfPearlImg,
    alt: 'Doğal beyaz ve krem sedef gömlek düğmeleri',
  },
  boynuz: {
    src: buttonsHornTortoiseImg,
    alt: 'Espresso boynuz, kehribar ve zeytin korozo ceket düğmeleri',
  },
  kaplama: {
    src: galleryCoveredButtonsImg,
    alt: 'El presinde kumaş kaplama düğme hazırlanışı',
  },
  citcit: {
    src: buttonsBrassMetalImg,
    alt: 'Antik pirinç, bronz ve füme metal ceket düğmeleri',
  },
};

export function ButtonConfigurator() {
  const { types, sizes, colors, fabrics } = SITE_CONFIG.buttonConfigurator;
  const shouldReduceMotion = useReducedMotion();

  const [selectedTypeId, setSelectedTypeId] = useState(types[1].id);
  const [selectedSizeId, setSelectedSizeId] = useState(sizes[2].id);
  const [selectedColorId, setSelectedColorId] = useState(colors[1].id);
  const [selectedFabricId, setSelectedFabricId] = useState(fabrics[0].id);

  const [brokenTypes, setBrokenTypes] = useState<Record<string, boolean>>({});

  const activeType = types.find((t) => t.id === selectedTypeId) ?? types[0];
  const activeSize = sizes.find((s) => s.id === selectedSizeId) ?? sizes[1];
  const activeColor = colors.find((c) => c.id === selectedColorId) ?? colors[0];
  const activeFabric = fabrics.find((f) => f.id === selectedFabricId) ?? fabrics[0];
  const activePhoto = TYPE_PHOTO_MAP[activeType.id] ?? TYPE_PHOTO_MAP.boynuz;

  // Orantılı görsel çap (11mm -> 36px, 15mm -> 46px, 20mm -> 58px, 25mm -> 70px)
  const scaleFactor = activeSize.mm / 20;
  const recommendedButtonholeMm = activeSize.mm + 3;

  const prefilledMessage = `Merhaba, Düğme Seçici üzerinden bir tercih oluşturdum: ${activeType.label}, ${activeSize.label} (${activeSize.usage}), ${activeColor.label} tonunda (${activeFabric.label} kumaş için). Stok ve bilgi alabilir miyim?`;
  const whatsappUrl = buildWhatsAppUrl(prefilledMessage);

  return (
    <div
      id="dugme-secici"
      className="mt-10 sm:mt-14 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-sm overflow-hidden"
    >
      <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 className="font-display text-2xl sm:text-3xl font-normal text-[var(--text-primary)]">
            Düğme ve Renk Tonu Seçici
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Malzeme, çap ve tonu seçerek gerçek doku fotoğrafı ve kumaş uyumuyla birlikte inceleyin.
          </p>
        </div>
        <span className="font-tabular text-xs text-[var(--accent-brass)] whitespace-nowrap shrink-0">
          Ø {activeSize.label} · {activeColor.label}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Sol Kontrol Paneli (Mobilde canlı önizlemenin hemen altında) */}
        <div className="order-2 lg:order-1 lg:col-span-7 p-5 sm:p-8 space-y-6 lg:border-r border-[var(--border-hairline)]">
          {/* 1. Tür Seçimi */}
          <div>
            <p className="text-xs font-medium text-[var(--text-secondary)] mb-3">
              1. Düğme Malzemesi / Türü
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {types.map((type) => {
                const selected = type.id === selectedTypeId;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedTypeId(type.id)}
                    aria-pressed={selected}
                    className={`text-left p-3.5 rounded-sm border transition-colors duration-200 ${
                      selected
                        ? 'bg-[var(--bg-elevated)] border-[var(--accent-brass)] text-[var(--text-primary)]'
                        : 'bg-[var(--bg-canvas)]/60 border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-brass)]'
                    }`}
                  >
                    <div className="text-sm font-medium text-[var(--text-primary)]">
                      {type.label}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-1">
                      {type.description}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Çap / Ölçü Seçimi */}
          <div>
            <p className="text-xs font-medium text-[var(--text-secondary)] mb-3">
              2. Boyut / Çap
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {sizes.map((size) => {
                const selected = size.id === selectedSizeId;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSizeId(size.id)}
                    aria-pressed={selected}
                    className={`min-h-[44px] p-3 rounded-sm border text-left transition-colors duration-200 ${
                      selected
                        ? 'bg-[var(--bg-elevated)] border-[var(--accent-brass)]'
                        : 'bg-[var(--bg-canvas)]/60 border-[var(--border-hairline)] hover:border-[var(--border-brass)]'
                    }`}
                  >
                    <div className="font-tabular text-sm font-medium text-[var(--text-primary)]">
                      {size.label}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5 truncate">
                      {size.usage}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Düğme Renk Tonu */}
          <div>
            <p className="text-xs font-medium text-[var(--text-secondary)] mb-3">
              3. Düğme Renk Tonu
            </p>
            <div className="flex flex-wrap gap-2">
              {colors.map((color) => {
                const selected = color.id === selectedColorId;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => setSelectedColorId(color.id)}
                    aria-pressed={selected}
                    className={`min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-2 px-3 py-2 rounded-sm border text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[var(--bg-elevated)] border-[var(--accent-brass)] text-[var(--text-primary)]'
                        : 'bg-[var(--bg-canvas)]/60 border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-brass)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-3.5 h-3.5 rounded-full border border-white/25 shrink-0"
                      style={{ backgroundColor: color.fill }}
                    />
                    <span>{color.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Kumaş Zemini */}
          <div>
            <p className="text-xs font-medium text-[var(--text-secondary)] mb-3">
              4. Kumaş Zemininde Karşılaştır
            </p>
            <div className="flex flex-wrap gap-2">
              {fabrics.map((fabric) => {
                const selected = fabric.id === selectedFabricId;
                return (
                  <button
                    key={fabric.id}
                    type="button"
                    onClick={() => setSelectedFabricId(fabric.id)}
                    aria-pressed={selected}
                    className={`min-h-[44px] sm:min-h-[38px] inline-flex items-center gap-2 px-3 py-2 rounded-sm border text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[var(--bg-elevated)] border-[var(--accent-brass)] text-[var(--text-primary)]'
                        : 'bg-[var(--bg-canvas)]/60 border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-brass)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-3.5 h-3.5 rounded-sm border border-white/25 shrink-0"
                      style={{ backgroundColor: fabric.bg }}
                    />
                    <span>{fabric.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobil Alt Seçim Özeti ve WhatsApp Aksiyonu (Kontrollerin hemen altında) */}
          <div className="lg:hidden pt-5 border-t border-[var(--border-hairline)]">
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-3.5">
              Seçiminiz:{' '}
              <span className="text-[var(--text-primary)] font-medium">
                {activeType.label} · {activeSize.label} ({activeSize.usage}) ·{' '}
                {activeColor.label} · {activeFabric.label}
              </span>
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-medium bg-[var(--accent-brass)] text-[var(--accent-ink)] hover:bg-[var(--accent-brass-hover)] transition-colors duration-200 rounded-sm whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Bu seçimle WhatsApp&apos;tan yazın</span>
            </a>
          </div>
        </div>

        {/* Sağ Vitrin: Mobilde üstte gösterilir ki seçim yaptıkça anlık değişim görülsün */}
        <div className="order-1 lg:order-2 lg:col-span-5 flex flex-col justify-between bg-[var(--bg-elevated)]/30 border-b lg:border-b-0 border-[var(--border-hairline)]">
          <div>
            {/* Üst: Seçilen Malzemenin Gerçek Makro Fotoğrafı */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
              {!brokenTypes[activeType.id] ? (
                <motion.img
                  key={activeType.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.45 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenTypes((prev) => ({ ...prev, [activeType.id]: true }))
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-[var(--text-muted)]">
                  {activeType.label}
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
              />
              <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-xs text-[#F5F0E6]">
                <span className="font-medium">{activeType.label}</span>
                <span className="font-tabular text-[var(--accent-brass)]">
                  Önerilen İlik: {recommendedButtonholeMm} mm
                </span>
              </div>
            </div>

            {/* Orta: Kumaş Zemini Üzerinde Orantılı Ton ve Çap Eşleştirme */}
            <div className="p-4 sm:p-6 pb-4 sm:pb-2">
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-2.5 sm:mb-3">
                <span>{activeFabric.label} Zemin</span>
                <span className="font-tabular">Çap: Ø {activeSize.mm} mm</span>
              </div>

              <div
                className="relative h-36 sm:h-40 rounded-sm border fabric-weave flex items-center justify-center gap-6 sm:gap-8 px-4 sm:px-6 transition-colors duration-300"
                style={{
                  backgroundColor: activeFabric.bg,
                  borderColor: activeFabric.border,
                }}
              >
                {/* Sol: İnce 1px Terzi İlik Çizimi */}
                <div className="flex flex-col items-center gap-2">
                  <svg
                    width="64"
                    height="24"
                    viewBox="0 0 64 24"
                    aria-hidden="true"
                    className="overflow-visible"
                  >
                    <motion.rect
                      x="8"
                      y="7"
                      width="48"
                      height="10"
                      rx="5"
                      fill="#090807"
                      stroke={activeColor.thread}
                      strokeWidth="1.6"
                      strokeDasharray="2.5 2"
                      animate={{ scaleX: scaleFactor }}
                      transition={{ type: 'spring', stiffness: 240, damping: 22 }}
                      style={{ transformOrigin: '32px 12px' }}
                    />
                  </svg>
                  <span
                    className={`font-tabular text-[11px] ${
                      activeFabric.id === 'krem-keten'
                        ? 'text-[#241E17]/85'
                        : 'text-[#F5F0E6]/80'
                    }`}
                  >
                    {recommendedButtonholeMm} mm ilik
                  </span>
                </div>

                {/* Sağ: Tam Ortalanmış, Orantılı Fiziksel Düğme Diski */}
                <div className="flex flex-col items-center gap-2">
                  <div className="w-20 h-20 flex items-center justify-center">
                    <motion.div
                      animate={{ scale: scaleFactor }}
                      transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                      className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.55)]"
                      style={{
                        background: `radial-gradient(circle at 32% 28%, ${activeColor.rim} 0%, ${activeColor.fill} 68%, #0B0A09 100%)`,
                        border: `1.5px solid ${activeColor.rim}`,
                      }}
                    >
                      {/* İç Havşa Çemberi */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-[16%] rounded-full border border-white/15"
                        style={{
                          boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.45)',
                        }}
                      />

                      {/* Delik / Dikiş Detayı */}
                      {activeType.holes === 2 && (
                        <svg width="22" height="10" viewBox="0 0 22 10" aria-hidden="true" className="relative z-10">
                          <circle cx="5" cy="5" r="1.8" fill="#0B0A09" />
                          <circle cx="17" cy="5" r="1.8" fill="#0B0A09" />
                          <line
                            x1="5"
                            y1="5"
                            x2="17"
                            y2="5"
                            stroke={activeColor.thread}
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}

                      {activeType.holes === 4 && (
                        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="relative z-10">
                          <circle cx="5" cy="5" r="1.6" fill="#0B0A09" />
                          <circle cx="15" cy="5" r="1.6" fill="#0B0A09" />
                          <circle cx="5" cy="15" r="1.6" fill="#0B0A09" />
                          <circle cx="15" cy="15" r="1.6" fill="#0B0A09" />
                          <line
                            x1="5"
                            y1="5"
                            x2="15"
                            y2="15"
                            stroke={activeColor.thread}
                            strokeWidth="1.9"
                            strokeLinecap="round"
                          />
                          <line
                            x1="15"
                            y1="5"
                            x2="5"
                            y2="15"
                            stroke={activeColor.thread}
                            strokeWidth="1.9"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}

                      {activeType.holes === 0 && activeType.rimStyle === 'metal' && (
                        <span
                          aria-hidden="true"
                          className="relative z-10 w-5 h-5 rounded-full border"
                          style={{ borderColor: activeColor.rim }}
                        />
                      )}
                    </motion.div>
                  </div>
                  <span
                    className={`font-tabular text-[11px] ${
                      activeFabric.id === 'krem-keten'
                        ? 'text-[#241E17]/85'
                        : 'text-[#F5F0E6]/80'
                    }`}
                  >
                    Ø {activeSize.label}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Masaüstü Alt Seçim Özeti ve WhatsApp Aksiyonu */}
          <div className="hidden lg:block p-6 pt-4">
            <div className="pt-4 border-t border-[var(--border-hairline)]">
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4">
                Seçiminiz:{' '}
                <span className="text-[var(--text-primary)] font-medium">
                  {activeType.label} · {activeSize.label} ({activeSize.usage}) ·{' '}
                  {activeColor.label} · {activeFabric.label}
                </span>
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-medium bg-[var(--accent-brass)] text-[var(--accent-ink)] hover:bg-[var(--accent-brass-hover)] transition-colors duration-200 rounded-sm whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Bu seçimle WhatsApp&apos;tan yazın</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
