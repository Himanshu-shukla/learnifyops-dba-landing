const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const temp = require('node:os').tmpdir();

async function run() {
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    args: ['--no-sandbox'],
  });

  try {
    for (const width of [320, 1440]) {
      const mobile = width === 320;
      const page = await browser.newPage({ viewport: { width, height: 900 }, hasTouch: mobile });
      page.setDefaultTimeout(10000);
      await page.addInitScript(() => localStorage.setItem('learnifyops_dba_consent_v1', '{"decided":true}'));
      const response = await page.goto('http://localhost:3005', { waitUntil: 'domcontentloaded' });
      assert.equal(response.status(), 200);
      const trigger = page.getByRole('button', { name: /^Country dialling code,/ });
      const list = page.getByRole('listbox', { name: 'Country dialling code' });
      const phone = page.locator('input[name=phone_number]');
      assert.equal(await trigger.locator('img').getAttribute('src'), '/assets/flags/gb.png');
      if (mobile) await trigger.tap();
      else {
        await trigger.focus();
        await trigger.press('ArrowDown');
      }
      await list.waitFor();
      assert.equal(await list.getByRole('option').count(), 11);
      const sharedOption = list.getByRole('option', { name: 'US / Canada (+1)' });
      assert.equal(await sharedOption.locator('img').count(), 2);
      assert.ok(await sharedOption.locator('img').evaluateAll((images) => images.every((image) => image.getAttribute('src')?.startsWith('/assets/flags/'))));
      await page.screenshot({ path: path.join(temp, 'learnifyops-dba-flags-' + width + '.png'), style: 'nextjs-portal { visibility: hidden }' });

      if (mobile) {
        await sharedOption.tap();
      } else {
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('Enter');
      }
      await list.waitFor({ state: 'hidden' });
      assert.equal(await trigger.textContent(), '+1');
      assert.equal(await trigger.locator('img').count(), 2);
      await trigger.click();
      await list.waitFor();
      await page.keyboard.press('End');
      assert.match(await page.evaluate(() => document.activeElement.textContent), /Nigeria/);
      await page.keyboard.press('Escape');
      await list.waitFor({ state: 'hidden' });
      assert.equal(await trigger.getAttribute('aria-expanded'), 'false');
      await trigger.click();
      await list.waitFor();
      await page.keyboard.press('Tab');
      assert.equal(await phone.evaluate((element) => document.activeElement === element), true);
      await list.waitFor({ state: 'hidden' });

      if (!mobile) {
        let payload;
        await page.route('**/api/enquiries', async (route) => {
          payload = route.request().postDataJSON();
          await route.fulfill({ status: 400, json: { error: 'Test response' } });
        });
        await page.locator('input[name=full_name]').fill('Sample Candidate');
        await page.locator('input[name=email]').fill('sample@example.com');
        await phone.fill('2025550104');
        await page.locator('select[name=programme_interest]').selectOption({ index: 1 });
        await page.locator('#enquiry-form').getByRole('checkbox', { name: /acknowledge/ }).check();
        await Promise.all([
          page.waitForResponse((result) => result.url().endsWith('/api/enquiries')),
          page.locator('#enquiry-form').getByRole('button', { name: 'Request My Free Profile Review' }).click(),
        ]);
        assert.equal(payload.phone_country_code, '+1');
        assert.equal(payload.phone_number, '2025550104');
      }
      console.log('Country flags and selection verified at ' + width + 'px');
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
