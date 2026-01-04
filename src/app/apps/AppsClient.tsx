'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { AppCard } from '@/components/apps/AppCard';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { App, AppCategory, CATEGORY_LABELS } from '@/types';

interface AppsClientProps {
  initialApps: App[];
}

const categories = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
  value: value as AppCategory,
  label,
}));

export function AppsClient({ initialApps }: AppsClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<AppCategory | null>(null);

  const filteredApps = initialApps.filter((app) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (
        !app.name.toLowerCase().includes(query) &&
        !app.name_en?.toLowerCase().includes(query)
      ) {
        return false;
      }
    }
    if (selectedCategory && app.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  return (
    <main className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">앱 둘러보기</h1>
        <p className="text-muted-foreground">
          한국 인기 앱들의 UI/UX를 탐색하세요
        </p>
      </div>

      {/* 필터 영역 */}
      <div className="mb-6 space-y-4">
        {/* 검색 */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="앱 이름으로 검색..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* 카테고리 필터 */}
        <div className="flex flex-wrap gap-2">
          <Badge
            variant={selectedCategory === null ? 'default' : 'outline'}
            className="cursor-pointer"
            onClick={() => setSelectedCategory(null)}
          >
            전체
          </Badge>
          {categories.map((category) => (
            <Badge
              key={category.value}
              variant={selectedCategory === category.value ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => setSelectedCategory(category.value)}
            >
              {category.label}
            </Badge>
          ))}
        </div>
      </div>

      {/* 앱 개수 */}
      <p className="text-sm text-muted-foreground mb-4">
        {filteredApps.length}개의 앱
      </p>

      {/* 앱 그리드 */}
      {filteredApps.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground">검색 결과가 없습니다</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </main>
  );
}
