import 'dotenv/config';
import { PrismaClient, UIPattern } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const connectionString = process.env.DATABASE_URL!;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// 스크린샷 없는 앱들의 검색어
const appsToFix = [
  { id: 'yanolja', search: '야놀자' },
  { id: 'app_1767543137763', search: '번개장터' },
  { id: 'app_1767543231127', search: '잡플래닛' },
  { id: 'baemin', search: '배달의민족' },
  { id: 'ohouse', search: '오늘의집' },
  { id: 'app_1767543138387', search: '중고나라' },
  { id: 'app_1767543134959', search: '에이블리' },
  { id: 'app_1767543141157', search: '밀리의서재' },
  { id: 'app_1767543229801', search: '원티드' },
  { id: 'app_1767543222826', search: '굿닥' },
  { id: 'kakaono1kakao', search: '카카오맵' },
  { id: 'no1', search: '직방' },
  { id: 'ssgcom쓱닷컴', search: 'SSG닷컴' },
  { id: 'tving', search: '티빙' },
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

async function main() {
  console.log('🔧 스크린샷 누락 앱 수정 시작...\n');

  let fixedApps = 0;
  let addedScreens = 0;

  for (const appInfo of appsToFix) {
    console.log(`🔎 "${appInfo.search}" 검색 중...`);

    await new Promise(resolve => setTimeout(resolve, 500));

    const appData = await searchAppStore(appInfo.search);

    if (!appData) {
      console.log(`   ❌ App Store에서 찾을 수 없음\n`);
      continue;
    }

    const screenshots = appData.screenshotUrls || [];

    if (screenshots.length === 0) {
      console.log(`   ⚠️ 스크린샷 없음\n`);
      continue;
    }

    // 기존 스크린샷 확인
    const existingScreens = await prisma.screen.count({
      where: { appId: appInfo.id }
    });

    if (existingScreens > 0) {
      console.log(`   ⏭️ 이미 ${existingScreens}개 스크린샷 있음\n`);
      continue;
    }

    // 스크린샷 추가
    const flowId = `${appInfo.id}-main-${Date.now()}`;
    const screensToAdd = screenshots.slice(0, 8);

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

    // 앱 아이콘 업데이트 (없는 경우)
    const app = await prisma.app.findUnique({ where: { id: appInfo.id } });
    if (app && !app.iconUrl) {
      await prisma.app.update({
        where: { id: appInfo.id },
        data: {
          iconUrl: appData.artworkUrl512 || appData.artworkUrl100,
        },
      });
    }

    fixedApps++;
    console.log(`   ✅ ${screensToAdd.length}개 스크린샷 추가\n`);
  }

  console.log('='.repeat(50));
  console.log(`📊 수정 결과:`);
  console.log(`   수정된 앱: ${fixedApps}개`);
  console.log(`   추가된 스크린샷: ${addedScreens}개`);

  // 최종 확인
  const appsWithoutScreens = await prisma.app.findMany({
    where: {
      screens: {
        none: {}
      }
    },
    select: { id: true, name: true }
  });

  if (appsWithoutScreens.length > 0) {
    console.log(`\n⚠️ 아직 스크린샷 없는 앱 ${appsWithoutScreens.length}개:`);
    appsWithoutScreens.forEach(app => {
      console.log(`   - ${app.name} (${app.id})`);
    });
  } else {
    console.log(`\n✅ 모든 앱에 스크린샷 있음!`);
  }
  console.log('='.repeat(50));
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
