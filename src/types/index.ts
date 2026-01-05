// 앱 카테고리
export type AppCategory =
  | 'finance'      // 금융
  | 'commerce'     // 커머스
  | 'social'       // 소셜
  | 'delivery'     // 배달/음식
  | 'travel'       // 여행
  | 'utility'      // 유틸리티
  | 'entertainment' // 엔터테인먼트
  | 'health'       // 건강/피트니스
  | 'education';   // 교육

// 카테고리 배열 (유효성 검사용)
export const APP_CATEGORIES: AppCategory[] = [
  'finance',
  'commerce',
  'social',
  'delivery',
  'travel',
  'utility',
  'entertainment',
  'health',
  'education',
];

// UI 패턴
export type UIPattern =
  | 'login'
  | 'signup'
  | 'onboarding'
  | 'home'
  | 'search'
  | 'profile'
  | 'settings'
  | 'checkout'
  | 'product-detail'
  | 'list'
  | 'notification'
  | 'modal'
  | 'empty-state'
  | 'error';

// 플랫폼
export type Platform = 'ios' | 'android' | 'web';

// 앱 정보
export interface App {
  id: string;
  name: string;
  name_en?: string | null;
  icon_url?: string | null;
  category: AppCategory;
  platform: Platform;
  app_store_url?: string | null;
  play_store_url?: string | null;
  description?: string | null;
  created_at: string;
  updated_at?: string | null;
  screen_count?: number;
}

// 스크린샷
export interface Screen {
  id: string;
  app_id: string;
  image_url: string;
  thumbnail_url?: string | null;
  ui_pattern?: UIPattern | null;
  flow_id?: string | null;
  flow_order?: number | null;
  tags?: string[];
  created_at: string;
  app?: App | null;
}

// 컬렉션
export interface Collection {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  is_public: boolean;
  created_at: string;
  screen_count?: number;
}

// 사용자
export interface User {
  id: string;
  email?: string;
  nickname?: string;
  avatar_url?: string;
  created_at: string;
}

// 필터 옵션
export interface FilterOptions {
  categories: AppCategory[];
  patterns: UIPattern[];
  platforms: Platform[];
}

// 카테고리 한글 매핑
export const CATEGORY_LABELS: Record<AppCategory, string> = {
  finance: '금융',
  commerce: '커머스',
  social: '소셜',
  delivery: '배달/음식',
  travel: '여행',
  utility: '유틸리티',
  entertainment: '엔터테인먼트',
  health: '건강/피트니스',
  education: '교육',
};

// UI 패턴 한글 매핑
export const PATTERN_LABELS: Record<UIPattern, string> = {
  login: '로그인',
  signup: '회원가입',
  onboarding: '온보딩',
  home: '홈',
  search: '검색',
  profile: '프로필',
  settings: '설정',
  checkout: '결제',
  'product-detail': '상품 상세',
  list: '리스트',
  notification: '알림',
  modal: '모달',
  'empty-state': '빈 상태',
  error: '에러',
};

// 플랫폼 한글 매핑
export const PLATFORM_LABELS: Record<Platform, string> = {
  ios: 'iOS',
  android: 'Android',
  web: 'Web',
};
