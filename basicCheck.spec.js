const {test,expect }=require('@playwright/test')
test('Verify URL contains signup', async( {page})=> {
 await page.goto('https://freelance-learn-automation.vercel.app/signup')
 const currentUrl=page.url()
 console.log("Current URL : ",currentUrl)
 expect(currentUrl).toContain('signup')
})

 test('Verify title contains Automation', async ({ page }) => {
  await page.goto('https://freelance-learn-automation.vercel.app');
 const pageTitle=await page.title()
 console.log("Page Title : ",pageTitle)
 expect(pageTitle).toContain('Automation')

})