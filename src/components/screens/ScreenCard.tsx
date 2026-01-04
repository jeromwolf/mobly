'use client';

import Image from 'next/image';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Screen, PATTERN_LABELS } from '@/types';
import { useBookmarks } from '@/contexts/BookmarkContext';

interface ScreenCardProps {
  screen: Screen;
  onClick?: () => void;
}

export function ScreenCard({ screen, onClick }: ScreenCardProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const bookmarked = isBookmarked(screen.id);

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleBookmark({
      id: screen.id,
      image_url: screen.image_url,
      ui_pattern: screen.ui_pattern,
      app: screen.app ? {
        id: screen.app.id,
        name: screen.app.name,
        icon_url: screen.app.icon_url,
        category: screen.app.category,
      } : null,
    });
  };

  return (
    <div
      className="group relative bg-muted rounded-lg overflow-hidden cursor-pointer transition-all hover:ring-2 hover:ring-primary"
      onClick={onClick}
    >
      {/* 스크린샷 이미지 */}
      <div className="relative aspect-[9/19.5]">
        <Image
          src={screen.thumbnail_url || screen.image_url}
          alt={screen.app?.name || '스크린샷'}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        />

        {/* 북마크 표시 (북마크된 경우 항상 표시) */}
        {bookmarked && (
          <div className="absolute top-2 right-2 z-10">
            <Button
              size="icon"
              variant="secondary"
              className="rounded-full h-8 w-8 bg-primary text-primary-foreground"
              onClick={handleBookmarkClick}
            >
              <BookmarkCheck className="h-4 w-4" />
            </Button>
          </div>
        )}

        {/* 호버 오버레이 */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors">
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="secondary"
              className={`rounded-full ${bookmarked ? 'bg-primary text-primary-foreground' : ''}`}
              onClick={handleBookmarkClick}
            >
              {bookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>

      {/* 정보 영역 */}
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
            {screen.app?.name || '알 수 없는 앱'}
          </span>
        </div>
        {screen.ui_pattern && (
          <Badge variant="outline" className="mt-1 text-xs">
            {PATTERN_LABELS[screen.ui_pattern]}
          </Badge>
        )}
      </div>
    </div>
  );
}
