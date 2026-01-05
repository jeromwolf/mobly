import 'dotenv/config';
import { PrismaClient, UIPattern, AppCategory, Platform } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const connectionString = process.env.DATABASE_URL!;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// 추가할 인기 앱 목록
const appsToAdd = [
  // 배달/음식
  { search: '배달의민족', category: 'delivery' as AppCategory, id: 'baemin' },

  // 여행
  { search: '야놀자', category: 'travel' as AppCategory, id: 'yanolja' },

  // 유틸리티
  { search: '카카오맵', category: 'utility' as AppCategory, id: 'kakaomap' },

  // 소셜/커머스
  { search: '번개장터', category: 'commerce' as AppCategory, id: 'bunjang' },

  // 커머스
  { search: '오늘의집', category: 'commerce' as AppCategory, id: 'ohouse' },
  { search: 'SSG닷컴', category: 'commerce' as AppCategory, id: 'ssg' },
  { search: '11번가', category: 'commerce' as AppCategory, id: 'street11' },
  { search: '에이블리', category: 'commerce' as AppCategory, id: 'ably' },

  // 엔터테인먼트
  { search: '티빙', category: 'entertainment' as AppCategory, id: 'tving' },
  { search: '웨이브', category: 'entertainment' as AppCategory, id: 'wavve' },
  { search: '플로', category: 'entertainment' as AppCategory, id: 'flo' },
  { search: '밀리의서재', category: 'entertainment' as AppCategory, id: 'millie' },

  // 금융
  { search: '토스증권', category: 'finance' as AppCategory, id: 'tosssec' },
  { search: '카카오뱅크 미니', category: 'finance' as AppCategory, id: 'kakaomini' },

  // 건강
  { search: '나이키 런 클럽', category: 'health' as AppCategory, id: 'nikerun' },
  { search: '삼성 헬스', category: 'health' as AppCategory, id: 'shealth' },

  // 교육
  { search: '듀오링고', category: 'education' as AppCategory, id: 'duolingo' },
  { search: '클래스101', category: 'education' as AppCategory, id: 'class101' },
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
  console.log('🔍 인기 앱 추가 시작...\n');

  let addedApps = 0;
  let addedScreens = 0;
  let skippedApps = 0;

  for (const appInfo of appsToAdd) {
    console.log(`🔎 "${appInfo.search}" 검색 중...`);

    // 이미 존재하는지 확인
    const existingApp = await prisma.app.findUnique({ where: { id: appInfo.id } });
    if (existingApp) {
      console.log(`   ⏭️ 이미 존재함: ${existingApp.name}\n`);
      skippedApps++;
      continue;
    }

    const appData = await searchAppStore(appInfo.search);

    if (!appData) {
      console.log(`   ❌ 찾을 수 없음\n`);
      continue;
    }

    // 앱 생성
    try {
      await prisma.app.create({
        data: {
          id: appInfo.id,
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
      console.log(`   ✅ 앱 추가: ${appData.trackName}`);

      // 스크린샷 추가
      const screenshots = appData.screenshotUrls || [];
      if (screenshots.length > 0) {
        const flowId = `${appInfo.id}-main-${Date.now()}`;
        const screensToAdd = screenshots.slice(0, 8); // 최대 8개

        for (let i = 0; i < screensToAdd.length; i++) {
          await prisma.screen.create({
            data: {
              appId: appInfo.id,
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
  console.log(`   이미 존재하여 스킵: ${skippedApps}개`);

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
