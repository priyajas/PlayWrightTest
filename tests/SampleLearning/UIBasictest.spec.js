const { test } = require('@playwright/test');

test('First playwright test', async ({ page }) => {
   await page.goto("https://playwright.dev/");

});