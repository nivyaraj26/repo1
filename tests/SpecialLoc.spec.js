const{test,expect}=require('@playwright/test')
/*test('Special locators', async( {page})=> {
 await page.goto('https://selenium.qabible.in/')
 await page.getByRole('link',{name:'Input Form'}).click()
 await page.getByRole('link',{name:'Checkbox Demo'}).click()
 await page.getByLabel('Click on this check box').click()
})*/



test('Special locators', async( {page})=> {
 await page.goto('https://practice.qabrains.com/ecommerce/login')
 await page.getByPlaceholder('eg. user@user.com').fill('test@qabrains.com')
 await page.locator('#password').fill('Password123')
 await page.getByRole('button', { name: /LOGIN/i }).click();
 //await page.getByAltText('Sample Shirt Name').click();
 await expect(page.getByText('A sample description for the product').nth(10)).toBeVisible()

})