import { expect, type Locator, type Page } from '@playwright/test';

export class DynamicIdPage {
  readonly dynamicIdButton: Locator;

  constructor(private readonly page: Page) {
    this.dynamicIdButton = page.getByRole('button', { name: 'Button with Dynamic ID' });
  }

  async goto() {
    await this.page.goto('/dynamicid');
  }

  async expectLoaded(expected: { title: RegExp; heading: string; buttonName: string }) {
    await expect(this.page).toHaveTitle(expected.title);
    await expect(this.page.getByRole('heading', { name: expected.heading })).toBeVisible();
    await expect(this.dynamicIdButton).toHaveText(expected.buttonName);
  }

  async clickDynamicIdButton() {
    await this.dynamicIdButton.click();
  }

  async expectButtonClicked() {
    await expect(this.dynamicIdButton).toHaveClass(/btn-primary/);
  }
}
