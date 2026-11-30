const { test, expect } = require("@playwright/test");

test('Static Web Table', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const webTable = await page.locator("//table[@name = 'BookTable']");

    const row = await webTable.locator("tbody tr");

    const rows_count = await row.count();

    console.log("no: of rows:", rows_count);

    const column = await webTable.locator("tbody tr th");

    const column_count= await column.count();

    console.log("no of columns :",column_count);

    const selenium = row.filter({hasText:'Master In Selenium'})

    const all_tds = await selenium.locator("td")
    const bookname = await all_tds.nth(0).textContent()
    const author=await all_tds.nth(1).textContent()
    const subject =await all_tds.nth(2).textContent()
    const price =await all_tds.nth(3).textContent()
    console.log(bookname)
    console.log(author)
    console.log(subject)
    console.log(price)

})