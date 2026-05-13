import { dynamicIdPageData } from '../data/dynamicId.data';
import { test } from '../fixtures/pages.fixture';

test('deve clicar no botao com ID dinamico sem usar o atributo id', async ({ dynamicIdPage }) => {
  await dynamicIdPage.goto();
  await dynamicIdPage.expectLoaded(dynamicIdPageData);

  await dynamicIdPage.clickDynamicIdButton();

  await dynamicIdPage.expectButtonClicked();
});
