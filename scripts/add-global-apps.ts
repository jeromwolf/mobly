import 'dotenv/config';
import { PrismaClient, UIPattern, AppCategory, Platform } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const connectionString = process.env.DATABASE_URL!;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// 글로벌 인기 앱 목록 (스크린샷이 있는 앱들)
const appsToAdd = [
  // 여행
  { search: 'Airbnb', category: 'travel' as AppCategory, id: 'airbnb' },
  { search: 'Booking.com', category: 'travel' as AppCategory, id: 'booking' },
  { search: 'Expedia', category: 'travel' as AppCategory, id: 'expedia' },

  // 배달/음식
  { search: 'Uber Eats', category: 'delivery' as AppCategory, id: 'ubereats' },
  { search: 'DoorDash', category: 'delivery' as AppCategory, id: 'doordash' },

  // 유틸리티
  { search: 'Uber', category: 'utility' as AppCategory, id: 'uber' },
  { search: 'Google Maps', category: 'utility' as AppCategory, id: 'googlemaps' },
  { search: 'Notion', category: 'utility' as AppCategory, id: 'notion' },
  { search: 'Slack', category: 'utility' as AppCategory, id: 'slack' },

  // 엔터테인먼트
  { search: 'Spotify', category: 'entertainment' as AppCategory, id: 'spotify' },
  { search: 'Disney+', category: 'entertainment' as AppCategory, id: 'disneyplus' },
  { search: 'HBO Max', category: 'entertainment' as AppCategory, id: 'hbomax' },
  { search: 'Twitch', category: 'entertainment' as AppCategory, id: 'twitch' },

  // 소셜
  { search: 'Twitter', category: 'social' as AppCategory, id: 'twitter' },
  { search: 'Snapchat', category: 'social' as AppCategory, id: 'snapchat' },
  { search: 'Discord', category: 'social' as AppCategory, id: 'discord' },
  { search: 'Reddit', category: 'social' as AppCategory, id: 'reddit' },
  { search: 'Pinterest', category: 'social' as AppCategory, id: 'pinterest' },
  { search: 'LinkedIn', category: 'social' as AppCategory, id: 'linkedin' },
  { search: 'Threads', category: 'social' as AppCategory, id: 'threads' },
  { search: 'BeReal', category: 'social' as AppCategory, id: 'bereal' },

  // 금융
  { search: 'Venmo', category: 'finance' as AppCategory, id: 'venmo' },
  { search: 'Cash App', category: 'finance' as AppCategory, id: 'cashapp' },
  { search: 'Robinhood', category: 'finance' as AppCategory, id: 'robinhood' },
  { search: 'Revolut', category: 'finance' as AppCategory, id: 'revolut' },

  // 커머스
  { search: 'Shopify', category: 'commerce' as AppCategory, id: 'shopify' },
  { search: 'Etsy', category: 'commerce' as AppCategory, id: 'etsy' },
  { search: 'eBay', category: 'commerce' as AppCategory, id: 'ebay' },
  { search: 'Shein', category: 'commerce' as AppCategory, id: 'shein' },
  { search: 'Wish', category: 'commerce' as AppCategory, id: 'wish' },

  // 건강
  { search: 'Strava', category: 'health' as AppCategory, id: 'strava' },
  { search: 'MyFitnessPal', category: 'health' as AppCategory, id: 'myfitnesspal' },
  { search: 'Headspace', category: 'health' as AppCategory, id: 'headspace' },
  { search: 'Calm', category: 'health' as AppCategory, id: 'calm' },
  { search: 'Peloton', category: 'health' as AppCategory, id: 'peloton' },

  // 교육
  { search: 'Coursera', category: 'education' as AppCategory, id: 'coursera' },
  { search: 'Udemy', category: 'education' as AppCategory, id: 'udemy' },
];

// UI 패턴 추정 함수
function guessPattern(index: number): UIPattern {
  const patterns: UIPattern[] = ['home', 'list', 'search', 'profile', 'settings', 'product_detail', 'checkout', 'notification'];
  return patterns[index % patterns.length];
}

// App Store 검색 API 호출
async function searchAppStore(term: string): Promise<any | null> {
  try {
    // US 앱스토어에서 검색 (글로벌 앱은 US에 스크린샷이 더 많음)
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&country=us&entity=software&limit=1`;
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
  console.log('🌍 글로벌 인기 앱 추가 시작...\n');

  let addedApps = 0;
  let addedScreens = 0;
  let skippedApps = 0;
  let noScreenshots = 0;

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

    // 스크린샷이 없으면 스킵
    const screenshots = appData.screenshotUrls || [];
    if (screenshots.length === 0) {
      console.log(`   ⚠️ 스크린샷 없음 - 스킵\n`);
      noScreenshots++;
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
      console.log(`   📸 ${screensToAdd.length}개 스크린샷 추가\n`);
    } catch (error) {
      console.log(`   ❌ 오류: ${error}\n`);
    }

    // API 요청 간격
    await new Promise(resolve => setTimeout(resolve, 300));
  }

  // 최종 결과
  console.log('\n' + '='.repeat(50));
  console.log('📊 수집 결과:');
  console.log(`   새로 추가된 앱: ${addedApps}개`);
  console.log(`   새로 추가된 스크린: ${addedScreens}개`);
  console.log(`   이미 존재하여 스킵: ${skippedApps}개`);
  console.log(`   스크린샷 없어서 스킵: ${noScreenshots}개`);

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
