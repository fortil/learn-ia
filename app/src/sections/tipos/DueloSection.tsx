import { motion } from 'framer-motion';
import { Bot, CircleHelp, User } from 'lucide-react';
import SectionHeading from '@/components/doodle/SectionHeading';
import SpeechBubble from '@/components/doodle/SpeechBubble';
import { useLanguage } from '@/i18n/useLanguage';
import { cn } from '@/lib/utils';

const LANE_COLORS = ['bg-mint', 'bg-sun/40', 'bg-peach'] as const;
const LANE_ACCENT = ['text-teal-deep', 'text-ink', 'text-coral-deep'] as const;

/**
 * El duelo: tres carriles humano vs. IA. Toda la tesis va en voz atributiva
 * ("lo que argumentan los investigadores de DeepMind es que…"), citando
 * "LLMs Can't Jump" como position paper, con su contraargumento como matiz.
 */
export default function DueloSection() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-paper-deep py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4">
        <SectionHeading
          sticker={t('tipos.duelo.sticker')}
          stickerColor="lilac"
          title={t('tipos.duelo.title')}
          underlineColor="coral"
          subtitle={t('tipos.duelo.sub')}
        />

        <div className="mx-auto -mt-6 mb-12 max-w-3xl">
          <SpeechBubble mascot="preguntin-pensando" tail="bottom-left">
            {t('tipos.duelo.intro')}
          </SpeechBubble>
        </div>

        {/* tres carriles */}
        <div className="grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ y: 40, opacity: 0, rotate: i === 2 ? 0 : i === 1 ? -1.5 : 1.5 }}
              whileInView={{ y: 0, opacity: 1, rotate: 0 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ delay: (i - 1) * 0.12, type: 'spring', stiffness: 240, damping: 18 }}
              className={cn('doodle-card p-6 text-center', LANE_COLORS[i - 1])}
            >
              <p className="font-display text-xl font-extrabold text-ink">
                {t(`tipos.duelo.lane${i}.name`)}
              </p>
              <div className="mt-4 flex items-center justify-center gap-6">
                <div className="flex flex-col items-center gap-1">
                  <User className="h-6 w-6 text-ink" strokeWidth={2.5} />
                  <span className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.1em] text-ink-soft">
                    {t('tipos.duelo.humanLabel')}
                  </span>
                  <span className={cn('font-display text-lg font-extrabold', LANE_ACCENT[i - 1])}>
                    {t(`tipos.duelo.lane${i}.human`)}
                  </span>
                </div>
                <span className="font-display text-2xl font-extrabold text-ink-soft">VS</span>
                <div className="flex flex-col items-center gap-1">
                  <Bot className="h-6 w-6 text-ink" strokeWidth={2.5} />
                  <span className="font-mono text-[0.65rem] font-bold uppercase tracking-[0.1em] text-ink-soft">
                    {t('tipos.duelo.aiLabel')}
                  </span>
                  <span className={cn('font-display text-lg font-extrabold', LANE_ACCENT[i - 1])}>
                    {t(`tipos.duelo.lane${i}.ai`)}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Einstein encadenó las tres */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          className="doodle-card mx-auto mt-10 max-w-3xl p-6 md:p-8"
        >
          <p className="flex items-center justify-center gap-2 text-center font-display text-xl font-extrabold text-ink">
            <motion.span
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              💡
            </motion.span>
            {t('tipos.duelo.einsteinTitle')}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-center text-[0.95rem] font-semibold leading-relaxed text-ink-soft">
            {t('tipos.duelo.einsteinText')}
          </p>
        </motion.div>

        {/* el matiz honesto */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 220, damping: 18 }}
          className="mx-auto mt-6 max-w-3xl rounded-blob-3 border-[3px] border-dashed border-ink bg-white/60 px-6 py-5"
        >
          <p className="flex items-center justify-center gap-2 text-center font-display text-base font-extrabold text-ink">
            <CircleHelp className="h-5 w-5 text-lilac" strokeWidth={2.75} />
            {t('tipos.duelo.matizTitle')}
          </p>
          <p className="mx-auto mt-2 max-w-2xl text-center text-sm font-semibold leading-relaxed text-ink-soft">
            {t('tipos.duelo.matizText')}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
