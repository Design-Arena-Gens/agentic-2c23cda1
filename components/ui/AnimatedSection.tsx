"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { forwardRef } from "react";

type AnimatedSectionProps = HTMLMotionProps<"section"> & {
  delay?: number;
};

const AnimatedSection = forwardRef<HTMLElement, AnimatedSectionProps>(
  ({ children, className, delay = 0, ...props }, ref) => (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-150px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  )
);

AnimatedSection.displayName = "AnimatedSection";

export default AnimatedSection;
