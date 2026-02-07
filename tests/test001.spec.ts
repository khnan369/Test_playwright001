import { test, expect } from '@playwright/test';

test.describe('Login Page Tests', () => {

  test('Login Success', async ({ page }) => {
    await page.goto('http://the-internet.herokuapp.com/login');

    const usernameInput = page.locator('xpath=//*[@id="username"]');
    const passwordInput = page.locator('xpath=//*[@id="password"]');
    const loginButton   = page.locator('xpath=/html/body/div[2]/div/div/form/button');
    const logoutButton   = page.locator('xpath=/html/body/div[2]/div/div/a');
    const successMessage = page.locator('xpath=//*[@id="flash"]');

    await usernameInput.fill('tomsmith');
    await passwordInput.fill('SuperSecretPassword!');
    await loginButton.click();

    await expect(page).toHaveURL(/secure/);

    await expect(successMessage).toContainText('You logged into a secure area!');

    await logoutButton.click();
    await expect(page).toHaveURL(/login/);
    await expect(successMessage).toContainText(' You logged out of the secure area! ');

  });
  test('Login failed - Password incorrect', async ({ page }) => {
    await page.goto('http://the-internet.herokuapp.com/login');

    const usernameInput = page.locator('xpath=//*[@id="username"]');
    const passwordInput = page.locator('xpath=//*[@id="password"]');
    const loginButton   = page.locator('xpath=/html/body/div[2]/div/div/form/button');
    const logoutButton   = page.locator('xpath=/html/body/div[2]/div/div/a');
    const successMessage = page.locator('xpath=//*[@id="flash"]');

    await usernameInput.fill('tomsmith');
    await passwordInput.fill('Password!');
    await loginButton.click();

    await expect(successMessage).toContainText('Your password is invalid! ');

  });
  test('Login failed - Username not found', async ({ page }) => {
    await page.goto('http://the-internet.herokuapp.com/login');

    const usernameInput = page.locator('xpath=//*[@id="username"]');
    const passwordInput = page.locator('xpath=//*[@id="password"]');
    const loginButton   = page.locator('xpath=/html/body/div[2]/div/div/form/button');
    const logoutButton   = page.locator('xpath=/html/body/div[2]/div/div/a');
    const successMessage = page.locator('xpath=//*[@id="flash"]');

    await usernameInput.fill('tomholland');
    await passwordInput.fill('Password!');
    await loginButton.click();

    await expect(successMessage).toContainText('Your username is invalid! ');
  });


});