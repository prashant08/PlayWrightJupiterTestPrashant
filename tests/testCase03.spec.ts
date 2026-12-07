import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { captureScreenshotAndAttachedToReport } from '../utils/commonUtils';
import cartProductData from '../test-data/cartProduct.json';
import { ProductItem } from '../types/ProductItem'

let homePage: HomePage;

test.beforeEach(async ({ page }) => {
  homePage = new HomePage(page);
  await homePage.navigateToHomePage();
});

test('TC03:Verify shopping cart subtotal, price and total amount', async ({ page }, testInfo) => {

  // Click on Shop Menu link option
  const shopPage = await homePage.clickOnShopMenuLinkButton()
  await shopPage.waitForPageNavigation();

  // Validate the shop page
  await expect(page, "Page URL should match").toHaveURL("#/shop");
  await expect(shopPage.productList.first()).toBeVisible();

  await captureScreenshotAndAttachedToReport(page, testInfo, "Shop Page: Navigated to the Shop Page");

  const stuffedFrog = cartProductData.products.find(p => p.productName === ProductItem.StuffedFrog)!;
  // Add StuffedFrog to the cart
  await shopPage.clickOnProductBuyButton(stuffedFrog);
  await captureScreenshotAndAttachedToReport(page, testInfo, "Shop Page:Added Stuffed Frog to the cart");

  // Add FluffyBunny to the cart
  const fluffyBunny = cartProductData.products.find(p => p.productName === ProductItem.FluffyBunny)!;
  await shopPage.clickOnProductBuyButton(fluffyBunny);
  await captureScreenshotAndAttachedToReport(page, testInfo, "Shop Page:Added fluffyBunny to the cart");

  // Add ValentineBear to the cart
  const valentineBear = cartProductData.products.find(p => p.productName === ProductItem.ValentineBear)!;
  await shopPage.clickOnProductBuyButton(valentineBear);
  await captureScreenshotAndAttachedToReport(page, testInfo, "Shop Page:Added Valentine Bear to the cart");

  const cartPage = await shopPage.clickOnCartLinkButton();
  await cartPage.waitForPageNavigation();

  await captureScreenshotAndAttachedToReport(page, testInfo, "Cart Page:Navigated to the cart Page");

  let expectedTotalAmount: number = 0;

  for (const product of cartProductData.products) {
    await test.step(`Validate cart values of price and subtotal for : ${product.productName}`, async () => {
      const cartRowData = await cartPage.getCartRowDataForProduct(product.productName)
      const expectedSubTotal = product.quantity * product.unitPrice;
      expectedTotalAmount += expectedSubTotal;
      expect.soft(cartRowData.item).toBe(product.productName);
      expect.soft(cartRowData.price).toBe(product.unitPrice);
      expect.soft(cartRowData.subtotal).toBe(expectedSubTotal);
    })
  }
  console.log(`expectedTotalAmount : ${expectedTotalAmount}`);

  // Verify total amount
  const actualTotalAmount = await cartPage.getTotalCartPrice();
  expect(actualTotalAmount, 'Cart total amount should equal the sum of all product subtotal').toBe(expectedTotalAmount);
});