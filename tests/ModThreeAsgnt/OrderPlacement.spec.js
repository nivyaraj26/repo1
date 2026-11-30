const{expect,test}=require("@playwright/test")
test('Order Placement',async({page})=>{
    //Application Launch and Product Selection
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/")
    await page.getByAltText('Brocolli - 1 Kg')
    const item=await page.getByText('Brocolli - 1 Kg').innerText()
    console.log("Selected Item : ",item)
    await page.getByRole('button', { name: 'ADD TO CART' }).nth(0).click()

    //Shopping Cart Navigation
    await page.getByAltText('Cart').click()
    await expect(page.locator('p').filter({ hasText: 'Brocolli - 1 Kg' }).first()).toContainText('Brocolli')
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click()

    //Checkout and Order Submission
    await page.getByRole('textbox', { name: 'Enter promo code' }).fill('rahulshettyacademy')
    const promocode=await page.getByRole('textbox', { name: 'Enter promo code' }).inputValue()
    console.log("Promo code : ",promocode)
    await page.getByRole('button', { name: 'Apply' }).click()
    await expect(page.locator('span.promoInfo')).toBeVisible()
    await page.getByRole('button', { name: 'Place Order' }).click()
    await page.getByRole('combobox').selectOption({value :"India"})
    console.log("Selected Country : ",await page.getByRole('combobox').inputValue())
    await page.getByRole('checkbox').check()
    await page.getByRole('button', { name: 'Proceed' }).click()

    //Verify Confirmation Message
    const confirmationMessage = page.getByText('Thank you, your order has been placed successfully',{ exact: false })
    await expect(confirmationMessage).toBeVisible();

    //Print Confirmation Message
    console.log('Order Confirmation:');
    console.log(await confirmationMessage.innerText())
})