'use client';

import { motion, AnimatePresence, Variants } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedModalProps {
  children: ReactNode;
  isOpen: boolean;
}

const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.2 }
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.15, delay: 0.1 }
  },
};

const modalVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: 10,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      damping: 25,
      stiffness: 300,
    }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: {
      duration: 0.15,
      ease: 'easeIn'
    }
  },
};

export function AnimatedModalOverlay({ isOpen }: { isOpen: boolean }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        />
      )}
    </AnimatePresence>
  );
}

export function AnimatedModalContent({ children, isOpen }: AnimatedModalProps) {
  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// 이미지 전환 애니메이션
const imageVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 100 : -100,
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: 'easeIn',
    },
  }),
};

interface AnimatedImageProps {
  children: ReactNode;
  imageKey: string;
  direction: number;
}

export function AnimatedImage({ children, imageKey, direction }: AnimatedImageProps) {
  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={imageKey}
        custom={direction}
        variants={imageVariants}
        initial="enter"
        animate="center"
        exit="exit"
        className="relative w-full h-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
