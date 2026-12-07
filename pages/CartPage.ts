import { Page, Locator, expect } from '@playwright/test'
import { BasePage } from './BasePage.ts';
import { CartTableRows } from '../types/CartTableRows.ts'

export class CartPage extends BasePage {

    readonly btnCheckout: Locator;
    readonly cartTable: Locator;
    readonly cartTableHeader: Locator;
    readonly cartTableBodyRows: Locator;
    readonly cartTotalAmount: Locator;

    constructor(page: Page) {
        super(page);
        this.btnCheckout = page.getByRole("link", { name: "Check Out" });
        this.cartTable = page.getByRole("table");
        this.cartTableHeader = this.cartTable.locator("thead").getByRole("columnheader");
        this.cartTableBodyRows = this.cartTable.locator("tbody").getByRole("row");
        this.cartTotalAmount = this.cartTable.locator("tfoot").getByRole("strong");
    }

    override async waitForPageNavigation(): Promise<void> {
        await this.page.waitForURL('**/#/cart');
        await expect(this.btnCheckout).toBeVisible();
    }

    async getCartRowDataForProduct(productName: string): Promise<CartTableRows> {
        // Rows Data
        const rowsDataItemForProduct = this.cartTableBodyRows.filter({ hasText: productName })
        const itemCell = rowsDataItemForProduct.locator("td");

        const itemText = (await itemCell.nth(0).innerText()).trim();
        const priceText = (await itemCell.nth(1).innerText()).trim();
        const qualityText = (await itemCell.nth(2).locator('input').inputValue()).trim();
        const subtotalText = (await itemCell.nth(3).innerText()).trim();

        const price = this.toNumber(priceText);
        const quality = this.toNumber(qualityText);
        const subtotal = this.toNumber(subtotalText);

        console.log(`item: "${itemText}, price: ${price},quality: ${quality}, subtotal: ${subtotal}`)

        const productData: CartTableRows = {
            item: itemText,
            price: price,
            quantity: quality,
            subtotal: subtotal,
        };
        return productData;
    }

    private toNumber(text: string): number {
        return parseFloat(text.replace(/[^0-9.]/g, ''));
    }

    async getTotalCartPrice(): Promise<number> {
        const cartAmount = (await this.cartTotalAmount.innerText()).trim();
        console.log(`cartAmount: "${cartAmount}`);
        const cartTotal = parseFloat(cartAmount.replace("Total:", "").trim());
        return cartTotal;
    }

    //  async getValueOfTableCell(): Promise<void> {
    //     // const rowsHeader = await this.carttableHeaderRow.allTextContents();
    //     // console.log(`rowsHeader = ${rowsHeader}`);
    //     // console.log(`rowsHeader Count = ${rowsHeader.length}`);

    //     // console.log("BODY ROW this.carttableHeaderRow.allTextContents");
    //     // const rowsData = await this.carttableBodyRows.allTextContents();
    //     // console.log(`rowsData = ${rowsData}`);
    //     // console.log(`rowsData Count = ${rowsData.length}`);

    //     // const rowsDataItem = this.carttableBodyRows.filter({ hasText: "Stuffed Frog" })
    //     // console.log(`rowsDataItem = ${await rowsDataItem.allInnerTexts()}`);
    //     await this.getValueOfTableCell("Stuffed Frog");
    // }

}