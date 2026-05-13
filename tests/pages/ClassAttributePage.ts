import { expect, type Locator, type Page } from '@playwright/test';

export class ClassAttributePage {
  readonly primaryButton: Locator;

  constructor(private readonly page: Page) {
    this.primaryButton = page.locator('button.btn-primary.btn-test');
  }

  async goto() {
    await this.page.goto('/classattr');
  }

  async expectLoaded(expected: { title: RegExp; heading: string; primaryButtonName: string }) {
    await expect(this.page).toHaveTitle(expected.title);
    await expect(this.page.getByRole('heading', { name: expected.heading })).toBeVisible();
    await expect(this.primaryButton).toHaveText(expected.primaryButtonName);
  }

  async clickPrimaryButtonAndExpectAlert(message: string) {
    this.page.once('dialog', async (dialog) => {
      expect(dialog.message()).toBe(message);
      await dialog.accept();
    });

    await this.primaryButton.click();
  }
}
