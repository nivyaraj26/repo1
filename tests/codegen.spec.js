import { test, expect } from '@playwright/test';

test.skip('test', async ({ page }) => {
  await page.goto('https://freelance-learn-automation.vercel.app/login');
  await page.getByRole('textbox', { name: 'Enter Email' }).click();
  await page.getByRole('textbox', { name: 'Enter Email' }).fill('admin@email.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).click();
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('admin@123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.locator('h1')).toContainText('Learn Automation Courses');
  await page.getByRole('button', { name: 'Add to Cart right arrow' }).first().click();
  await page.getByRole('button', { name: 'Cart 1' }).click();
  await expect(page.getByRole('heading', { name: 'Selenium For Web Automation' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Total Price: ₹' })).toBeVisible();
  await page.getByRole('button', { name: 'Enroll Now' }).click();
  await page.locator('#address').click();
  await page.locator('#address').fill('test');
  await page.getByRole('dialog').click();
  await page.locator('#phone').click();
  await page.locator('#phone').fill('8786876242');
  await page.getByRole('dialog').getByRole('button', { name: 'Enroll Now' }).click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page.locator('#root')).toContainText('Total Price: ₹0');
  await page.getByRole('button', { name: 'Shop Now' }).click();
  await page.locator('div:nth-child(7) > .bottom-div > button').click();
  await expect(page.locator('div:nth-child(8) > .bottom-div')).toBeVisible();
});



test.skip('testing', async ({ page }) => {
  await page.goto('https://freelance-learn-automation.vercel.app/login');
  await page.getByRole('textbox', { name: 'Enter Email' }).click();
  await page.getByRole('textbox', { name: 'Enter Email' }).fill('admin@email.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).click();
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('admin@123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { name: 'Learn Automation By Mukesh' })).toBeVisible();
  await page.getByRole('button', { name: 'Add to Cart right arrow' }).nth(2).click();
  await page.getByRole('button', { name: 'Add to Cart right arrow' }).nth(2).click();
  await page.getByRole('button', { name: 'Add to Cart right arrow' }).nth(4).click();
  await page.getByText('Manage', { exact: true }).click();
  const page3Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'manage category Manage' }).click();
  const page3 = await page3Promise;
  await expect(page3.locator('thead')).toContainText('Cateogry Name');
  await page3.getByRole('cell', { name: 'PlaywrightTests' }).click();
  await expect(page3.getByRole('cell', { name: 'rest assured' })).toBeVisible();
  await page3.getByRole('cell', { name: 'rest assured' }).click();
  await page3.locator('div').filter({ hasText: 'Add New Category' }).nth(5).click();
  await page3.getByRole('button', { name: 'Cart' }).click();
  await expect(page3.getByRole('heading', { name: 'Total Price: ₹' })).toBeVisible();
  await page3.getByRole('img', { name: 'menu' }).click();
  await page3.getByRole('button', { name: 'Sign out' }).click();
});



test('Rahul', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/#/');
  await page.locator('label').filter({ hasText: 'Radio3' }).getByRole('radio').check();
  await page.getByRole('textbox', { name: 'Type to Select Countries' }).click();
  await page.getByRole('textbox', { name: 'Type to Select Countries' }).click();
  await page.getByRole('textbox', { name: 'Type to Select Countries' }).fill('ind');
  //await page.locator('#ui-id-40').click();
  await page.locator('#dropdown-class-example').selectOption('option1');
  await page.locator('#checkBoxOption1').check();
  await page.locator('#checkBoxOption2').check();
  await page.locator('#checkBoxOption3').check();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Open Tab' }).click();
  const page1 = await page1Promise;
  await expect(page1.getByText('You Browser Working')).toBeVisible();
  await page.getByRole('textbox', { name: 'Enter Your Name' }).click();
  await page.getByRole('textbox', { name: 'Enter Your Name' }).fill('Heyy');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Alert' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Confirm' }).click();
  //wait page.getByRole('textbox', { name: 'Enter Your Name' }).click();
  await page.getByRole('textbox', { name: 'Enter Your Name' }).fill('Heyy');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.getByRole('cell', { name: 'Chennai' }).nth(3).click();
  await page.getByRole('cell', { name: 'Ben', exact: true }).click();
  await page.getByRole('cell', { name: 'Ivory' }).click();
  await page.getByRole('cell', { name: 'Receptionist' }).click();
  await page.getByRole('cell', { name: 'Smith' }).click();
  await page.getByRole('cell', { name: '46' }).click();
  await page.getByRole('cell', { name: '32' }).click();
  await page.getByRole('cell', { name: 'WebServices / REST API' }).click();
  await page.getByRole('columnheader', { name: 'Course' }).click();
  await page.getByRole('cell', { name: '0', exact: true }).click();
  await page.getByText('Mouse Hover Example').click();
  await page.getByRole('button', { name: 'Mouse Hover' }).click();
  await page.getByRole('link', { name: 'Top' }).click();
  await page.getByRole('link', { name: 'Reload' }).click();
  await expect(page.getByRole('heading', { name: 'Practice Page' })).toBeVisible();
});