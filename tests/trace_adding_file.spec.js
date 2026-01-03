const {test, expect} = require('@playwright/test');
//test.only('codegentest', async ({ page,context }) => { -- to run only one testcase in a file

test('tracefile', async ({ page,context }) => {
  await context.tracing.start({screenshots:true,snapshots:true});
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="login-credentials"]').click();
  await page.locator('div').filter({ hasText: 'Accepted usernames are:' }).nth(4).click();
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
  await page.getByRole('button',{name:'Open menu'}).click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
  await context.tracing.stop({path:'./test-results/trace_adding_file.zip'});
});