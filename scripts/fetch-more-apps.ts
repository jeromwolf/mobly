import 'dotenv/config';
import { PrismaClient, UIPattern, AppCategory, Platform } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const connectionString = process.env.DATABASE_URL!;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// 추가할 앱 목록 (검색어, 카테고리)
const appsToAdd = [
  // 금융
  { search: '신한SOL뱅크', category: 'finance' as AppCategory },
  { search: 'KB스타뱅킹', category: 'finance' as AppCategory },
  { search: '하나은행', category: 'finance' as AppCategory },

  // 커머스
  { search: '11번가', category: 'commerce' as AppCategory },
  { search: '올리브영', category: 'commerce' as AppCategory },
  { search: 'SSG닷컴', category: 'commerce' as AppCategory },
  { search: '오늘의집', category: 'commerce' as AppCategory },
  { search: '지그재그', category: 'commerce' as AppCategory },

  // 배달/음식
  { search: '요기요', category: 'delivery' as AppCategory },
  { search: '쿠팡이츠', category: 'delivery' as AppCategory },

  // 여행
  { search: '여기어때', category: 'travel' as AppCategory },
  { search: '트리플', category: 'travel' as AppCategory },

  // 소셜
  { search: '카카오톡', category: 'social' as AppCategory },
  { search: '밴드', category: 'social' as AppCategory },
  { search: '에브리타임', category: 'social' as AppCategory },

  // 유틸리티
  { search: '카카오맵', category: 'utility' as AppCategory },
  { search: '카카오T', category: 'utility' as AppCategory },
  { search: 'T맵', category: 'utility' as AppCategory },

  // 엔터테인먼트
  { search: '멜론', category: 'entertainment' as AppCategory },
  { search: '넷플릭스', category: 'entertainment' as AppCategory },
  { search: '티빙', category: 'entertainment' as AppCategory },
  { search: '왓챠', category: 'entertainment' as AppCategory },

  // 건강
  { search: '캐시워크', category: 'health' as AppCategory },
];

// UI 패턴 추정 함수
function guessPattern(index: number): UIPattern {
  const patterns: UIPattern[] = ['home', 'list', 'search', 'profile', 'settings', 'product_detail', 'checkout', 'notification'];
  return patterns[index % patterns.length];
}

// App Store 검색 API 호출
async function searchAppStore(term: string): Promise<any | null> {
  try {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&country=kr&entity=software&limit=1`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.resultCount > 0) {
      return data.results[0];
    }
    return null;
  } catch (error) {
    console.error(`Error searching for ${term}:`, error);
    return null;
  }
}

async function main() {
  console.log('🔍 App Store에서 앱 검색 시작...\n');

  let addedApps = 0;
  let addedScreens = 0;

  for (const appInfo of appsToAdd) {
    console.log(`🔎 "${appInfo.search}" 검색 중...`);

    const appData = await searchAppStore(appInfo.search);

    if (!appData) {
      console.log(`   ❌ 찾을 수 없음\n`);
      continue;
    }

    // 앱 ID 생성 (영문으로 변환)
    const appId = appData.trackName
      .toLowerCase()
      .replace(/[^a-z0-9가-힣]/g, '')
      .replace(/[가-힣]+/g, (match: string) => {
        // 간단한 한글->영문 변환 (앱 이름용)
        const name = appData.trackName.toLowerCase();
        if (name.includes('신한')) return 'shinhan';
        if (name.includes('하나')) return 'hana';
        if (name.includes('kb') || name.includes('국민')) return 'kb';
        if (name.includes('카카오')) return 'kakao';
        if (name.includes('올리브영')) return 'oliveyoung';
        if (name.includes('오늘의집')) return 'ohouse';
        if (name.includes('지그재그')) return 'zigzag';
        if (name.includes('요기요')) return 'yogiyo';
        if (name.includes('쿠팡이츠')) return 'coupangeats';
        if (name.includes('여기어때')) return 'gccompany';
        if (name.includes('트리플')) return 'triple';
        if (name.includes('밴드')) return 'band';
        if (name.includes('에브리타임')) return 'everytime';
        if (name.includes('멜론')) return 'melon';
        if (name.includes('티빙')) return 'tving';
        if (name.includes('왓챠')) return 'watcha';
        if (name.includes('캐시워크')) return 'cashwalk';
        if (name.includes('t맵') || name.includes('티맵')) return 'tmap';
        return match.substring(0, 10);
      })
      .substring(0, 30) || `app_${Date.now()}`;

    // 이미 존재하는지 확인
    const existingApp = await prisma.app.findUnique({ where: { id: appId } });
    if (existingApp) {
      console.log(`   ⏭️ 이미 존재함: ${appData.trackName}\n`);
      continue;
    }

    // 앱 생성
    try {
      await prisma.app.create({
        data: {
          id: appId,
          name: appData.trackName,
          nameEn: appData.trackName,
          iconUrl: appData.artworkUrl512 || appData.artworkUrl100,
          category: appInfo.category,
          platform: 'ios' as Platform,
          appStoreUrl: appData.trackViewUrl,
          description: appData.description?.substring(0, 200),
        },
      });
      addedApps++;
      console.log(`   ✅ 앱 추가: ${appData.trackName} (${appId})`);

      // 스크린샷 추가
      const screenshots = appData.screenshotUrls || [];
      if (screenshots.length > 0) {
        const flowId = `${appId}-main-${Date.now()}`;
        const screensToAdd = screenshots.slice(0, 8); // 최대 8개

        for (let i = 0; i < screensToAdd.length; i++) {
          await prisma.screen.create({
            data: {
              appId,
              imageUrl: screensToAdd[i],
              uiPattern: guessPattern(i),
              flowId,
              flowOrder: i + 1,
            },
          });
          addedScreens++;
        }
        console.log(`   📸 ${screensToAdd.length}개 스크린샷 추가`);
      } else {
        console.log(`   ⚠️ 스크린샷 없음`);
      }
    } catch (error) {
      console.log(`   ❌ 오류: ${error}`);
    }

    console.log('');

    // API 요청 간격
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  // 최종 결과
  console.log('\n' + '='.repeat(50));
  console.log('📊 수집 결과:');
  console.log(`   새로 추가된 앱: ${addedApps}개`);
  console.log(`   새로 추가된 스크린: ${addedScreens}개`);

  const totalApps = await prisma.app.count();
  const totalScreens = await prisma.screen.count();
  console.log(`\n📱 전체 현황:`);
  console.log(`   총 앱: ${totalApps}개`);
  console.log(`   총 스크린: ${totalScreens}개`);
  console.log('='.repeat(50));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
