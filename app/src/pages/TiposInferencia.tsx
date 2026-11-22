import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import TiposHero from '@/sections/tipos/TiposHero';
import DeductivaSection from '@/sections/tipos/DeductivaSection';
import InductivaSection from '@/sections/tipos/InductivaSection';
import AbductivaSection from '@/sections/tipos/AbductivaSection';
import DueloSection from '@/sections/tipos/DueloSection';
import EnergiaSection from '@/sections/tipos/EnergiaSection';
import JuegoTipos from '@/sections/tipos/JuegoTipos';
import TiposBridge from '@/sections/tipos/TiposBridge';
import { useLanguage } from '@/i18n/useLanguage';

/**
 * Segunda temporada: los 3 tipos de inferencia (deductiva, inductiva,
 * abductiva), qué domina la IA y cuál sigue siendo, según algunos
 * investigadores, la frontera humana. Idioma por LanguageContext estándar
 * (selector ES | EN de la Navbar), nada de ?lang=.
 */
export default function TiposInferencia() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = t('tipos.meta.title');
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t('tipos.meta.description'));
  }, [t]);

  return (
    <MotionConfig reducedMotion="user">
      <TiposHero />
      <DeductivaSection />
      <InductivaSection />
      <AbductivaSection />
      <DueloSection />
      <EnergiaSection />
      <JuegoTipos />
      <TiposBridge />
    </MotionConfig>
  );
}
