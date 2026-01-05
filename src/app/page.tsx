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
  { name: '금융', slug: 'finance' },
  { name: '커머스', slug: 'commerce' },
  { name: '소셜', slug: 'social' },
  { name: '배달/음식', slug: 'delivery' },
  { name: '여행', slug: 'travel' },
  { name: '유틸리티', slug: 'utility' },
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
    { label: '앱', value: `${appCount}+`, icon: Smartphone },
    { label: '스크린', value: `${screenCount}+`, icon: Layers },
    { label: '컬렉션', value: '무제한', icon: Bookmark },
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
                한국 앱 UI/UX 디자인 갤러리
              </Badge>
            </AnimatedItem>
            <AnimatedItem>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                한국 인기 앱들의
                <br />
                <span className="text-primary">디자인 패턴</span>을 탐색하세요
              </h1>
            </AnimatedItem>
            <AnimatedItem>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                토스, 카카오뱅크, 쿠팡 등 한국 대표 앱들의 UI/UX를 분석하고
                <br />
                실제 사례에서 디자인 영감을 얻으세요.
              </p>
            </AnimatedItem>
            <AnimatedItem>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <Link href="/screens">
                    스크린 탐색하기
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/apps">앱 둘러보기</Link>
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
              <h2 className="text-2xl font-bold mb-8">카테고리별 탐색</h2>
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
                      {categoryCountMap[category.slug] || 0}개 앱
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
                <h2 className="text-2xl font-bold">인기 앱</h2>
                <Button variant="ghost" asChild>
                  <Link href="/apps">
                    전체 보기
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
                디자인 영감을 저장하세요
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-muted-foreground mb-8">
                마음에 드는 스크린을 북마크에 저장하고 언제든지 확인하세요.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <Button size="lg" asChild>
                <Link href="/screens">스크린 탐색하기</Link>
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
              © 2026 Korean App Gallery. Made with ❤️
            </p>
            <div className="flex gap-4 text-sm text-muted-foreground">
              <Link href="/about" className="hover:text-foreground transition-colors">소개</Link>
              <Link href="/privacy" className="hover:text-foreground transition-colors">개인정보처리방침</Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">이용약관</Link>
            </div>
          </div>
        </footer>
      </ScrollReveal>
    </div>
  );
}
