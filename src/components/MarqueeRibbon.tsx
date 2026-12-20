import React from 'react';

const RIBBON_ITEMS = [
  'Full-Stack Web Engineering',
  'React.js & Modern UI',
  'Node.js & Express.js',
  'MongoDB Architecture',
  'Artificial Intelligence',
  'Machine Learning',
  'BS Computer Science',
];

export const MarqueeRibbon: React.FC = () => {
  return (
    <div
      className="relative overflow-hidden border-y border-white/10 bg-[#0A0A0E] py-4 select-none"
      aria-hidden="true"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {[...RIBBON_ITEMS, ...RIBBON_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-display text-xs font-medium tracking-widest text-zinc-400 uppercase sm:text-sm">
              {item}
            </span>
            <span className="text-amber-400/75">·</span>
          </div>
        ))}
      </div>
    </div>
  );
};
