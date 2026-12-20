import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ExternalLink, X } from 'lucide-react';
import { SocialLinkItem } from '../data/portfolioData';

interface SocialLinkModalProps {
  link: SocialLinkItem | null;
  onClose: () => void;
  onGoToContact: () => void;
}

export const SocialLinkModal: React.FC<SocialLinkModalProps> = ({
  link,
  onClose,
  onGoToContact,
}) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {link && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="social-modal-title"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#101015] p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400 transition-colors hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-xs font-semibold tracking-wider text-amber-400 uppercase">
              Editable Profile Link
            </p>
            <h3 id="social-modal-title" className="mt-2 font-display text-xl font-bold text-white">
              {link.label} Profile Not Linked Yet
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              To avoid placeholder or fabricated URLs, this link remains unconfigured until you add
              your real {link.label} address inside{' '}
              <code className="font-mono text-xs text-amber-300">src/data/portfolioData.ts</code>.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToContact();
                }}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-300"
              >
                <span>Use Contact Form</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:bg-white/10"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
