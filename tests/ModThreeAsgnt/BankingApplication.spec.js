const{test,expect}=require("@playwright/test")
test('Banking Application',async({page})=>{

    //Bank Manager Login
    await page.goto("https://globalsqa.com/angularJs-protractor/BankingProject/#/login")
    await page.getByRole('button', { name: 'Bank Manager Login' }).click()
    await expect(page.locator('.mainHeading')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Add Customer' })).toBeVisible()

    //Add Customer
    await page.getByRole('button', { name: 'Add Customer' }).click()
    await page.getByRole('textbox', { name: 'First Name' }).fill('John')
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Xavier')
    await page.getByRole('textbox', { name: 'Post Code' }).fill('682001')

    //Submit form and handle browser alert
    page.on('dialog',(dia)=>{
        console.log(dia.message())
        dia.accept()
    })
    await page.locator('button.btn.btn-default').click()

    //Open Bank Account
    await page.getByRole('button', { name: 'Open Account' }).click()
    await page.locator('#userSelect').selectOption({label:'John Xavier'})
    await page.locator('#currency').selectOption({label:'Dollar'})
    await page.getByRole('button', { name: 'Process' }).click()

    //Search and Validate
    await page.getByRole('button', { name: 'Customers' }).click()
    await page.getByRole('textbox', { name: 'Search Customer' }).fill('Xavier')
    const customerRows = page.locator('table tbody tr')
    await expect(customerRows).toHaveCount(1)
    const customerDetails = await customerRows.first().innerText()
    console.log('Customer Details:',customerDetails)

    //Delete and Verify
    customerRows.getByRole('button', { name: 'Delete' }).click()
    await expect(customerRows).toHaveCount(0)
    console.log('Customer deleted successfully.')

    
})