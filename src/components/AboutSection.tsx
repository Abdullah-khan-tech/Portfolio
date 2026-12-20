import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BookOpen, Compass, Cpu, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const icons = [
    <GraduationCap key="deg" className="h-5 w-5 text-amber-400" />,
    <Compass key="stack" className="h-5 w-5 text-amber-300" />,
    <BookOpen key="proj" className="h-5 w-5 text-yellow-400" />,
    <Cpu key="ai" className="h-5 w-5 text-amber-400" />,
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-[#070709] py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative Column — slides in from left */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -72 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-widest text-amber-400 uppercase">
              About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
              {portfolioData.about.lead}
            </h2>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-zinc-400">
              {portfolioData.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-medium text-zinc-500">Primary Engineering Goal</p>
              <p className="mt-2 font-display text-lg font-medium text-zinc-100">
                {portfolioData.personal.primaryGoal}
              </p>
            </div>
          </motion.div>

          {/* Right Editable Highlights Grid — slides in from right */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {portfolioData.about.stats.map((stat, idx) => (
                <motion.div
                  key={stat.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 72 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.62,
                    delay: idx * 0.09,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative rounded-2xl border border-white/10 bg-[#101015] p-6 transition-colors duration-200 hover:border-amber-400/35 hover:bg-[#14141B]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono-tabular font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-zinc-200">{stat.label}</p>
                      <p className="mt-1 text-xs text-zinc-500">{stat.note}</p>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-transform duration-200 group-hover:scale-105">
                      {icons[idx % icons.length]}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
