import { expect, type Page } from '@playwright/test';

export class ResourcesPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('/resources');
  }

  async expectLoaded(expected: { title: RegExp; heading: string }) {
    await expect(this.page).toHaveTitle(expected.title);
    await expect(this.page.getByRole('heading', { name: expected.heading })).toBeVisible();
  }

  async expectSectionsVisible(sections: string[]) {
    for (const section of sections) {
      await expect(this.page.getByText(section, { exact: true })).toBeVisible();
    }
  }

  async expectResourceLinksVisible(links: { name: string; href: string }[]) {
    for (const link of links) {
      await expect(this.page.getByRole('link', { name: link.name })).toBeVisible();
    }
  }

  async expectResourceLinksTargets(links: { name: string; href: string }[]) {
    for (const link of links) {
      await expect(this.page.getByRole('link', { name: link.name })).toHaveAttribute(
        'href',
        link.href,
      );
    }
  }
}
