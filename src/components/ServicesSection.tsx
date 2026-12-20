import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Code2, Layers, Layout, Server, Smartphone } from 'lucide-react';
import { portfolioData, ServiceItem } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const prefersReducedMotion = useReducedMotion();

  const renderIcon = (name: ServiceItem['iconName']) => {
    const className =
      'h-5 w-5 text-amber-400 transition-transform duration-200 group-hover:scale-110';
    switch (name) {
      case 'layout':
        return <Layout className={className} />;
      case 'layers':
        return <Layers className={className} />;
      case 'smartphone':
        return <Smartphone className={className} />;
      case 'code':
        return <Code2 className={className} />;
      case 'server':
        return <Server className={className} />;
    }
  };

  return (
    <section id="services" className="relative overflow-hidden bg-[#070709] py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -56 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-widest text-amber-400 uppercase">
            Services
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            How I Can Help Build Your Product
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Focused web development capabilities spanning responsive frontend craftsmanship,
            React interfaces, and structured Node.js backend APIs.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: idx % 2 === 0 ? -64 : 64 }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.62,
                delay: idx * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101015] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-[#14141B] ${
                idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    {renderIcon(service.iconName)}
                  </div>
                  <span className="font-mono-tabular text-xs font-medium text-zinc-500">
                    {service.number}.
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold text-white">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {service.description}
                </p>

                <p className="mt-5 font-mono-tabular text-xs text-zinc-400">
                  {service.deliverables.join(' · ')}
                </p>
              </div>

              <div className="mt-7 border-t border-white/[0.07] pt-5">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold text-amber-400 transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400"
                >
                  <span>Inquire About Service</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
