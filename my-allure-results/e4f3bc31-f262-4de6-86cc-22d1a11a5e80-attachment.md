# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\Playwright Assignments\loginModule.spec.js >> QA Brains Login Module >> Empty email validation - @sanity @login
- Location: tests\Playwright Assignments\loginModule.spec.js:40:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/email|required/i)
Expected: visible
Error: strict mode violation: getByText(/email|required/i) resolved to 3 elements:
    1) <h4 class="text-black font-oswald font-bold text-md mb-3">Accepted email:</h4> aka getByRole('heading', { name: 'Accepted email:' })
    2) <label for="email" class="form-label">…</label> aka getByText('Email*')
    3) <p class="text-red-500 text-sm mt-1">Email is a required field</p> aka getByText('Email is a required field')

Call log:
  - Expect "toBeVisible" getByText(/email|required/i) with timeout 6000ms
  - waiting for getByText(/email|required/i)

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - banner [ref=e3]:
      - link "logo (Practice Site)" [ref=e6] [cursor=pointer]:
        - /url: /ecommerce
        - img "logo" [ref=e7]
        - generic [ref=e8]: (Practice Site)
    - generic [ref=e10]:
      - link "Back to home" [ref=e11] [cursor=pointer]:
        - /url: /
      - generic [ref=e14]:
        - heading "Login" [level=2] [ref=e15]
        - alert [ref=e16]:
          - generic [ref=e17]:
            - generic [ref=e18]:
              - heading "Accepted email:" [level=4] [ref=e19]
              - list [ref=e20]:
                - listitem [ref=e21]: test@qabrains.com
                - listitem [ref=e22]: practice@qabrains.com
                - listitem [ref=e23]: student@qabrains.com
            - generic [ref=e24]:
              - heading "Password:" [level=4] [ref=e25]
              - list [ref=e26]:
                - listitem [ref=e27]: Password123
                - listitem [ref=e28]: Password123
                - listitem [ref=e29]: Password123
        - generic [ref=e30]:
          - generic [ref=e31]:
            - generic [ref=e32]:
              - generic [ref=e33]: Email*
              - textbox "Email*" [active] [ref=e35]:
                - /placeholder: eg. user@user.com
              - paragraph [ref=e36]: Email is a required field
            - generic [ref=e37]:
              - generic [ref=e38]: Password*
              - generic [ref=e39]:
                - textbox "Password*" [ref=e40]:
                  - /placeholder: "*******"
                  - text: ValidPassword123
                - button [ref=e41] [cursor=pointer]
          - button "Login" [ref=e48] [cursor=pointer]
  - region "Notifications alt+T"
  - alert [ref=e51]
```

# Test source

```ts
  1  | 
  2  | import { test, expect } from '@playwright/test';
  3  | 
  4  | test.describe('QA Brains Login Module', () => {
  5  | 
  6  |   // Navigate to application before each test
  7  |   test.beforeEach(async ({ page }) => {
  8  |     await page.goto('https://practice.qabrains.com/ecommerce/login');
  9  |   });
  10 | 
  11 |   // 1. Smoke Testing
  12 |   test('Valid login - @smoke @login', {
  13 |     tag: ['@smoke', '@login']
  14 |   }, async ({ page }) => {
  15 | 
  16 |     await page.locator('#email').fill('test@qabrains.com');
  17 |     await page.locator('#password').fill('Password123');
  18 | 
  19 |     await page.getByRole('button', { name: /login/i }).click();
  20 | 
  21 |     // Verify successful login
  22 |     await expect(page).not.toHaveURL(/login/);
  23 |   });
  24 | 
  25 |   // 2. Regression Testing
  26 |   test('Invalid login - @regression @login', {
  27 |     tag: ['@regression', '@login']
  28 |   }, async ({ page }) => {
  29 | 
  30 |     await page.locator('#email').fill('invalid@gmail.com');
  31 |     await page.locator('#password').fill('wrongpassword');
  32 | 
  33 |     await page.getByRole('button', { name: /login/i }).click();
  34 | 
  35 |     // Verify error message
  36 |     await expect(page.getByText(/invalid|incorrect|credentials/i)).toBeVisible();
  37 |   });
  38 | 
  39 |   // 3. Sanity Testing
  40 |   test('Empty email validation - @sanity @login', {
  41 |     tag: ['@sanity', '@login']
  42 |   }, async ({ page }) => {
  43 | 
  44 |     await page.locator('#email').fill('');
  45 |     await page.locator('#password').fill('ValidPassword123');
  46 | 
  47 |     await page.getByRole('button', { name: /login/i }).click();
  48 | 
  49 |     // Verify email validation message
> 50 |     await expect(page.getByText(/email|required/i)).toBeVisible();
     |                                                     ^ Error: expect(locator).toBeVisible() failed
  51 |   });
  52 | 
  53 | });
  54 | 
```