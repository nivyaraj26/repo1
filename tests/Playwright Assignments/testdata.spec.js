const { test, expect } = require('@playwright/test');
const testdata = require("../../testdata.json");
test('Login To Application', async ({ page }) => {
    await page.goto("https://automationteststore.com/index.php?rt=account%2Fcreate&utm_source=chatgpt.com");
    await page.locator('#AccountFrm_firstname').fill(testdata.firstName)
    await page.locator('#AccountFrm_lastname').fill(testdata.lastName)
    await page.locator('#AccountFrm_email').fill(testdata.email)
    await page.locator('#AccountFrm_telephone').fill(testdata.telephone)
    await page.locator('[name="fax"]').fill(testdata.fax)
    await page.locator('[name="company"]').fill(testdata.company)

})