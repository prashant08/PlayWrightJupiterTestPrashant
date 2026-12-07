import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { captureScreenshotAndAttachedToReport } from '../utils/commonUtils';
import contactFormData from '../test-data/contactFormData.json'

let homePage: HomePage;

test.beforeEach(async ({ page }) => {
  homePage = new HomePage(page);
  await homePage.navigateToHomePage();
});

test('TC01:Verify error messages on feedback submission contact page', async ({ page }, testInfo) => {

  // Click on Contact Menu link option
  const contactPage = await homePage.clickOnContactMenu();
  homePage.waitForPageNavigation("**/#/contact");

  // Validate the contact page
  await expect(page, "Page URL should match").toHaveURL("#/contact");

  // Click on Submit button
  await contactPage.clickOnSubmitButton();

  // Verify error messages visibility | 
  // Created locator with PlayWright's getByText so no need to validate text (toHaveText) again
  await expect.soft(contactPage.errorForName, "Forename required error message should visible").toBeVisible();
  await expect.soft(contactPage.errorEmail, "Email required error message should visible").toBeVisible();
  await expect.soft(contactPage.errorMessage, "Message required error message should visible").toBeVisible();
  await captureScreenshotAndAttachedToReport(page, testInfo, "Contact Page : Errors on submit feedback page");

  // Fill the mandatory values on Feedback form
  await contactPage.fillMandatoryValuesOnFeedbackForm(contactFormData);

  // Verify errors should not visible
  await expect.soft(contactPage.errorForName, "Forename required error message should not visible").toBeHidden();
  await expect.soft(contactPage.errorEmail, "Email required error message should noy visible").toBeHidden();
  await expect.soft(contactPage.errorMessage, "Message required error message should not visible").toBeHidden();
  await captureScreenshotAndAttachedToReport(page, testInfo, "Contact Page : Errors are not visible on submit feedback page");
});