
import { test, expect } from '@playwright/test';

test.describe('QA Brains Login Module', () => {

  // Navigate to application before each test
  test.beforeEach(async ({ page }) => {
    await page.goto('https://practice.qabrains.com/ecommerce/login');
  });

  // 1. Smoke Testing
  test('Valid login - @smoke @login', {
    tag: ['@smoke', '@login']
  }, async ({ page }) => {

    await page.locator('#email').fill('test@qabrains.com');
    await page.locator('#password').fill('Password123');

    await page.getByRole('button', { name: /login/i }).click();

    // Verify successful login
    await expect(page).not.toHaveURL(/login/);
  });

  // 2. Regression Testing
  test('Invalid login - @regression @login', {
    tag: ['@regression', '@login']
  }, async ({ page }) => {

    await page.locator('#email').fill('invalid@gmail.com');
    await page.locator('#password').fill('password');

    await page.getByRole('button', { name: /login/i }).click();

    // Verify error message
    await expect(page.getByText('Username is incorrect.', { exact: true })).toBeVisible();
  });

  // 3. Sanity Testing
  test('Empty email validation - @sanity @login', {
    tag: ['@sanity', '@login']
  }, async ({ page }) => {

    await page.locator('#email').fill('');
    await page.locator('#password').fill('Password123');

    await page.getByRole('button', { name: /login/i }).click();

    // Verify email validation message
    await expect(page.getByText('Email is a required field', { exact: true })).toBeVisible();
  });

});
