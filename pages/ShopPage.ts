import { Page, Locator, expect } from '@playwright/test'
import { BasePage } from './BasePage.ts';
import { ProductData } from '../types/CartProductData'
import { CartPage } from './CartPage.ts';

export class ShopPage extends BasePage {

    readonly buttonBuy: Locator;
    readonly productList: Locator;
    readonly linkBtnCart: Locator;
    readonly linkBtnCart1: Locator;

    constructor(page: Page) {
        super(page);

        this.productList = page.getByRole("listitem").filter({ has: page.getByRole("heading") });
        this.linkBtnCart = page.getByRole("link", { name: "cart" });
        this.linkBtnCart1 = page.getByText("Cart");
    }

    override async waitForPageNavigation(): Promise<void> {
        await this.page.waitForURL('**/#/shop');
    }

    productCardItemLocator(productName: string): Locator {
        return this.page.getByRole("listitem").
            filter({ has: this.page.getByRole("heading", { name: productName, exact: true }) })
            .getByRole("link", { name: "Buy" });
    }

    async clickOnProductBuyButton(product: ProductData): Promise<void> {
        await this.productCardItemLocator(product.productName).click({ clickCount: product.quantity });
    }

     async clickOnCartLinkButton(): Promise<CartPage> {
        await this.linkBtnCart.click();
        return new CartPage(this.page);
    }
}