export type ProjectType = 'agent' | 'callbot' | 'app';
export type Sector = 'edition_logicielle' | 'investissement_public' | 'nutraceutique' | 'tourisme' | 'distribution' | 'produit_interne';

export interface GenialProject {
  id: string;
  titleKey: string;
  title: string;
  descriptionKey: string;
  description: string;
  sector: Sector;
  sectorLabelKey: string;
  type: ProjectType;
  tech: string[];
  resultKey?: string;
  result?: string;
}

export const genialProjects: GenialProject[] = [
  {
    id: 'agent-commercial-saas',
    titleKey: 'genialProjects.agentCommercial.title',
    title: 'Agent commercial IA pour éditeur SaaS B2B',
    descriptionKey: 'genialProjects.agentCommercial.description',
    description: "Conception et déploiement d'un agent conversationnel connecté au CRM Salesforce pour assister les commerciaux dans la qualification de leads et la génération de propositions.",
    sector: 'edition_logicielle',
    sectorLabelKey: 'genialProjects.sectors.edition_logicielle',
    type: 'agent',
    tech: ['RAG', 'LangChain', 'Salesforce', 'Next.js'],
    resultKey: 'genialProjects.agentCommercial.result',
    result: 'Déployé en production en 6 semaines',
  },
  {
    id: 'moteur-recherche-investissement',
    titleKey: 'genialProjects.moteurRecherche.title',
    title: "Moteur de recherche IA pour investissement public",
    descriptionKey: 'genialProjects.moteurRecherche.description',
    description: "Chatbot et moteur de réponse intelligent sur base documentaire deeptech, permettant aux analystes d'explorer et synthétiser des dossiers d'investissement complexes.",
    sector: 'investissement_public',
    sectorLabelKey: 'genialProjects.sectors.investissement_public',
    type: 'agent',
    tech: ['RAG', 'LangChain', 'Python', 'Vector Search'],
    resultKey: 'genialProjects.moteurRecherche.result',
    result: 'Réduction de 70% du temps de recherche documentaire',
  },
  {
    id: 'assistant-scientifique-nutra',
    titleKey: 'genialProjects.assistantScientifique.title',
    title: 'Assistant scientifique pour nutraceutique',
    descriptionKey: 'genialProjects.assistantScientifique.description',
    description: "Agent CTS de génération automatique de fiches techniques à partir de corpus scientifique, accélérant le processus de mise sur le marché de compléments alimentaires.",
    sector: 'nutraceutique',
    sectorLabelKey: 'genialProjects.sectors.nutraceutique',
    type: 'agent',
    tech: ['RAG', 'LangChain', 'Python', 'OpenAI'],
    resultKey: 'genialProjects.assistantScientifique.result',
    result: 'Génération de fiches techniques en quelques minutes vs plusieurs heures',
  },
  {
    id: 'trip-planner-ia',
    titleKey: 'genialProjects.tripPlanner.title',
    title: 'Trip planner IA pour voyagiste',
    descriptionKey: 'genialProjects.tripPlanner.description',
    description: "Agent conversationnel B2C connecté au catalogue produit avec SERP intégrée, assistant les voyageurs dans la planification personnalisée de séjours.",
    sector: 'tourisme',
    sectorLabelKey: 'genialProjects.sectors.tourisme',
    type: 'agent',
    tech: ['Multi-agents', 'RAG', 'Next.js', 'Vercel AI SDK'],
    resultKey: 'genialProjects.tripPlanner.result',
    result: 'Expérience de recherche personnalisée en temps réel',
  },
  {
    id: 'agent-support-it-hotel',
    titleKey: 'genialProjects.agentSupportIT.title',
    title: "Agent support IT pour réseau hôtelier",
    descriptionKey: 'genialProjects.agentSupportIT.description',
    description: "Chatbot de ticketing et résolution autonome connecté aux outils internes, réduisant la charge du support informatique pour un réseau de plusieurs dizaines d'hôtels.",
    sector: 'tourisme',
    sectorLabelKey: 'genialProjects.sectors.tourisme',
    type: 'agent',
    tech: ['LangChain', 'n8n', 'PostgreSQL', 'TypeScript'],
    resultKey: 'genialProjects.agentSupportIT.result',
    result: 'Résolution autonome de 40% des tickets niveau 1',
  },
  {
    id: 'callbot-grande-distribution',
    titleKey: 'genialProjects.callbotDistribution.title',
    title: 'Callbot service client pour grande distribution',
    descriptionKey: 'genialProjects.callbotDistribution.description',
    description: "Arbre décisionnel vocal intégré à l'infrastructure téléphonique existante, gérant les demandes courantes des clients en autonomie complète.",
    sector: 'distribution',
    sectorLabelKey: 'genialProjects.sectors.distribution',
    type: 'callbot',
    tech: ['LiveKit', 'Elevenlabs', 'OpenAI', 'Deepgram'],
    resultKey: 'genialProjects.callbotDistribution.result',
    result: "Prise en charge automatique de 60% des appels entrants",
  },
  {
    id: 'photobank-ia-traduction',
    titleKey: 'genialProjects.photobank.title',
    title: "Photobank IA et agent traduction",
    descriptionKey: 'genialProjects.photobank.description',
    description: "Refonte d'une banque d'images avec tagging IA automatique et agent de traduction multilingue, optimisant la gestion d'assets pour un acteur du tourisme international.",
    sector: 'tourisme',
    sectorLabelKey: 'genialProjects.sectors.tourisme',
    type: 'app',
    tech: ['OpenAI Vision', 'Next.js', 'Supabase', 'Multi-agents'],
    resultKey: 'genialProjects.photobank.result',
    result: 'Tagging automatique et traduction en 5 langues',
  },
  {
    id: 'plateforme-onboarding-ia',
    titleKey: 'genialProjects.onboarding.title',
    title: "Plateforme d'onboarding IA",
    descriptionKey: 'genialProjects.onboarding.description',
    description: "Feature produit interne : parcours de première connexion personnalisé pour la Factory Genial, guidant les nouveaux utilisateurs à travers les fonctionnalités de la plateforme.",
    sector: 'produit_interne',
    sectorLabelKey: 'genialProjects.sectors.produit_interne',
    type: 'app',
    tech: ['React', 'TypeScript', 'Framer Motion', 'Supabase'],
    resultKey: 'genialProjects.onboarding.result',
    result: 'Réduction de 50% du temps de prise en main',
  },
];

export const projectTypeLabels: Record<ProjectType, { key: string; label: string; icon: string }> = {
  agent: { key: 'genialProjects.types.agent', label: 'Agent', icon: '🤖' },
  callbot: { key: 'genialProjects.types.callbot', label: 'Callbot', icon: '📞' },
  app: { key: 'genialProjects.types.app', label: 'App IA', icon: '⚡' },
};

export const sectorLabels: Record<Sector, { key: string; label: string }> = {
  edition_logicielle: { key: 'genialProjects.sectors.edition_logicielle', label: 'Édition logicielle' },
  investissement_public: { key: 'genialProjects.sectors.investissement_public', label: 'Investissement public' },
  nutraceutique: { key: 'genialProjects.sectors.nutraceutique', label: 'Nutraceutique' },
  tourisme: { key: 'genialProjects.sectors.tourisme', label: 'Tourisme' },
  distribution: { key: 'genialProjects.sectors.distribution', label: 'Distribution' },
  produit_interne: { key: 'genialProjects.sectors.produit_interne', label: 'Produit interne' },
};
