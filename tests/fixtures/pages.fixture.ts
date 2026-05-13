import { test as base, expect } from '@playwright/test';
import { ClickPage } from '../pages/ClickPage';
import { DynamicIdPage } from '../pages/DynamicIdPage';
import { HomePage } from '../pages/HomePage';
import { TextInputPage } from '../pages/TextInputPage';

type PageFixtures = {
  clickPage: ClickPage;
  dynamicIdPage: DynamicIdPage;
  homePage: HomePage;
  textInputPage: TextInputPage;
};

export const test = base.extend<PageFixtures>({
  clickPage: async ({ page }, use) => {
    await use(new ClickPage(page));
  },
  dynamicIdPage: async ({ page }, use) => {
    await use(new DynamicIdPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  textInputPage: async ({ page }, use) => {
    await use(new TextInputPage(page));
  },
});

export { expect };
