import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function PageTransition({ children, className = '' }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, className = '', style }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? false : 'hidden'}
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.06 },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '', style }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      variants={
        reduce
          ? undefined
          : {
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
              },
            }
      }
    >
      {children}
    </motion.div>
  );
}

export function FloatingAccent({ children, className = '', style, duration = 6, yOffset = 10 }) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      className={className}
      style={style}
      animate={{ y: [-yOffset / 2, yOffset / 2, -yOffset / 2] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedNumber({ value, decimals = 0, suffix = '' }) {
  const reduce = useReducedMotion();
  const target = Number(value);
  const [display, setDisplay] = useState(Number.isFinite(target) ? target : 0);

  useEffect(() => {
    if (!Number.isFinite(target) || reduce) return;

    let frameId;
    const duration = 650;
    const startVal = 0;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(startVal + (target - startVal) * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, reduce]);

  if (value === null || value === undefined || !Number.isFinite(target)) {
    return <span>—</span>;
  }

  const currentValue = reduce ? target : display;
  const formatted =
    decimals > 0 ? currentValue.toFixed(decimals) : Math.round(currentValue).toLocaleString();

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}
