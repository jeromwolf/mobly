'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Search, X, ArrowLeftRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { CATEGORY_LABELS, PATTERN_LABELS, UIPattern } from '@/types';

interface AppData {
  id: string;
  name: string;
  iconUrl: string | null;
  category: string;
  platform: string;
  screenCount: number;
  screens: {
    id: string;
    imageUrl: string;
    uiPattern: string | null;
    flowOrder: number | null;
  }[];
}

interface CompareClientProps {
  apps: AppData[];
}

export function CompareClient({ apps }: CompareClientProps) {
  const [leftApp, setLeftApp] = useState<AppData | null>(null);
  const [rightApp, setRightApp] = useState<AppData | null>(null);
  const [leftSearch, setLeftSearch] = useState('');
  const [rightSearch, setRightSearch] = useState('');
  const [showLeftPicker, setShowLeftPicker] = useState(false);
  const [showRightPicker, setShowRightPicker] = useState(false);
  const [leftIndex, setLeftIndex] = useState(0);
  const [rightIndex, setRightIndex] = useState(0);
  const [syncScroll, setSyncScroll] = useState(true);

  const filteredLeftApps = apps.filter(app =>
    app.name.toLowerCase().includes(leftSearch.toLowerCase())
  );

  const filteredRightApps = apps.filter(app =>
    app.name.toLowerCase().includes(rightSearch.toLowerCase())
  );

  const handleLeftSelect = (app: AppData) => {
    setLeftApp(app);
    setLeftIndex(0);
    setShowLeftPicker(false);
    setLeftSearch('');
  };

  const handleRightSelect = (app: AppData) => {
    setRightApp(app);
    setRightIndex(0);
    setShowRightPicker(false);
    setRightSearch('');
  };

  const swapApps = () => {
    const temp = leftApp;
    setLeftApp(rightApp);
    setRightApp(temp);
    const tempIndex = leftIndex;
    setLeftIndex(rightIndex);
    setRightIndex(tempIndex);
  };

  const navigateLeft = (direction: 'prev' | 'next') => {
    if (!leftApp) return;
    const newIndex = direction === 'prev'
      ? Math.max(0, leftIndex - 1)
      : Math.min(leftApp.screens.length - 1, leftIndex + 1);
    setLeftIndex(newIndex);
    if (syncScroll && rightApp) {
      setRightIndex(Math.min(newIndex, rightApp.screens.length - 1));
    }
  };

  const navigateRight = (direction: 'prev' | 'next') => {
    if (!rightApp) return;
    const newIndex = direction === 'prev'
      ? Math.max(0, rightIndex - 1)
      : Math.min(rightApp.screens.length - 1, rightIndex + 1);
    setRightIndex(newIndex);
    if (syncScroll && leftApp) {
      setLeftIndex(Math.min(newIndex, leftApp.screens.length - 1));
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">App Compare</h1>
          <p className="text-muted-foreground">Compare UI/UX of two apps side by side</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={syncScroll}
              onChange={(e) => setSyncScroll(e.target.checked)}
              className="rounded"
            />
            Sync navigation
          </label>
        </div>
      </div>

      {/* Compare View */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left Side */}
        <div className="space-y-4">
          {/* App Selector */}
          <div
            className="border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors"
            onClick={() => setShowLeftPicker(true)}
          >
            {leftApp ? (
              <div className="flex items-center gap-3">
                {leftApp.iconUrl && (
                  <Image
                    src={leftApp.iconUrl}
                    alt={leftApp.name}
                    width={48}
                    height={48}
                    className="rounded-xl"
                  />
                )}
                <div className="flex-1">
                  <p className="font-semibold">{leftApp.name}</p>
                  <div className="flex gap-2 mt-1">
                    <Badge variant="secondary" className="text-xs">
                      {CATEGORY_LABELS[leftApp.category as keyof typeof CATEGORY_LABELS]}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {leftApp.screenCount} screens
                    </Badge>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLeftApp(null);
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 py-4 text-muted-foreground">
                <Search className="h-5 w-5" />
                <span>Select first app</span>
              </div>
            )}
          </div>

          {/* Screen View */}
          {leftApp && leftApp.screens.length > 0 && (
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">
                  {leftIndex + 1} / {leftApp.screens.length}
                </span>
                {leftApp.screens[leftIndex]?.uiPattern && (
                  <Badge variant="secondary">
                    {PATTERN_LABELS[leftApp.screens[leftIndex].uiPattern?.replace('_', '-') as UIPattern] || leftApp.screens[leftIndex].uiPattern}
                  </Badge>
                )}
              </div>
              <div className="relative aspect-[9/19.5] bg-muted rounded-lg overflow-hidden">
                <Image
                  src={leftApp.screens[leftIndex].imageUrl}
                  alt={`${leftApp.name} screen`}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute left-2 top-1/2 -translate-y-1/2"
                  onClick={() => navigateLeft('prev')}
                  disabled={leftIndex === 0}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                  onClick={() => navigateLeft('next')}
                  disabled={leftIndex === leftApp.screens.length - 1}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              {/* Thumbnails */}
              <div className="flex gap-1 mt-2 overflow-x-auto py-1">
                {leftApp.screens.map((screen, idx) => (
                  <button
                    key={screen.id}
                    className={`relative w-10 aspect-[9/19.5] rounded overflow-hidden flex-shrink-0 ${
                      idx === leftIndex ? 'ring-2 ring-primary' : 'opacity-50'
                    }`}
                    onClick={() => {
                      setLeftIndex(idx);
                      if (syncScroll && rightApp) {
                        setRightIndex(Math.min(idx, rightApp.screens.length - 1));
                      }
                    }}
                  >
                    <Image
                      src={screen.imageUrl}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Swap Button (Center) */}
        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 z-10 hidden md:block">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full"
            onClick={swapApps}
            disabled={!leftApp || !rightApp}
          >
            <ArrowLeftRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Right Side */}
        <div className="space-y-4">
          {/* App Selector */}
          <div
            className="border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors"
            onClick={() => setShowRightPicker(true)}
          >
            {rightApp ? (
              <div className="flex items-center gap-3">
                {rightApp.iconUrl && (
                  <Image
                    src={rightApp.iconUrl}
                    alt={rightApp.name}
                    width={48}
                    height={48}
                    className="rounded-xl"
                  />
                )}
                <div className="flex-1">
                  <p className="font-semibold">{rightApp.name}</p>
                  <div className="flex gap-2 mt-1">
                    <Badge variant="secondary" className="text-xs">
                      {CATEGORY_LABELS[rightApp.category as keyof typeof CATEGORY_LABELS]}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {rightApp.screenCount} screens
                    </Badge>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setRightApp(null);
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 py-4 text-muted-foreground">
                <Search className="h-5 w-5" />
                <span>Select second app</span>
              </div>
            )}
          </div>

          {/* Screen View */}
          {rightApp && rightApp.screens.length > 0 && (
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">
                  {rightIndex + 1} / {rightApp.screens.length}
                </span>
                {rightApp.screens[rightIndex]?.uiPattern && (
                  <Badge variant="secondary">
                    {PATTERN_LABELS[rightApp.screens[rightIndex].uiPattern?.replace('_', '-') as UIPattern] || rightApp.screens[rightIndex].uiPattern}
                  </Badge>
                )}
              </div>
              <div className="relative aspect-[9/19.5] bg-muted rounded-lg overflow-hidden">
                <Image
                  src={rightApp.screens[rightIndex].imageUrl}
                  alt={`${rightApp.name} screen`}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute left-2 top-1/2 -translate-y-1/2"
                  onClick={() => navigateRight('prev')}
                  disabled={rightIndex === 0}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                  onClick={() => navigateRight('next')}
                  disabled={rightIndex === rightApp.screens.length - 1}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              {/* Thumbnails */}
              <div className="flex gap-1 mt-2 overflow-x-auto py-1">
                {rightApp.screens.map((screen, idx) => (
                  <button
                    key={screen.id}
                    className={`relative w-10 aspect-[9/19.5] rounded overflow-hidden flex-shrink-0 ${
                      idx === rightIndex ? 'ring-2 ring-primary' : 'opacity-50'
                    }`}
                    onClick={() => {
                      setRightIndex(idx);
                      if (syncScroll && leftApp) {
                        setLeftIndex(Math.min(idx, leftApp.screens.length - 1));
                      }
                    }}
                  >
                    <Image
                      src={screen.imageUrl}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Swap Button Mobile */}
      <div className="flex justify-center mt-4 md:hidden">
        <Button
          variant="outline"
          onClick={swapApps}
          disabled={!leftApp || !rightApp}
        >
          <ArrowLeftRight className="h-4 w-4 mr-2" />
          Swap Apps
        </Button>
      </div>

      {/* Left App Picker Dialog */}
      <Dialog open={showLeftPicker} onOpenChange={setShowLeftPicker}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-hidden flex flex-col">
          <h2 className="text-lg font-semibold mb-4">Select App</h2>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search apps..."
              value={leftSearch}
              onChange={(e) => setLeftSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex-1 overflow-y-auto space-y-1">
            {filteredLeftApps.map((app) => (
              <button
                key={app.id}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-left"
                onClick={() => handleLeftSelect(app)}
              >
                {app.iconUrl ? (
                  <Image
                    src={app.iconUrl}
                    alt={app.name}
                    width={40}
                    height={40}
                    className="rounded-lg"
                  />
                ) : (
                  <div className="w-10 h-10 bg-muted rounded-lg" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{app.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {app.screenCount} screens
                  </p>
                </div>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Right App Picker Dialog */}
      <Dialog open={showRightPicker} onOpenChange={setShowRightPicker}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-hidden flex flex-col">
          <h2 className="text-lg font-semibold mb-4">Select App</h2>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search apps..."
              value={rightSearch}
              onChange={(e) => setRightSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex-1 overflow-y-auto space-y-1">
            {filteredRightApps.map((app) => (
              <button
                key={app.id}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-left"
                onClick={() => handleRightSelect(app)}
              >
                {app.iconUrl ? (
                  <Image
                    src={app.iconUrl}
                    alt={app.name}
                    width={40}
                    height={40}
                    className="rounded-lg"
                  />
                ) : (
                  <div className="w-10 h-10 bg-muted rounded-lg" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{app.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {app.screenCount} screens
                  </p>
                </div>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
