import { expect, type Locator, type Page } from '@playwright/test';

export class TextInputPage {
  readonly newButtonNameInput: Locator;
  readonly updatingButton: Locator;

  constructor(private readonly page: Page) {
    this.newButtonNameInput = page.getByPlaceholder('MyButton');
    this.updatingButton = page.getByRole('button', {
      name: "Button That Should Change it's Name Based on Input Value",
    });
  }

  async goto() {
    await this.page.goto('/textinput');
  }

  async expectLoaded(expected: { title: RegExp; heading: string; originalButtonName: string }) {
    await expect(this.page).toHaveTitle(expected.title);
    await expect(this.page.getByRole('heading', { name: expected.heading })).toBeVisible();
    await expect(this.newButtonNameInput).toBeVisible();
    await expect(this.updatingButton).toHaveText(expected.originalButtonName);
  }

  async changeButtonName(newButtonName: string) {
    await this.newButtonNameInput.fill(newButtonName);
    await this.updatingButton.click();
  }

  async expectButtonName(buttonName: string) {
    await expect(this.page.getByRole('button', { name: buttonName })).toBeVisible();
  }
}
