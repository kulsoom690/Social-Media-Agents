const fs = require('fs');
const path = require('path');

const cookieFolder = path.join(__dirname, 'cookies');

// Ensure cookies folder exists
if (!fs.existsSync(cookieFolder)) {
  fs.mkdirSync(cookieFolder, { recursive: true });
  console.log(`📁 Created cookie directory at ${cookieFolder}`);
}

/**
 * Save browser cookies to disk
 * @param {puppeteer.Page} page - Puppeteer page object
 * @param {string} name - Name of the cookie file (without extension)
 */
async function saveCookies(page, name) {
  try {
    const cookies = await page.cookies();
    const filePath = path.join(cookieFolder, `${name}.json`);
    fs.writeFileSync(filePath, JSON.stringify(cookies, null, 2));
    console.log(`✅ Cookies saved to ${filePath}`);
  } catch (error) {
    console.error(`❌ Failed to save cookies for ${name}:`, error.message);
  }
}

/**
 * Load browser cookies from disk
 * @param {puppeteer.Page} page - Puppeteer page object
 * @param {string} name - Name of the cookie file (without extension)
 */
async function loadCookies(page, name) {
  const filePath = path.join(cookieFolder, `${name}.json`);

  if (!fs.existsSync(filePath)) {
    console.warn(`⚠️ Cookie file not found for ${name}. Skipping load.`);
    return;
  }

  try {
    const cookies = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    await page.setCookie(...cookies);
    console.log(`✅ Cookies loaded from ${filePath}`);
  } catch (error) {
    console.error(`❌ Failed to load cookies for ${name}:`, error.message);
  }
}

module.exports = {
  saveCookies,
  loadCookies
};
