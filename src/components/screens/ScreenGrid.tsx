'use client';

import { Screen } from '@/types';
import { ScreenCard } from './ScreenCard';
import { Skeleton } from '@/components/ui/skeleton';

interface ScreenGridProps {
  screens: Screen[];
  loading?: boolean;
  onScreenClick?: (screen: Screen) => void;
}

export function ScreenGrid({ screens, loading, onScreenClick }: ScreenGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="aspect-[9/19.5] rounded-lg" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ))}
      </div>
    );
  }

  if (screens.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-muted-foreground mb-2">스크린샷이 없습니다</p>
        <p className="text-sm text-muted-foreground">
          필터를 조정하거나 나중에 다시 확인해주세요
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {screens.map((screen) => (
        <ScreenCard
          key={screen.id}
          screen={screen}
          onClick={() => onScreenClick?.(screen)}
        />
      ))}
    </div>
  );
}
