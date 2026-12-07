import { Page, Locator, expect } from '@playwright/test'
import { BasePage } from './BasePage';
import { ContactPage } from './ContactPage'
import { ShopPage } from './ShopPage'

export class HomePage extends BasePage {

    readonly linkBtncontact: Locator;
    readonly linkBtnShop: Locator;
    readonly linkBtnStartShopping: Locator;

    constructor(page: Page) {
        super(page);

        this.linkBtncontact = page.getByRole("link", { name: "Contact" });
        // this.linkBtnShop = page.getByText("Shop");
        this.linkBtnShop = page.getByRole("link", { name: "Shop", exact: true });
    }

    async clickOnContactMenu(): Promise<ContactPage> {
        await this.linkBtncontact.click();
        return new ContactPage(this.page)
    }

    async clickOnShopMenuLinkButton(): Promise<ShopPage> {
        await this.linkBtnShop.click();
        return new ShopPage(this.page);
    }
}
