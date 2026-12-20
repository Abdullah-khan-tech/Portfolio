import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [cursorVariant, setCursorVariant] = useState<'default' | 'pointer' | 'project'>('default');
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-150);
  const mouseY = useMotionValue(-150);

  // Primary trailing bubble (lags smoothly behind cursor)
  const bubbleX = useSpring(mouseX, { stiffness: 165, damping: 19, mass: 0.72 });
  const bubbleY = useSpring(mouseY, { stiffness: 165, damping: 19, mass: 0.72 });

  // Secondary soft outer aura (trails slightly further behind the bubble)
  const auraX = useSpring(mouseX, { stiffness: 95, damping: 20, mass: 1.05 });
  const auraY = useSpring(mouseY, { stiffness: 95, damping: 20, mass: 1.05 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setVisible(false);
        return;
      }

      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="project"]')) {
        setCursorVariant('project');
      } else if (
        target.closest('a, button, input, textarea, label, [data-cursor="pointer"]')
      ) {
        setCursorVariant('pointer');
      } else {
        setCursorVariant('default');
      }
    };

    const handleMouseLeave = () => setVisible(false);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [prefersReducedMotion, mouseX, mouseY]);

  if (prefersReducedMotion || !visible) return null;

  const bubbleSize =
    cursorVariant === 'project' ? 86 : cursorVariant === 'pointer' ? 66 : 46;

  return (
    <div className="pointer-events-none fixed inset-0 z-50" aria-hidden="true">
      {/* Outer soft trailing aura bubble */}
      <motion.div
        style={{
          x: auraX,
          y: auraY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: bubbleSize + 34,
          height: bubbleSize + 34,
          opacity: cursorVariant === 'default' ? 0.45 : 0.65,
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-0 left-0 rounded-full bg-amber-400/12 blur-lg"
      />

      {/* Main glass bubble trailing behind the cursor */}
      <motion.div
        style={{
          x: bubbleX,
          y: bubbleY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: bubbleSize,
          height: bubbleSize,
          borderColor:
            cursorVariant === 'project'
              ? 'rgba(251, 191, 36, 0.9)'
              : cursorVariant === 'pointer'
                ? 'rgba(245, 158, 11, 0.75)'
                : 'rgba(245, 158, 11, 0.42)',
          backgroundColor:
            cursorVariant === 'project'
              ? 'rgba(245, 158, 11, 0.18)'
              : cursorVariant === 'pointer'
                ? 'rgba(245, 158, 11, 0.12)'
                : 'rgba(245, 158, 11, 0.08)',
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border shadow-[0_0_24px_rgba(245,158,11,0.22)] backdrop-blur-[1.5px]"
      >
        {cursorVariant === 'project' && (
          <span className="text-[11px] font-semibold tracking-wider text-amber-200">View</span>
        )}
      </motion.div>

      {/* Crisp center lead dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: cursorVariant === 'project' ? 0 : cursorVariant === 'pointer' ? 0.75 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.9)]"
      />
    </div>
  );
};
