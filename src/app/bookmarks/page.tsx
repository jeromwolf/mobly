'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useBookmarks } from '@/contexts/BookmarkContext';
import { Bookmark, Trash2, X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { PATTERN_LABELS, CATEGORY_LABELS, UIPattern, AppCategory } from '@/types';

export default function BookmarksPage() {
  const { bookmarks, removeBookmark, clearBookmarks } = useBookmarks();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const goToPrevious = () => {
    if (selectedIndex !== null && selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  const goToNext = () => {
    if (selectedIndex !== null && selectedIndex < bookmarks.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goToPrevious();
    if (e.key === 'ArrowRight') goToNext();
    if (e.key === 'Escape') setSelectedIndex(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Bookmark className="h-6 w-6" />
              Bookmarks
            </h1>
            <p className="text-muted-foreground">
              {bookmarks.length} saved screens
            </p>
          </div>
          {bookmarks.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (confirm('Are you sure you want to clear all bookmarks?')) {
                  clearBookmarks();
                }
              }}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All
            </Button>
          )}
        </div>

        {/* Bookmarks Grid */}
        {bookmarks.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {bookmarks.map((screen, index) => (
              <div
                key={screen.id}
                className="group relative bg-muted rounded-lg overflow-hidden cursor-pointer transition-all hover:ring-2 hover:ring-primary"
                onClick={() => setSelectedIndex(index)}
              >
                <div className="relative aspect-[9/19.5]">
                  <Image
                    src={screen.image_url}
                    alt={screen.app?.name || 'Screenshot'}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  />

                  {/* Remove button */}
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-2 right-2 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeBookmark(screen.id);
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {/* Info */}
                <div className="p-2">
                  <div className="flex items-center gap-2">
                    {screen.app?.icon_url && (
                      <Image
                        src={screen.app.icon_url}
                        alt={screen.app.name}
                        width={20}
                        height={20}
                        className="rounded"
                      />
                    )}
                    <span className="text-xs font-medium truncate">
                      {screen.app?.name || 'Unknown'}
                    </span>
                  </div>
                  {screen.ui_pattern && (
                    <Badge variant="outline" className="mt-1 text-xs">
                      {PATTERN_LABELS[screen.ui_pattern.replace('_', '-') as UIPattern] || screen.ui_pattern}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Bookmark className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
            <h2 className="text-xl font-semibold mb-2">No bookmarks yet</h2>
            <p className="text-muted-foreground mb-6">
              Start exploring and save screens you like!
            </p>
            <Button asChild>
              <Link href="/screens">Browse Screens</Link>
            </Button>
          </div>
        )}
      </main>

      {/* Detail Modal */}
      <Dialog open={selectedIndex !== null} onOpenChange={() => setSelectedIndex(null)}>
        <DialogContent
          className="max-w-6xl h-[90vh] p-0 gap-0 overflow-hidden"
          onKeyDown={handleKeyDown}
        >
          {selectedIndex !== null && bookmarks[selectedIndex] && (
            <div className="flex h-full">
              {/* Left: Screenshot */}
              <div className="flex-1 bg-black flex items-center justify-center relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-2 text-white hover:bg-white/20 z-10"
                  onClick={goToPrevious}
                  disabled={selectedIndex <= 0}
                >
                  <ChevronLeft className="h-8 w-8" />
                </Button>

                <div className="relative h-full w-full max-w-[400px] flex items-center justify-center p-4">
                  <div className="relative w-full h-full">
                    <Image
                      src={bookmarks[selectedIndex].image_url}
                      alt={bookmarks[selectedIndex].app?.name || 'Screenshot'}
                      fill
                      className="object-contain"
                      sizes="400px"
                      priority
                    />
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 text-white hover:bg-white/20 z-10"
                  onClick={goToNext}
                  disabled={selectedIndex >= bookmarks.length - 1}
                >
                  <ChevronRight className="h-8 w-8" />
                </Button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm">
                  {selectedIndex + 1} / {bookmarks.length}
                </div>
              </div>

              {/* Right: Info Panel */}
              <div className="w-80 border-l bg-background p-6 overflow-y-auto">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-lg font-semibold">Bookmarked Screen</h2>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedIndex(null)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {/* App Info */}
                {bookmarks[selectedIndex].app && (
                  <div className="mb-6">
                    <h3 className="text-sm font-medium text-muted-foreground mb-3">App</h3>
                    <Link
                      href={`/apps/${bookmarks[selectedIndex].app.id}`}
                      className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted transition-colors"
                      onClick={() => setSelectedIndex(null)}
                    >
                      {bookmarks[selectedIndex].app.icon_url && (
                        <Image
                          src={bookmarks[selectedIndex].app.icon_url}
                          alt={bookmarks[selectedIndex].app.name}
                          width={48}
                          height={48}
                          className="rounded-xl"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">
                          {bookmarks[selectedIndex].app.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {CATEGORY_LABELS[bookmarks[selectedIndex].app.category as AppCategory]}
                        </p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </Link>
                  </div>
                )}

                {/* UI Pattern */}
                {bookmarks[selectedIndex].ui_pattern && (
                  <div className="mb-6">
                    <h3 className="text-sm font-medium text-muted-foreground mb-3">UI Pattern</h3>
                    <Badge variant="secondary" className="text-sm">
                      {PATTERN_LABELS[bookmarks[selectedIndex].ui_pattern?.replace('_', '-') as UIPattern] || bookmarks[selectedIndex].ui_pattern}
                    </Badge>
                  </div>
                )}

                {/* Actions */}
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      removeBookmark(bookmarks[selectedIndex].id);
                      if (bookmarks.length === 1) {
                        setSelectedIndex(null);
                      } else if (selectedIndex >= bookmarks.length - 1) {
                        setSelectedIndex(selectedIndex - 1);
                      }
                    }}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Remove Bookmark
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
