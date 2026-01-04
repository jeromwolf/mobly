'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface BookmarkedScreen {
  id: string;
  image_url: string;
  ui_pattern?: string | null;
  app?: {
    id: string;
    name: string;
    icon_url?: string | null;
    category: string;
  } | null;
  bookmarkedAt: number;
}

interface BookmarkContextType {
  bookmarks: BookmarkedScreen[];
  isBookmarked: (screenId: string) => boolean;
  addBookmark: (screen: Omit<BookmarkedScreen, 'bookmarkedAt'>) => void;
  removeBookmark: (screenId: string) => void;
  toggleBookmark: (screen: Omit<BookmarkedScreen, 'bookmarkedAt'>) => void;
  clearBookmarks: () => void;
}

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

const STORAGE_KEY = 'korean-app-gallery-bookmarks';

export function BookmarkProvider({ children }: { children: ReactNode }) {
  const [bookmarks, setBookmarks] = useState<BookmarkedScreen[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load bookmarks from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setBookmarks(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load bookmarks:', error);
    }
    setIsLoaded(true);
  }, []);

  // Save bookmarks to localStorage when changed
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
      } catch (error) {
        console.error('Failed to save bookmarks:', error);
      }
    }
  }, [bookmarks, isLoaded]);

  const isBookmarked = (screenId: string) => {
    return bookmarks.some((b) => b.id === screenId);
  };

  const addBookmark = (screen: Omit<BookmarkedScreen, 'bookmarkedAt'>) => {
    if (!isBookmarked(screen.id)) {
      setBookmarks((prev) => [
        { ...screen, bookmarkedAt: Date.now() },
        ...prev,
      ]);
    }
  };

  const removeBookmark = (screenId: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== screenId));
  };

  const toggleBookmark = (screen: Omit<BookmarkedScreen, 'bookmarkedAt'>) => {
    if (isBookmarked(screen.id)) {
      removeBookmark(screen.id);
    } else {
      addBookmark(screen);
    }
  };

  const clearBookmarks = () => {
    setBookmarks([]);
  };

  return (
    <BookmarkContext.Provider
      value={{
        bookmarks,
        isBookmarked,
        addBookmark,
        removeBookmark,
        toggleBookmark,
        clearBookmarks,
      }}
    >
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  const context = useContext(BookmarkContext);
  if (context === undefined) {
    throw new Error('useBookmarks must be used within a BookmarkProvider');
  }
  return context;
}
