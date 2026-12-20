import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import {
  ArrowDownRight,
  ArrowUpRight,
  Camera,
  Github,
  Linkedin,
  Mail,
  RotateCcw,
  Terminal,
  User,
} from 'lucide-react';
import { portfolioData, SocialLinkItem } from '../data/portfolioData';
import { HeroCanvas } from './HeroCanvas';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onSelectSocialLink: (link: SocialLinkItem) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectSocialLink }) => {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || !headlineRef.current) return;
    const words = headlineRef.current.querySelectorAll('.hero-word');
    gsap.fromTo(
      words,
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.15,
      }
    );
  }, [prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (customPhotoUrl) {
        URL.revokeObjectURL(customPhotoUrl);
      }
    };
  }, [customPhotoUrl]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customPhotoUrl) {
      URL.revokeObjectURL(customPhotoUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    setCustomPhotoUrl(objectUrl);
    setImageError(false);
  };

  const resetPhoto = () => {
    if (customPhotoUrl) {
      URL.revokeObjectURL(customPhotoUrl);
    }
    setCustomPhotoUrl(null);
    setImageError(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const headlineWords = portfolioData.personal.heroHeadline.split(' ');
  const activePortraitSrc = customPhotoUrl || portfolioData.personal.profileImage;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderSocialIcon = (id: SocialLinkItem['id']) => {
    switch (id) {
      case 'github':
        return <Github className="h-4 w-4" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4" />;
      case 'email':
        return <Mail className="h-4 w-4" />;
      default:
        return <ArrowUpRight className="h-4 w-4" />;
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#070709] pt-24 pb-16 lg:pt-28 lg:pb-24"
    >
      {/* Subtle architectural background grid + warm ambient lighting */}
      <div className="bg-arch-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-amber-500/10 blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-yellow-600/8 blur-[150px]"
        aria-hidden="true"
      />

      <HeroCanvas />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-zinc-400 sm:text-sm"
            >
              <span className="font-semibold text-amber-400">{portfolioData.personal.name}</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>{portfolioData.personal.degree}</span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span>
                {portfolioData.personal.university}, {portfolioData.personal.location}
              </span>
            </motion.div>

            <h1
              ref={headlineRef}
              className="font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
            >
              {headlineWords.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  className="mr-[0.26em] inline-block overflow-hidden align-bottom"
                >
                  <span
                    className={`hero-word inline-block ${
                      word.startsWith('Experiences') || word.startsWith('Matter.')
                        ? 'bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500 bg-clip-text text-transparent'
                        : ''
                    }`}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-mono-tabular text-sm font-medium text-amber-300/90 sm:text-base"
            >
              {portfolioData.personal.subtitle}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400"
            >
              {portfolioData.personal.heroIntro}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('projects');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_10px_32px_-8px_rgba(245,158,11,0.45)] transition-all duration-150 hover:brightness-105 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('contact');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-colors duration-150 hover:border-amber-400/50 hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <span>Let&apos;s Talk</span>
              </MagneticButton>
            </motion.div>

            {/* Editable Social Links */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="mt-9 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6"
            >
              <span className="mr-2 text-xs font-medium text-zinc-500">Connect</span>
              {portfolioData.socialLinks.map((social) =>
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
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-amber-400/45 hover:bg-white/[0.07] hover:text-white whitespace-nowrap shrink-0"
                  >
                    {renderSocialIcon(social.id)}
                    <span>{social.label}</span>
                  </a>
                ) : (
                  <button
                    key={social.id}
                    type="button"
                    onClick={() => onSelectSocialLink(social)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-amber-400/45 hover:bg-white/[0.07] hover:text-white whitespace-nowrap shrink-0"
                  >
                    {renderSocialIcon(social.id)}
                    <span>{social.label}</span>
                  </button>
                )
              )}
            </motion.div>
          </div>

          {/* Right Dedicated Profile Picture Container + Tech Signature */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-5"
          >
            <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#101015] p-4 shadow-2xl sm:p-5">
              {/* Portrait Picture Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0E] sm:aspect-[4/5] lg:h-full lg:min-h-[380px]">
                {!imageError ? (
                  <img
                    src={activePortraitSrc}
                    alt="Abdullah Khan — Full Stack Web Developer"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-amber-950/35 via-[#101015] to-zinc-900 p-6 text-center">
                    <User className="mb-3 h-12 w-12 text-amber-400" />
                    <p className="font-display text-sm font-medium text-zinc-200">
                      Profile Picture Container
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      Replace in src/data/portfolioData.ts
                    </p>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101015] via-transparent to-black/20"
                  aria-hidden="true"
                />

                {/* Interactive Photo Upload / Preview Controls */}
                <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                    aria-label="Preview your own profile picture"
                  />
                  {customPhotoUrl && (
                    <button
                      type="button"
                      onClick={resetPhoto}
                      title="Restore dummy portrait"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-black/70 px-3 text-xs font-medium text-zinc-200 backdrop-blur-md transition-colors hover:bg-black/90"
                    >
                      <RotateCcw className="h-3.5 w-3.5 text-amber-400" />
                      <span>Reset</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-amber-400/40 bg-black/70 px-3 text-xs font-medium text-amber-200 backdrop-blur-md transition-colors hover:border-amber-400 hover:bg-black/90"
                  >
                    <Camera className="h-3.5 w-3.5 text-amber-400" />
                    <span>{customPhotoUrl ? 'Change Photo' : 'Preview Your Photo'}</span>
                  </button>
                </div>

                {/* Bottom Caption inside Portrait Frame */}
                <div className="absolute right-4 bottom-4 left-4 z-10 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-display text-lg font-semibold text-white">
                      {portfolioData.personal.name}
                    </p>
                    <p className="text-xs text-zinc-300">
                      {customPhotoUrl
                        ? 'Custom Preview Active'
                        : 'Full Stack Web Developer'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Compact Code Signature Strip Below Portrait */}
              <div className="mt-4 rounded-xl border border-white/10 bg-[#09090D] p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-medium text-zinc-200">
                    <Terminal className="h-3.5 w-3.5 text-amber-400" />
                    <span>developerProfile.ts</span>
                  </span>
                  <span className="font-mono-tabular text-[11px] text-amber-300/80">
                    MERN · AI / ML
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
