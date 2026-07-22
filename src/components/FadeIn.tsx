import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { easeOutSoft, fadeUp } from '../lib/motion';

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function FadeIn({ children, className, delay = 0 }: FadeInProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: fadeUp.hidden,
        visible: {
          ...fadeUp.visible,
          transition: { ...fadeUp.visible.transition, delay, ease: easeOutSoft },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
