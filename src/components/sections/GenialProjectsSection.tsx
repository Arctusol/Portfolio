import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import GenialProjectCard from '../GenialProjectCard';
import { genialProjects, projectTypeLabels, type ProjectType } from '@/data/genial-projects';
import SectionLayout from '../common/SectionLayout';

type FilterType = 'all' | ProjectType;

const GenialProjectsSection = () => {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filters: { key: FilterType; label: string; icon?: string }[] = [
    { key: 'all', label: t('genialProjects.filters.all') },
    { key: 'agent', label: t('genialProjects.filters.agent'), icon: '🤖' },
    { key: 'callbot', label: t('genialProjects.filters.callbot'), icon: '📞' },
    { key: 'app', label: t('genialProjects.filters.app'), icon: '⚡' },
  ];

  const filteredProjects = activeFilter === 'all'
    ? genialProjects
    : genialProjects.filter((p) => p.type === activeFilter);

  return (
    <SectionLayout
      id="projects"
      title={t('genialProjects.title')}
      description={t('genialProjects.description')}
      className="max-w-[1920px]"
    >
      {/* Filter buttons */}
      <div className="flex justify-center gap-3 mb-10 flex-wrap px-4">
        {filters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => setActiveFilter(filter.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
              activeFilter === filter.key
                ? 'bg-neon text-background border-neon'
                : 'bg-transparent text-foreground border-input-border hover:border-neon/50'
            }`}
          >
            {filter.icon && <span className="mr-1.5">{filter.icon}</span>}
            {filter.label}
          </button>
        ))}
      </div>

      {/* Project grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 lg:px-8 xl:px-12">
        {filteredProjects.map((project) => (
          <GenialProjectCard
            key={project.id}
            project={project}
            typeLabel={projectTypeLabels[project.type]}
          />
        ))}
      </div>
    </SectionLayout>
  );
};

export default GenialProjectsSection;
