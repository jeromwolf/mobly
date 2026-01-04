'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Search, Menu, Loader2, Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useBookmarks } from '@/contexts/BookmarkContext';

interface SearchResult {
  apps: Array<{
    id: string;
    name: string;
    icon_url: string | null;
    category: string;
    screen_count: number;
  }>;
  screens: Array<{
    id: string;
    image_url: string;
    ui_pattern: string | null;
    app: {
      id: string;
      name: string;
      icon_url: string | null;
    } | null;
  }>;
}

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const router = useRouter();
  const { bookmarks } = useBookmarks();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Debounced search
  useEffect(() => {
    if (query.length < 2) {
      setResults(null);
      setShowDropdown(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data);
        setShowDropdown(true);
      } catch (error) {
        console.error('Search failed:', error);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && query.length >= 2) {
      setShowDropdown(false);
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
    if (e.key === 'Escape') {
      setShowDropdown(false);
    }
  };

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
        <div className="flex-1 max-w-md mx-auto relative" ref={searchRef}>
          <div className="relative">
            {isLoading ? (
              <Loader2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground animate-spin" />
            ) : (
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            )}
            <Input
              type="search"
              placeholder="앱 또는 UI 패턴 검색..."
              className="pl-9 w-full"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => query.length >= 2 && results && setShowDropdown(true)}
            />
          </div>

          {/* Search Dropdown */}
          {showDropdown && results && (results.apps.length > 0 || results.screens.length > 0) && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-background border rounded-lg shadow-lg max-h-96 overflow-y-auto z-50">
              {/* Apps */}
              {results.apps.length > 0 && (
                <div className="p-2">
                  <p className="text-xs font-medium text-muted-foreground px-2 py-1">Apps</p>
                  {results.apps.slice(0, 5).map((app) => (
                    <Link
                      key={app.id}
                      href={`/apps/${app.id}`}
                      className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-muted transition-colors"
                      onClick={() => setShowDropdown(false)}
                    >
                      {app.icon_url ? (
                        <Image
                          src={app.icon_url}
                          alt={app.name}
                          width={32}
                          height={32}
                          className="rounded-lg"
                        />
                      ) : (
                        <div className="w-8 h-8 bg-muted rounded-lg" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{app.name}</p>
                        <p className="text-xs text-muted-foreground">{app.screen_count} screens</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* Screens */}
              {results.screens.length > 0 && (
                <div className="p-2 border-t">
                  <p className="text-xs font-medium text-muted-foreground px-2 py-1">Screens</p>
                  <div className="grid grid-cols-4 gap-2 p-2">
                    {results.screens.slice(0, 8).map((screen) => (
                      <Link
                        key={screen.id}
                        href={`/apps/${screen.app?.id}`}
                        className="relative aspect-[9/16] rounded overflow-hidden hover:ring-2 hover:ring-primary transition-all"
                        onClick={() => setShowDropdown(false)}
                      >
                        <Image
                          src={screen.image_url}
                          alt={screen.app?.name || 'Screen'}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* View All */}
              <div className="p-2 border-t">
                <Button
                  variant="ghost"
                  className="w-full text-sm"
                  onClick={() => {
                    setShowDropdown(false);
                    router.push(`/search?q=${encodeURIComponent(query)}`);
                  }}
                >
                  View all results for "{query}"
                </Button>
              </div>
            </div>
          )}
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
            href="/compare"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            비교
          </Link>
        </nav>

        {/* 북마크 버튼 */}
        <Link href="/bookmarks" className="relative">
          <Button variant="ghost" size="icon">
            <Bookmark className="h-5 w-5" />
            {bookmarks.length > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                {bookmarks.length > 99 ? '99+' : bookmarks.length}
              </span>
            )}
          </Button>
        </Link>

        {/* 로그인 버튼 */}
        <Button variant="outline" size="sm">
          로그인
        </Button>
      </div>
    </header>
  );
}
