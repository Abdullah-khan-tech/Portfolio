import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData, SocialLinkItem } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

interface FooterProps {
  onSelectSocialLink: (link: SocialLinkItem) => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export const Footer: React.FC<FooterProps> = ({ onSelectSocialLink }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderIcon = (id: SocialLinkItem['id']) => {
    switch (id) {
      case 'github':
        return <Github className="h-4 w-4" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4" />;
      case 'email':
        return <Mail className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#060608] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-lg font-semibold text-white">
              {portfolioData.personal.name}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              {portfolioData.personal.role} · {portfolioData.personal.university},{' '}
              {portfolioData.personal.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.id);
                }}
                className="text-xs font-medium text-zinc-400 transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <MagneticButton
            onClick={() => scrollTo('home')}
            ariaLabel="Back to top"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:border-amber-400/50 hover:text-amber-300"
          >
            <ArrowUp className="h-4 w-4" />
          </MagneticButton>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} {portfolioData.personal.name}. Crafted with React, Tailwind
            CSS, Motion, and GSAP.
          </p>

          <div className="flex items-center gap-3">
            {portfolioData.socialLinks
              .filter((s) => s.id === 'github' || s.id === 'linkedin' || s.id === 'email')
              .map((social) =>
                social.url ? (
                  <a
                    key={social.id}
                    href={
                      social.id === 'email' && !social.url.startsWith('mailto:')
                        ? `mailto:${social.url}`
                        : social.url
                    }
                    target={social.id === 'email' ? undefined : '_blank'}
                    rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-amber-400/40 hover:text-amber-300"
                  >
                    {renderIcon(social.id)}
                  </a>
                ) : (
                  <button
                    key={social.id}
                    type="button"
                    onClick={() => onSelectSocialLink(social)}
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-amber-400/40 hover:text-amber-300"
                  >
                    {renderIcon(social.id)}
                  </button>
                )
              )}
          </div>
        </div>
      </div>
    </footer>
  );
};
