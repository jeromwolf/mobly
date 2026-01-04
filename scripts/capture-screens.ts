import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';

const PAGES = [
  { name: 'home', url: 'http://localhost:3000', description: '홈페이지' },
  { name: 'screens', url: 'http://localhost:3000/screens', description: '스크린 탐색' },
  { name: 'apps', url: 'http://localhost:3000/apps', description: '앱 목록' },
];

async function main() {
  console.log('📸 화면 캡처 시작...\n');

  // 스크린샷 저장 폴더 생성
  const screenshotsDir = path.join(process.cwd(), 'screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir);
  }

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  for (const pageInfo of PAGES) {
    console.log(`📄 ${pageInfo.description} 캡처 중...`);

    try {
      await page.goto(pageInfo.url, {
        waitUntil: 'networkidle0',
        timeout: 30000
      });

      // 이미지 로딩 대기
      await new Promise(resolve => setTimeout(resolve, 2000));

      const screenshotPath = path.join(screenshotsDir, `${pageInfo.name}.png`);
      await page.screenshot({
        path: screenshotPath,
        fullPage: false
      });

      console.log(`   ✅ 저장: ${screenshotPath}`);
    } catch (error) {
      console.log(`   ❌ 오류: ${error}`);
    }
  }

  await browser.close();

  console.log(`\n🎉 캡처 완료! screenshots 폴더를 확인하세요.`);
  console.log(`   ${screenshotsDir}`);
}

main().catch(console.error);
