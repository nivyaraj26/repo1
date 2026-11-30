const {test,expect} = require("@playwright/test");

test('Login logout',async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.getByRole('button').click()
    const products=await page.locator('.title').textContent()
    await expect(products).toContain('Products')
    console.log("Current Url :",page.url())
    await expect(page).toHaveURL(/inventory.html/)
    await page.locator('#react-burger-menu-btn').click()
    await page.getByRole('button', { name: 'Logout' }).click()
    const loginLogo=await page.locator('.login_logo').textContent()
    console.log("Login Logo : ",loginLogo)
    await expect(loginLogo).toContain('Swag Labs')
    console.log("Current Url :",page.url())
    await expect(page).not.toHaveURL(/index.html/)
    await expect(page.locator('#user-name')).toBeVisible()
    await expect(page.locator('#password')).toBeVisible()
    await expect(page.getByRole('button')).toBeVisible()
})
 
