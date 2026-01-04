import 'dotenv/config';
import { PrismaClient, UIPattern, AppCategory, Platform } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const connectionString = process.env.DATABASE_URL!;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// 추가할 앱 목록 (3차 - 나머지)
const appsToAdd = [
  // 건강
  { search: '굿닥', category: 'health' as AppCategory },
  { search: '똑닥', category: 'health' as AppCategory },
  { search: '나이키 런 클럽', category: 'health' as AppCategory },

  // 여행/교통
  { search: '카카오버스', category: 'travel' as AppCategory },
  { search: '스카이스캐너', category: 'travel' as AppCategory },

  // 취업/커리어
  { search: '원티드', category: 'utility' as AppCategory },
  { search: '잡플래닛', category: 'utility' as AppCategory },
  { search: '사람인', category: 'utility' as AppCategory },

  // 부동산
  { search: '직방', category: 'utility' as AppCategory },
  { search: '다방', category: 'utility' as AppCategory },
  { search: '호갱노노', category: 'utility' as AppCategory },

  // 기타
  { search: '숨고', category: 'utility' as AppCategory },
  { search: '크몽', category: 'utility' as AppCategory },
  { search: '인스타그램', category: 'social' as AppCategory },
  { search: '유튜브', category: 'entertainment' as AppCategory },
  { search: '페이스북', category: 'social' as AppCategory },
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
  console.log('🔍 App Store에서 추가 앱 검색 시작 (3차)...\n');

  let addedApps = 0;
  let addedScreens = 0;

  for (const appInfo of appsToAdd) {
    console.log(`🔎 "${appInfo.search}" 검색 중...`);

    // 더 긴 딜레이
    await new Promise(resolve => setTimeout(resolve, 1000));

    const appData = await searchAppStore(appInfo.search);

    if (!appData) {
      console.log(`   ❌ 찾을 수 없음\n`);
      continue;
    }

    const appId = generateAppId(appData.trackName);

    const existingApp = await prisma.app.findUnique({ where: { id: appId } });
    if (existingApp) {
      console.log(`   ⏭️ 이미 존재함\n`);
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
        console.log(`   📸 ${screensToAdd.length}개 스크린샷 추가\n`);
      } else {
        console.log(`   ⚠️ 스크린샷 없음\n`);
      }
    } catch (error) {
      console.log(`   ❌ 오류\n`);
    }
  }

  console.log('='.repeat(50));
  const totalApps = await prisma.app.count();
  const totalScreens = await prisma.screen.count();
  console.log(`📱 최종 현황:`);
  console.log(`   총 앱: ${totalApps}개`);
  console.log(`   총 스크린: ${totalScreens}개`);
  console.log(`   이번에 추가: ${addedApps}개 앱, ${addedScreens}개 스크린`);
  console.log('='.repeat(50));
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
