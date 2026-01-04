import { prisma } from '@/lib/prisma';
import { Header } from '@/components/layout/Header';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { CATEGORY_LABELS, PLATFORM_LABELS } from '@/types';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function AppDetailPage({ params }: Props) {
  const { id } = await params;

  const app = await prisma.app.findUnique({
    where: { id },
    include: {
      screens: {
        orderBy: { flowOrder: 'asc' },
      },
    },
  });

  if (!app) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {/* App Header */}
        <div className="flex items-start gap-6 mb-8">
          {app.iconUrl && (
            <div className="relative w-24 h-24 rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
              <Image
                src={app.iconUrl}
                alt={app.name}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{app.name}</h1>
            <div className="flex gap-2 mb-3">
              <Badge variant="secondary">
                {CATEGORY_LABELS[app.category as keyof typeof CATEGORY_LABELS] || app.category}
              </Badge>
              <Badge variant="outline">
                {PLATFORM_LABELS[app.platform as keyof typeof PLATFORM_LABELS] || app.platform}
              </Badge>
            </div>
            {app.description && (
              <p className="text-muted-foreground text-sm">{app.description}</p>
            )}
            {app.appStoreUrl && (
              <a
                href={app.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-sm text-blue-600 hover:underline"
              >
                App Store에서 보기
              </a>
            )}
          </div>
        </div>

        {/* Screenshots */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">
            Screenshots ({app.screens.length})
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {app.screens.map((screen) => (
            <div
              key={screen.id}
              className="relative aspect-[9/19.5] rounded-lg overflow-hidden bg-muted shadow-md hover:shadow-xl transition-shadow"
            >
              <Image
                src={screen.imageUrl}
                alt={`${app.name} screen ${screen.flowOrder}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
              />
              {screen.uiPattern && (
                <div className="absolute bottom-2 left-2">
                  <Badge variant="secondary" className="text-xs bg-black/60 text-white">
                    {screen.uiPattern.replace('_', ' ')}
                  </Badge>
                </div>
              )}
            </div>
          ))}
        </div>

        {app.screens.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No screenshots available
          </div>
        )}
      </main>
    </div>
  );
}
