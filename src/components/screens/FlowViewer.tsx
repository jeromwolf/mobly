'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { PATTERN_LABELS, UIPattern } from '@/types';

interface FlowScreen {
  id: string;
  imageUrl: string;
  uiPattern: string | null;
  flowOrder: number | null;
}

interface FlowViewerProps {
  flowId: string;
  screens: FlowScreen[];
  appName: string;
}

export function FlowViewer({ flowId, screens, appName }: FlowViewerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const sortedScreens = [...screens].sort((a, b) =>
    (a.flowOrder || 0) - (b.flowOrder || 0)
  );

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const openModal = (index: number) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const goToNext = () => {
    if (currentIndex < sortedScreens.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goToPrevious();
    if (e.key === 'ArrowRight') goToNext();
    if (e.key === 'Escape') setIsModalOpen(false);
  };

  return (
    <>
      <div className="relative group">
        {/* Flow Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Play className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">User Flow</span>
            <Badge variant="outline" className="text-xs">
              {sortedScreens.length} steps
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => openModal(0)}
            className="text-xs"
          >
            View Full Flow
          </Button>
        </div>

        {/* Scroll Buttons */}
        <Button
          variant="secondary"
          size="icon"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
          onClick={() => scroll('left')}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <Button
          variant="secondary"
          size="icon"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
          onClick={() => scroll('right')}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>

        {/* Flow Container */}
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 px-1"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {sortedScreens.map((screen, index) => (
            <div key={screen.id} className="flex items-center flex-shrink-0">
              {/* Screen Card */}
              <div
                className="relative w-24 aspect-[9/19.5] rounded-lg overflow-hidden bg-muted cursor-pointer hover:ring-2 hover:ring-primary transition-all shadow-md"
                onClick={() => openModal(index)}
              >
                <Image
                  src={screen.imageUrl}
                  alt={`Step ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
                {/* Step Number */}
                <div className="absolute top-1 left-1 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded">
                  {index + 1}
                </div>
                {/* Pattern Badge */}
                {screen.uiPattern && (
                  <div className="absolute bottom-1 left-1 right-1">
                    <Badge variant="secondary" className="text-[10px] w-full justify-center bg-black/60 text-white truncate">
                      {PATTERN_LABELS[screen.uiPattern.replace('_', '-') as UIPattern] || screen.uiPattern}
                    </Badge>
                  </div>
                )}
              </div>

              {/* Arrow Connector */}
              {index < sortedScreens.length - 1 && (
                <div className="flex items-center px-1 text-muted-foreground">
                  <div className="w-4 h-0.5 bg-muted-foreground/30" />
                  <ChevronRight className="h-4 w-4 -ml-1" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Full Flow Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent
          className="max-w-7xl h-[90vh] p-0 gap-0 overflow-hidden"
          onKeyDown={handleKeyDown}
        >
          <div className="flex flex-col h-full">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <div>
                <h2 className="font-semibold">{appName} - User Flow</h2>
                <p className="text-sm text-muted-foreground">
                  Step {currentIndex + 1} of {sortedScreens.length}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {/* Step Indicators */}
                <div className="flex gap-1">
                  {sortedScreens.map((_, idx) => (
                    <button
                      key={idx}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        idx === currentIndex ? 'bg-primary' : 'bg-muted-foreground/30'
                      }`}
                      onClick={() => setCurrentIndex(idx)}
                    />
                  ))}
                </div>
                <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 flex items-center justify-center bg-black relative">
              {/* Navigation */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 text-white hover:bg-white/20 z-10"
                onClick={goToPrevious}
                disabled={currentIndex <= 0}
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>

              {/* Current Screen */}
              <div className="relative h-full max-h-[70vh] aspect-[9/19.5]">
                <Image
                  src={sortedScreens[currentIndex].imageUrl}
                  alt={`Step ${currentIndex + 1}`}
                  fill
                  className="object-contain"
                  sizes="400px"
                  priority
                />
              </div>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 text-white hover:bg-white/20 z-10"
                onClick={goToNext}
                disabled={currentIndex >= sortedScreens.length - 1}
              >
                <ChevronRight className="h-8 w-8" />
              </Button>
            </div>

            {/* Thumbnail Strip */}
            <div className="p-4 border-t bg-background">
              <div className="flex gap-2 overflow-x-auto justify-center">
                {sortedScreens.map((screen, idx) => (
                  <button
                    key={screen.id}
                    className={`relative w-12 aspect-[9/19.5] rounded overflow-hidden flex-shrink-0 transition-all ${
                      idx === currentIndex
                        ? 'ring-2 ring-primary'
                        : 'opacity-50 hover:opacity-100'
                    }`}
                    onClick={() => setCurrentIndex(idx)}
                  >
                    <Image
                      src={screen.imageUrl}
                      alt={`Step ${idx + 1}`}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
