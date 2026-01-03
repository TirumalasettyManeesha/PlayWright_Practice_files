const { test, expect } = require('@playwright/test');

test('selectorstest', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    //object property
    await page.click('id=user-name');
    await page.locator('id=user-name').fill('standard_user');
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill('secret_sauce');
    //css locator
    await page.locator('#login-button').click();
    //xpath locator
    await page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('//button[@data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click()
    //await page.pause();

    await page.locator('[data-test="product-sort-container"]').click();
    //using text
    //await page.locator('text="Name (Z to A)"').click();
    //await page.locator('option:has-text("Name (Z to A)")').click();
    //both are syntatically correct but still not working for dropdown actions below command is working fine.
    await page.selectOption('[data-test="product-sort-container"]', 'za');
    await page.locator('text="Open Menu"').click();
    await page.locator('a:has-text("Logout")').click();
    //await page.pause();



});
