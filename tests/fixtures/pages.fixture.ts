import { test as base, expect } from '@playwright/test';
import { AjaxPage } from '../pages/AjaxPage';
import { ClassAttributePage } from '../pages/ClassAttributePage';
import { ClickPage } from '../pages/ClickPage';
import { DynamicIdPage } from '../pages/DynamicIdPage';
import { HomePage } from '../pages/HomePage';
import { LoadDelayPage } from '../pages/LoadDelayPage';
import { ResourcesPage } from '../pages/ResourcesPage';
import { TextInputPage } from '../pages/TextInputPage';

type PageFixtures = {
  ajaxPage: AjaxPage;
  classAttributePage: ClassAttributePage;
  clickPage: ClickPage;
  dynamicIdPage: DynamicIdPage;
  homePage: HomePage;
  loadDelayPage: LoadDelayPage;
  resourcesPage: ResourcesPage;
  textInputPage: TextInputPage;
};

export const test = base.extend<PageFixtures>({
  ajaxPage: async ({ page }, use) => {
    await use(new AjaxPage(page));
  },
  classAttributePage: async ({ page }, use) => {
    await use(new ClassAttributePage(page));
  },
  clickPage: async ({ page }, use) => {
    await use(new ClickPage(page));
  },
  dynamicIdPage: async ({ page }, use) => {
    await use(new DynamicIdPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loadDelayPage: async ({ page }, use) => {
    await use(new LoadDelayPage(page));
  },
  resourcesPage: async ({ page }, use) => {
    await use(new ResourcesPage(page));
  },
  textInputPage: async ({ page }, use) => {
    await use(new TextInputPage(page));
  },
});

export { expect };
