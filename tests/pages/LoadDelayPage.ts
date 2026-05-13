import { expect, type Locator, type Page } from '@playwright/test';

export class LoadDelayPage {
  readonly delayedButton: Locator;

  constructor(private readonly page: Page) {
    this.delayedButton = page.getByRole('button', { name: 'Button Appearing After Delay' });
  }

  async goto() {
    await this.page.goto('/loaddelay');
  }

  async expectLoaded(expected: { title: RegExp; heading: string; buttonName: string }) {
    await expect(this.page).toHaveTitle(expected.title);
    await expect(this.page.getByRole('heading', { name: expected.heading })).toBeVisible();
    await expect(this.delayedButton).toHaveText(expected.buttonName);
  }

  async clickDelayedButton() {
    await this.delayedButton.click();
  }

  async expectButtonVisible() {
    await expect(this.delayedButton).toBeVisible();
  }
}
