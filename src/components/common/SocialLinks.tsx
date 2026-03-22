import { Github, Linkedin, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { Badge } from '@/components/ui/badge';

interface SocialLinksProps {
  variant?: 'header' | 'footer' | 'sidebar';
  showPreviews?: boolean;
}

const githubInfo = {
  username: 'Arctusol',
  profileUrl: 'https://github.com/Arctusol',
};

const linkedinInfo = {
  username: 'antonin-bourdelle',
  profileUrl: 'https://www.linkedin.com/in/antonin-bourdelle/',
};

const SocialLinks = ({ variant = 'header', showPreviews = true }: SocialLinksProps) => {
  const containerClasses = {
    header: 'flex items-center gap-4',
    footer: 'flex items-center gap-4',
    sidebar: 'flex flex-col gap-4',
  }[variant];

  return (
    <div className={containerClasses}>
      {/* GitHub */}
      <HoverCard openDelay={200}>
        <HoverCardTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full hover:bg-background-alt"
            asChild
          >
            <a
              href={githubInfo.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative"
            >
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </a>
          </Button>
        </HoverCardTrigger>
        {showPreviews && (
          <HoverCardContent
            align="end"
            className="w-80 bg-background/80 backdrop-blur-md border border-input-border shadow-xl"
          >
            <div className="flex justify-between space-x-4">
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-foreground">@{githubInfo.username}</h4>
                <p className="text-sm text-muted">
                  AI Operation Specialist | Python · React · LangChain · IA
                </p>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Python</Badge>
                  <Badge variant="outline">LangChain</Badge>
                  <Badge variant="outline">React</Badge>
                  <Badge variant="outline">n8n</Badge>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <Button
                variant="outline"
                size="sm"
                className="w-full hover:bg-background-alt transition-colors border-input-border text-foreground"
                asChild
              >
                <a
                  href={githubInfo.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center"
                >
                  Voir le profil
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </HoverCardContent>
        )}
      </HoverCard>

      {/* LinkedIn */}
      <HoverCard openDelay={200}>
        <HoverCardTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full hover:bg-background-alt"
            asChild
          >
            <a
              href={linkedinInfo.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative"
            >
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
          </Button>
        </HoverCardTrigger>
        {showPreviews && (
          <HoverCardContent
            align="end"
            className="w-80 bg-background/80 backdrop-blur-md border border-input-border shadow-xl"
          >
            <div className="flex justify-between space-x-4">
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-foreground">Antonin Bourdelle</h4>
                <p className="text-sm text-muted">
                  AI Operation Specialist | Agents IA · RAG · Multi-agents | GENIAL
                </p>
                <div className="flex flex-col gap-2">
                  <span className="text-sm text-foreground">
                    🤖 Conception & déploiement d'agents IA
                  </span>
                  <span className="text-sm text-foreground">
                    🛠️ RAG · LangChain · n8n · MCP
                  </span>
                  <span className="text-sm text-foreground">
                    📍 Bordeaux — GENIAL (Generative IA Lab)
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <Button
                variant="outline"
                size="sm"
                className="w-full hover:bg-background-alt transition-colors border-input-border text-foreground"
                asChild
              >
                <a
                  href={linkedinInfo.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center"
                >
                  Voir le profil
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </HoverCardContent>
        )}
      </HoverCard>
    </div>
  );
};

export default SocialLinks;