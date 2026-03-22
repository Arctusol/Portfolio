import { Cloud, Code, FileCode, Bot, Workflow, Eye } from 'lucide-react';
import { SkillWithUseCases } from '../types/skills';

export const skillsData: SkillWithUseCases[] = [
  {
    category: "IA & Agents",
    icon: Bot,
    name: "AI Solutions",
    useCases: [
      {
        description: "Intégrations LLM avancées",
        projectCount: 10,
        details: "OpenAI, Anthropic, Mistral, modèles personnalisés"
      },
      {
        description: "Agents IA & Multi-agents",
        projectCount: 8,
        details: "LangChain, n8n, MCP, orchestration de workflows"
      },
      {
        description: "RAG & Vector Search",
        projectCount: 7,
        details: "Qdrant, Supabase, ChromaDB, pipelines documentaires"
      }
    ]
  },
  {
    category: "Orchestration & Automatisation",
    icon: Workflow,
    name: "Orchestration",
    useCases: [
      {
        description: "Workflows multi-agents",
        projectCount: 6,
        details: "n8n, MCP (Model Context Protocol), connecteurs métier"
      },
      {
        description: "Connecteurs outils métier",
        projectCount: 8,
        details: "CRM, ERP, bases documentaires, APIs internes"
      },
      {
        description: "Solutions vocales & Callbots",
        projectCount: 3,
        details: "LiveKit, Elevenlabs, Deepgram, Twilio"
      }
    ]
  },
  {
    category: "Développement Frontend",
    icon: FileCode,
    name: "Frontend Stack",
    useCases: [
      {
        description: "Applications React & Next.js",
        projectCount: 8,
        details: "SPA, SSR, TailwindCSS, Vercel AI SDK"
      },
      {
        description: "Interfaces TypeScript",
        projectCount: 7,
        details: "Types stricts, composants réutilisables"
      },
      {
        description: "Déploiement Vercel",
        projectCount: 5,
        details: "CI/CD, optimisation des performances"
      }
    ]
  },
  {
    category: "Développement Backend",
    icon: Code,
    name: "Backend Stack",
    useCases: [
      {
        description: "APIs Python & FastAPI",
        projectCount: 6,
        details: "REST, WebSockets, microservices"
      },
      {
        description: "Node.js & TypeScript",
        projectCount: 5,
        details: "APIs, workers, intégrations"
      },
      {
        description: "Bases de données",
        projectCount: 8,
        details: "PostgreSQL, MongoDB, Supabase, Qdrant"
      }
    ]
  },
  {
    category: "LLMOps & Observabilité",
    icon: Eye,
    name: "LLMOps",
    useCases: [
      {
        description: "Monitoring & Tracing",
        projectCount: 5,
        details: "LangSmith, tracing, feedback loops"
      },
      {
        description: "Évaluation continue",
        projectCount: 4,
        details: "LLM-as-a-Judge, scoring des réponses"
      },
      {
        description: "Mise en production IA",
        projectCount: 6,
        details: "CI/CD, Docker, déploiement continu"
      }
    ]
  },
  {
    category: "Cloud & Infrastructure",
    icon: Cloud,
    name: "Cloud Services",
    useCases: [
      {
        description: "AWS & Cloud",
        projectCount: 5,
        details: "EC2, Lambda, S3, services managés"
      },
      {
        description: "Conteneurisation",
        projectCount: 4,
        details: "Docker, déploiement automatisé"
      },
      {
        description: "Vercel & Plateformes",
        projectCount: 5,
        details: "Edge functions, serverless, CDN"
      }
    ]
  }
];

export default skillsData;