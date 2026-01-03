const {test,expect}=require('@playwright/test');
test('verifying assertions',async({page})=>{
    await page.goto('https://kitchen.applitools.com/');
    //Assertions
    //check element present or not
    await expect(page.getByRole('heading', { name: 'The Kitchen' })).toHaveCount(1);
    //another way to check element present or not,based on visibility other actions will be performed-like dependency of actions.
   if( await page.$('text="The Kitchen"'))
   {
     await page.locator('text="The Kitchen"').click();
   }
   //check element hidden or visible
   await expect(page.locator('text="The Kitchen"')).toBeVisible();
   //await expect.soft(page.locator('text="The Kitchen"')).toBeHidden();
   //check element enabled or disabled
   await expect(page.locator('text="The Kitchen"')).toBeEnabled();
   //await expect.soft(page.locator('text="The Kitchen"')).toBeDisabled();
   //check element have text or not
   await expect(page.locator('text="The Kitchen"')).toHaveText('The Kitchen');
   await expect.soft(page.locator('text="The Kitchen"')).not.toHaveText('hello');
   //check attribute values of element
   await expect(page.locator('text="The Kitchen"')).toHaveAttribute('class','chakra-heading css-dpmy2a');
   await expect(page.locator('text="The Kitchen"')).toHaveClass(/.*css-dpmy2a/);
//check urls and page title
await expect(page).toHaveURL('https://kitchen.applitools.com/');
await expect(page).toHaveTitle(/.*Kitchen*/);
//visual validation with screenshot comparsion
await expect(page).toHaveScreenshot();
})
