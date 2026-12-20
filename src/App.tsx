/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbon } from './components/MarqueeRibbon';
import { Navbar, SectionId } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollProgress } from './components/ScrollProgress';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { SocialLinkModal } from './components/SocialLinkModal';
import { SocialLinkItem } from './data/portfolioData';

const SECTION_IDS: SectionId[] = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'services',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [prefilledSubject, setPrefilledSubject] = useState('');
  const [selectedSocialLink, setSelectedSocialLink] = useState<SocialLinkItem | null>(null);
  const [, setLoaderDone] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-38% 0px -48% 0px',
          threshold: 0.01,
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleSelectService = (serviceTitle: string) => {
    setPrefilledSubject(`Service Inquiry: ${serviceTitle}`);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleGoToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-[#F5F5F4]">
      <Preloader onComplete={handleLoaderComplete} />
      <ScrollProgress />
      <CustomCursor />
      <Navbar activeSection={activeSection} />

      <main>
        <HeroSection onSelectSocialLink={setSelectedSocialLink} />
        <MarqueeRibbon />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ServicesSection onSelectService={handleSelectService} />
        <ContactSection
          prefilledSubject={prefilledSubject}
          onSelectSocialLink={setSelectedSocialLink}
        />
      </main>

      <Footer onSelectSocialLink={setSelectedSocialLink} />

      <SocialLinkModal
        link={selectedSocialLink}
        onClose={() => setSelectedSocialLink(null)}
        onGoToContact={handleGoToContact}
      />
    </div>
  );
}
