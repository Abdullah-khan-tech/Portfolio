import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Braces,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Server,
  Terminal,
  Workflow,
} from 'lucide-react';
import { portfolioData, SkillItem } from '../data/portfolioData';

type SkillCategory = 'All' | 'Frontend' | 'Backend' | 'Database' | 'Other Technologies';

const CATEGORIES: SkillCategory[] = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'Other Technologies',
];

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const prefersReducedMotion = useReducedMotion();

  const filteredSkills =
    selectedCategory === 'All'
      ? portfolioData.skills
      : portfolioData.skills.filter((skill) => skill.category === selectedCategory);

  const getSkillIcon = (skill: SkillItem) => {
    switch (skill.name) {
      case 'HTML5':
      case 'CSS3':
        return <FileCode2 className="h-5 w-5 text-amber-400" />;
      case 'JavaScript':
      case 'React.js':
        return <Braces className="h-5 w-5 text-amber-300" />;
      case 'Tailwind CSS':
        return <Layers className="h-5 w-5 text-yellow-400" />;
      case 'Node.js':
      case 'Express.js':
        return <Server className="h-5 w-5 text-amber-400" />;
      case 'REST APIs':
        return <Globe className="h-5 w-5 text-amber-300" />;
      case 'MongoDB':
      case 'Mongoose':
        return <Database className="h-5 w-5 text-amber-400" />;
      case 'Git':
      case 'GitHub':
        return <GitBranch className="h-5 w-5 text-amber-300" />;
      case 'Python':
        return <Terminal className="h-5 w-5 text-amber-400" />;
      case 'Machine Learning Fundamentals':
        return <Cpu className="h-5 w-5 text-yellow-400" />;
      default:
        return <Workflow className="h-5 w-5 text-amber-400" />;
    }
  };

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-white/10 bg-[#0A0A0E] py-24 lg:py-32"
    >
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
              Technical Stack
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              Tools &amp; Technologies I Build With
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Organized across frontend interfaces, server architecture, document databases, and
              foundational AI workflows.
            </p>
          </motion.div>

          {/* Interactive Category Filter Tabs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 56 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#111116] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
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

        {/* Animated Skill Cards Grid — alternating left/right entrance */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              layout
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: idx % 2 === 0 ? -64 : 64, scale: 0.97 }
              }
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: Math.min(idx * 0.05, 0.35),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111116] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/40"
            >
              <div
                className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 rounded-full bg-amber-400/0 blur-2xl transition-colors duration-300 group-hover:bg-amber-400/10"
                aria-hidden="true"
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-transform duration-200 group-hover:scale-105 group-hover:border-amber-400/35">
                    {getSkillIcon(skill)}
                  </div>
                  <span className="text-xs font-medium text-zinc-500">{skill.category}</span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {skill.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{skill.focus}</p>
              </div>

              {/* Subtle non-numeric architectural depth indicator */}
              <div className="mt-6 border-t border-white/[0.06] pt-4">
                <div className="flex items-center justify-between text-[11px] text-zinc-500">
                  <span>Stack Focus</span>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {[1, 2, 3, 4].map((segment) => (
                      <span
                        key={segment}
                        className={`h-1.5 w-5 rounded-full transition-colors duration-200 ${
                          segment <= skill.depthLevel
                            ? 'bg-gradient-to-r from-amber-400 to-yellow-500'
                            : 'bg-white/10'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
