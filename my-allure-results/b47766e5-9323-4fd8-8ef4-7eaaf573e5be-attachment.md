# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\Playwright Assignments\flightPurchase.spec.js >> Passenger and Payment Details 
- Location: tests\Playwright Assignments\flightPurchase.spec.js:36:1

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://blazedemo.com/purchase.php
Call log:
  - navigating to "https://blazedemo.com/purchase.php", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - heading "Press space to play" [level=1] [ref=e6]
    - generic [ref=e7]:
      - paragraph [ref=e8]: "Try:"
      - list [ref=e9]:
        - listitem [ref=e10]: Checking the network cables, modem, and router
        - listitem [ref=e11]: Reconnecting to Wi-Fi
        - listitem [ref=e12]:
          - link "Running Windows Network Diagnostics" [ref=e13] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
    - generic [ref=e14]: ERR_INTERNET_DISCONNECTED
  - application "Dino game, press space to play" [ref=e16]
```

# Test source

```ts
  1  | const{test,expect}=require('@playwright/test')
  2  | test('Flight details',async({page})=>{
  3  |     await page.goto("https://blazedemo.com/")
  4  |     await page.locator('[name="fromPort"]').selectOption({value:'Boston'})
  5  |     console.log(await page.locator('[name="fromPort"]').inputValue())
  6  |     await page.locator('[name="toPort"]').selectOption({value:'New York'})
  7  |     console.log(await page.locator('[name="toPort"]').inputValue())
  8  |     await page.getByRole('button').click()
  9  |     await expect(page.getByText('Lufthansa')).toContainText('Lufthansa')
  10 |     await page.locator('input.btn.btn-small').nth(4).click()
  11 |     await expect(page).toHaveURL(/purchase/)
  12 |     await expect(page).toHaveTitle(/purchase/i)
  13 |     
  14 | })
  15 | 
  16 | test('Verify the flight details',async({page})=>{
  17 |     await page.goto("https://blazedemo.com/purchase.php")
  18 |     const airline=await page.getByText('Airline: United').innerText()
  19 |     console.log(airline)
  20 |     await expect(airline).toContain('United')
  21 |     const flightno=await page.getByText('Flight Number: UA954').textContent()
  22 |     console.log(flightno)
  23 |     await expect(flightno).toContain('UA954')
  24 |     const price=await page.getByText('Price: 400').textContent()
  25 |     console.log(price)
  26 |     await expect(price).toContain('400')
  27 |     const tax=await page.getByText('Arbitrary Fees and Taxes: 514.76').textContent()
  28 |     console.log(tax)
  29 |     await expect(tax).toContain('514.76')
  30 |     const total=await page.getByText('914.76', { exact: true }).textContent()
  31 |     console.log(total)
  32 |     await expect(total).toContain('914.76')
  33 | 
  34 | })
  35 | 
  36 | test('Passenger and Payment Details ',async({page})=>{
> 37 |     await page.goto("https://blazedemo.com/purchase.php")
     |                ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://blazedemo.com/purchase.php
  38 |     await page.locator('#inputName').fill('Playwright JS')
  39 |     await page.locator('#address').fill('Bangalore')
  40 |     await page.locator("#city").fill('Bangalore')
  41 |     await page.locator("#state").fill('Karnataka')
  42 |     await page.locator("#zipCode").fill('560000')
  43 |     await page.locator("#cardType").selectOption({value:'amex'})
  44 |     await page.locator('#creditCardNumber').fill('556622337788 ')
  45 |     await page.getByPlaceholder('Month').fill('10')
  46 |     await page.getByPlaceholder('Year').fill('2025')
  47 |     await page.getByPlaceholder('John Smith').fill('Microsoft')
  48 |     await page.getByText('Remember me').check()
  49 |     await expect(page.getByText('Remember me')).toBeChecked()
  50 |     await page.getByRole('button').click()
  51 |     const currentUrl=console.log(page.url())
  52 |     await expect(page).toHaveURL(/confirmation/)
  53 |     const orderId =await page.locator('tr').locator('td').nth(1).textContent()
  54 |     expect(orderId).not.toBeNull()
  55 |     expect(orderId.trim()).not.toBe('')
  56 |     console.log('Generated Order ID:', orderId)
  57 | })
```