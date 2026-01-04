import { prisma } from '@/lib/prisma';
import { Header } from '@/components/layout/Header';
import { AppsClient } from './AppsClient';

export const dynamic = 'force-dynamic';

export default async function AppsPage() {
  // 서버에서 데이터 가져오기
  const apps = await prisma.app.findMany({
    include: {
      _count: {
        select: { screens: true },
      },
    },
    orderBy: {
      name: 'asc',
    },
  });

  // Prisma 타입을 클라이언트 타입으로 변환
  const formattedApps = apps.map((app) => ({
    id: app.id,
    name: app.name,
    name_en: app.nameEn,
    icon_url: app.iconUrl,
    category: app.category as any,
    platform: app.platform as any,
    app_store_url: app.appStoreUrl,
    play_store_url: app.playStoreUrl,
    description: app.description,
    created_at: app.createdAt.toISOString(),
    screen_count: app._count.screens,
  }));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <AppsClient initialApps={formattedApps} />
    </div>
  );
}
