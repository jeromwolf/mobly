import 'dotenv/config';
import { PrismaClient, UIPattern } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const connectionString = process.env.DATABASE_URL!;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// 앱별 데이터 정의
const appsData = {
  kakaobank: {
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/70/77/33/707733d7-c915-2659-9caa-4467cc9b35d0/AppIcon_real-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg',
    screenshots: [
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4f/87/97/4f879725-b916-f2db-435a-6f8be0bad0b3/iOS_5.5_01.jpg/392x696bb.jpg', pattern: 'home' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/b9/47/2b/b9472be1-3466-8e3b-b319-939257656143/iOS_5.5_02.jpg/392x696bb.jpg', pattern: 'home' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/29/8b/0f/298b0f89-303b-03a9-db7f-708ea886bbe4/iOS_5.5_03.jpg/392x696bb.jpg', pattern: 'checkout' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c9/55/56/c9555637-617f-a638-9b44-f19f5e0992c6/iOS_5.5_04.jpg/392x696bb.jpg', pattern: 'checkout' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b2/ec/f3/b2ecf31f-c497-057c-db5b-fce9446502ff/iOS_5.5_05.jpg/392x696bb.jpg', pattern: 'list' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b9/e9/7b/b9e97b62-8bc0-3c2c-0769-3e0c57ab70a2/iOS_5.5_06.jpg/392x696bb.jpg', pattern: 'list' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/65/39/39/6539395b-3a3d-5a4c-2ed1-a225dd0012d2/iOS_5.5_07.jpg/392x696bb.jpg', pattern: 'profile' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/01/d6/91/01d691c7-d0f5-284f-8e61-409a30c40128/iOS_5.5_08.jpg/392x696bb.jpg', pattern: 'settings' },
    ],
  },
  coupang: {
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/19/d4/9c/19d49cbe-adbb-d603-dac2-e3a354bed74d/AppIcon-0-0-1x_U007emarketing-0-11-0-sRGB-85-220.png/512x512bb.jpg',
    screenshots: [
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/13/55/f7/1355f70b-7798-8622-3cd2-1a0e0db1edf1/0_APP_IPHONE_55_0.png/392x696bb.png', pattern: 'home' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/93/7d/8e/937d8e5c-f432-f5ee-104b-99bd490c13a3/1_APP_IPHONE_55_1.png/392x696bb.png', pattern: 'search' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/45/98/8d/45988db9-6b12-5d5e-42fb-2b3174935de2/2_APP_IPHONE_55_2.png/392x696bb.png', pattern: 'product_detail' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/53/78/fb/5378fb8f-7f02-8a79-bb98-fe63d0c2383d/3_APP_IPHONE_55_3.png/392x696bb.png', pattern: 'product_detail' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ff/f6/93/fff693c5-35fd-b23d-3273-a50ff098631f/4_APP_IPHONE_55_4.png/392x696bb.png', pattern: 'checkout' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/5b/0a/fc/5b0afcab-688e-ebf3-3c4b-13b2a75120f6/5_APP_IPHONE_55_5.png/392x696bb.png', pattern: 'list' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/9f/22/40/9f22406b-cd81-df69-e367-4fa259b71e43/6_APP_IPHONE_55_6.png/392x696bb.png', pattern: 'list' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f5/0b/bc/f50bbcb5-e0b2-bc9a-d26d-e714eddb13fe/7_APP_IPHONE_55_7.png/392x696bb.png', pattern: 'profile' },
    ],
  },
  daangn: {
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/9b/49/88/9b4988d2-488e-cb71-1632-a5cdd83588ad/AppIcon-0-0-1x_U007ephone-0-1-85-220.png/512x512bb.jpg',
    screenshots: [
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/7e/69/41/7e6941c5-81a5-260c-094f-e229df822791/1242_2208_1p.png/392x696bb.png', pattern: 'home' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/50/5c/af/505caf96-fae4-6730-3852-b8ce08f5bfe2/1242_2208_2P.png/392x696bb.png', pattern: 'list' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/64/11/e1/6411e110-c22c-722b-66f3-0542b05d1f45/1242_2208_3p.png/392x696bb.png', pattern: 'product_detail' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/47/c6/db/47c6db7b-6096-cd36-f259-0ea4bc34a4b8/1242_2208_4p.png/392x696bb.png', pattern: 'search' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ed/6b/0d/ed6b0db6-c359-b772-dc80-a9b22b4c3528/1242_2208_5p.png/392x696bb.png', pattern: 'list' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/24/fd/4a/24fd4a45-a6e8-c5e8-7e9f-ec3e54c4886a/1242_2208_6p.png/392x696bb.png', pattern: 'profile' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/df/b0/fd/dfb0fd9b-29d8-a30d-3648-e2273cf2f6de/1242_2208_7p.png/392x696bb.png', pattern: 'notification' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/2c/31/5a/2c315ad5-f98b-db00-dfe8-ea21ed0e27c1/1242_2208_8p.png/392x696bb.png', pattern: 'settings' },
    ],
  },
  naver: {
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/70/80/fc/7080fc2d-6f67-17e1-1a6c-c55dd4bc69bb/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-0-85-220.png/512x512bb.jpg',
    screenshots: [
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/1b/32/23/1b32237c-e250-f47e-bd24-5e3ef440e015/Appstore_Preview_Plus_01.png/392x696bb.png', pattern: 'home' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2a/8f/a1/2a8fa160-fabb-68a9-6879-0a27d2f795e1/Appstore_Preview_Plus_02.png/392x696bb.png', pattern: 'search' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a6/35/4d/a6354dbe-2508-27cc-d716-bcf3d389e554/Appstore_Preview_Plus_03.png/392x696bb.png', pattern: 'list' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a1/6d/c8/a16dc80a-484b-4bf5-f0fe-29c026e74616/Appstore_Preview_Plus_04.png/392x696bb.png', pattern: 'list' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/5b/92/58/5b9258e1-8c1c-1676-d513-47ff9d26f560/Appstore_Preview_Plus_05.png/392x696bb.png', pattern: 'profile' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/2d/20/2f/2d202f1c-96cb-d560-b025-678c3c0050ea/Appstore_Preview_Plus_06.png/392x696bb.png', pattern: 'notification' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ef/9c/09/ef9c09f1-453f-3736-5887-03f71bdbf408/Appstore_Preview_Plus_07.png/392x696bb.png', pattern: 'settings' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bc/59/ec/bc59ec8a-82e4-050a-6733-1d75d7b5202a/Appstore_Preview_Plus_08.png/392x696bb.png', pattern: 'modal' },
    ],
  },
  musinsa: {
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d1/8c/c9/d18cc9d9-b664-07b3-a9e5-7956fea39983/iOS26Appicon-0-0-1x_U007epad-0-1-P3-85-220.png/512x512bb.jpg',
    screenshots: [
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/a0/4b/14/a04b1405-00a5-d80b-4422-cb0c679af00f/4bc28689-2231-444a-9243-4f8c767b5a13_ios_5.5_414x736_00__U1109_U1173_U1110_U1169_U110b_U1165_U1112_U1169_U11b7.png/392x696bb.png', pattern: 'home' },
      { url: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/f9/09/53/f909538f-dc57-8a44-9349-9d8b3b49d1b7/0f55e872-5945-4dc4-9d4b-85cc78f091f3_ios_5.5_414x736_01__U1100_U1166_U110b_U1175_U1110_U1173_U110b_U1170_U110b_U1175.png/392x696bb.png', pattern: 'list' },
    ],
  },
  baemin: {
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/5f/48/f0/5f48f0c0-a6a9-65c3-ddef-19cfcaee1363/AppIcon-Default-0-0-1x_U007ephone-0-1-0-sRGB-85-220.png/512x512bb.jpg',
    screenshots: [], // 스크린샷 없음
  },
  yanolja: {
    icon: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/f2/ef/44/f2ef445c-0d17-297a-f919-75d00927e416/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg',
    screenshots: [], // 스크린샷 없음
  },
};

