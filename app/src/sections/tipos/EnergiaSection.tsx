import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Zap } from 'lucide-react';
import SectionHeading from '@/components/doodle/SectionHeading';
import { useLanguage } from '@/i18n/useLanguage';
import { cn } from '@/lib/utils';

const STEP_COUNT = 4;

/**
 * Energía: ilustración bombilla vs. centro de datos + slider comparativo.
 * Cada bombilla son 20 W (el cerebro); los pasos escalan hasta millones.
 */
export default function EnergiaSection() {
  const { t } = useLanguage();
  const [step, setStep] = useState(0);

  return (
    <section className="relative bg-mint/40 py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4">
        <SectionHeading
          sticker={t('tipos.energia.sticker')}
          stickerColor="sun"
          title={t('tipos.energia.title')}
          underlineColor="sun"
          subtitle={t('tipos.energia.sub')}
        />

        <div className="mx-auto -mt-6 mb-10 max-w-3xl text-center">
          <p className="text-lg font-semibold text-ink-soft">{t('tipos.energia.intro')}</p>
        </div>

        <div className="grid items-center gap-8 md:grid-cols-2">
          <motion.img
            src="/tipos-energia.png"
            alt=""
            className="w-full rounded-blob-3 border-[3px] border-ink shadow-doodle"
            initial={{ y: 40, opacity: 0, rotate: -2 }}
            whileInView={{ y: 0, opacity: 1, rotate: 0 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          />

          <div>
            <p className="mb-4 flex items-start gap-2 text-center font-semibold text-ink md:text-left">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-sun" strokeWidth={2.75} />
              {t('tipos.energia.sliderLabel')}
            </p>

            <input
              type="range"
              min={0}
              max={STEP_COUNT - 1}
              step={1}
              value={step}
              onChange={(e) => setStep(Number(e.target.value))}
              aria-label={t('tipos.energia.sliderLabel')}
              className="w-full accent-coral"
            />

            <div className="mt-2 flex justify-between font-mono text-[0.65rem] font-bold uppercase tracking-[0.08em] text-ink-soft">
              {[1, 2, 3, 4].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setStep(i - 1)}
                  className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-full border-2 transition-colors',
                    step >= i - 1 ? 'border-ink bg-sun text-ink' : 'border-ink/40 bg-white text-ink/50',
                  )}
                  aria-label={t(`tipos.energia.step${i}.label`)}
                >
                  <Lightbulb className="h-3.5 w-3.5" strokeWidth={3} />
                </button>
              ))}
            </div>

            <motion.div
              key={step}
              initial={{ y: 16, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              className="doodle-card mt-5 p-5 text-center"
            >
              <p className="font-display text-xl font-extrabold text-ink">
                {t(`tipos.energia.step${step + 1}.label`)}
              </p>
              <p className="mt-1 inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-sun px-4 py-1 font-mono text-sm font-bold shadow-doodle-sm">
                <Zap className="h-4 w-4" strokeWidth={3} />
                {t(`tipos.energia.step${step + 1}.bulbs`)}
              </p>
            </motion.div>

            <p className="mt-5 rounded-blob-3 border-[3px] border-dashed border-ink bg-white/70 px-4 py-3 text-center text-sm font-semibold leading-snug text-ink-soft">
              {t('tipos.energia.note')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
