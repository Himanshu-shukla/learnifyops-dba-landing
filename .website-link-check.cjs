const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const destination = 'https://learnifyops.com/';
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [320, 1024, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 850 } });
      page.setDefaultTimeout(7000);
      await page.route(destination, route => route.fulfill({ body: 'LearnifyOps' }));
      assert.equal((await page.goto('http://127.0.0.1:3057/')).status(), 200);
      const header = page.locator('header').first();
      const siteLink = header.getByRole('link', { name: 'Visit LearnifyOps', exact: true });
      assert.equal(await header.evaluate(el => el.scrollWidth), width);
      if (width < 1024) {
        assert.equal(await siteLink.isVisible(), false);
        const toggle = header.locator('button[aria-controls="landing-navigation"]');
        for (let attempt = 0; attempt < 6 && await toggle.getAttribute('aria-expanded') === 'false'; attempt++) {
          await toggle.click();
          await page.waitForTimeout(250);
        }
        assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
      }
      assert.equal(await siteLink.getAttribute('href'), destination);
      const footerLink = page.locator('footer').getByRole('link', { name: 'Visit learnifyops.com', exact: true });
      assert.equal(await footerLink.getAttribute('href'), destination);
      await (width === 1440 ? footerLink : siteLink).click();
      await page.waitForURL(destination);
      console.log(`${width}px: website link navigates to ${destination}`);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
