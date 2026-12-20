import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, BookOpen, Code2, GraduationCap } from 'lucide-react';
import { portfolioData, TimelineItem } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const EducationSection: React.FC = () => {
  const lineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !lineRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const getIcon = (type: TimelineItem['type']) => {
    switch (type) {
      case 'Education':
        return <GraduationCap className="h-4 w-4 text-amber-400" />;
      case 'Learning Journey':
        return <BookOpen className="h-4 w-4 text-amber-300" />;
      case 'Practical Projects':
        return <Code2 className="h-4 w-4 text-yellow-400" />;
      case 'Certifications':
        return <Award className="h-4 w-4 text-amber-400" />;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="education"
      className="relative overflow-hidden border-t border-white/10 bg-[#0A0A0E] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -56 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-widest text-amber-400 uppercase">
            Education &amp; Growth
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Academic Foundation &amp; Engineering Journey
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Tracking my BS Computer Science studies at Bacha Khan University alongside hands-on
            full-stack development practice and editable certification milestones.
          </p>
        </motion.div>

        <div className="relative mt-14 pl-8 sm:pl-12">
          {/* Static track line */}
          <div
            className="absolute top-2 bottom-2 left-3 w-px bg-white/10 sm:left-4"
            aria-hidden="true"
          />
          {/* Animated scroll-drawn line */}
          <div
            ref={lineRef}
            className="absolute top-2 bottom-2 left-3 w-px origin-top bg-gradient-to-b from-amber-400 via-yellow-300 to-amber-500 sm:left-4"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {portfolioData.timeline.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: idx % 2 === 0 ? -64 : 64 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.62,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative rounded-2xl border border-white/10 bg-[#111116] p-6 transition-colors duration-200 hover:border-amber-400/35 sm:p-8"
              >
                {/* Timeline node marker */}
                <div
                  className="absolute top-8 -left-[29px] flex h-7 w-7 items-center justify-center rounded-full border border-amber-400/45 bg-[#111116] sm:-left-[45px] sm:h-8 sm:w-8"
                  aria-hidden="true"
                >
                  {getIcon(item.type)}
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
                  <span className="font-semibold text-amber-400">{item.type}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{item.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.institution}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {item.description}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-white/[0.07] pt-4 sm:grid-cols-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-xs text-zinc-300 sm:text-sm"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/80"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
