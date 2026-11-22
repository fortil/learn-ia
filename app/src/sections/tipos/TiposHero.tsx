import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Sticker from '@/components/doodle/Sticker';
import { useLanguage } from '@/i18n/useLanguage';
import { cn } from '@/lib/utils';

const TYPE_WORDS = ['t1word', 't2word', 't3word'] as const;
const TYPE_COLORS = ['text-teal', 'text-sun', 'text-coral'] as const;
const CHIP_COLORS = ['bg-mint', 'bg-sun/40', 'bg-peach'] as const;

/** Hero de /tipos-de-inferencia: Preguntín detective + las tres palabras en rotación. */
export default function TiposHero() {
  const { t } = useLanguage();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setWordIndex((i) => (i + 1) % TYPE_WORDS.length), 2200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="notebook-dots relative overflow-hidden bg-paper px-4 py-20 md:py-28">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8">
        <motion.div
          initial={{ scale: 0, rotate: -12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 320, damping: 15 }}
        >
          <Sticker color="coral" rotate={-3}>
            {t('tipos.hero.sticker')}
          </Sticker>
        </motion.div>

        <div className="flex flex-col items-center gap-6 md:flex-row md:gap-10">
          <motion.img
            src="/tipos-detective.png"
            alt={t('tipos.hero.imgAlt')}
            className="h-40 w-40 shrink-0 rounded-blob-3 border-[3px] border-ink shadow-doodle md:h-56 md:w-56"
            initial={{ y: 40, opacity: 0, rotate: -6 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ delay: 0.35, type: 'spring', stiffness: 220, damping: 16 }}
          />
          <div className="text-center md:text-left">
            <motion.h1
              className="font-display text-[clamp(2.4rem,6vw,4.25rem)] font-extrabold leading-[1.05] text-ink"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
            >
              {t('tipos.hero.title')}
            </motion.h1>
            {/* rotating type word: deducir / inducir / abducir */}
            <div className="mt-2 flex h-[1.4em] items-center justify-center overflow-hidden font-display text-[clamp(1.6rem,4vw,2.6rem)] font-extrabold md:justify-start">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  className={cn('inline-block', TYPE_COLORS[wordIndex])}
                  initial={{ y: '100%', opacity: 0, rotate: 3 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: '-100%', opacity: 0, rotate: -3 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                >
                  {t(`tipos.hero.${TYPE_WORDS[wordIndex]}`)}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <motion.p
          className="max-w-2xl text-center text-xl font-bold leading-relaxed text-ink-soft"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
        >
          {t('tipos.hero.sub')}
        </motion.p>

        {/* las tres fórmulas (esquema de los frijoles de Peirce, 1878) */}
        <div className="grid w-full max-w-4xl gap-4 md:grid-cols-3">
          {CHIP_COLORS.map((chip, i) => (
            <motion.p
              key={chip}
              className={cn(
                'rounded-blob-3 border-[3px] border-ink px-4 py-3 text-center font-mono text-sm font-bold shadow-doodle-sm md:text-base',
                chip,
              )}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.65 + i * 0.12, type: 'spring', stiffness: 260, damping: 18 }}
            >
              {t(`tipos.hero.f${i + 1}`)}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
