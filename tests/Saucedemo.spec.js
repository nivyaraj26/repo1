const {test,expect}=require('@playwright/test')
test ('Saucedemo Login', async ({page}) => {
    
    await page.goto('https://www.saucedemo.com/')
    await page.locator('input#user-name').fill('standarduser')
    await page.locator('input#password').fill('secret_sauce')
    await page.locator('input[type="submit"]').click()
    console.log(await page.locator('h3[role="alert"]').textContent("Epic sadface"))
    //console.log(await expect(page.locator('h3[role="alert"]')).toContainText("Epic sadface"))
    await page.pause()
})