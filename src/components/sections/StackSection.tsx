import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { stackCategories } from '@/data/stack-data';
import SectionLayout from '../common/SectionLayout';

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

const StackSection = () => {
  const { t } = useTranslation();

  return (
    <SectionLayout
      id="stack"
      title={t('stack.title')}
      description={t('stack.description')}
      className="max-w-[1920px]"
      backgroundClass="bg-background-alt"
    >
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 px-4 lg:px-8 xl:px-12 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {stackCategories.map((category) => (
          <motion.div key={category.id} variants={itemVariants}>
            <Card className="p-6 md:p-8 border border-input-border bg-input-bg hover:border-neon/50 transition-all duration-300 h-full">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl" role="img" aria-hidden="true">
                  {category.icon}
                </span>
                <h3 className="text-lg md:text-xl font-semibold text-foreground">
                  {t(category.titleKey)}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <Badge
                    key={item}
                    variant="outline"
                    className="border-neon/30 bg-transparent text-foreground hover:bg-neon/10 hover:border-neon/60 transition-all px-3 py-1 text-sm cursor-default"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </SectionLayout>
  );
};

export default StackSection;
