const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const { saveCookies } = require('./cookieHandler');

puppeteer.use(StealthPlugin());

async function manualLogin() {
  const browser = await puppeteer.launch({
    headless: false,
    args: ['--start-maximized'],
    defaultViewport: null,
  });

  const page = await browser.newPage();
  await page.goto('https://www.linkedin.com/login', { waitUntil: 'networkidle2' });

  console.log('🔐 Please login manually...');

  // ✅ Wait until user reaches LinkedIn feed/home (search bar loaded)
  await page.waitForSelector('input[placeholder="Search"]', { timeout: 0 });

  await saveCookies(page, 'linkedin');
  console.log('✅ Cookies saved successfully.');

  await browser.close();
}

// ✅ Run manually
if (require.main === module) {
  manualLogin().catch(console.error);
}

// ✅ Export for server use
module.exports = manualLogin;
