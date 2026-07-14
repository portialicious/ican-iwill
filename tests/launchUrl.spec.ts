import { test, expect } from '@playwright/test';

const sharePointUrl = 'https://sq72.sharepoint.com/sites/Nineteen72PtyLtdTASQ72/SitePages/SQ722026.aspx?CID=d9597e9a-e356-46db-b0d5-6125a480d4df&linkOpenTime=1782329452316&TeamsCID=d25e1732-4d21-404b-861e-437c9e660b37';

async function signIn(page: any) {
    await page.goto(sharePointUrl);
    await page.waitForLoadState('domcontentloaded');

   // Capture email and password

    await expect(page).toHaveTitle(/Sign in to your account/i);
    await page.locator('input[name="loginfmt"]').waitFor({ state: 'visible', timeout: 20000 });
    await page.locator('input[name="loginfmt"]').fill('portia@sq72.co');
    await page.getByRole('button', { name: 'Next' }).click();

    await page.locator('#i0118').waitFor({ state: 'visible', timeout: 30000 });
    await page.locator('#i0118').fill('211021733@Me');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await page.waitForTimeout(8000);
    
}
//Handle alerts and popups
test.beforeEach(async ({ page }) => {
    page.on('dialog', async (dialog) => {
        console.log('Auto-handling dialog:', dialog.message());
        try {
            await dialog.accept();
        } catch (e) {
            // ignore
        }
    });
});

test('launch SQ72 url', async ({ page }) => {
    await signIn(page);
});

//Verify Welcome page title after login
test('Verify welcome page', async ({ page }) => {
    await signIn(page);
    await expect(page).toHaveTitle(/Welcome SQ72 family member!/i);
});

//Click on Declare AI Usage link and verify the title of the page
test('Verify Declare AI Usage', async ({ page }) => {
    await signIn(page);
    await page.getByText('Declare AI Usage').waitFor({ state: 'visible', timeout: 30000 });
    await page.getByRole('link', { name: 'Declare AI Usage' }).click();
    await expect(page).toHaveTitle(/New item/i);

    
//Capture the form fields and fill them with test data
    await page.locator('input[name="Title"]').fill('Test AI Usage');
    await page.getByLabel('ClientProject').selectOption('ADVTECH-ADVTECH');
    await page.locator('input[name="AI_Tool"]').fill('Perplexity');
    await page.getByText('Edit').waitFor({ state: 'visible', timeout: 30000 });
    await page.getByRole('button', { name: 'Edit' }).click();
    await page.getByText('Edit The Idea Explained').waitFor({ state: 'visible', timeout: 30000 });
    await page.getByRole('textbox', { name: 'Edit The Idea Explained' }).click();
    await page.getByRole('textbox').fill('AI policy test');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForTimeout(5000);
    await page.getByLabel('ValidityCheck').isVisible();





    







    
 




});
