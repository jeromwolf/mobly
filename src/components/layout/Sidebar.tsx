'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  AppCategory,
  UIPattern,
  Platform,
  CATEGORY_LABELS,
  PATTERN_LABELS,
  PLATFORM_LABELS,
} from '@/types';

interface FilterSection {
  title: string;
  items: { value: string; label: string }[];
}

interface SidebarProps {
  selectedCategories: AppCategory[];
  selectedPatterns: UIPattern[];
  selectedPlatforms: Platform[];
  onCategoryChange: (categories: AppCategory[]) => void;
  onPatternChange: (patterns: UIPattern[]) => void;
  onPlatformChange: (platforms: Platform[]) => void;
}

export function Sidebar({
  selectedCategories,
  selectedPatterns,
  selectedPlatforms,
  onCategoryChange,
  onPatternChange,
  onPlatformChange,
}: SidebarProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>([
    'category',
    'pattern',
    'platform',
  ]);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const toggleCategory = (category: AppCategory) => {
    onCategoryChange(
      selectedCategories.includes(category)
        ? selectedCategories.filter((c) => c !== category)
        : [...selectedCategories, category]
    );
  };

  const togglePattern = (pattern: UIPattern) => {
    onPatternChange(
      selectedPatterns.includes(pattern)
        ? selectedPatterns.filter((p) => p !== pattern)
        : [...selectedPatterns, pattern]
    );
  };

  const togglePlatform = (platform: Platform) => {
    onPlatformChange(
      selectedPlatforms.includes(platform)
        ? selectedPlatforms.filter((p) => p !== platform)
        : [...selectedPlatforms, platform]
    );
  };

  const categories = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
    value,
    label,
  }));

  const patterns = Object.entries(PATTERN_LABELS).map(([value, label]) => ({
    value,
    label,
  }));

  const platforms = Object.entries(PLATFORM_LABELS).map(([value, label]) => ({
    value,
    label,
  }));

  const totalFilters =
    selectedCategories.length +
    selectedPatterns.length +
    selectedPlatforms.length;

  return (
    <aside className="w-64 border-r bg-background hidden md:block">
      <ScrollArea className="h-[calc(100vh-3.5rem)]">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">필터</h2>
            {totalFilters > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  onCategoryChange([]);
                  onPatternChange([]);
                  onPlatformChange([]);
                }}
              >
                초기화
              </Button>
            )}
          </div>

          {totalFilters > 0 && (
            <>
              <div className="flex flex-wrap gap-1 mb-4">
                {selectedCategories.map((cat) => (
                  <Badge
                    key={cat}
                    variant="secondary"
                    className="cursor-pointer"
                    onClick={() => toggleCategory(cat)}
                  >
                    {CATEGORY_LABELS[cat]} ×
                  </Badge>
                ))}
                {selectedPatterns.map((pat) => (
                  <Badge
                    key={pat}
                    variant="secondary"
                    className="cursor-pointer"
                    onClick={() => togglePattern(pat)}
                  >
                    {PATTERN_LABELS[pat]} ×
                  </Badge>
                ))}
                {selectedPlatforms.map((plat) => (
                  <Badge
                    key={plat}
                    variant="secondary"
                    className="cursor-pointer"
                    onClick={() => togglePlatform(plat)}
                  >
                    {PLATFORM_LABELS[plat]} ×
                  </Badge>
                ))}
              </div>
              <Separator className="mb-4" />
            </>
          )}

          {/* 카테고리 */}
          <FilterSectionComponent
            title="카테고리"
            sectionKey="category"
            items={categories}
            selectedItems={selectedCategories}
            expanded={expandedSections.includes('category')}
            onToggleSection={() => toggleSection('category')}
            onToggleItem={(value) => toggleCategory(value as AppCategory)}
          />

          <Separator className="my-4" />

          {/* UI 패턴 */}
          <FilterSectionComponent
            title="UI 패턴"
            sectionKey="pattern"
            items={patterns}
            selectedItems={selectedPatterns}
            expanded={expandedSections.includes('pattern')}
            onToggleSection={() => toggleSection('pattern')}
            onToggleItem={(value) => togglePattern(value as UIPattern)}
          />

          <Separator className="my-4" />

          {/* 플랫폼 */}
          <FilterSectionComponent
            title="플랫폼"
            sectionKey="platform"
            items={platforms}
            selectedItems={selectedPlatforms}
            expanded={expandedSections.includes('platform')}
            onToggleSection={() => toggleSection('platform')}
            onToggleItem={(value) => togglePlatform(value as Platform)}
          />
        </div>
      </ScrollArea>
    </aside>
  );
}

interface FilterSectionComponentProps {
  title: string;
  sectionKey: string;
  items: { value: string; label: string }[];
  selectedItems: string[];
  expanded: boolean;
  onToggleSection: () => void;
  onToggleItem: (value: string) => void;
}

function FilterSectionComponent({
  title,
  items,
  selectedItems,
  expanded,
  onToggleSection,
  onToggleItem,
}: FilterSectionComponentProps) {
  return (
    <div>
      <button
        onClick={onToggleSection}
        className="flex items-center justify-between w-full text-sm font-medium mb-2"
      >
        {title}
        {expanded ? (
          <ChevronDown className="h-4 w-4" />
        ) : (
          <ChevronRight className="h-4 w-4" />
        )}
      </button>
      {expanded && (
        <div className="space-y-1">
          {items.map((item) => (
            <button
              key={item.value}
              onClick={() => onToggleItem(item.value)}
              className={`w-full text-left px-2 py-1.5 text-sm rounded-md transition-colors ${
                selectedItems.includes(item.value)
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
