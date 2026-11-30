# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\Playwright Assignments\loginModule.spec.js >> QA Brains Login Module >> Verify login with valid credentials @smoke @login
- Location: tests\Playwright Assignments\loginModule.spec.js:12:5

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://practice.qabrains.com/ecommerce/login
Call log:
  - navigating to "https://practice.qabrains.com/ecommerce/login", waiting until "load"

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
  1  | 
  2  | import { test, expect } from '@playwright/test';
  3  | 
  4  | test.describe('QA Brains Login Module', () => {
  5  | 
  6  |     // Runs before every test case
  7  |     test.beforeEach(async ({ page }) => {
> 8  |         await page.goto('https://practice.qabrains.com/ecommerce/login');
     |                    ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://practice.qabrains.com/ecommerce/login
  9  |     });
  10 | 
  11 |     // 1. SMOKE TESTING
  12 |     test('Verify login with valid credentials @smoke @login', async ({ page }) => {
  13 | 
  14 |         await page.getByPlaceholder('eg. user@user.com').fill('test@qabrains.com');
  15 | 
  16 |         await page.getByPlaceholder('*******').fill('Password123');
  17 | 
  18 |         await page.getByRole('button', { name: 'Login' }).click();
  19 | 
  20 |         // Verify successful redirection
  21 |         await expect(page).not.toHaveURL(/\/login$/);
  22 | 
  23 |     });
  24 | 
  25 |     // 2. REGRESSION TESTING
  26 |     test('Verify login with invalid credentials @regression @login', async ({ page }) => {
  27 | 
  28 |         await page.getByPlaceholder('eg. user@user.com').fill('wrong@gmail.com');
  29 | 
  30 |         await page.getByPlaceholder('*******').fill('WrongPassword123');
  31 | 
  32 |         await page.getByRole('button', { name: 'Login' }).click();
  33 | 
  34 |         // Verify error message
  35 |         await expect(page.getByText(/invalid email or password/i)).toBeVisible();
  36 | 
  37 |     });
  38 | 
  39 |     // 3. SANITY TESTING
  40 |     test('Verify login with empty email field @sanity @login', async ({ page }) => {
  41 | 
  42 |         // Leave email field empty
  43 |         await page.getByPlaceholder('*******').fill('Password123');
  44 | 
  45 |         await page.getByRole('button', { name: 'Login' }).click();
  46 | 
  47 |         // Verify email field validation
  48 |         const emailField = page.getByPlaceholder('eg. user@user.com');
  49 | 
  50 |         await expect(emailField).toHaveValue('');
  51 | 
  52 |         const isInvalid = await emailField.evaluate(
  53 |             element => element.validity.valueMissing
  54 |         );
  55 | 
  56 |         expect(isInvalid).toBeTruthy();
  57 | 
  58 |     });
  59 | 
  60 | });
  61 | 
```