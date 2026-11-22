import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Compass, Trophy } from 'lucide-react';
import SquiggleUnderline from '@/components/doodle/SquiggleUnderline';
import { useLanguage } from '@/i18n/useLanguage';

/**
 * Bridge final: cierra la segunda temporada y manda al quiz (que ya incluye
 * la pregunta de los tres tipos) o de vuelta al mapa.
 */
export default function TiposBridge() {
  const { t } = useLanguage();

  return (
    <section className="notebook-dots relative overflow-hidden bg-sun/20 px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
        <motion.h2
          className="font-display text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.08] text-ink"
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-20% 0px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {t('tipos.bridge.title')}
        </motion.h2>

        <motion.p
          className="max-w-xl text-xl font-bold text-ink-soft"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-20% 0px' }}
          transition={{ delay: 0.1, duration: 0.6, ease: 'easeOut' }}
        >
          {t('tipos.bridge.sub')}
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-4"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-20% 0px' }}
          transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
        >
          <motion.span whileHover={{ scale: 1.04, rotate: -1 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/quiz"
              className="inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-coral px-7 py-3.5 font-display text-lg font-extrabold text-white shadow-doodle transition-colors hover:bg-coral-deep"
            >
              <Trophy className="h-5 w-5" strokeWidth={2.75} />
              {t('tipos.bridge.ctaQuiz')}
            </Link>
          </motion.span>
          <Link
            to="/mapa"
            className="inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-white px-7 py-3.5 font-display text-lg font-extrabold text-ink shadow-doodle transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-doodle-pressed"
          >
            <Compass className="h-5 w-5" strokeWidth={2.75} />
            {t('tipos.bridge.ctaMap')}
          </Link>
        </motion.div>

        <motion.p
          className="relative mt-4 inline-block font-display text-xl font-extrabold text-ink md:text-2xl"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-20% 0px' }}
          transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
        >
          {t('tipos.bridge.closing')}
          <SquiggleUnderline color="coral" className="absolute -bottom-2 left-0" />
        </motion.p>
      </div>
    </section>
  );
}