async function main() {
  console.log('🔄 모든 앱 스크린샷 업데이트 시작...\n');

  for (const [appId, data] of Object.entries(appsData)) {
    console.log(`📱 ${appId} 업데이트 중...`);

    // 1. 앱 아이콘 업데이트
    await prisma.app.update({
      where: { id: appId },
      data: { iconUrl: data.icon },
    });

    // 2. 기존 스크린 삭제
    const deleted = await prisma.screen.deleteMany({
      where: { appId },
    });
    console.log(`   🗑️ 기존 스크린 ${deleted.count}개 삭제`);

    // 3. 새 스크린샷 추가
    if (data.screenshots.length > 0) {
      const flowId = `${appId}-main-flow-${Date.now()}`;

      for (let i = 0; i < data.screenshots.length; i++) {
        const screenshot = data.screenshots[i];
        await prisma.screen.create({
          data: {
            appId,
            imageUrl: screenshot.url,
            uiPattern: screenshot.pattern as UIPattern,
            flowId,
            flowOrder: i + 1,
          },
        });
      }
      console.log(`   ✅ ${data.screenshots.length}개 스크린샷 추가`);
    } else {
      console.log(`   ⚠️ 스크린샷 없음 (아이콘만 업데이트)`);
    }
  }

  // 결과 요약
  console.log('\n📊 업데이트 결과:');
  const apps = await prisma.app.findMany({
    include: { _count: { select: { screens: true } } },
    orderBy: { name: 'asc' },
  });

  let totalScreens = 0;
  for (const app of apps) {
    console.log(`   ${app.name}: ${app._count.screens}개 스크린`);
    totalScreens += app._count.screens;
  }
  console.log(`\n🎉 총 ${apps.length}개 앱, ${totalScreens}개 스크린 등록 완료!`);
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
