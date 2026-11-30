# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\Playwright Assignments\testdata.spec.js >> Login To Application
- Location: tests\Playwright Assignments\testdata.spec.js:3:1

# Error details

```
Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://automationteststore.com/index.php?rt=account%2Fcreate&utm_source=chatgpt.com
Call log:
  - navigating to "https://automationteststore.com/index.php?rt=account%2Fcreate&utm_source=chatgpt.com", waiting until "load"

```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const testdata = require("../../testdata.json");
  3  | test('Login To Application', async ({ page }) => {
> 4  |     await page.goto("https://automationteststore.com/index.php?rt=account%2Fcreate&utm_source=chatgpt.com");
     |                ^ Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://automationteststore.com/index.php?rt=account%2Fcreate&utm_source=chatgpt.com
  5  |     await page.locator('#AccountFrm_firstname').fill(testdata.firstName)
  6  |     await page.locator('#AccountFrm_lastname').fill(testdata.lastName)
  7  |     await page.locator('#AccountFrm_email').fill(testdata.email)
  8  |     await page.locator('#AccountFrm_telephone').fill(testdata.telephone)
  9  |     await page.locator('[name="fax"]').fill(testdata.fax)
  10 |     await page.locator('[name="company"]').fill(testdata.company)
  11 | 
  12 | })
```