const{test,expect}=require("@playwright/test");
const { testdata } = require("../TestData/testData");
test(" Entering Incorrect Value", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill(testdata.login.invalidUsername)
    await page.locator("#password").fill(testdata.login.validPassword)
    await page.locator("#login-button").click()
    const error = page.locator("[data-test='error']");
    console.log(await error.textContent());
    await expect(error).toContainText("Epic sadface");
    await expect(error).toHaveText("Epic sadface: Username and password do not match any user in this service");

    await page.locator("#user-name").fill(testdata.login.validUsername)
    await page.locator("#password").fill(testdata.login.validPassword)
    await page.locator("#login-button").click()
    await expect(page).toHaveURL(/inventory/)


})
