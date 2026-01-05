'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from '@/components/layout/Sidebar';
import { ScreenGrid } from '@/components/screens/ScreenGrid';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { AppCategory, UIPattern, Platform, Screen, PATTERN_LABELS, CATEGORY_LABELS, APP_CATEGORIES } from '@/types';

interface ScreensClientProps {
  initialScreens: Screen[];
}

export function ScreensClient({ initialScreens }: ScreensClientProps) {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');

  // URL에서 카테고리 파라미터를 읽어서 초기값 설정
  const getInitialCategories = (): AppCategory[] => {
    if (categoryParam && APP_CATEGORIES.includes(categoryParam as AppCategory)) {
      return [categoryParam as AppCategory];
    }
    return [];
  };

  const [selectedCategories, setSelectedCategories] = useState<AppCategory[]>(getInitialCategories);
  const [selectedPatterns, setSelectedPatterns] = useState<UIPattern[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([]);
  const [selectedScreen, setSelectedScreen] = useState<Screen | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [slideDirection, setSlideDirection] = useState(0); // -1: left, 1: right

  // URL 파라미터가 변경되면 필터 업데이트
  useEffect(() => {
    if (categoryParam && APP_CATEGORIES.includes(categoryParam as AppCategory)) {
      setSelectedCategories([categoryParam as AppCategory]);
    }
  }, [categoryParam]);

  // 필터링 로직
  const filteredScreens = initialScreens.filter((screen) => {
    if (selectedCategories.length > 0 && screen.app) {
      if (!selectedCategories.includes(screen.app.category)) {
        return false;
      }
    }
    if (selectedPatterns.length > 0 && screen.ui_pattern) {
      if (!selectedPatterns.includes(screen.ui_pattern)) {
        return false;
      }
    }
    if (selectedPlatforms.length > 0 && screen.app) {
      if (!selectedPlatforms.includes(screen.app.platform)) {
        return false;
      }
    }
    return true;
  });

  const currentIndex = selectedScreen
    ? filteredScreens.findIndex(s => s.id === selectedScreen.id)
    : -1;

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setSlideDirection(-1);
      setSelectedScreen(filteredScreens[currentIndex - 1]);
    }
  };

  const goToNext = () => {
    if (currentIndex < filteredScreens.length - 1) {
      setSlideDirection(1);
      setSelectedScreen(filteredScreens[currentIndex + 1]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goToPrevious();
    if (e.key === 'ArrowRight') goToNext();
    if (e.key === 'Escape') setIsModalOpen(false);
  };

  return (
    <div className="flex">
      <Sidebar
        selectedCategories={selectedCategories}
        selectedPatterns={selectedPatterns}
        selectedPlatforms={selectedPlatforms}
        onCategoryChange={setSelectedCategories}
        onPatternChange={setSelectedPatterns}
        onPlatformChange={setSelectedPlatforms}
      />

      <main className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">스크린 탐색</h1>
          <p className="text-muted-foreground">
            {filteredScreens.length}개의 스크린
          </p>
        </div>

        <ScreenGrid
          screens={filteredScreens}
          onScreenClick={(screen) => {
            setSelectedScreen(screen);
            setIsModalOpen(true);
          }}
        />
      </main>

      {/* Screen Detail Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent
          className="max-w-6xl h-[90vh] p-0 gap-0 overflow-hidden"
          onKeyDown={handleKeyDown}
        >
          {selectedScreen && (
            <div className="flex h-full">
              {/* Left: Screenshot */}
              <div className="flex-1 bg-black flex items-center justify-center relative">
                {/* Navigation Buttons */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-2 text-white hover:bg-white/20 z-10"
                  onClick={goToPrevious}
                  disabled={currentIndex <= 0}
                >
                  <ChevronLeft className="h-8 w-8" />
                </Button>

                <div className="relative h-full w-full max-w-[400px] flex items-center justify-center p-4 overflow-hidden">
                  <AnimatePresence mode="wait" custom={slideDirection}>
                    <motion.div
                      key={selectedScreen.id}
                      custom={slideDirection}
                      initial={{
                        x: slideDirection * 50,
                        opacity: 0
                      }}
                      animate={{
                        x: 0,
                        opacity: 1,
                        transition: { duration: 0.25, ease: 'easeOut' }
                      }}
                      exit={{
                        x: slideDirection * -50,
                        opacity: 0,
                        transition: { duration: 0.15, ease: 'easeIn' }
                      }}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={selectedScreen.image_url}
                        alt={selectedScreen.app?.name || 'Screenshot'}
                        fill
                        className="object-contain"
                        sizes="400px"
                        priority
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 text-white hover:bg-white/20 z-10"
                  onClick={goToNext}
                  disabled={currentIndex >= filteredScreens.length - 1}
                >
                  <ChevronRight className="h-8 w-8" />
                </Button>

                {/* Counter */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm">
                  {currentIndex + 1} / {filteredScreens.length}
                </div>
              </div>

              {/* Right: Info Panel */}
              <div className="w-80 border-l bg-background p-6 overflow-y-auto">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-lg font-semibold">Screen Details</h2>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsModalOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedScreen.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.2 } }}
                    exit={{ opacity: 0, y: -10, transition: { duration: 0.1 } }}
                  >
                    {/* App Info */}
                    {selectedScreen.app && (
                      <div className="mb-6">
                        <h3 className="text-sm font-medium text-muted-foreground mb-3">App</h3>
                        <Link
                          href={`/apps/${selectedScreen.app.id}`}
                          className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted transition-colors"
                        >
                          {selectedScreen.app.icon_url && (
                            <Image
                              src={selectedScreen.app.icon_url}
                              alt={selectedScreen.app.name}
                              width={48}
                              height={48}
                              className="rounded-xl"
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{selectedScreen.app.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {CATEGORY_LABELS[selectedScreen.app.category]}
                            </p>
                          </div>
                          <ExternalLink className="h-4 w-4 text-muted-foreground" />
                        </Link>
                      </div>
                    )}

                    {/* UI Pattern */}
                    {selectedScreen.ui_pattern && (
                      <div className="mb-6">
                        <h3 className="text-sm font-medium text-muted-foreground mb-3">UI Pattern</h3>
                        <Badge variant="secondary" className="text-sm">
                          {PATTERN_LABELS[selectedScreen.ui_pattern] || selectedScreen.ui_pattern}
                        </Badge>
                      </div>
                    )}

                    {/* Flow Info */}
                    {selectedScreen.flow_id && (
                      <div className="mb-6">
                        <h3 className="text-sm font-medium text-muted-foreground mb-3">Flow</h3>
                        <p className="text-sm">
                          Step {selectedScreen.flow_order} in flow
                        </p>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="space-y-2">
                      {selectedScreen.app && (
                        <Button asChild className="w-full">
                          <Link href={`/apps/${selectedScreen.app.id}`}>
                            View All Screens from {selectedScreen.app.name}
                          </Link>
                        </Button>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
