const { test, expect } = require("@playwright/test");

test('Valid loginTest', async({page}) => {

    await page.goto('https://freelance-learn-automation.vercel.app/login')
    await page.getByPlaceholder('Enter Email').pressSequentially("admin@email.com"),{delay:200}
    await page.getByPlaceholder("Enter Password").type("admin@123"),{delay : 300}
    await page.getByRole('button').click()
    await page.getByAltText('menu').click()
    await page.getByRole('button', { name: 'Sign out' }).click()
    await expect(page).toHaveURL(/login/)
})