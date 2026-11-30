const {test,expect}=require("@playwright/test")
/*test.only("Date Picker",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('#datepicker').fill('10/25/2026')
    //await page.keyboard.press('Enter')
    //await page.locator('[name="SelectedDate"]').click()
    //await page.locator(('[name="SelectedDate"]')).fill('10/27/2026')
    
}
)*/


test('DatePicker', async ({ page }) => {

    await page.goto('https://demo.automationtesting.in/Datepicker.html');

    await page.locator("#datepicker1").click();
    //await page.locator("#datepicker1").fill('10/20/2026')

    const exp_year = '2026';
    const exp_month = 'August';
    const exp_day = '20';
    
    while (true) {
        
        const month = await page.locator(".ui-datepicker-month").textContent()
        const year = await page.locator(".ui-datepicker-year").textContent()
          if (year == exp_year && month == exp_month) {
            break;}
        
        await page.locator("//a[@data-handler='prev']").click()   // go backward
    
          }
    await page.locator(`//a[@class='ui-state-default' and text()='${exp_day}']`).click();
    
    }
)