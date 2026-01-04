import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const connectionString = process.env.DATABASE_URL!;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  // 기존 데이터 삭제
  await prisma.screen.deleteMany();
  await prisma.app.deleteMany();

  // 앱 데이터 생성
  const apps = await Promise.all([
    prisma.app.create({
      data: {
        id: 'toss',
        name: '토스',
        nameEn: 'Toss',
        category: 'finance',
        platform: 'ios',
        description: '금융의 모든 것, 토스에서 쉽고 간편하게',
        appStoreUrl: 'https://apps.apple.com/kr/app/toss/id839333328',
      },
    }),
    prisma.app.create({
      data: {
        id: 'kakaobank',
        name: '카카오뱅크',
        nameEn: 'Kakao Bank',
        category: 'finance',
        platform: 'ios',
        description: '일상에서 만나는 은행',
        appStoreUrl: 'https://apps.apple.com/kr/app/kakaobank/id1179565366',
      },
    }),
    prisma.app.create({
      data: {
        id: 'coupang',
        name: '쿠팡',
        nameEn: 'Coupang',
        category: 'commerce',
        platform: 'ios',
        description: '로켓배송, 로켓프레시',
        appStoreUrl: 'https://apps.apple.com/kr/app/coupang/id454434967',
      },
    }),
    prisma.app.create({
      data: {
        id: 'baemin',
        name: '배달의민족',
        nameEn: 'Baemin',
        category: 'delivery',
        platform: 'ios',
        description: '우아한형제들의 배달앱',
        appStoreUrl: 'https://apps.apple.com/kr/app/baemin/id378084485',
      },
    }),
    prisma.app.create({
      data: {
        id: 'daangn',
        name: '당근',
        nameEn: 'Daangn',
        category: 'social',
        platform: 'ios',
        description: '당신 근처의 지역 생활 커뮤니티',
        appStoreUrl: 'https://apps.apple.com/kr/app/daangn/id1018769995',
      },
    }),
    prisma.app.create({
      data: {
        id: 'naver',
        name: '네이버',
        nameEn: 'Naver',
        category: 'utility',
        platform: 'ios',
        description: '검색, 뉴스, 쇼핑 모두 네이버에서',
        appStoreUrl: 'https://apps.apple.com/kr/app/naver/id393499958',
      },
    }),
    prisma.app.create({
      data: {
        id: 'musinsa',
        name: '무신사',
        nameEn: 'Musinsa',
        category: 'commerce',
        platform: 'ios',
        description: '온라인 패션 스토어',
        appStoreUrl: 'https://apps.apple.com/kr/app/musinsa/id653888870',
      },
    }),
    prisma.app.create({
      data: {
        id: 'yanolja',
        name: '야놀자',
        nameEn: 'Yanolja',
        category: 'travel',
        platform: 'ios',
        description: '여가를 야놀자',
        appStoreUrl: 'https://apps.apple.com/kr/app/yanolja/id505498752',
      },
    }),
  ]);

  console.log(`✅ Created ${apps.length} apps`);

  // 샘플 스크린 데이터 (플레이스홀더 이미지)
  const screens = await Promise.all([
    // 토스 스크린
    prisma.screen.create({
      data: {
        appId: 'toss',
        imageUrl: 'https://via.placeholder.com/390x844/3182F6/FFFFFF?text=Toss+Home',
        uiPattern: 'home',
      },
    }),
    prisma.screen.create({
      data: {
        appId: 'toss',
        imageUrl: 'https://via.placeholder.com/390x844/3182F6/FFFFFF?text=Toss+Login',
        uiPattern: 'login',
      },
    }),
    prisma.screen.create({
      data: {
        appId: 'toss',
        imageUrl: 'https://via.placeholder.com/390x844/3182F6/FFFFFF?text=Toss+Onboarding',
        uiPattern: 'onboarding',
      },
    }),
    // 카카오뱅크 스크린
    prisma.screen.create({
      data: {
        appId: 'kakaobank',
        imageUrl: 'https://via.placeholder.com/390x844/FFCD00/000000?text=KakaoBank+Home',
        uiPattern: 'home',
      },
    }),
    prisma.screen.create({
      data: {
        appId: 'kakaobank',
        imageUrl: 'https://via.placeholder.com/390x844/FFCD00/000000?text=KakaoBank+Login',
        uiPattern: 'login',
      },
    }),
    // 쿠팡 스크린
    prisma.screen.create({
      data: {
        appId: 'coupang',
        imageUrl: 'https://via.placeholder.com/390x844/E31837/FFFFFF?text=Coupang+Home',
        uiPattern: 'home',
      },
    }),
    prisma.screen.create({
      data: {
        appId: 'coupang',
        imageUrl: 'https://via.placeholder.com/390x844/E31837/FFFFFF?text=Coupang+Search',
        uiPattern: 'search',
      },
    }),
    prisma.screen.create({
      data: {
        appId: 'coupang',
        imageUrl: 'https://via.placeholder.com/390x844/E31837/FFFFFF?text=Coupang+Product',
        uiPattern: 'product_detail',
      },
    }),
    // 배달의민족 스크린
    prisma.screen.create({
      data: {
        appId: 'baemin',
        imageUrl: 'https://via.placeholder.com/390x844/2AC1BC/FFFFFF?text=Baemin+Home',
        uiPattern: 'home',
      },
    }),
    prisma.screen.create({
      data: {
        appId: 'baemin',
        imageUrl: 'https://via.placeholder.com/390x844/2AC1BC/FFFFFF?text=Baemin+Search',
        uiPattern: 'search',
      },
    }),
    // 당근 스크린
    prisma.screen.create({
      data: {
        appId: 'daangn',
        imageUrl: 'https://via.placeholder.com/390x844/FF6F0F/FFFFFF?text=Daangn+Home',
        uiPattern: 'home',
      },
    }),
    prisma.screen.create({
      data: {
        appId: 'daangn',
        imageUrl: 'https://via.placeholder.com/390x844/FF6F0F/FFFFFF?text=Daangn+List',
        uiPattern: 'list',
      },
    }),
    // 네이버 스크린
    prisma.screen.create({
      data: {
        appId: 'naver',
        imageUrl: 'https://via.placeholder.com/390x844/03C75A/FFFFFF?text=Naver+Home',
        uiPattern: 'home',
      },
    }),
    prisma.screen.create({
      data: {
        appId: 'naver',
        imageUrl: 'https://via.placeholder.com/390x844/03C75A/FFFFFF?text=Naver+Search',
        uiPattern: 'search',
      },
    }),
    // 무신사 스크린
    prisma.screen.create({
      data: {
        appId: 'musinsa',
        imageUrl: 'https://via.placeholder.com/390x844/000000/FFFFFF?text=Musinsa+Home',
        uiPattern: 'home',
      },
    }),
    // 야놀자 스크린
    prisma.screen.create({
      data: {
        appId: 'yanolja',
        imageUrl: 'https://via.placeholder.com/390x844/FF3478/FFFFFF?text=Yanolja+Home',
        uiPattern: 'home',
      },
    }),
  ]);

  console.log(`✅ Created ${screens.length} screens`);

  console.log('🎉 Seeding completed!');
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
