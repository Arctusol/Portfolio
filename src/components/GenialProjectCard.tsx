import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from 'react-i18next';
import type { GenialProject, projectTypeLabels as typeLabelsType } from '@/data/genial-projects';

interface GenialProjectCardProps {
  project: GenialProject;
  typeLabel: (typeof typeLabelsType)[keyof typeof typeLabelsType];
}

const GenialProjectCard = ({ project, typeLabel }: GenialProjectCardProps) => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Card className="group p-6 md:p-8 border border-input-border bg-input-bg hover:border-neon hover:shadow-neon/10 hover:scale-[1.01] transition-all duration-300 h-full flex flex-col">
        {/* Header: sector badge + type icon */}
        <div className="flex items-center justify-between mb-4">
          <Badge
            variant="outline"
            className="border-neon/40 text-neon text-xs uppercase tracking-wider"
          >
            {t(project.sectorLabelKey)}
          </Badge>
          <span className="text-lg" role="img" aria-label={typeLabel.label}>
            {typeLabel.icon}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg md:text-xl font-semibold text-foreground group-hover:text-neon transition-colors mb-3">
          {t(project.titleKey)}
        </h3>

        {/* Description */}
        <p className="text-sm md:text-base text-muted mb-5 flex-1">
          {t(project.descriptionKey)}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="bg-background-alt hover:bg-background-alt2 text-foreground transition-colors px-2.5 py-0.5 text-xs"
            >
              {tech}
            </Badge>
          ))}
        </div>

        {/* Result */}
        {project.result && (
          <div className="pt-4 border-t border-input-border">
            <p className="text-sm text-neon font-medium">
              {t(project.resultKey!)}
            </p>
          </div>
        )}
      </Card>
    </motion.div>
  );
};

export default GenialProjectCard;
