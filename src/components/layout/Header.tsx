'use client';

import Link from 'next/link';
import { Search, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center px-4 gap-4">
        {/* 모바일 메뉴 버튼 */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* 로고 */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-primary">K</span>
          <span className="hidden sm:inline">Korean App Gallery</span>
          <span className="sm:hidden">KAG</span>
        </Link>

        {/* 검색바 */}
        <div className="flex-1 max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="앱 또는 UI 패턴 검색..."
              className="pl-9 w-full"
            />
          </div>
        </div>

        {/* 네비게이션 */}
        <nav className="hidden md:flex items-center gap-4">
          <Link
            href="/screens"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            스크린
          </Link>
          <Link
            href="/apps"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            앱
          </Link>
          <Link
            href="/collections"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            컬렉션
          </Link>
        </nav>

        {/* 로그인 버튼 */}
        <Button variant="outline" size="sm">
          로그인
        </Button>
      </div>
    </header>
  );
}
