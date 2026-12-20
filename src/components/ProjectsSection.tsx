import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ExternalLink, FolderCode, Github, Layers, X } from 'lucide-react';
import { portfolioData, ProjectItem } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

type ProjectCategory = 'All' | 'Fee & POS' | 'MERN Stack' | 'AI & ML' | 'Personal Web';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Fee & POS',
  'MERN Stack',
  'AI & ML',
  'Personal Web',
];

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [linkNotice, setLinkNotice] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    activeFilter === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setLinkNotice(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const handleOpenProjectModal = (project: ProjectItem, notice?: string) => {
    setSelectedProject(project);
    setLinkNotice(notice || null);
  };

  const handleDemoClick = (e: React.MouseEvent, project: ProjectItem) => {
    e.stopPropagation();
    if (project.liveUrl) {
      window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
    } else {
      handleOpenProjectModal(
        project,
        'Live Demo URL is not configured yet. Add your verified deployment link in src/data/portfolioData.ts.'
      );
    }
  };

  const handleGithubClick = (e: React.MouseEvent, project: ProjectItem) => {
    e.stopPropagation();
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
    } else {
      handleOpenProjectModal(
        project,
        'GitHub Repository URL is not configured yet. Add your verified repository link in src/data/portfolioData.ts.'
      );
    }
  };

  return (
    <section id="projects" className="relative overflow-hidden bg-[#070709] py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -56 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-widest text-amber-400 uppercase">
              Featured Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Selected Engineering Showcases
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Editable project templates structured around real-world full-stack systems,
              institutional tools, and machine learning exploration.
            </p>
          </motion.div>

          {/* Interactive Filter Controls */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 56 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#101015] p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(category)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400 ${
                    active
                      ? 'bg-amber-400 text-zinc-950 shadow-sm'
                      : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Bento-Inspired Responsive Project Grid — alternating left/right entrance */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {filteredProjects.map((project, idx) => {
            const isBroken = brokenImages[project.id];
            const fromLeft = idx % 2 === 0;
            return (
              <motion.article
                key={project.id}
                layout
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: fromLeft ? -72 : 72 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.08, 0.28),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => handleOpenProjectModal(project)}
                className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101015] transition-colors duration-200 hover:border-amber-400/40 ${
                  project.featured && activeFilter === 'All'
                    ? 'md:col-span-2 lg:grid lg:grid-cols-12'
                    : ''
                }`}
              >
                {/* Thumbnail Frame */}
                <div
                  data-cursor="project"
                  className={`relative overflow-hidden bg-[#14141B] ${
                    project.featured && activeFilter === 'All'
                      ? 'aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:h-full'
                      : 'aspect-[4/3]'
                  }`}
                >
                  {!isBroken ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-amber-950/35 via-[#101015] to-zinc-900 p-8 text-center">
                      <Layers className="mb-3 h-10 w-10 text-amber-400" />
                      <p className="font-display text-base font-medium text-zinc-200">
                        {project.title}
                      </p>
                    </div>
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101015]/85 via-black/20 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Card Content */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                    project.featured && activeFilter === 'All' ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <span className="font-semibold text-amber-400">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-semibold text-white transition-colors group-hover:text-amber-300 sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>

                    <div className="mt-5 border-t border-white/[0.07] pt-4">
                      <p className="font-mono-tabular text-xs leading-relaxed text-zinc-300">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                    <MagneticButton
                      onClick={(e) => handleDemoClick(e, project)}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400"
                    >
                      <span>{project.liveUrl ? 'Live Demo' : 'View Details'}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </MagneticButton>

                    <MagneticButton
                      onClick={(e) => handleGithubClick(e, project)}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/40 hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub Repository</span>
                    </MagneticButton>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      {/* Fullscreen Lightbox / Project Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              setSelectedProject(null);
              setLinkNotice(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#101015] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedProject(null);
                  setLinkNotice(null);
                }}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-zinc-200 backdrop-blur-md transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-amber-400"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#14141B]">
                {!brokenImages[selectedProject.id] ? (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-950/40 to-zinc-900">
                    <FolderCode className="h-12 w-12 text-amber-400" />
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101015] via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className="font-semibold text-amber-400">{selectedProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.year}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {selectedProject.summary}
                </p>

                <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <p className="text-xs font-semibold text-zinc-300">Architecture &amp; Scope</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {selectedProject.architectureNote}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-medium text-zinc-500">Technologies Used</p>
                  <p className="mt-1.5 font-mono-tabular text-sm text-amber-300">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                </div>

                {linkNotice && (
                  <div
                    role="status"
                    className="mt-6 rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-3 text-xs leading-relaxed text-amber-200 sm:text-sm"
                  >
                    {linkNotice}
                  </div>
                )}

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-300"
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="text-xs text-zinc-400">
                      Live Demo: Editable in portfolioData.ts
                    </span>
                  )}

                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-zinc-100 transition-colors hover:bg-white/10"
                    >
                      <Github className="h-4 w-4" />
                      <span>Open Repository</span>
                    </a>
                  ) : (
                    <span className="text-xs text-zinc-500">
                      · Repository: Editable in portfolioData.ts
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
