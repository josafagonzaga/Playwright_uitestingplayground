import { homePageData } from '../data/home.data';
import { test } from '../fixtures/pages.fixture';

test('deve abrir a pagina inicial do UI Testing Playground', async ({ homePage }) => {
  await homePage.goto();

  await homePage.expectLoaded(homePageData);
});
