const {test,expect}=require("@playwright/test")
test.skip("Dynamic Button",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    //await page.locator('.start').click()
    const btn=page.locator('.start')
    btn.waitFor({state:'visible'})
    await btn.click()
})

test("Dynamic Button1",async({page})=>{
    await page.goto("https://practice.expandtesting.com/dynamic-loading/2#google_vignette")
    //await page.locator('.start').click()
    const btn=page.getByRole('button',{name:"Start"})
    btn.waitFor({state:'visible'})
    await btn.click()
    await expect(page.locator('h4:has-text("Hello World!")')).toBeVisible()
})