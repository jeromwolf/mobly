import Link from 'next/link';
import { ArrowRight, Smartphone, Layers, Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/layout/Header';

// 임시 통계 데이터
const stats = [
  { label: '앱', value: '30+', icon: Smartphone },
  { label: '스크린', value: '500+', icon: Layers },
  { label: '컬렉션', value: '무제한', icon: Bookmark },
];

// 카테고리 목록
const categories = [
  { name: '금융', slug: 'finance', count: 8 },
  { name: '커머스', slug: 'commerce', count: 6 },
  { name: '소셜', slug: 'social', count: 5 },
  { name: '배달/음식', slug: 'delivery', count: 4 },
  { name: '여행', slug: 'travel', count: 4 },
  { name: '유틸리티', slug: 'utility', count: 3 },
];

// 인기 앱 목록 (더미 데이터)
const popularApps = [
  { name: '토스', category: '금융' },
  { name: '카카오뱅크', category: '금융' },
  { name: '쿠팡', category: '커머스' },
  { name: '배달의민족', category: '배달' },
  { name: '당근마켓', category: '소셜' },
  { name: '네이버', category: '유틸리티' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* 히어로 섹션 */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              한국 앱 UI/UX 디자인 갤러리
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              한국 인기 앱들의
              <br />
              <span className="text-primary">디자인 패턴</span>을 탐색하세요
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              토스, 카카오뱅크, 쿠팡 등 한국 대표 앱들의 UI/UX를 분석하고
              <br />
              실제 사례에서 디자인 영감을 얻으세요.
            </p>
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
          </div>
        </section>

        {/* 통계 섹션 */}
        <section className="py-12 px-4 border-y bg-muted/30">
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
        </section>

        {/* 카테고리 섹션 */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-8">카테고리별 탐색</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/screens?category=${category.slug}`}
                  className="group p-4 rounded-lg border bg-card hover:border-primary transition-colors"
                >
                  <h3 className="font-medium group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category.count}개 앱
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 인기 앱 섹션 */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">인기 앱</h2>
              <Button variant="ghost" asChild>
                <Link href="/apps">
                  전체 보기
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {popularApps.map((app) => (
                <div
                  key={app.name}
                  className="p-4 rounded-lg border bg-card hover:border-primary transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-muted mb-3 flex items-center justify-center text-lg font-bold">
                    {app.name.charAt(0)}
                  </div>
                  <h3 className="font-medium">{app.name}</h3>
                  <p className="text-sm text-muted-foreground">{app.category}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA 섹션 */}
        <section className="py-20 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">
              디자인 영감을 저장하세요
            </h2>
            <p className="text-muted-foreground mb-8">
              무료 계정을 만들고 마음에 드는 스크린을 컬렉션에 저장하세요.
            </p>
            <Button size="lg">무료로 시작하기</Button>
          </div>
        </section>
      </main>

      {/* 푸터 */}
      <footer className="border-t py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Korean App Gallery. Made with ❤️
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <Link href="/about" className="hover:text-foreground">소개</Link>
            <Link href="/privacy" className="hover:text-foreground">개인정보처리방침</Link>
            <Link href="/terms" className="hover:text-foreground">이용약관</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
