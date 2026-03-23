const { test, expect } = require('@playwright/test');
const testData = require('../data/testData.json');

test.describe('Loop Technical Evaluation - Data Driven Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');

        // Login
        await page.fill('input[type="text"]', 'admin');
        await page.fill('input[type="password"]', 'password123');
        await page.click('button:has-text("Login")');

        await page.waitForSelector('text=Web Application');
    });

    testData.forEach((data) => {

        test(`${data.name}`, async ({ page }) => {

            await page.click(`text=${data.app}`);

            const column = page.locator(`text=${data.column}`).locator('..');
            await expect(column.locator(`text=${data.task}`)).toBeVisible();

            for (const tag of data.tags) {
                await expect(page.locator(`text=${data.task}`).locator('..')).toContainText(tag);
            }

        });

    });

});