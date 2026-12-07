import { Page, expect } from '@playwright/test'
import { promises } from 'node:dns';
export class BasePage {

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToHomePage(): Promise<void> {
        await this.page.goto("/");
    }

    async waitForPageNavigation(PageURL: string): Promise<void> {
        await this.page.waitForURL(PageURL);
    }
}