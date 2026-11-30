const{test,expect}=require("@playwright/test")
test('Hard Assert',async({page})=>{
    await page.goto("https://www.demoblaze.com/index.html");
    //await expect(page).toHaveTitle('STORE');
    await expect(page).toHaveTitle('STORE0');
    await expect(page.locator('#nava')).toBeVisible();
    console.log("Hii")
})

test('Soft Assert',async({page})=>{
    await page.goto("https://www.demoblaze.com/index.html");
    //await expect(page).toHaveTitle('STORE');
    await expect.soft(page).toHaveTitle('STORE0');
    //await expect.soft(page.locator('#nava')).toBeVisible();
    console.log("Hii")
})