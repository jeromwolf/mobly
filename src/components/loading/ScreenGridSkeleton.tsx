'use client';

import { motion } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';

interface ScreenGridSkeletonProps {
  count?: number;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
};

export function ScreenGridSkeleton({ count = 12 }: ScreenGridSkeletonProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
    >
      {Array.from({ length: count }).map((_, i) => (
        <motion.div key={i} variants={itemVariants} className="space-y-2">
          <Skeleton className="aspect-[9/19.5] rounded-lg" />
          <Skeleton className="h-4 w-3/4" />
        </motion.div>
      ))}
    </motion.div>
  );
}

export function AppCardSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-lg border bg-card"
    >
      <Skeleton className="w-12 h-12 rounded-xl mb-3" />
      <Skeleton className="h-4 w-20 mb-2" />
      <Skeleton className="h-3 w-16" />
    </motion.div>
  );
}

export function AppGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
    >
      {Array.from({ length: count }).map((_, i) => (
        <motion.div key={i} variants={itemVariants}>
          <AppCardSkeleton />
        </motion.div>
      ))}
    </motion.div>
  );
}

export function CategorySkeleton({ count = 6 }: { count?: number }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
    >
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          variants={itemVariants}
          className="p-4 rounded-lg border bg-card"
        >
          <Skeleton className="h-5 w-16 mb-2" />
          <Skeleton className="h-4 w-12" />
        </motion.div>
      ))}
    </motion.div>
  );
}

export function HeroSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto text-center py-20 px-4"
    >
      <Skeleton className="h-6 w-48 mx-auto mb-4 rounded-full" />
      <Skeleton className="h-12 w-96 mx-auto mb-3" />
      <Skeleton className="h-12 w-80 mx-auto mb-6" />
      <Skeleton className="h-6 w-[500px] mx-auto mb-2" />
      <Skeleton className="h-6 w-[400px] mx-auto mb-8" />
      <div className="flex gap-4 justify-center">
        <Skeleton className="h-12 w-36 rounded-md" />
        <Skeleton className="h-12 w-28 rounded-md" />
      </div>
    </motion.div>
  );
}

export function StatsSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <div className="grid grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="text-center">
            <Skeleton className="w-8 h-8 mx-auto mb-2 rounded-full" />
            <Skeleton className="h-8 w-16 mx-auto mb-1" />
            <Skeleton className="h-4 w-12 mx-auto" />
          </div>
        ))}
      </div>
    </motion.div>
  );
}
