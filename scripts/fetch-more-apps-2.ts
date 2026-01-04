import 'dotenv/config';
import { PrismaClient, UIPattern, AppCategory, Platform } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const connectionString = process.env.DATABASE_URL!;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// 추가할 앱 목록 (2차)
const appsToAdd = [
  // 금융 추가
  { search: 'NH올원뱅크', category: 'finance' as AppCategory },
  { search: '우리은행', category: 'finance' as AppCategory },
  { search: '케이뱅크', category: 'finance' as AppCategory },
  { search: '토스뱅크', category: 'finance' as AppCategory },
  { search: '카카오페이', category: 'finance' as AppCategory },
  { search: '네이버페이', category: 'finance' as AppCategory },

  // 커머스 추가
  { search: '29CM', category: 'commerce' as AppCategory },
  { search: '에이블리', category: 'commerce' as AppCategory },
  { search: '브랜디', category: 'commerce' as AppCategory },
  { search: 'G마켓', category: 'commerce' as AppCategory },
  { search: '위메프', category: 'commerce' as AppCategory },
  { search: '번개장터', category: 'commerce' as AppCategory },
  { search: '중고나라', category: 'commerce' as AppCategory },

  // 음식/카페
  { search: '스타벅스', category: 'delivery' as AppCategory },
  { search: '메가MGC커피', category: 'delivery' as AppCategory },

  // 교육
  { search: '클래스101', category: 'education' as AppCategory },
  { search: '밀리의서재', category: 'education' as AppCategory },
  { search: '리디', category: 'education' as AppCategory },
  { search: '윌라', category: 'education' as AppCategory },

  // 소셜/커뮤니티
  { search: '블라인드', category: 'social' as AppCategory },
  { search: '틱톡', category: 'social' as AppCategory },

  // 유틸리티
  { search: '토스 인슈어런스', category: 'utility' as AppCategory },
  { search: '뱅크샐러드', category: 'utility' as AppCategory },
  { search: '굿닥', category: 'health' as AppCategory },
  { search: '똑닥', category: 'health' as AppCategory },

  // 여행/교통
  { search: '카카오버스', category: 'travel' as AppCategory },
  { search: '지하철종결자', category: 'travel' as AppCategory },
  { search: '스카이스캐너', category: 'travel' as AppCategory },

  // 취업/커리어
  { search: '원티드', category: 'utility' as AppCategory },
  { search: '잡플래닛', category: 'utility' as AppCategory },
  { search: '사람인', category: 'utility' as AppCategory },
  { search: '잡코리아', category: 'utility' as AppCategory },

  // 부동산
  { search: '직방', category: 'utility' as AppCategory },
  { search: '다방', category: 'utility' as AppCategory },
  { search: '호갱노노', category: 'utility' as AppCategory },

  // 기타
  { search: '숨고', category: 'utility' as AppCategory },
  { search: '크몽', category: 'utility' as AppCategory },
  { search: '배달특급', category: 'delivery' as AppCategory },
];

function guessPattern(index: number): UIPattern {
  const patterns: UIPattern[] = ['home', 'list', 'search', 'profile', 'settings', 'product_detail', 'checkout', 'notification'];
  return patterns[index % patterns.length];
}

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

function generateAppId(trackName: string): string {
  return trackName
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .substring(0, 25) || `app_${Date.now()}`;
}

async function main() {
  console.log('🔍 App Store에서 추가 앱 검색 시작...\n');

  let addedApps = 0;
  let addedScreens = 0;
  let skipped = 0;

  for (const appInfo of appsToAdd) {
    console.log(`🔎 "${appInfo.search}" 검색 중...`);

    const appData = await searchAppStore(appInfo.search);

    if (!appData) {
      console.log(`   ❌ 찾을 수 없음\n`);
      continue;
    }

    const appId = generateAppId(appData.trackName);

    // 이미 존재하는지 확인
    const existingApp = await prisma.app.findUnique({ where: { id: appId } });
    if (existingApp) {
      console.log(`   ⏭️ 이미 존재함: ${appData.trackName}\n`);
      skipped++;
      continue;
    }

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
      console.log(`   ✅ 앱 추가: ${appData.trackName}`);

      const screenshots = appData.screenshotUrls || [];
      if (screenshots.length > 0) {
        const flowId = `${appId}-main-${Date.now()}`;
        const screensToAdd = screenshots.slice(0, 8);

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
    await new Promise(resolve => setTimeout(resolve, 300));
  }

  console.log('\n' + '='.repeat(50));
  console.log('📊 수집 결과:');
  console.log(`   새로 추가된 앱: ${addedApps}개`);
  console.log(`   새로 추가된 스크린: ${addedScreens}개`);
  console.log(`   건너뛴 앱: ${skipped}개`);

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
