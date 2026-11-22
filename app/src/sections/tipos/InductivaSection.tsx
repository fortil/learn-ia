import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bird, RotateCcw } from 'lucide-react';
import SectionHeading from '@/components/doodle/SectionHeading';
import { useLanguage } from '@/i18n/useLanguage';
import { cn } from '@/lib/utils';

const WHITES_BEFORE_BLACK = 5;
const conf = (n: number) => Math.min(99, 50 + n * 10);

/**
 * Inductiva: máquina de cisnes. Cada clic libera un cisne blanco y sube la
 * confianza en la regla; al quinto clic llega el cisne negro y la regla se
 * rompe. Todo simulado en el navegador, como todo el sitio.
 */
export default function InductivaSection() {
  const { t } = useLanguage();
  const [whites, setWhites] = useState(0);
  const [black, setBlack] = useState(false);

  const release = () => {
    if (black) return;
    if (whites + 1 >= WHITES_BEFORE_BLACK) setBlack(true);
    else setWhites((n) => n + 1);
  };

  const reset = () => {
    setWhites(0);
    setBlack(false);
  };

  return (
    <section className="relative bg-sun/20 py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading
          sticker={t('tipos.inductiva.sticker')}
          stickerColor="sun"
          title={t('tipos.inductiva.title')}
          underlineColor="sun"
          subtitle={t('tipos.inductiva.sub')}
        />

        <div className="mx-auto -mt-6 mb-10 max-w-2xl text-center">
          <p className="mb-3 inline-block rounded-full border-[3px] border-ink bg-white px-4 py-1.5 font-mono text-sm font-bold shadow-doodle-sm">
            {t('tipos.inductiva.formula')}
          </p>
          <p className="text-lg font-semibold text-ink-soft">{t('tipos.inductiva.intro')}</p>
        </div>

        <div className="doodle-card mx-auto max-w-2xl p-6 text-center md:p-8">
          <div className="flex min-h-[64px] flex-wrap items-center justify-center gap-1.5">
            <AnimatePresence>
              {Array.from({ length: whites }, (_, i) => (
                <motion.span
                  key={`w-${i}`}
                  initial={{ scale: 0, y: -20, rotate: -12 }}
                  animate={{ scale: 1, y: 0, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 14 }}
                  className="text-2xl md:text-3xl"
                  aria-hidden="true"
                >
                  🦢
                </motion.span>
              ))}
              {black && (
                <motion.span
                  key="black"
                  initial={{ scale: 0, rotate: 180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 12 }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-ink bg-ink text-2xl shadow-doodle-sm"
                  aria-hidden="true"
                >
                  🦢
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-2 font-mono text-xs font-bold uppercase tracking-[0.1em] text-ink-soft">
            {whites} {t('tipos.inductiva.swans.seen')}
          </p>
          <p className="mt-4 font-display text-lg font-extrabold text-ink">
            “{t('tipos.inductiva.swans.rule')}”
          </p>

          {/* barra de confianza */}
          <div className="mx-auto mt-4 max-w-md">
            <div className="h-6 overflow-hidden rounded-full border-[3px] border-ink bg-white shadow-doodle-sm">
              <motion.div
                className={cn('h-full', black ? 'bg-coral' : 'bg-sun')}
                animate={{ width: `${black ? 8 : conf(whites)}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              />
            </div>
            <p className="mt-1.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-ink-soft">
              {black ? 0 : conf(whites)}
              {t('tipos.inductiva.swans.confidence')}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            {!black ? (
              <motion.button
                type="button"
                onClick={release}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-sun px-6 py-3 font-display text-base font-extrabold text-ink shadow-doodle transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-doodle-pressed"
              >
                <Bird className="h-5 w-5" strokeWidth={2.75} />
                {t('tipos.inductiva.swans.label')}
              </motion.button>
            ) : (
              <motion.button
                type="button"
                onClick={reset}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-white px-6 py-3 font-display text-base font-extrabold text-ink shadow-doodle transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-doodle-pressed"
              >
                <RotateCcw className="h-5 w-5" strokeWidth={2.75} />
                {t('tipos.inductiva.swans.reset')}
              </motion.button>
            )}
          </div>

          <AnimatePresence>
            {black && (
              <motion.div
                initial={{ y: 20, opacity: 0, scale: 0.95 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="mx-auto mt-6 max-w-md rounded-blob-3 border-[3px] border-ink bg-peach px-5 py-4 shadow-doodle-sm"
              >
                <p className="font-display text-xl font-extrabold text-coral-deep">
                  {t('tipos.inductiva.swans.blackTitle')}
                </p>
                <p className="mt-1 text-[0.95rem] font-semibold leading-snug text-ink">
                  {t('tipos.inductiva.swans.blackText')}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
