import { expect, type Locator, type Page } from '@playwright/test';

export class ClickPage {
  readonly buttonThatIgnoresDomClick: Locator;

  constructor(private readonly page: Page) {
    this.buttonThatIgnoresDomClick = page.getByRole('button', {
      name: 'Button That Ignores DOM Click Event',
    });
  }

  async goto() {
    await this.page.goto('/click');
  }

  async expectLoaded(expected: { title: RegExp; heading: string; buttonName: string }) {
    await expect(this.page).toHaveTitle(expected.title);
    await expect(this.page.getByRole('heading', { name: expected.heading })).toBeVisible();
    await expect(this.buttonThatIgnoresDomClick).toHaveText(expected.buttonName);
    await expect(this.buttonThatIgnoresDomClick).toHaveClass(/btn-primary/);
  }

  async clickButtonThatIgnoresDomClick() {
    await this.buttonThatIgnoresDomClick.click();
  }

  async expectButtonClicked() {
    await expect(this.buttonThatIgnoresDomClick).toHaveClass(/btn-success/);
  }
}
