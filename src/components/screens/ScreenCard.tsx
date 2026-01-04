'use client';

import Image from 'next/image';
import { Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Screen, PATTERN_LABELS } from '@/types';

interface ScreenCardProps {
  screen: Screen;
  onClick?: () => void;
}

export function ScreenCard({ screen, onClick }: ScreenCardProps) {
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

        {/* 호버 오버레이 */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors">
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="secondary"
              className="rounded-full"
              onClick={(e) => {
                e.stopPropagation();
                // TODO: 북마크 기능
              }}
            >
              <Bookmark className="h-4 w-4" />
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
