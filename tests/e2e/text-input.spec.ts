import { textInputPageData } from '../data/textInput.data';
import { test } from '../fixtures/pages.fixture';

test('deve alterar o nome do botao com o texto digitado', async ({ textInputPage }) => {
  await textInputPage.goto();
  await textInputPage.expectLoaded(textInputPageData);

  await textInputPage.changeButtonName(textInputPageData.newButtonName);

  await textInputPage.expectButtonName(textInputPageData.newButtonName);
});
