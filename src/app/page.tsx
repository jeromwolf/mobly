import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Smartphone, Layers, Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/layout/Header';
import { prisma } from '@/lib/prisma';
import { CATEGORY_LABELS, AppCategory } from '@/types';
import { AnimatedHero, AnimatedItem, AnimatedStats } from '@/components/motion/AnimatedHero';
import { AnimatedGrid, AnimatedGridItem } from '@/components/motion/AnimatedCard';
import { ScrollSection, ScrollReveal, ScrollProgress, ScrollStagger, ScrollStaggerItem } from '@/components/motion/ScrollAnimations';

export const dynamic = 'force-dynamic';

// 카테고리 목록
const categories = [
  { name: 'Finance', slug: 'finance' },
  { name: 'Commerce', slug: 'commerce' },
  { name: 'Social', slug: 'social' },
  { name: 'Delivery', slug: 'delivery' },
  { name: 'Travel', slug: 'travel' },
  { name: 'Utility', slug: 'utility' },
];

export default async function Home() {
  // 실제 데이터 가져오기
  const [appCount, screenCount, popularApps, categoryCounts] = await Promise.all([
    prisma.app.count(),
    prisma.screen.count(),
    prisma.app.findMany({
      take: 6,
      include: {
        _count: {
          select: { screens: true },
        },
      },
      orderBy: {
        screens: {
          _count: 'desc',
        },
      },
    }),
    prisma.app.groupBy({
      by: ['category'],
      _count: true,
    }),
  ]);

  // 카테고리별 앱 수 매핑
  const categoryCountMap = categoryCounts.reduce((acc, item) => {
    acc[item.category] = item._count;
    return acc;
  }, {} as Record<string, number>);

  // 통계 데이터
  const stats = [
    { label: 'Apps', value: `${appCount}+`, icon: Smartphone },
    { label: 'Screens', value: `${screenCount}+`, icon: Layers },
    { label: 'Collections', value: 'Unlimited', icon: Bookmark },
  ];
  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <Header />

      <main>
        {/* 히어로 섹션 */}
        <section className="py-20 px-4">
          <AnimatedHero>
            <AnimatedItem>
              <Badge variant="secondary" className="mb-4">
                Global App UI/UX Design Gallery
              </Badge>
            </AnimatedItem>
            <AnimatedItem>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Discover <span className="text-primary">Design Patterns</span>
                <br />
                from the World&apos;s Best Apps
              </h1>
            </AnimatedItem>
            <AnimatedItem>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Browse UI/UX from Instagram, Toss, Spotify, and more.
                <br />
                Get design inspiration from real-world examples.
              </p>
            </AnimatedItem>
            <AnimatedItem>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <Link href="/screens">
                    Browse Screens
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/apps">Explore Apps</Link>
                </Button>
              </div>
            </AnimatedItem>
          </AnimatedHero>
        </section>

        {/* 통계 섹션 */}
        <section className="py-12 px-4 border-y bg-muted/30">
          <AnimatedStats>
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-3 gap-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <stat.icon className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedStats>
        </section>

        {/* 카테고리 섹션 */}
        <ScrollSection className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <h2 className="text-2xl font-bold mb-8">Browse by Category</h2>
            </ScrollReveal>
            <ScrollStagger className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <ScrollStaggerItem key={category.slug}>
                  <Link
                    href={`/screens?category=${category.slug}`}
                    className="group block p-4 rounded-lg border bg-card hover:border-primary hover:-translate-y-1 transition-all"
                  >
                    <h3 className="font-medium group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {categoryCountMap[category.slug] || 0} apps
                    </p>
                  </Link>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          </div>
        </ScrollSection>

        {/* 인기 앱 섹션 */}
        <ScrollSection className="py-16 px-4 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold">Popular Apps</h2>
                <Button variant="ghost" asChild>
                  <Link href="/apps">
                    View All
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </ScrollReveal>
            <ScrollStagger className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4" staggerDelay={0.08}>
              {popularApps.map((app) => (
                <ScrollStaggerItem key={app.id}>
                  <Link
                    href={`/apps/${app.id}`}
                    className="block p-4 rounded-lg border bg-card hover:border-primary hover:-translate-y-1 transition-all"
                  >
                    {app.iconUrl ? (
                      <Image
                        src={app.iconUrl}
                        alt={app.name}
                        width={48}
                        height={48}
                        className="rounded-xl mb-3"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-muted mb-3 flex items-center justify-center text-lg font-bold">
                        {app.name.charAt(0)}
                      </div>
                    )}
                    <h3 className="font-medium">{app.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {CATEGORY_LABELS[app.category as AppCategory] || app.category}
                    </p>
                  </Link>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          </div>
        </ScrollSection>

        {/* CTA 섹션 */}
        <ScrollSection className="py-20 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="text-2xl font-bold mb-4">
                Save Your Design Inspiration
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-muted-foreground mb-8">
                Bookmark your favorite screens and access them anytime.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <Button size="lg" asChild>
                <Link href="/screens">Start Browsing</Link>
              </Button>
            </ScrollReveal>
          </div>
        </ScrollSection>
      </main>

      {/* 푸터 */}
      <ScrollReveal>
        <footer className="border-t py-8 px-4">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2026 Mobly. Made with care.
            </p>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
              <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
            </div>
          </div>
        </footer>
      </ScrollReveal>
    </div>
  );
}
