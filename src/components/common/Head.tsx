import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../../contexts/LanguageContext';
import { SUPPORTED_LANGUAGES, Language } from '../../types/language';
import { useLocation } from 'react-router-dom';

interface HeadProps {
  title?: string;
  description?: string;
}

const Head: React.FC<HeadProps> = ({
  title = 'Antonin Bourdelle — AI Operation Specialist | Agents IA, RAG, LLM',
  description = 'Je conçois et déploie des agents IA de bout en bout pour des ETI et PME. Stack : LangChain, n8n, MCP, Next.js, Python. Basé à Bordeaux.',
}) => {
  const { language } = useLanguage();
  const location = useLocation();
  const currentUrl = window.location.origin + location.pathname;

  const schemaPersonJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Antonin Bourdelle',
    jobTitle: 'AI Operation Specialist',
    worksFor: {
      '@type': 'Organization',
      name: 'GENIAL',
      description: 'Generative IA Lab',
    },
    url: currentUrl,
    sameAs: [
      'https://www.linkedin.com/in/antonin-bourdelle/',
      'https://github.com/Arctusol',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bordeaux',
      addressCountry: 'FR',
    },
    knowsAbout: [
      'AI Agents', 'RAG', 'LLM', 'LangChain', 'n8n', 'MCP',
      'Multi-agents', 'Python', 'Next.js', 'TypeScript',
    ],
  };

  const schemaWebSiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Antonin Bourdelle — AI Operation Specialist',
    url: currentUrl,
    description,
    inLanguage: ['fr', 'en'],
  };

  return (
    <Helmet>
      <html lang={language} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content="AI Operation Specialist, AI Agent Builder, développeur agents IA, RAG developer, LLM developer Bordeaux, LangChain developer, n8n automation, MCP Model Context Protocol, Full-Stack AI Engineer, agents conversationnels, callbot IA, orchestration multi-agents" />
      <meta name="author" content="Antonin Bourdelle" />

      {/* Language alternates for SEO */}
      {SUPPORTED_LANGUAGES.map((lang: Language) => (
        <link
          key={lang}
          rel="alternate"
          hrefLang={lang}
          href={`${window.location.origin}${location.pathname}${location.search}`}
        />
      ))}
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content={language === 'fr' ? 'fr_FR' : 'en_US'} />
      <meta property="og:site_name" content="Antonin Bourdelle" />
      {SUPPORTED_LANGUAGES.filter(lang => lang !== language).map(lang => (
        <meta key={lang} property="og:locale:alternate" content={lang === 'fr' ? 'fr_FR' : 'en_US'} />
      ))}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(schemaPersonJsonLd)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(schemaWebSiteJsonLd)}
      </script>
    </Helmet>
  );
};

export default Head;
