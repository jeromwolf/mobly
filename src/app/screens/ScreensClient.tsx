'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { ScreenGrid } from '@/components/screens/ScreenGrid';
import { AppCategory, UIPattern, Platform, Screen } from '@/types';

interface ScreensClientProps {
  initialScreens: Screen[];
}

export function ScreensClient({ initialScreens }: ScreensClientProps) {
  const [selectedCategories, setSelectedCategories] = useState<AppCategory[]>([]);
  const [selectedPatterns, setSelectedPatterns] = useState<UIPattern[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([]);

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
            console.log('Screen clicked:', screen);
            // TODO: 스크린 상세 모달 열기
          }}
        />
      </main>
    </div>
  );
}
