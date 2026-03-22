export interface StackCategory {
  id: string;
  titleKey: string;
  title: string;
  icon: string;
  items: string[];
}

export const stackCategories: StackCategory[] = [
  {
    id: 'ai-orchestration',
    titleKey: 'stack.categories.ai',
    title: 'IA & Orchestration',
    icon: '🤖',
    items: [
      'LLMs',
      'RAG',
      'Multi-agents',
      'n8n',
      'MCP',
      'LangChain',
      'LangSmith',
      'Vercel AI SDK',
      'OpenAI API',
      'Anthropic',
      'Mistral',
    ],
  },
  {
    id: 'development',
    titleKey: 'stack.categories.dev',
    title: 'Développement',
    icon: '💻',
    items: ['Python', 'Next.js', 'React', 'TypeScript', 'Node.js'],
  },
  {
    id: 'data-infrastructure',
    titleKey: 'stack.categories.data',
    title: 'Data & Infrastructure',
    icon: '🗄️',
    items: [
      'PostgreSQL',
      'MongoDB',
      'Supabase',
      'Qdrant',
      'ChromaDB',
      'Vector Search',
      'AWS',
      'Docker',
      'Vercel',
    ],
  },
  {
    id: 'llmops',
    titleKey: 'stack.categories.llmops',
    title: 'LLMOps & Observabilité',
    icon: '📊',
    items: [
      'LangSmith',
      'Tracing',
      'Feedback loops',
      'LLM-as-a-Judge',
      'Évaluation continue',
    ],
  },
];
