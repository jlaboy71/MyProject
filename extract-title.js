const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto('https://www.haventech.guru');
  const title = await page.title();

  console.log('Page Title:', title);

  await browser.close();
})();
