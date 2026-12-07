'use client';
import React from 'react';
import { motion } from 'framer-motion';

const SlideUp = ({ children, index, reverse }: any) => {
    const variants = {
        visible: {
            opacity: 1,
            y: 0,
            transition: index ? { duration: 0.5 * index } : { duration: 0.5 }
        },
        hidden: { opacity: 0, y: 75 }
    };

    const reverseVariants = {
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 * (5 - index) }
        },
        hidden: { opacity: 0, y: -75 }
    };

    return (
        <motion.div
            key={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reverse ? reverseVariants : variants}
        >
            {children}
        </motion.div>
    );
};

export default SlideUp;
