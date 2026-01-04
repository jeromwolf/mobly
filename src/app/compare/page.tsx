import { prisma } from '@/lib/prisma';
import { Header } from '@/components/layout/Header';
import { CompareClient } from './CompareClient';

export const dynamic = 'force-dynamic';

export default async function ComparePage() {
  const apps = await prisma.app.findMany({
    include: {
      screens: {
        orderBy: { flowOrder: 'asc' },
      },
      _count: { select: { screens: true } },
    },
    orderBy: { name: 'asc' },
  });

  const formattedApps = apps.map((app) => ({
    id: app.id,
    name: app.name,
    iconUrl: app.iconUrl,
    category: app.category,
    platform: app.platform,
    screenCount: app._count.screens,
    screens: app.screens.map((s) => ({
      id: s.id,
      imageUrl: s.imageUrl,
      uiPattern: s.uiPattern,
      flowOrder: s.flowOrder,
    })),
  }));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <CompareClient apps={formattedApps} />
    </div>
  );
}
