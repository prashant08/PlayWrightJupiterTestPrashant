import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { captureScreenshotAndAttachedToReport } from '../utils/commonUtils';
import contactFormData from '../test-data/contactFormData.json'

let homePage: HomePage;

test.beforeEach(async ({ page }) => {
  homePage = new HomePage(page);
  await homePage.navigateToHomePage();
});

test('TC02:Verify successful submission of the feedback on contact page', async ({ page }, testInfo) => {

  // Click on Contact Menu link option
  const contactPage = await homePage.clickOnContactMenu();
  homePage.waitForPageNavigation("**/#/contact");

  // Validate the contact page
  await expect(page, "Page URL should match").toHaveURL("#/contact");

  // Fill the mandatory values on Feedback form
  await contactPage.fillMandatoryValuesOnFeedbackForm(contactFormData);
  await captureScreenshotAndAttachedToReport(page, testInfo, "Contact Page : filled feedback form");

  // Click on Submit button
  await contactPage.clickOnSubmitButton();

  // Wait for the hidden of Feedback progressbar
  await contactPage.waitInvisiilityOfFeedbackProgressBar();

  // Validate successful submission message
  await expect.soft(contactPage.submissionMessage, "Success message should visible").toBeVisible();
  await captureScreenshotAndAttachedToReport(page, testInfo, "Contact Page : submit feedback");
});