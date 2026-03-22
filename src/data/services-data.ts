import { Bot, Code, Cloud, Phone, FileSearch, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export interface Service {
  titleKey: string;
  icon: any;
  descriptionKey: string;
  featuresKeys: string[];
  technologies: string[];
}

const servicesList: Service[] = [
    {
    titleKey: "services.list.agents.title",
    icon: Bot,
    descriptionKey: "services.list.agents.description",
    featuresKeys: [
        "services.list.agents.features.conversational",
        "services.list.agents.features.multiagent",
        "services.list.agents.features.orchestration",
        "services.list.agents.features.connectors"
    ],
    technologies: ["LangChain", "n8n", "MCP", "OpenAI", "Anthropic", "Mistral", "Vercel AI SDK"]
    },

  {
    titleKey: "services.list.custom_apps.title",
    icon: Code,
    descriptionKey: "services.list.custom_apps.description",
    featuresKeys: [
      "services.list.custom_apps.features.fullstack",
      "services.list.custom_apps.features.integration",
      "services.list.custom_apps.features.dashboards",
      "services.list.custom_apps.features.deployment"
    ],
    technologies: ["Next.js", "React", "TypeScript", "Python", "Supabase", "PostgreSQL", "Vercel"]
  },
  {
    titleKey: "services.list.callbots.title",
    icon: Phone,
    descriptionKey: "services.list.callbots.description",
    featuresKeys: [
      "services.list.callbots.features.voice",
      "services.list.callbots.features.recognition",
      "services.list.callbots.features.integration",
      "services.list.callbots.features.analytics"
    ],
    technologies: ["LiveKit", "Elevenlabs", "Deepgram", "Twilio", "OpenAI"]
  },

  {
    titleKey: "services.list.rag.title",
    icon: FileSearch,
    descriptionKey: "services.list.rag.description",
    featuresKeys: [
      "services.list.rag.features.pipeline",
      "services.list.rag.features.vectorsearch",
      "services.list.rag.features.datastore",
      "services.list.rag.features.evaluation"
    ],
    technologies: ["Qdrant", "ChromaDB", "Supabase", "LangChain", "LangSmith", "Python"]
  },
  {
    titleKey: "services.list.consulting.title",
    icon: Users,
    descriptionKey: "services.list.consulting.description",
    featuresKeys: [
      "services.list.consulting.features.usecase",
      "services.list.consulting.features.training",
      "services.list.consulting.features.adoption",
      "services.list.consulting.features.audit"
    ],
    technologies: ["Cadrage IA", "Formation", "Conduite du changement", "Gestion de projet"]
  },
  {
    titleKey: "services.list.cloud.title",
    icon: Cloud,
    descriptionKey: "services.list.cloud.description",
    featuresKeys: [
      "services.list.cloud.features.aws",
      "services.list.cloud.features.docker",
      "services.list.cloud.features.cicd",
      "services.list.cloud.features.monitoring"
    ],
    technologies: ["AWS", "Docker", "Vercel", "LangSmith", "GitHub Actions"]
  },
];

export const useServices = () => {
  const { t } = useTranslation();

  const getTranslatedServices = () => {
    return servicesList.map(service => ({
      ...service,
      title: t(service.titleKey),
      description: t(service.descriptionKey),
      features: service.featuresKeys.map(key => t(key))
    }));
  };

  return {
    services: getTranslatedServices()
  };
};

export default servicesList;