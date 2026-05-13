import { expect, type Locator, type Page } from '@playwright/test';

export class AjaxPage {
  readonly ajaxButton: Locator;

  constructor(private readonly page: Page) {
    this.ajaxButton = page.getByRole('button', { name: 'Button Triggering AJAX Request' });
  }

  async goto() {
    await this.page.goto('/ajax');
  }

  async expectLoaded(expected: { title: RegExp; heading: string; buttonName: string }) {
    await expect(this.page).toHaveTitle(expected.title);
    await expect(this.page.getByRole('heading', { name: expected.heading })).toBeVisible();
    await expect(this.ajaxButton).toHaveText(expected.buttonName);
  }

  async loadAjaxData() {
    await this.ajaxButton.click();
  }

  async expectLoadedData(text: string) {
    await expect(this.page.getByText(text)).toBeVisible({ timeout: 20_000 });
  }
}
