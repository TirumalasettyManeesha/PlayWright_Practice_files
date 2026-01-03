const {test, expect} = require('@playwright/test');
let context;
let page;
test.beforeAll(async ({browser})=>{
    context=await browser.newContext();
    page = await context.newPage();
    await context.tracing.start({screenshots:true,snapshots:true});
}
);

test('codegentest', async () => {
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
});

test.afterAll(async () => {
    await context.tracing.stop({path:'./test-results/trace_add_filetop.zip'});
    await context.close();

});