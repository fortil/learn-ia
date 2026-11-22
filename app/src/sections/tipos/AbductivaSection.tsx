import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Lightbulb, Search, Sparkles } from 'lucide-react';
import SectionHeading from '@/components/doodle/SectionHeading';
import { useLanguage } from '@/i18n/useLanguage';
import { cn } from '@/lib/utils';

/**
 * Abductiva: mini-misterio en dos rondas. Ronda 1: elegir la mejor
 * explicación entre las listadas (y ver que puede fallar). Ronda 2: las
 * pistas apuntan a algo que NO está en la lista — la IA simulada elige la
 * mejor opción existente con mucha confianza y el humano inventa la que
 * falta. Ahí se enseña la frontera real: seleccionar vs. generar.
 */
export default function AbductivaSection() {
  const { t } = useLanguage();
  const [picked, setPicked] = useState<number | null>(null);
  const [round2Open, setRound2Open] = useState(false);
  const [guess, setGuess] = useState('');
  const [revealed, setRevealed] = useState(false);

  const hasText = guess.trim().length > 0;

  return (
    <section className="relative bg-peach py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading
          sticker={t('tipos.abductiva.sticker')}
          stickerColor="coral"
          title={t('tipos.abductiva.title')}
          underlineColor="coral"
          subtitle={t('tipos.abductiva.sub')}
        />

        <div className="mx-auto -mt-6 mb-10 max-w-2xl text-center">
          <p className="mb-3 inline-block rounded-full border-[3px] border-ink bg-white px-4 py-1.5 font-mono text-sm font-bold shadow-doodle-sm">
            {t('tipos.abductiva.formula')}
          </p>
          <p className="text-lg font-semibold text-ink-soft">{t('tipos.abductiva.intro')}</p>
        </div>

        {/* Ronda 1: el caso del jardín mojado */}
        <div className="doodle-card mx-auto max-w-2xl p-6 md:p-8">
          <p className="mb-4 flex items-center justify-center gap-2 text-center font-display text-xl font-extrabold text-ink">
            <Search className="h-5 w-5 text-coral" strokeWidth={2.75} />
            {t('tipos.abductiva.mystery.r1Title')}
          </p>
          <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">
            {t('tipos.abductiva.mystery.cluesLabel')}
          </p>
          <ul className="mx-auto mb-6 max-w-md space-y-1.5">
            {[1, 2, 3, 4].map((i) => (
              <li key={i} className="flex items-start gap-2 text-[0.95rem] font-semibold text-ink">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full border border-ink bg-sun" />
                {t(`tipos.abductiva.mystery.clue${i}`)}
              </li>
            ))}
          </ul>

          <p className="mb-3 text-center font-semibold text-ink">
            {t('tipos.abductiva.mystery.chooseLabel')}
          </p>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
            {[1, 2, 3].map((i) => (
              <motion.button
                key={i}
                type="button"
                onClick={() => setPicked(i - 1)}
                whileTap={{ scale: 0.96 }}
                aria-pressed={picked === i - 1}
                className={cn(
                  'rounded-full border-[3px] border-ink px-5 py-2.5 font-display text-sm font-extrabold shadow-doodle-sm transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-doodle-pressed',
                  picked === i - 1 ? 'bg-coral text-white' : 'bg-white text-ink',
                )}
              >
                {t(`tipos.abductiva.mystery.o${i}`)}
              </motion.button>
            ))}
          </div>

          <AnimatePresence>
            {picked !== null && (
              <motion.div
                initial={{ y: 20, opacity: 0, scale: 0.95 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="mx-auto mt-6 max-w-md rounded-blob-3 border-[3px] border-ink bg-white px-5 py-4 text-center shadow-doodle-sm"
              >
                <p className="font-display text-lg font-extrabold text-coral-deep">
                  {t('tipos.abductiva.mystery.revealTitle')}
                </p>
                <p className="mt-1 text-[0.95rem] font-semibold leading-snug text-ink">
                  {t('tipos.abductiva.mystery.reveal')}
                </p>
                {!round2Open && (
                  <motion.button
                    type="button"
                    onClick={() => setRound2Open(true)}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: 'spring', stiffness: 300, damping: 15 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-4 inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-coral px-5 py-2.5 font-display text-sm font-extrabold text-white shadow-doodle-sm transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-doodle-pressed"
                  >
                    <Sparkles className="h-4 w-4" strokeWidth={2.75} />
                    {t('tipos.abductiva.mystery.r2Title')}
                  </motion.button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Ronda 2: la imposible */}
        <AnimatePresence>
          {round2Open && (
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              className="doodle-card mx-auto mt-8 max-w-2xl border-coral-deep p-6 md:p-8"
            >
              <p className="mb-4 flex items-center justify-center gap-2 text-center font-display text-xl font-extrabold text-coral-deep">
                <Bot className="h-5 w-5" strokeWidth={2.75} />
                {t('tipos.abductiva.mystery.r2Title')}
              </p>
              <p className="mx-auto mb-4 max-w-md text-center text-[0.95rem] font-semibold leading-snug text-ink">
                {t('tipos.abductiva.mystery.r2Setup')}
              </p>
              <ul className="mx-auto mb-6 max-w-md space-y-1.5">
                {[1, 2, 3].map((i) => (
                  <li key={i} className="flex items-start gap-2 text-[0.95rem] font-semibold text-ink">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full border border-ink bg-coral" />
                    {t(`tipos.abductiva.mystery.r2c${i}`)}
                  </li>
                ))}
              </ul>

              {/* la IA simulada elige lo mejor de la lista */}
              <div className="mx-auto mb-6 flex max-w-md items-center gap-3 rounded-blob-3 border-[3px] border-dashed border-ink bg-paper px-4 py-3">
                <Bot className="h-8 w-8 shrink-0 text-ink-soft" strokeWidth={2.25} />
                <p className="text-sm font-semibold leading-snug text-ink">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-ink-soft">
                    {t('tipos.abductiva.mystery.aiPickLabel')}:{' '}
                  </span>
                  {t('tipos.abductiva.mystery.aiPick')}
                </p>
              </div>

              <p className="mb-2 text-center font-semibold text-ink">
                {t('tipos.abductiva.mystery.inputLabel')}
              </p>
              <div className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                  placeholder={t('tipos.abductiva.mystery.inputPlaceholder')}
                  disabled={revealed}
                  className="flex-1 rounded-blob-3 border-[3px] border-ink bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-doodle-sm placeholder:text-ink-soft/60 focus:outline-none focus:ring-4 focus:ring-coral/40 disabled:opacity-60"
                />
                <motion.button
                  type="button"
                  onClick={() => setRevealed(true)}
                  disabled={!hasText || revealed}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-[3px] border-ink bg-coral px-5 py-2.5 font-display text-sm font-extrabold text-white shadow-doodle-sm transition-all enabled:hover:translate-x-[2px] enabled:hover:translate-y-[2px] enabled:hover:shadow-doodle-pressed disabled:opacity-50"
                >
                  <Lightbulb className="h-4 w-4" strokeWidth={2.75} />
                  {t('tipos.abductiva.mystery.check')}
                </motion.button>
              </div>

              <AnimatePresence>
                {revealed && (
                  <motion.div
                    initial={{ y: 20, opacity: 0, scale: 0.95 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="mx-auto mt-6 max-w-md rounded-blob-3 border-[3px] border-ink bg-mint px-5 py-4 text-center shadow-doodle-sm"
                  >
                    <p className="font-display text-lg font-extrabold text-teal-deep">
                      {t('tipos.abductiva.mystery.r2RevealTitle')}
                    </p>
                    <p className="mt-1 text-[0.95rem] font-semibold leading-snug text-ink">
                      {t('tipos.abductiva.mystery.r2Reveal')}
                    </p>
                    <p className="mt-2 font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink-soft">
                      {t('tipos.abductiva.mystery.r2AnswerHint')}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
