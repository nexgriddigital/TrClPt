import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SITE_CONFIG } from '../config/siteConfig';

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 60%'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section
      id="surec"
      ref={sectionRef}
      className="border-b border-[var(--border-hairline)] bg-black/20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24">
        {/* Başlık */}
        <div className="max-w-2xl">
          <p className="text-xs text-[var(--accent-brass)] mb-3">Çalışma Süreci</p>
          <h2
            className="font-display font-normal text-[var(--text-primary)] leading-tight"
            style={{
              fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
              textWrap: 'balance',
            }}
          >
            Ürünü teslim almadan son kontrole kadar{' '}
            <em className="italic text-[var(--accent-brass)] font-normal">beş</em>{' '}
            ölçülü adım.
          </h2>
        </div>

        {/* Kaydırmaya Bağlı İlerleyen İplik Çizgisi (Masaüstü) */}
        <div className="hidden lg:block relative mt-12 mb-4 h-px bg-[var(--border-hairline)] overflow-hidden">
          <motion.div
            aria-hidden="true"
            style={{
              scaleX: shouldReduceMotion ? 1 : lineScaleX,
            }}
            className="h-full w-full origin-left bg-[var(--accent-brass)]"
          />
        </div>

        {/* 5 Adımlı Süreç Izgarası */}
        <div className="mt-7 lg:mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-5">
          {SITE_CONFIG.processSteps.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <motion.button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(index)}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className={`text-left p-4 sm:p-5 rounded-sm border transition-colors duration-200 flex flex-col justify-between ${
                  isActive
                    ? 'bg-[var(--bg-surface)] border-[var(--border-brass)]'
                    : 'bg-[var(--bg-surface)]/45 border-[var(--border-hairline)] hover:border-[var(--border-brass)]'
                }`}
              >
                <div>
                  <span className="font-tabular text-xs text-[var(--accent-brass)] block mb-3">
                    {step.number}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
