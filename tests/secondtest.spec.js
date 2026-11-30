const {test,expect }=require('@playwright/test')
/*test.skip('Home Page', async( {page})=> {
 await page.goto('https://www.demoblaze.com/')
  const pageTitle= await page.title()
  console.log('Page Title is :',pageTitle)
await expect(page).toHaveTitle('STORE')
const pageUrl=page.url()
console.log('Page URL is :', pageUrl)
await expect(page).toHaveURL('https://www.demoblaze.com/')
await page.close()
})*/


test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.waitForTimeout(15000);
  //await expect(page).toHaveTitle(/Playwright/);
});
