import { prisma } from '@/lib/prisma';
import { Header } from '@/components/layout/Header';
import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { CATEGORY_LABELS } from '@/types';

export const dynamic = 'force-dynamic';

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const { q: query } = await searchParams;

  if (!query || query.length < 2) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold mb-4">Search</h1>
          <p className="text-muted-foreground">Enter at least 2 characters to search.</p>
        </main>
      </div>
    );
  }

  // Search apps
  const apps = await prisma.app.findMany({
    where: {
      OR: [
        { name: { contains: query, mode: 'insensitive' } },
        { nameEn: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
      ],
    },
    include: {
      _count: { select: { screens: true } },
    },
  });

  // Search screens by app name
  const screens = await prisma.screen.findMany({
    where: {
      app: { name: { contains: query, mode: 'insensitive' } },
    },
    include: {
      app: true,
    },
    take: 50,
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-2">
          Search results for "{query}"
        </h1>
        <p className="text-muted-foreground mb-8">
          {apps.length} apps, {screens.length} screens found
        </p>

        {/* Apps Section */}
        {apps.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-semibold mb-4">Apps ({apps.length})</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {apps.map((app) => (
                <Link
                  key={app.id}
                  href={`/apps/${app.id}`}
                  className="flex flex-col items-center p-4 rounded-lg border hover:bg-muted transition-colors"
                >
                  {app.iconUrl ? (
                    <Image
                      src={app.iconUrl}
                      alt={app.name}
                      width={64}
                      height={64}
                      className="rounded-xl mb-3"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-muted rounded-xl mb-3" />
                  )}
                  <p className="font-medium text-center text-sm truncate w-full">{app.name}</p>
                  <Badge variant="secondary" className="mt-1 text-xs">
                    {CATEGORY_LABELS[app.category as keyof typeof CATEGORY_LABELS] || app.category}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">
                    {app._count.screens} screens
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Screens Section */}
        {screens.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold mb-4">Screens ({screens.length})</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4">
              {screens.map((screen) => (
                <Link
                  key={screen.id}
                  href={`/apps/${screen.app?.id}`}
                  className="group relative"
                >
                  <div className="relative aspect-[9/19.5] rounded-lg overflow-hidden bg-muted hover:ring-2 hover:ring-primary transition-all">
                    <Image
                      src={screen.imageUrl}
                      alt={screen.app?.name || 'Screen'}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 33vw, (max-width: 1024px) 20vw, 12vw"
                    />
                  </div>
                  <div className="mt-2 flex items-center gap-1">
                    {screen.app?.iconUrl && (
                      <Image
                        src={screen.app.iconUrl}
                        alt={screen.app.name}
                        width={16}
                        height={16}
                        className="rounded"
                      />
                    )}
                    <span className="text-xs truncate">{screen.app?.name}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* No Results */}
        {apps.length === 0 && screens.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No results found for "{query}"</p>
            <p className="text-sm text-muted-foreground mt-2">
              Try different keywords or browse all apps
            </p>
            <Link
              href="/apps"
              className="inline-block mt-4 text-primary hover:underline"
            >
              Browse all apps
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
