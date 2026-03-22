import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bot, Phone, Zap, Target } from 'lucide-react';
import SectionLayout from '../common/SectionLayout';

const serviceCards = [
  { icon: Bot, key: 'agents' },
  { icon: Phone, key: 'callbots' },
  { icon: Zap, key: 'apps' },
  { icon: Target, key: 'cadrage' },
];

const sectors = [
  'about.sectors.tourisme',
  'about.sectors.edition_logicielle',
  'about.sectors.nutraceutique',
  'about.sectors.distribution',
  'about.sectors.investissement_public',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const AboutSection = () => {
  const { t } = useTranslation();

  return (
    <SectionLayout
      id="about"
      title={t('about.title')}
      className="max-w-[1920px]"
      backgroundClass="bg-background-alt"
    >
      <div className="max-w-5xl mx-auto px-4 lg:px-8">
        {/* Narrative paragraph */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-lg md:text-xl text-muted leading-relaxed max-w-3xl mx-auto">
            {t('about.narrative')}
          </p>
        </motion.div>

        {/* Service cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {serviceCards.map(({ icon: Icon, key }) => (
            <motion.div key={key} variants={itemVariants}>
              <Card className="p-6 border border-input-border bg-input-bg hover:border-neon hover:shadow-neon/10 transition-all duration-300 text-center h-full">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-lg bg-background">
                    <Icon className="h-6 w-6 text-neon" />
                  </div>
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">
                  {t(`about.services.${key}.title`)}
                </h3>
                <p className="text-sm text-muted">
                  {t(`about.services.${key}.description`)}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Sectors */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">
            {t('about.sectors_title')}
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {sectors.map((sectorKey) => (
              <Badge
                key={sectorKey}
                variant="outline"
                className="border-neon/40 text-foreground px-4 py-1.5 text-sm"
              >
                {t(sectorKey)}
              </Badge>
            ))}
          </div>
        </motion.div>

        {/* GENIAL mention */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="text-sm text-muted">
            {t('about.genial_mention')}{' '}
            <a
              href="https://wearegenial.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon hover:underline"
            >
              GENIAL
            </a>
            {' '}{t('about.genial_suffix')}
          </p>
        </motion.div>
      </div>
    </SectionLayout>
  );
};

export default AboutSection;
