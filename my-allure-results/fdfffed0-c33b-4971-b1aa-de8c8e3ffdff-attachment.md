# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\Playwright Assignments\loginModule.spec.js >> QA Brains Login Module >> Invalid login - @regression @login
- Location: tests\Playwright Assignments\loginModule.spec.js:26:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/incorrect/i)
Expected: visible
Error: strict mode violation: getByText(/incorrect/i) resolved to 2 elements:
    1) <p class="text-red-500 text-sm mt-1">Username is incorrect.</p> aka getByText('Username is incorrect.')
    2) <p class="text-red-500 text-sm mt-1">Password is incorrect.</p> aka getByText('Password is incorrect.')

Call log:
  - Expect "toBeVisible" getByText(/incorrect/i) with timeout 6000ms
  - waiting for getByText(/incorrect/i)

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
              - textbox "Email*" [ref=e35]:
                - /placeholder: eg. user@user.com
                - text: invalid@gmail.com
              - paragraph [ref=e36]: Username is incorrect.
            - generic [ref=e37]:
              - generic [ref=e38]: Password*
              - generic [ref=e39]:
                - textbox "Password*" [ref=e40]:
                  - /placeholder: "*******"
                  - text: password
                - button [ref=e41] [cursor=pointer]
              - paragraph [ref=e48]: Password is incorrect.
          - button "Login" [disabled] [ref=e49]
  - region "Notifications alt+T":
    - list:
      - listitem [ref=e56]:
        - generic [ref=e60]: Neither email nor password matched.
  - alert [ref=e62]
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
  31 |     await page.locator('#password').fill('password');
  32 | 
  33 |     await page.getByRole('button', { name: /login/i }).click();
  34 | 
  35 |     // Verify error message
> 36 |     await expect(page.getByText(/incorrect/i)).toBeVisible();
     |                                                ^ Error: expect(locator).toBeVisible() failed
  37 |   });
  38 | 
  39 |   // 3. Sanity Testing
  40 |   test('Empty email validation - @sanity @login', {
  41 |     tag: ['@sanity', '@login']
  42 |   }, async ({ page }) => {
  43 | 
  44 |     await page.locator('#email').fill('');
  45 |     await page.locator('#password').fill('Password123');
  46 | 
  47 |     await page.getByRole('button', { name: /login/i }).click();
  48 | 
  49 |     // Verify email validation message
  50 |     await expect(page.getByText(/email|required/i)).toBeVisible();
  51 |   });
  52 | 
  53 | });
  54 | 
```