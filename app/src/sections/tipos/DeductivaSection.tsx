import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Scale } from 'lucide-react';
import SectionHeading from '@/components/doodle/SectionHeading';
import { useLanguage } from '@/i18n/useLanguage';
import { cn } from '@/lib/utils';

const COMBO_KEYS = [0, 1, 2] as const;

/**
 * Deductiva: demo guiada (no juego libre) con 3 combinaciones predefinidas de
 * silogismo, incluida una con premisa falsa ("válida pero no verdadera").
 */
export default function DeductivaSection() {
  const { t } = useLanguage();
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="relative bg-mint/40 py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading
          sticker={t('tipos.deductiva.sticker')}
          stickerColor="teal"
          title={t('tipos.deductiva.title')}
          underlineColor="teal"
          subtitle={t('tipos.deductiva.sub')}
        />

        <div className="mx-auto -mt-6 mb-10 max-w-2xl text-center">
          <p className="mb-3 inline-block rounded-full border-[3px] border-ink bg-white px-4 py-1.5 font-mono text-sm font-bold shadow-doodle-sm">
            {t('tipos.deductiva.formula')}
          </p>
          <p className="text-lg font-semibold text-ink-soft">{t('tipos.deductiva.intro')}</p>
        </div>

        <div className="mx-auto max-w-2xl">
          <p className="mb-4 text-center font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">
            {t('tipos.deductiva.demo.label')}
          </p>
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {COMBO_KEYS.map((i) => (
              <motion.button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                whileTap={{ scale: 0.96 }}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border-[3px] border-ink px-5 py-2.5 font-display text-sm font-extrabold shadow-doodle-sm transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-doodle-pressed',
                  active === i ? 'bg-teal text-white' : 'bg-white text-ink',
                )}
                aria-pressed={active === i}
              >
                <Scale className="h-4 w-4" strokeWidth={2.75} />
                {t('tipos.deductiva.demo.tryLabel')}
                {' '}
                {i + 1}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {active !== null && (
              <motion.div
                key={active}
                initial={{ y: 30, opacity: 0, rotate: -1 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="doodle-card p-6 md:p-8"
              >
                <div className="flex flex-col items-center gap-2 text-center">
                  <p className="text-lg font-bold text-ink md:text-xl">
                    {t(`tipos.deductiva.demo.combos.c${active + 1}.p1`)}
                  </p>
                  <p className="text-lg font-bold text-ink md:text-xl">
                    {t(`tipos.deductiva.demo.combos.c${active + 1}.p2`)}
                  </p>
                  <ArrowRight className="my-1 h-5 w-5 rotate-90 text-teal-deep" strokeWidth={3} />
                  <p className="rounded-blob-3 border-[3px] border-ink bg-mint px-5 py-2 font-display text-lg font-extrabold text-ink">
                    {t(`tipos.deductiva.demo.combos.c${active + 1}.c`)}
                  </p>
                  <p className="mt-3 font-mono text-xs font-bold uppercase tracking-[0.1em] text-ink-soft">
                    {t('tipos.deductiva.demo.resultLabel')}
                  </p>
                  <p className="max-w-md text-[0.95rem] font-semibold leading-snug text-ink-soft">
                    {t(`tipos.deductiva.demo.combos.c${active + 1}.result`)}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
