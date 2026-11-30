# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\Playwright Assignments\loginValidation.spec.js >> Login with Email Only
- Location: tests\Playwright Assignments\loginValidation.spec.js:10:1

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://freelance-learn-automation.vercel.app/login
Call log:
  - navigating to "https://freelance-learn-automation.vercel.app/login", waiting until "load"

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
  2  | test('Empty Login Attempt ',async({page})=>{
  3  |     await page.goto("https://freelance-learn-automation.vercel.app/login")
  4  |     await page.getByRole('button').click()
  5  |     const errormsg=await page.locator('.errorMessage').textContent()
  6  |     console.log('Error Message : ',errormsg)
  7  |     await expect(errormsg).toContain('Email and Password is required')
  8  | })
  9  | 
  10 | test('Login with Email Only',async({page})=>{
> 11 |     await page.goto("https://freelance-learn-automation.vercel.app/login")
     |                ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://freelance-learn-automation.vercel.app/login
  12 |     await page.locator('#email1').fill('sibi@gmail.com')
  13 |     await page.getByRole('button').click()
  14 |     const pwderrormsg=await page.locator('.errorMessage').textContent()
  15 |     console.log('Password Error Message : ',pwderrormsg)
  16 |     await expect(pwderrormsg).toContain('Password is required')
  17 | })
  18 | 
  19 | test('Login with Password Only',async({page})=>{
  20 |     await page.goto("https://freelance-learn-automation.vercel.app/login")
  21 |     await page.locator('#password1').fill('sibi@gmail.com')
  22 |     await page.getByRole('button').click()
  23 |     const emailerrormsg=await page.locator('.errorMessage').textContent()
  24 |     console.log('Email Error Message : ',emailerrormsg)
  25 |     await expect(emailerrormsg).toContain('Email is required')
  26 | })
  27 | 
  28 |  
  29 | 
  30 | test('Login with Invalid Credentials',async({page})=>{
  31 |     await page.goto("https://freelance-learn-automation.vercel.app/login")
  32 |     await page.locator('#email1').fill('sibi@gmail.com')
  33 |     await page.locator('#password1').fill('sibi@gmail.com')
  34 |     await page.getByRole('button').click()
  35 |     const matcherrormsg=await page.locator('.errorMessage').textContent()
  36 |     console.log('Match Error Message : ',matcherrormsg)
  37 |     await expect(matcherrormsg).toContain("USER Email Doesn't Exist")
  38 | })
```