const { test, expect,chromium} = require("@playwright/test");

test.skip('Handling multiple page', async({page}) => {
    const browser=await chromium.launch({headless: false})
    const context=await browser.newContext()
    const page1=await context.newPage()
    const page2=await context.newPage()
    const allpages=await context.pages()
    console.log("no of pages=",allpages.length)
    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page1.getByTitle('STORE')
    await page2.goto("http://formy-project.herokuapp.com/")
    await page2.getByTitle('Formy')
})


test.skip('Handle child Page', async({page}) => {

    const browser = await chromium.launch({headless : false});
    const context = await browser.newContext();
    const page1 = await context.newPage();
    
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await expect(page).toHaveTitle('OrangeHRM');

    const pagePromise = context.waitForEvent('page');

    await page1.locator("//a[normalize-space()='OrangeHRM, Inc']").click();

    const newPage = await pagePromise;

    await expect(newPage).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM');

    await page1.waitForTimeout(3000);

    await browser.close();

})

test('Handle multi Page', async({page}) => {

    const browser = await chromium.launch({headless : false});
    const context = await browser.newContext();
    const page1 = await context.newPage();
    
    await page1.goto('https://opensource-demo.orangehrmlive.com/');
    await expect(page1).toHaveTitle('OrangeHRM');

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page1.locator("//a[normalize-space()='OrangeHRM, Inc']").click()
    ])


    await expect(newPage).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM');

    await page1.waitForTimeout(3000);

    await browser.close();

})