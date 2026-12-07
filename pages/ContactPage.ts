import { Page, Locator, expect } from '@playwright/test'
import { clearAndFillTextBox } from '../utils/commonUtils';
import { ContactFormData } from '../types/ContactFormData.ts'
import { BasePage } from './BasePage.ts';

export class ContactPage extends BasePage {

    readonly txtForName: Locator;
    readonly txtSurName: Locator;
    readonly txtEmail: Locator;
    readonly txtTelePhone: Locator;
    readonly txtMessage: Locator;
    readonly btnSubmit: Locator;
    readonly modelSendingFeedback: Locator;
    readonly btnBack: Locator;
    readonly submissionMessage: Locator;

    readonly errorForName: Locator;
    readonly errorEmail: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page);

        this.txtForName = page.getByRole("textbox", { name: "Forename *" });
        this.txtSurName = page.getByRole("textbox", { name: "Surname" });
        this.txtEmail = page.getByRole("textbox", { name: "Email *" });
        this.txtTelePhone = page.getByRole("textbox", { name: "Telephone" });
        this.txtMessage = page.getByRole("textbox", { name: "Message *" });
        this.btnSubmit = page.getByRole("link", { name: "Submit" });
        this.modelSendingFeedback = page.getByRole("heading", { name: "Sending Feedback" });
        this.btnBack = page.getByRole("link", { name: "« Back" });
        this.submissionMessage = page.getByText("we appreciate your feedback.")

        this.errorForName = page.getByText("Forename is required")
        this.errorEmail = page.getByText("Email is required")
        this.errorMessage = page.getByText("Message is required")
    }

    async fillMandatoryValuesOnFeedbackForm(data: ContactFormData): Promise<void> {
        await clearAndFillTextBox(this.txtForName, data.forname);
        await clearAndFillTextBox(this.txtEmail, data.email);
        await clearAndFillTextBox(this.txtMessage, data.message);
    }

    async clickOnSubmitButton(): Promise<void> {
        await this.btnSubmit.click();
    }

    async waitInvisiilityOfFeedbackProgressBar(): Promise<void> {
        await this.modelSendingFeedback.waitFor({ state: "hidden" });
    }

    async verifyErrorMessagesVisibility(): Promise<void> {
        // Created locator with PlayWright's getByText so no need to validate text (toHaveText) again
        await expect.soft(this.errorForName, "Forename required error message should visible").toBeVisible();
        await expect.soft(this.errorEmail, "Email required error message should visible").toBeVisible();
        await expect.soft(this.errorMessage, "Message required error message should visible").toBeVisible();
    }

    
}