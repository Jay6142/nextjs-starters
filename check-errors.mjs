import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

const consoleMessages = [];
const pageErrors = [];
const networkErrors = [];

page.on('console', (msg) => {
  consoleMessages.push({ type: msg.type(), text: msg.text() });
});

page.on('pageerror', (err) => {
  pageErrors.push(err.message);
});

page.on('requestfailed', (req) => {
  networkErrors.push({ url: req.url(), failure: req.failure()?.errorText });
});

console.log('🔍 http://localhost:3000 접속 중...');
await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 30000 });

// 스크롤하여 모든 섹션 로드
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(2000);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(1000);

console.log('\n📋 콘솔 메시지 (오류/경고):');
const errors = consoleMessages.filter(m => m.type === 'error' || m.type === 'warning');
if (errors.length === 0) {
  console.log('  ✅ 없음');
} else {
  errors.forEach(m => console.log(`  [${m.type.toUpperCase()}] ${m.text}`));
}

console.log('\n📋 전체 콘솔 메시지:');
if (consoleMessages.length === 0) {
  console.log('  없음');
} else {
  consoleMessages.forEach(m => console.log(`  [${m.type}] ${m.text.substring(0, 200)}`));
}

console.log('\n❌ 페이지 오류 (JavaScript 예외):');
if (pageErrors.length === 0) {
  console.log('  ✅ 없음');
} else {
  pageErrors.forEach(e => console.log(`  ${e}`));
}

console.log('\n🌐 네트워크 오류:');
if (networkErrors.length === 0) {
  console.log('  ✅ 없음');
} else {
  networkErrors.forEach(e => console.log(`  ${e.url} → ${e.failure}`));
}

// 스크린샷 저장
await page.screenshot({ path: '/tmp/screenshot-full.png', fullPage: true });
console.log('\n📸 전체 스크린샷 저장: /tmp/screenshot-full.png');

// 페이지 제목 확인
const title = await page.title();
console.log(`\n📄 페이지 제목: ${title}`);

await browser.close();
