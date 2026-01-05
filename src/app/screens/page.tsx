import { Suspense } from 'react';
import { prisma } from '@/lib/prisma';
import { Header } from '@/components/layout/Header';
import { ScreensClient } from './ScreensClient';

export const dynamic = 'force-dynamic';

export default async function ScreensPage() {
  // 서버에서 데이터 가져오기
  const screens = await prisma.screen.findMany({
    include: {
      app: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  // Prisma 타입을 클라이언트 타입으로 변환
  const formattedScreens = screens.map((screen) => ({
    id: screen.id,
    app_id: screen.appId,
    image_url: screen.imageUrl,
    thumbnail_url: screen.thumbnailUrl,
    ui_pattern: screen.uiPattern?.replace('_', '-') as any,
    flow_id: screen.flowId,
    flow_order: screen.flowOrder,
    created_at: screen.createdAt.toISOString(),
    app: screen.app
      ? {
          id: screen.app.id,
          name: screen.app.name,
          name_en: screen.app.nameEn,
          icon_url: screen.app.iconUrl,
          category: screen.app.category as any,
          platform: screen.app.platform as any,
          created_at: screen.app.createdAt.toISOString(),
        }
      : undefined,
  }));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Suspense fallback={<div className="flex-1 p-6">Loading...</div>}>
        <ScreensClient initialScreens={formattedScreens} />
      </Suspense>
    </div>
  );
}
