import { Page, Locator, TestInfo } from '@playwright/test'

export async function clearAndFillTextBox(locator: Locator,
    txtValue: string): Promise<void> {
    await locator.clear();
    await locator.fill(txtValue);
}

export async function takeScreenshot(page: Page): Promise<Buffer> {
    return await page.screenshot({ fullPage: true });
}

export async function captureScreenshotAndAttachedToReport(
    page: Page, testinfo: TestInfo, screenshotName: string): Promise<void> {
    const screenshot = await takeScreenshot(page);
    await testinfo.attach(screenshotName, {
        body: screenshot,
        contentType: 'image/png'
    });
}