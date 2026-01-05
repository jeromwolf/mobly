'use client';

import { motion, Variants } from 'framer-motion';
import { Screen } from '@/types';
import { ScreenCard } from './ScreenCard';
import { ScreenGridSkeleton } from '@/components/loading/ScreenGridSkeleton';

interface ScreenGridProps {
  screens: Screen[];
  loading?: boolean;
  onScreenClick?: (screen: Screen) => void;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
};

export function ScreenGrid({ screens, loading, onScreenClick }: ScreenGridProps) {
  if (loading) {
    return <ScreenGridSkeleton count={12} />;
  }

  if (screens.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center justify-center py-16 text-center"
      >
        <p className="text-muted-foreground mb-2">스크린샷이 없습니다</p>
        <p className="text-sm text-muted-foreground">
          필터를 조정하거나 나중에 다시 확인해주세요
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
    >
      {screens.map((screen) => (
        <motion.div
          key={screen.id}
          variants={itemVariants}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
        >
          <ScreenCard
            screen={screen}
            onClick={() => onScreenClick?.(screen)}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
