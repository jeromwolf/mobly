'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { App, CATEGORY_LABELS, PLATFORM_LABELS } from '@/types';

interface AppCardProps {
  app: App;
}

export function AppCard({ app }: AppCardProps) {
  return (
    <Link href={`/apps/${app.id}`}>
      <Card className="group overflow-hidden transition-all hover:ring-2 hover:ring-primary cursor-pointer">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            {/* 앱 아이콘 */}
            <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-muted flex-shrink-0">
              {app.icon_url ? (
                <Image
                  src={app.icon_url}
                  alt={app.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-muted-foreground">
                  {app.name.charAt(0)}
                </div>
              )}
            </div>

            {/* 앱 정보 */}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate group-hover:text-primary transition-colors">
                {app.name}
              </h3>
              {app.name_en && (
                <p className="text-sm text-muted-foreground truncate">
                  {app.name_en}
                </p>
              )}
              <div className="flex flex-wrap gap-1 mt-2">
                <Badge variant="outline" className="text-xs">
                  {CATEGORY_LABELS[app.category]}
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  {PLATFORM_LABELS[app.platform]}
                </Badge>
              </div>
            </div>
          </div>

          {/* 스크린 수 */}
          {app.screen_count !== undefined && (
            <p className="text-xs text-muted-foreground mt-3">
              {app.screen_count}개의 스크린
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
