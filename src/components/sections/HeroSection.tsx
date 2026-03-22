import { useMemo } from 'react';
import { motion } from 'framer-motion';
import useThreeAnimation from '@/hooks/useThreeAnimation';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/contexts/ThemeContext';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();

  const animationOptions = useMemo(() => ({
    color: theme === 'light' ? 0x8A2BE2 : 0x00ffb9,
    wireframe: true,
    rotationSpeed: 0.001
  }), [theme]);

  const canvasRef = useThreeAnimation(animationOptions);

  return (
    <section id="hero" className="relative h-screen flex items-center overflow-hidden">
      {/* Three.js background */}
      <div className="absolute inset-0 opacity-30">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 text-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {t('hero.title')}
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl lg:text-3xl text-neon font-semibold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {t('hero.role')}
          </motion.p>

          <motion.p
            className="text-lg md:text-xl text-muted mb-10 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {t('hero.tagline')}
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <a
              href="#projects"
              className="inline-block px-8 py-3 text-lg font-semibold rounded-lg bg-neon text-background hover:bg-neon-muted focus:ring-2 focus:ring-neon focus:ring-offset-2 focus:ring-offset-background transition-all"
            >
              {t('hero.cta.projects')}
            </a>
            <a
              href="#contact"
              className="inline-block px-8 py-3 text-lg font-semibold rounded-lg border-2 border-neon text-neon hover:bg-neon hover:text-background focus:ring-2 focus:ring-neon focus:ring-offset-2 focus:ring-offset-background transition-all"
            >
              {t('hero.cta.contact')}
            </a>
          </motion.div>

          <motion.p
            className="text-sm md:text-base text-muted/70 italic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {t('hero.quote')}
          </motion.p>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.5 },
          y: { delay: 1, duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
        }}
      >
        <a href="#about" aria-label={t('hero.scroll_down')}>
          <ChevronDown className="h-8 w-8 text-muted" />
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
