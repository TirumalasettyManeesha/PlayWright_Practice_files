const { test, expect } = require('@playwright/test');
const {chromium}=require('playwright');
test('slow motion and video recording', async () => {
    const browser=await chromium.launch({ headless: false, slowMo: 1000 });
    const context = await browser.newContext({
        recordVideo: {
            dir: './videos/',
            size: { width: 800, height: 600 }
        }
    });
    const page = await context.newPage();

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    //await page.pause();
    await page.getByRole('textbox', { name: 'Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.locator('//p[@class="oxd-userdropdown-name"]').click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();

    await context.close();
});