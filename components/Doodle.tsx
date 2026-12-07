'use client';
import { motion, useReducedMotion } from 'framer-motion';

// Hand-drawn stroke that draws itself in once, when it scrolls into view.
export const Stroke = ({ d, delay = 0, width = 3 }: { d: string; delay?: number; width?: number }) => {
    const reduce = useReducedMotion();
    return (
        <motion.path
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={width}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
        />
    );
};
