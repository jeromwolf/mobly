import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const connectionString = process.env.DATABASE_URL!;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// App Store에서 가져온 토스 스크린샷
const tossAppIcon = 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/23/9d/f1/239df143-de6b-de61-9245-0c257b6e73cb/AppIcon-0-0-1x_U007ephone-0-1-0-85-220.png/512x512bb.jpg';

const tossScreenshots = [
  {
    imageUrl: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/c7/10/7d/c7107db2-7348-56bb-5e08-0069e40064c4/5.5_01__U1112_U1169_U11b7.png/392x696bb.png',
    uiPattern: 'home' as const,
    flowOrder: 1,
  },
  {
    imageUrl: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d5/4a/92/d54a9296-4115-3287-577a-9d609ebbb6b3/5.5_02__U1107_U1162_U11bc_U110f_U1173.png/392x696bb.png',
    uiPattern: 'home' as const,
    flowOrder: 2,
  },
  {
    imageUrl: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/ff/57/4a/ff574a51-c710-c516-629f-3f7e66591571/5.5_03__U110c_U1173_U11bc_U1100_U116f_U11ab.png/392x696bb.png',
    uiPattern: 'checkout' as const,
    flowOrder: 3,
  },
  {
    imageUrl: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/d8/51/ac/d851ac5b-c54a-0ff9-ef76-b86208e92ebf/5.5_04__U1111_U1166_U110b_U1175.png/392x696bb.png',
    uiPattern: 'checkout' as const,
    flowOrder: 4,
  },
  {
    imageUrl: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/af/eb/e3/afebe3c5-fc7f-0ecd-a647-690d62586434/5.5_05__U1102_U1168_U1106_U1161_U11bd_U1103_U1162.png/392x696bb.png',
    uiPattern: 'list' as const,
    flowOrder: 5,
  },
  {
    imageUrl: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/54/24/b8/5424b8cf-5444-ceee-2274-d640b7f84f06/5.5_06__U1112_U1168_U1110_U1162_U11a8.png/392x696bb.png',
    uiPattern: 'list' as const,
    flowOrder: 6,
  },
];

async function main() {
  console.log('🔄 토스 앱 스크린샷 업데이트 시작...');

  // 1. 토스 앱 아이콘 업데이트
  await prisma.app.update({
    where: { id: 'toss' },
    data: {
      iconUrl: tossAppIcon,
    },
  });
  console.log('✅ 토스 앱 아이콘 업데이트 완료');

  // 2. 기존 토스 스크린 삭제
  const deleted = await prisma.screen.deleteMany({
    where: { appId: 'toss' },
  });
  console.log(`🗑️ 기존 토스 스크린 ${deleted.count}개 삭제`);

  // 3. 새 스크린샷 추가
  const flowId = `toss-main-flow-${Date.now()}`;

  for (const screenshot of tossScreenshots) {
    await prisma.screen.create({
      data: {
        appId: 'toss',
        imageUrl: screenshot.imageUrl,
        uiPattern: screenshot.uiPattern,
        flowId: flowId,
        flowOrder: screenshot.flowOrder,
      },
    });
  }
  console.log(`✅ 토스 스크린샷 ${tossScreenshots.length}개 추가 완료`);

  // 4. 결과 확인
  const tossScreens = await prisma.screen.findMany({
    where: { appId: 'toss' },
    orderBy: { flowOrder: 'asc' },
  });

  console.log('\n📱 등록된 토스 스크린샷:');
  tossScreens.forEach((screen, i) => {
    console.log(`  ${i + 1}. ${screen.uiPattern} - ${screen.imageUrl.substring(0, 60)}...`);
  });

  console.log('\n🎉 토스 스크린샷 업데이트 완료!');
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
